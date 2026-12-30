/** Structured-data helpers shared by the ordinary (non-article) pages. */
import { SITE } from '@/config/site';

/** The practice, as defined on the home page. Refer to it by @id rather than repeating it. */
export const PRACTICE = { '@id': `${SITE.url}/#business` } as const;

export const breadcrumbs = (...trail: Array<{ name: string; path: string }>) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: [{ name: 'Home', path: '/' }, ...trail].map(({ name, path }, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name,
		item: `${SITE.url}${path}`,
	})),
});
