/**
 * The blog: articles written as Google Docs and listed in a Google Sheet
 * ("Blog posts - andrewboyton.com", tab "Posts"), plus the articles that are
 * built into the site. Both appear on /insights, which the menu calls "Blog".
 *
 * Sheet columns (by heading): Show (Yes / Preview / No), Date, Title,
 * Web address, Summary, Google Doc link, Topic, Image URL, Image description.
 * The Sheet and the "Blog - andrewboyton.com" Drive folder must be shared as
 * "Anyone with the link can view" for the site to read them.
 */
export const BLOG_SHEET_ID = '1xgXD9lvlSOZEp88nnVaehWSGgUqb-wu-Pxy3nlirx64';
export const BLOG_SHEET_TAB = 'Posts';

/** How long a fetched index or post is reused before asking Google again. */
export const BLOG_REFRESH_SECONDS = 300;

/** The blog's base path. Posts live at /insights/<web address>. */
export const BLOG_PATH = '/insights';

export type BlogListing = {
	slug: string;
	to: string;
	title: string;
	summary: string;
	/** ISO date (YYYY-MM-DD), or empty when unknown. */
	date: string;
	topic: string;
	image: string;
	imageAlt: string;
};

export type BlogPostMeta = BlogListing & {
	docId: string;
	/** Preview posts are reachable by address but hidden from Google and the list. */
	preview: boolean;
};

/**
 * Articles built into the site as their own pages. Their addresses are
 * reserved, so a Sheet row can't replace them by accident.
 */
export const BUILT_IN_ARTICLES: BlogListing[] = [
	{
		slug: 'the-most-complex-thing-two-people-ever-build',
		to: '/insights/the-most-complex-thing-two-people-ever-build',
		title: 'The most complex thing two people ever build',
		summary: 'Why love is harder than it looks, why that isn’t your fault, and how understanding what you build together can help.',
		date: '2026-12-12',
		topic: 'Couples',
		image: '/the-most-complex-thing-two-people-ever-build-hero-800w.webp',
		imageAlt: 'A family of six sit around a kitchen table for Sunday lunch, some talking, some listening.',
	},
	{
		slug: 'emotional-contagion-relationships-leamington-spa',
		to: '/insights/emotional-contagion-relationships-leamington-spa',
		title: 'Emotional contagion: are you carrying someone else’s mood?',
		summary: 'How moods travel through couples and families, a three-question self-check, and how to put down the moods that aren’t yours.',
		date: '2026-12-04',
		topic: 'Couples and families',
		image: '/emotional-contagion-hero-800w.webp',
		imageAlt: 'A man in a coat and rucksack walks into a kitchen where his partner leans on the counter looking tired.',
	},
	{
		slug: 'walking-on-eggshells-in-a-relationship',
		to: '/insights/walking-on-eggshells-in-a-relationship',
		title: 'Walking on eggshells in a relationship',
		summary: 'When keeping the peace means losing yourself: why it happens, how it affects you, and how individual or couples therapy can help.',
		date: '2026-12-02',
		topic: 'Couples',
		image: '/walking-on-eggshells-hero-800w.webp',
		imageAlt: 'A woman on a sofa looks away towards the window while her partner sits quietly behind her.',
	},
	{
		slug: 'key-things-to-include-when-disclosing-infidelity',
		to: '/insights/key-things-to-include-when-disclosing-infidelity',
		title: 'Disclosing an affair: what to include',
		summary: "A counsellor's guide to preparing an honest, complete disclosure, and what tends to help afterwards.",
		date: '',
		topic: 'Couples',
		image: '/disclosing-an-affair-hero-800w.webp',
		imageAlt: 'A couple sit across a kitchen table in the evening, one speaking quietly while the other listens.',
	},
	{
		slug: 'is-therapy-worth-the-investment',
		to: '/insights/is-therapy-worth-the-investment',
		title: 'Is therapy worth the investment?',
		summary: 'An honest look at the evidence, the value and the cost of counselling and psychotherapy.',
		date: '2026-11-05',
		topic: 'Getting started',
		image: '/is-therapy-worth-it-hero-800w.webp',
		imageAlt: 'An open notebook, a pen and a cup of tea on a wooden kitchen table.',
	},
	{
		slug: 'touch-boundaries-and-contracts',
		to: '/insights/touch-boundaries-and-contracts',
		title: 'Touch, boundaries and contracts in therapy',
		summary: 'How touch, handshakes and boundaries are agreed in counselling, and why every form of contact is contracted.',
		date: '2026-11-05',
		topic: 'How therapy works',
		image: '/touch-boundaries-hero-800w.webp',
		imageAlt: 'Two armchairs face each other at a comfortable distance in a calm counselling room.',
	},
	{
		slug: 'is-therapy-working',
		to: '/insights/is-therapy-working',
		title: 'Is my therapy working?',
		summary: 'Why progress is so hard to see from the inside, the small signs that change is happening, and what to do if it isn’t.',
		date: '2026-12-23',
		topic: 'How therapy works',
		image: '/is-therapy-working-2026-hero-800w.webp',
		imageAlt: 'A woman in a wool coat walks along a Regency street in Leamington Spa towards her car, looking thoughtfully down the road.',
	},
];

export const RESERVED_SLUGS = new Set(BUILT_IN_ARTICLES.map(a => a.slug));
