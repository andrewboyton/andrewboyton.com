import type { Route } from './+types/insights';
import { seo } from '@/lib/seo';
import { getPublishedPosts, sectionFrom } from '@/lib/blog.server';
import { BUILT_IN_ARTICLES } from '@/config/blog';
import { issuesFrom } from '@/lib/issues';
import InsightsPage from '@/components/InsightsPage';

/** Sheet posts have a topic but no section yet: map the topic to a magazine section. */
const SECTION_FOR_TOPIC: Record<string, string> = {
	Couples: 'Relationships',
	'The R-Model': 'Relational Intelligence',
	'Couples and families': 'Relationships',
	'Trauma and family': 'Emotional Wellbeing',
	'Getting started': 'Therapy',
	'How therapy works': 'Therapy',
};

export async function loader({ request }: Route.LoaderArgs) {
	const fromSheet = (await getPublishedPosts()).map(({ docId, preview, ...listing }) => ({
		...listing,
		section: listing.section || SECTION_FOR_TOPIC[listing.topic] || 'Therapy',
	}));
	const posts = [...fromSheet, ...BUILT_IN_ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

	const params = new URL(request.url).searchParams;
	const wanted = params.get('section');
	const section = wanted ? sectionFrom(wanted) || null : null;

	const issues = issuesFrom(posts);
	const issueId = issues.find(i => i.id === params.get('issue') && (!i.upcoming || i.letter.length > 0))?.id ?? null;

	return { posts, section: issueId ? null : section, issues, issueId };
}

const SITE_URL = 'https://andrewboyton.com';
const absolute = (src: string) => (src.startsWith('/') ? `${SITE_URL}${src}` : src);

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	const posts = loaderData?.posts ?? [];
	const lead = posts.find(p => p.cover) ?? posts.find(p => p.image);
	return seo({ matches, location }, {
		title: 'Blog: Therapy & Relationships | Andrew Boyton',
		description:
			'Articles by Andrew Boyton, counsellor and psychotherapist in Leamington Spa: how therapy works, relationships, couples and taking the first step.',
		...(lead?.image ? { image: lead.image } : {}),
		// The publication and its stories, so search engines and AI assistants can read the list without the page design.
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Blog',
				name: 'Insights',
				description: 'An intelligent perspective on the complexities of being human: relationships, wellbeing, work and life.',
				url: `${SITE_URL}/insights`,
				inLanguage: 'en-GB',
				author: { '@type': 'Person', name: 'Andrew Boyton', url: `${SITE_URL}/about`, jobTitle: 'Counsellor and Psychotherapist' },
				blogPost: posts.map(p => ({
					'@type': 'BlogPosting',
					headline: p.title,
					url: `${SITE_URL}${p.to}`,
					...(p.date ? { datePublished: p.date } : {}),
					...(p.image ? { image: absolute(p.image) } : {}),
					...(p.section ? { articleSection: p.section } : {}),
				})),
			},
		],
	});
}

export default function Insights({ loaderData }: Route.ComponentProps) {
	return <InsightsPage posts={loaderData.posts} section={loaderData.section} issues={loaderData.issues} issueId={loaderData.issueId} />;
}
