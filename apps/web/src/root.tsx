import { useEffect } from 'react';
import {
	data,
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	redirect,
	Scripts,
	ScrollRestoration,
} from 'react-router';
import type { Route } from './+types/root';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/source-serif-4/latin-400.css';
import '@fontsource/source-serif-4/latin-400-italic.css';
import '@fontsource/source-serif-4/latin-600.css';
import stylesheet from '@/index.css?url';
import SiteLayout from '@/components/Layout';
import CookieBanner from '@/components/CookieBanner';
import { initConsentSync } from '@/lib/consentSync';

const GA_MEASUREMENT_ID = 'G-3JM49S83WR';
const ADS_MEASUREMENT_ID = 'AW-18483136453';

/** Google Consent Mode v2 default-denied state + gtag config, run before gtag.js loads. */
const consentBootstrap = `
	window.dataLayer = window.dataLayer || [];
	function gtag(){dataLayer.push(arguments);}
	gtag('js', new Date());
	gtag('consent', 'default', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: 'denied',
		functionality_storage: 'denied',
		security_storage: 'granted',
		wait_for_update: 500
	});
	gtag('config', '${GA_MEASUREMENT_ID}');
	gtag('config', '${ADS_MEASUREMENT_ID}');
`;

/**
 * Publishes the site's public origin, which `seo()` reads to build canonical and
 * `og:url` tags, and advertises the sitemap to crawlers that read response
 * headers rather than HTML.
 */
const CANONICAL_ORIGIN = 'https://andrewboyton.com';
const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);

/**
 * Publishes the site's canonical origin (`https://andrewboyton.com`) for `seo()`
 * to build canonical and `og:url` tags, and advertises the sitemap to crawlers.
 *
 * Also enforces two 301 redirects at the server before any page renders:
 *  - `www.andrewboyton.com` → `https://andrewboyton.com` (same path), so the
 *    www host never serves a duplicate site.
 *  - any path with a trailing slash (except `/`) → the same path without it.
 */
export function loader({ request }: Route.LoaderArgs) {
	const url = new URL(request.url);
	const isLocal = LOCAL_HOSTNAMES.has(url.hostname);
	const isWWW = url.host === 'www.andrewboyton.com';
	const hasTrailingSlash = url.pathname.length > 1 && url.pathname.endsWith('/');

	if (isWWW) {
		const pathname = hasTrailingSlash ? url.pathname.replace(/\/$/, '') : url.pathname;
		return redirect(`${CANONICAL_ORIGIN}${pathname}${url.search}`, { status: 301 });
	}

	if (hasTrailingSlash) {
		// A path-only Location keeps the visitor on the host they used (the
		// live domain, or the test site when testing). Browsers and crawlers
		// resolve it against the current address.
		// Leading slashes are collapsed so "//other-site.com/" can't become a
		// redirect to another site.
		const path = `/${url.pathname.replace(/^\/+/, '').replace(/\/+$/, '')}`;

		return redirect(`${path}${url.search}`, { status: 301 });
	}

	const origin = isLocal ? `http://${url.host}` : CANONICAL_ORIGIN;

	return data(
		{ origin },
		{ headers: { Link: `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"` } },
	);
}

export function headers({ loaderHeaders }: Route.HeadersArgs) {
	return loaderHeaders;
}

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en-GB" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				{/* Google Analytics + Ads (gtag.js) with Consent Mode v2 default-denied. */}
				<script
					dangerouslySetInnerHTML={{ __html: consentBootstrap }}
				/>
				<script
					async
					src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
				/>
				<link rel="stylesheet" href={stylesheet} />
				<link rel="icon" href="/favicon.ico" sizes="any" />
				<link rel="icon" href="/favicon.png" type="image/png" sizes="32x32" />
				<Meta />
				<Links />
			</head>
			<body suppressHydrationWarning>
				<div id="root">{children}</div>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	useEffect(() => {
		initConsentSync();
	}, []);

	// Site-wide phone/email/WhatsApp click tracking. Fires gtag events for
	// tel:, mailto: and wa.me links. Capture phase so it runs before the browser navigates.
	useEffect(() => {
		const handleClick = (event: MouseEvent) => {
			const anchor = (event.target as HTMLElement | null)?.closest?.('a');
			if (!anchor) return;
			const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
			if (typeof gtag !== 'function') return;
			const href = anchor.getAttribute('href') ?? '';
			if (href.startsWith('tel:')) {
				gtag('event', 'phone_click', { page_path: window.location.pathname });
			} else if (href.startsWith('mailto:')) {
				gtag('event', 'email_click', { page_path: window.location.pathname });
			} else if (href.startsWith('https://wa.me/')) {
				gtag('event', 'whatsapp_click', { page_path: window.location.pathname });
			}
		};
		document.addEventListener('click', handleClick, true);
		return () => document.removeEventListener('click', handleClick, true);
	}, []);

	return (
		<>
			<SiteLayout>
				<Outlet />
			</SiteLayout>
			<CookieBanner />
		</>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const isClientErrorResponse = isRouteErrorResponse(error) && error.status < 500;

	if (import.meta.env.DEV && !isClientErrorResponse) {
		return null;
	}

	let message = 'Oops!';
	let details = 'An unexpected error occurred.';

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? '404' : 'Error';
		details = error.status === 404 ? 'The requested page could not be found.' : error.statusText || details;
	}

	return (
		<main>
			<h1>{message}</h1>
			<p>{details}</p>
		</main>
	);
}
