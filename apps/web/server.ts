/**
 * Process entry for `apps/web`, in development and in production.
 *
 * It owns the one HTTP server on port 3000: Express serves the built assets
 * and hands page requests to React Router, and WebSocket upgrades on
 * `/ws` go to the realtime server from `server/app.ts`. In development the
 * same HTTP server also carries Vite's HMR socket.
 *
 * Node runs this file directly (type stripping), so it stays erasable
 * TypeScript: `import type`, no enums, no parameter properties.
 */
import type { ErrorRequestHandler } from 'express';
import type { IncomingMessage } from 'node:http';
import type { Duplex } from 'node:stream';
import type { ViteDevServer } from 'vite';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import compression from 'compression';
import express from 'express';
import morgan from 'morgan';

// React picks its development or production build from NODE_ENV on first load,
// so it is settled before anything that reaches React is imported.
process.env.NODE_ENV ??= 'production';

const isDevelopment = process.env.NODE_ENV === 'development';
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '::';
const appDirectory = path.dirname(fileURLToPath(import.meta.url));
const buildDirectory = path.resolve(appDirectory, '../../dist/apps/web');
const serverAppEntry = path.join(appDirectory, 'server/app.ts');
const prebundleEntry = path.join(appDirectory, 'server/prebundle-deps.ts');
const PREBUNDLE_TIMEOUT_MS = 60 * 1000; // 60 seconds
const SERVER_APP_RELOAD_DELAY_MS = 300;
// Same check as `src/lib/realtime.server.ts`, which Node cannot import here (it resolves `@/` through Vite).
const REALTIME_PATH = '/ws';
const VITE_HMR_PROTOCOLS = new Set(['vite-hmr', 'vite-ping']);
const REQUEST_URL_BASE = 'http://localhost';
const UNPUBLISHED_HOST_SUFFIXES = ['.app-preview.com', '.app-preview.io', '.hostingersite.com', '.hostingersite.dev'];

type ServerApp = typeof import('./server/app');

const app = express();
const httpServer = createServer(app);

app.disable('x-powered-by');
app.use(compression());
// Baseline security headers for every response.
app.use((_request, response, next) => {
	response.setHeader('X-Content-Type-Options', 'nosniff');
	response.setHeader('X-Frame-Options', 'SAMEORIGIN');
	response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');

	if (!isDevelopment) {
		response.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
	}

	// Keep preview and test copies of the site (e.g. the Hostinger test
	// address) out of search results. robots.txt already blocks crawling on
	// these hosts; this header also stops a page being indexed from a link.
	// Keep this list in step with UNPUBLISHED_HOST_SUFFIXES in robots.txt.ts.
	const hostname = (_request.hostname || '').toLowerCase();

	if (UNPUBLISHED_HOST_SUFFIXES.some(suffix => hostname.endsWith(suffix))) {
		response.setHeader('X-Robots-Tag', 'noindex, nofollow');
	}

	next();
});

// andrewboyton.co.uk is parked on this website. Send every request on it
// (pages, robots.txt, sitemap.xml, images) to the same address on the main
// domain with a permanent redirect, so it never serves a duplicate site.
// Only the path and query are taken from the request; the destination host
// is fixed, so the redirect can't be pointed at another site.
const REDIRECT_TO_MAIN_HOSTS = new Set(['andrewboyton.co.uk', 'www.andrewboyton.co.uk']);

app.use((request, response, next) => {
	const hostname = (request.hostname || '').toLowerCase();

	if (!REDIRECT_TO_MAIN_HOSTS.has(hostname)) {
		next();

		return;
	}

	const path = `/${(request.originalUrl || '/').replace(/^\/+/, '')}`;
	response.redirect(301, `https://andrewboyton.com${path}`);
});
app.use((request, response, next) => {
	if (URL.canParse(request.url, REQUEST_URL_BASE)) {
		next();

		return;
	}

	response.status(400).end();
});

let activeServerApp: ServerApp | undefined;

const isRealtimeUpgrade = (request: IncomingMessage): boolean => {
	try {
		return new URL(request.url ?? '/', REQUEST_URL_BASE).pathname === REALTIME_PATH
			&& !VITE_HMR_PROTOCOLS.has(request.headers['sec-websocket-protocol']?.toString() ?? '');
	} catch {
		return false;
	}
};

const logSocketError = (error: unknown) => {
	console.warn('[server] upgrade socket error', error);
};

// The realtime server lives in the module graph under `server/app.ts`, so a new
// module instance means that code changed: the old one's sockets close and the
// clients reconnect into the new one.
const activateServerApp = (serverApp: ServerApp): ServerApp => {
	if (activeServerApp && activeServerApp !== serverApp) {
		activeServerApp.realtime.close({ reason: 'code changed' });
	}

	activeServerApp = serverApp;

	return serverApp;
};

const escapeHtml = (text: string): string => text
	.replaceAll('&', '&amp;')
	.replaceAll('<', '&lt;')
	.replaceAll('>', '&gt;');

// A module that fails to load (a missing import, a syntax error) stops React Router before it
// renders a document, so none of the preview scripts that report errors to the builder run.
// Development only: shows the server error and its stack instead of a blank page.
const sendServerAppErrorPage: ErrorRequestHandler = (error, request, response, next) => {
	if (response.headersSent || !request.accepts('html')) {
		next(error);

		return;
	}

	console.error(`[server] request failed: ${request.method} ${request.path}`, error);

	const detail = error instanceof Error ? error.stack ?? error.message : String(error);

	response.status(500).type('html').send(
		`<!doctype html><html><head><meta charset="utf-8"><title>Server error</title></head><body>`
		+ `<pre>${escapeHtml(detail)}</pre>`
		+ `</body></html>`,
	);
};

const loadDevelopmentServerApp = async (vite: ViteDevServer): Promise<ServerApp> => {
	const serverApp = await vite.ssrLoadModule(serverAppEntry) as ServerApp;

	return activateServerApp(serverApp);
};

// Vite's bundler (rolldown, on mimalloc) keeps the memory it bundled with for the life of its process.
const prebundleDependencies = async () => {
	process.env.MIMALLOC_PURGE_DELAY ??= '0';

	const child = spawn(process.execPath, [...process.execArgv, prebundleEntry], {
		// The child exits when this channel closes, so it never outlives this process.
		stdio: ['inherit', 'inherit', 'inherit', 'ipc'],
		signal: AbortSignal.timeout(PREBUNDLE_TIMEOUT_MS),
	});

	try {
		const [code, signal] = await once(child, 'exit');

		if (code !== 0) {
			console.warn(`[server] pre-bundling dependencies ${signal ? `was killed by ${signal}` : `exited with code ${code}`}; the dev server bundles them itself`);
		}
	} catch (error) {
		console.warn('[server] pre-bundling dependencies failed; the dev server bundles them itself', error);
	}
};

const listen = () => {
	httpServer.listen(port, host, () => {
		console.log(`[server] ${isDevelopment ? 'development' : 'production'} server listening on http://localhost:${port}`);
	});
};

const serveDevelopment = async () => {
	let markViteAttached = () => {};
	const viteAttached = new Promise<void>((resolve) => {
		markViteAttached = resolve;
	});

	// The port opens before pre-bundling, which can take up to a minute on an empty cache: while the
	// port is closed, requests would fail. Requests wait here for Vite instead.
	app.use((_request, _response, next) => {
		viteAttached.then(() => next());
	});
	listen();

	await prebundleDependencies();

	const { createServer: createViteServer } = await import('vite');
	const vite = await createViteServer({
		root: appDirectory,
		// Vite's HMR socket shares this server; it only claims upgrades that carry its own subprotocol.
		server: { middlewareMode: true, ws: { server: httpServer } },
	});

	// A change under server/app.ts (the realtime handler included) is picked up here, so clients on
	// the old code reconnect right away instead of on the next request. Vite invalidates its module
	// graph after it emits the watcher event, hence the delay.
	let reloadTimer: ReturnType<typeof setTimeout> | undefined;
	vite.watcher.on('all', () => {
		clearTimeout(reloadTimer);
		reloadTimer = setTimeout(() => {
			loadDevelopmentServerApp(vite).catch((error) => {
				if (error instanceof Error) {
					vite.ssrFixStacktrace(error);
				}

				console.error('[server] reloading server/app.ts failed', error);
			});
		}, SERVER_APP_RELOAD_DELAY_MS);
	});

	app.use(vite.middlewares);
	app.use(async (request, response, next) => {
		try {
			const serverApp = await loadDevelopmentServerApp(vite);

			await serverApp.app(request, response, next);
		} catch (error) {
			if (error instanceof Error) {
				vite.ssrFixStacktrace(error);
			}

			next(error);
		}
	});
	app.use(sendServerAppErrorPage);

	httpServer.on('upgrade', async (request: IncomingMessage, socket: Duplex, head: Buffer) => {
		// Vite's HMR socket shares this server and must survive a broken server/app.ts.
		if (!isRealtimeUpgrade(request)) {
			return;
		}

		try {
			const serverApp = await loadDevelopmentServerApp(vite);

			serverApp.realtime.handleUpgrade({ request, socket, head });
		} catch (error) {
			console.error('[server] realtime upgrade failed', error);
			socket.destroy();
		}
	});

	markViteAttached();

	return () => vite.close();
};

const serveProduction = async () => {
	const clientDirectory = path.join(buildDirectory, 'client');
	const serverApp = activateServerApp(
		await import(pathToFileURL(path.join(buildDirectory, 'server/index.js')).href) as ServerApp,
	);

	app.use('/assets', express.static(path.join(clientDirectory, 'assets'), { immutable: true, maxAge: '1y' }));
	// Images and fonts in public/ keep their file names, so they get a week rather than
	// a year: long enough for repeat visits, short enough that a replaced photo shows
	// within days. Everything else there (sitemap, robots.txt, the IndexNow key) stays at
	// one hour.
	const LONG_CACHE = /\.(?:webp|avif|png|jpe?g|gif|svg|ico|woff2?)$/i;
	app.use(express.static(clientDirectory, {
		maxAge: '1h',
		setHeaders: (response, filePath) => {
			if (LONG_CACHE.test(filePath)) response.setHeader('Cache-Control', 'public, max-age=604800');
		},
	}));
	app.use(morgan('tiny'));
	app.use(serverApp.app);

	httpServer.on('upgrade', (request: IncomingMessage, socket: Duplex, head: Buffer) => {
		try {
			if (!serverApp.realtime.handleUpgrade({ request, socket, head })) {
				socket.on('error', logSocketError);
				socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
			}
		} catch (error) {
			console.error('[server] realtime upgrade failed', error);
			socket.destroy();
		}
	});

	listen();

	return async () => {};
};

// No top-level await: some hosts (Hostinger's LiteSpeed Node runner) load this
// file with require(), which cannot load a module that awaits at the top level.
let closeDependencies: () => Promise<void> = async () => {};

const start = async () => {
	closeDependencies = isDevelopment ? await serveDevelopment() : await serveProduction();
};

start().catch((error) => {
	console.error('[server] failed to start', error);
	process.exit(1);
});

const shutdown = async () => {
	activeServerApp?.realtime.close({ reason: 'server stopping' });
	httpServer.close();
	httpServer.closeAllConnections();
	await closeDependencies();
};

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
	process.once(signal, () => {
		shutdown().catch(console.error);
	});
}
