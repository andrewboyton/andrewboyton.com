import type { Route } from './+types/llms.txt';
import { siteOrigin } from '@/lib/site-origin.server';
import { getPublishedPosts } from '@/lib/blog.server';
import { BUILT_IN_ARTICLES } from '@/config/blog';

/**
 * /llms.txt (llmstxt.org): a plain Markdown guide for AI assistants, so they can
 * find the main pages and every Insights article without parsing the design.
 * Built from the same Sheet and article list as /insights, so it never drifts.
 */
const PAGES: [string, string, string][] = [
	['/about', 'About Andrew Boyton', 'Counsellor and psychotherapist in Leamington Spa; Individual Member of BACP; in practice since 2005.'],
	['/services', 'Services', 'Individual therapy and couples counselling, face to face in Leamington Spa and online.'],
	['/individual-therapy', 'Individual therapy', 'One-to-one counselling and psychotherapy.'],
	['/couples-counselling', 'Couples counselling', 'Counselling for couples.'],
	['/walk-and-talk-therapy', 'Walk and talk therapy', 'Counselling outdoors in Leamington Spa.'],
	['/fees', 'Fees', 'Session fees and how to book.'],
	['/testimonials', 'Testimonials', 'Reviews people have left for Andrew on Google, in their own words.'],
	['/contact', 'Contact', 'The first step is a free 15-minute call, then a free 30-minute session, with no obligation to continue.'],
	['/faq', 'FAQs', 'Common questions about counselling and getting started.'],
];

export async function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	const fromSheet = (await getPublishedPosts()).map(({ docId, preview, ...listing }) => listing);
	const posts = [...fromSheet, ...BUILT_IN_ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

	const lines = [
		'# Andrew Boyton, counselling and psychotherapy',
		'',
		'> Andrew Boyton is a counsellor and psychotherapist in Leamington Spa, UK, working with individuals and couples face to face and online. Insights is his publication on relationships, wellbeing, work and life.',
		'',
		'## Main pages',
		...PAGES.map(([path, name, about]) => `- [${name}](${origin}${path}): ${about}`),
		'',
		'## Insights articles',
		`- [Insights](${origin}/insights): the full list of articles, newest first.`,
		...posts.map(p => `- [${p.title}](${origin}${p.to})${p.summary ? `: ${p.summary}` : ''}`),
		'',
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
	});
}
