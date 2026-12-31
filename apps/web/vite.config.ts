import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.resolve(__dirname, '../..');

export default defineConfig({
	server: {
		port: 3000,
		host: '::',
		hmr: { overlay: false },
		fs: {
			strict: true,
			allow: [__dirname, path.join(monorepoRoot, 'node_modules')],
			// Setting deny replaces Vite's defaults, so they are repeated before the server-only patterns.
			deny: [
				'.env',
				'.env.*',
				'*.{crt,pem,key,p12,pfx,cer,der}',
				'.npmrc',
				'.yarnrc.yml',
				'**/.git/**',
				'**/*.server.*',
				'**/.server/**',
			],
		},
	},
	preview: {
		port: 3000,
		host: '::',
	},
	// server.ts imports the server build for its Express app and realtime server, so that module is the SSR entry.
	environments: {
		// Every Lucide icon used on the site goes into one small "icons" file, instead of
		// one file per icon (about 35 extra requests per visit before this).
		client: {
			build: {
				rolldownOptions: {
					output: {
						advancedChunks: {
							groups: [{ name: 'icons', test: /[\\/]node_modules[\\/]lucide-react[\\/]/ }],
						},
					},
				},
			},
		},
		ssr: {
			build: {
				rollupOptions: {
					input: 'server/app.ts',
				},
			},
		},
	},
	// A package first bundled mid-session runs with a second copy of React until the reload ("Invalid hook call", "removeChild").
	optimizeDeps: {
		entries: ['src/components/**/*.{jsx,tsx}'],
	},
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
		extensions: ['.mjs', '.mts', '.ts', '.tsx', '.js', '.jsx', '.json'],
	},
	plugins: [reactRouter()],
});
