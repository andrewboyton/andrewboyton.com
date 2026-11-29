import type { Route } from './+types/not-found';
import NotFoundPage from '@/components/NotFoundPage';

/**
 * Real HTTP 404. Throwing a `Response` with status 404 from the loader makes
 * React Router return a 404 status code (not a soft-404 200), then render this
 * route's `ErrorBoundary`. The `meta` export adds `robots: noindex` and emits
 * no canonical link, so the page is not indexed and does not self-reference.
 */
export function loader() {
	throw new Response(null, { status: 404 });
}

export function meta(_: Route.MetaArgs) {
	return [
		{ title: 'Page not found | Andrew Boyton' },
		{
			name: 'description',
			content:
				"Sorry, this page doesn't exist or has moved. Find your way back to counselling and psychotherapy with Andrew Boyton.",
		},
		{ name: 'robots', content: 'noindex' },
	];
}

export function ErrorBoundary() {
	return <NotFoundPage />;
}

export default function NotFound() {
	return <NotFoundPage />;
}
