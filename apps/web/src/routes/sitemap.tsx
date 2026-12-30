import type { Route } from './+types/sitemap';
import { seo } from '@/lib/seo';
import { getPublishedPosts } from '@/lib/blog.server';
import { BUILT_IN_ARTICLES } from '@/config/blog';
import SitemapPage from '@/components/SitemapPage';

/** Every published article, newest first, so the index stays complete as posts are added. */
export async function loader() {
	const articles = [...(await getPublishedPosts()), ...BUILT_IN_ARTICLES]
		.sort((a, b) => b.date.localeCompare(a.date))
		.map(({ to, title }) => ({ to, title }));

	return { articles };
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Sitemap | Andrew Boyton, Leamington Spa',
		description:
			'A complete index of every page on the Andrew Boyton counselling and psychotherapy website, including services, specialisms, modalities and insights.',
	});
}

export default function Sitemap({ loaderData }: Route.ComponentProps) {
	return <SitemapPage articles={loaderData.articles} />;
}
