import type { Route } from './+types/sitemap.xml';
import { siteOrigin } from '@/lib/site-origin.server';
import { SPECIALISMS } from '@/data';
import { getPublishedPosts } from '@/lib/blog.server';
import { getBookPage } from '@/lib/books.server';
import { BOOK_PAGE_PATH } from '@/config/books';

type SitemapEntry = {
	path: string;
	lastmod?: string;
};

const STATIC_PATHS = [
	'/',
	'/services',
	'/counselling',
	'/psychotherapy',
	'/leamington-spa-counselling',
	'/online-therapy',
	'/insights',
	'/insights/is-therapy-working',
	'/insights/is-therapy-worth-the-investment',
	'/insights/touch-boundaries-and-contracts',
	'/insights/key-things-to-include-when-disclosing-infidelity',
	'/insights/walking-on-eggshells-in-a-relationship',
	'/insights/the-most-complex-thing-two-people-ever-build',
	'/insights/emotional-contagion-relationships-leamington-spa',
	'/about',
	'/faq',
	'/modalities',
	'/individual-therapy',
	'/walk-and-talk-therapy',
	'/group-therapy',
	'/couples-counselling',
	'/mental-health-mot',
	'/contact',
	'/approach',
	'/recommended-books',
	'/from-dating-to-relating',
	'/fees',
	'/testimonials',
	'/associates',
	'/associates/kasia-hayward',
	'/media',
	'/packages',
	'/privacy',
	'/sitemap',
];

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function toLoc(origin: string, path: string): string {
	return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

function serializeSitemap(origin: string, entries: SitemapEntry[]): string {
	const urls = entries
		.map(entry => {
			const loc = escapeXml(toLoc(origin, entry.path));
			const lastmod = entry.lastmod
				? `\n\t\t<lastmod>${escapeXml(entry.lastmod)}</lastmod>`
				: '';

			return `\t<url>\n\t\t<loc>${loc}</loc>${lastmod}\n\t</url>`;
		})
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * Public dynamic URLs (blog posts, PDPs, articles).
 * Return `{ path, lastmod }` in the same change that adds a collection.
 * Return `[]` only while the site has no public records; clear those URLs
 * again in the same change that removes the collection.
 */
async function getDynamicEntries(): Promise<SitemapEntry[]> {
	const posts = await getPublishedPosts();
	const book = await getBookPage();

	return [
		...SPECIALISMS.map((s) => ({ path: `/specialisms/${s.slug}` })),
		...(book?.page === 'yes' ? [{ path: BOOK_PAGE_PATH }] : []),
		...posts.map(post => ({ path: post.to, ...(post.date ? { lastmod: post.date } : {}) })),
	];
}

export async function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	const entries: SitemapEntry[] = [
		...STATIC_PATHS.map(path => ({ path })),
		...(await getDynamicEntries()),
	];

	return new Response(serializeSitemap(origin, entries), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
