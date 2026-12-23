import type { Route } from './+types/insights';
import { seo } from '@/lib/seo';
import { getPublishedPosts } from '@/lib/blog.server';
import { BUILT_IN_ARTICLES } from '@/config/blog';
import InsightsPage, { SECTIONS } from '@/components/InsightsPage';

/** Sheet posts have a topic but no section yet: map the topic to a magazine section. */
const SECTION_FOR_TOPIC: Record<string, string> = {
	Couples: 'Relationships',
	'Couples and families': 'Relationships',
	'Trauma and family': 'Emotional Wellbeing',
	'Getting started': 'Psychology',
	'How therapy works': 'Psychology',
};

export async function loader({ request }: Route.LoaderArgs) {
	const fromSheet = (await getPublishedPosts()).map(({ docId, preview, ...listing }) => ({
		...listing,
		section: listing.section || SECTION_FOR_TOPIC[listing.topic] || 'Psychology',
	}));
	const posts = [...fromSheet, ...BUILT_IN_ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

	const wanted = new URL(request.url).searchParams.get('section');
	const section = wanted && SECTIONS.includes(wanted) ? wanted : null;

	return { posts, section };
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Blog: Therapy & Relationships | Andrew Boyton',
		description:
			'Articles by Andrew Boyton, counsellor and psychotherapist in Leamington Spa: how therapy works, relationships, couples and taking the first step.',
	});
}

export default function Insights({ loaderData }: Route.ComponentProps) {
	return <InsightsPage posts={loaderData.posts} section={loaderData.section} />;
}
