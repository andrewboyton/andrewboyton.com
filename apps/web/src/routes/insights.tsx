import type { Route } from './+types/insights';
import { seo } from '@/lib/seo';
import { getPublishedPosts } from '@/lib/blog.server';
import { BUILT_IN_ARTICLES } from '@/config/blog';
import InsightsPage from '@/components/InsightsPage';

export async function loader() {
	const fromSheet = (await getPublishedPosts()).map(({ docId, preview, ...listing }) => listing);
	const posts = [...fromSheet, ...BUILT_IN_ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

	return { posts };
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Blog: Therapy & Relationships | Andrew Boyton',
		description:
			'Articles by Andrew Boyton, counsellor and psychotherapist in Leamington Spa: how therapy works, relationships, couples and taking the first step.',
	});
}

export default function Insights({ loaderData }: Route.ComponentProps) {
	return <InsightsPage posts={loaderData.posts} />;
}
