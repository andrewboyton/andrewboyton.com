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

/** Insights sections, in the order they appear on /insights. */
export const INSIGHTS_SECTIONS = ['Relationships', 'Relational Intelligence', 'Therapy', 'Emotional Wellbeing', 'Work Life', 'Personal Growth', 'Life Transitions'];

/** Earlier section names, still used in the Sheet and in old links. */
export const RENAMED_SECTIONS: Record<string, string> = { 'work and performance': 'Work Life', psychology: 'Therapy' };

export const INSIGHTS_OPENINGS = ['cinematic', 'intellectual', 'reflective', 'immersive'] as const;
export type InsightsOpening = (typeof INSIGHTS_OPENINGS)[number];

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
	/** Magazine section on /insights (style guide section 12). */
	section?: string;
	/** Editorial series, e.g. Relationship Notes. */
	series?: string;
	/** Article opening (brief v2): cinematic, intellectual or reflective. */
	opening?: InsightsOpening;
	/** Tall 4:5 crop for phones: a base path (adds -480w/-800w.webp) or a full image address. */
	portrait?: string;
	/** Reading time in minutes. */
	minutes?: number;
	/** Sheet "Cover" = Yes: this story leads the Insights front page. */
	cover?: boolean;
};

export type BlogPostMeta = BlogListing & {
	docId: string;
	/** Preview posts are reachable by address but hidden from Google and the list. */
	preview: boolean;
	/** Optional Sheet "SEO title": the title Google shows, kept under ~60 characters. */
	seoTitle?: string;
	/** Optional Sheet "Meta description": what Google shows under the title; falls back to Summary. */
	metaDescription?: string;
};

/**
 * Articles built into the site as their own pages. Their addresses are
 * reserved, so a Sheet row can't replace them by accident.
 */
export const BUILT_IN_ARTICLES: BlogListing[] = [
	{
		slug: 'the-most-complex-thing-two-people-ever-build',
		section: 'Relationships',
		series: 'Modern Relationships',
		minutes: 9,
		to: '/insights/the-most-complex-thing-two-people-ever-build',
		title: 'The most complex thing two people ever build',
		summary: 'Why love is harder than it looks, why that isn’t your fault, and how understanding what you build together can help.',
		date: '2026-12-12',
		topic: 'Couples',
		image: '/the-most-complex-thing-two-people-ever-build-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a woman sitting on the arm of a sofa in a quiet living room while her partner stands in the doorway behind her, his back turned.',
	},
	{
		slug: 'emotional-contagion-relationships-leamington-spa',
		section: 'Therapy',
		series: 'The Emotional Landscape',
		minutes: 8,
		to: '/insights/emotional-contagion-relationships-leamington-spa',
		title: 'Emotional contagion: are you carrying someone else’s mood?',
		summary: 'How moods travel through couples and families, a three-question self-check, and how to put down the moods that aren’t yours.',
		date: '2026-12-04',
		topic: 'Couples and families',
		image: '/emotional-contagion-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a man in a coat and rucksack arriving home, seen from behind, as his partner stands at the kitchen counter holding a mug.',
	},
	{
		slug: 'walking-on-eggshells-in-a-relationship',
		section: 'Relationships',
		series: 'Relationship Notes',
		minutes: 10,
		to: '/insights/walking-on-eggshells-in-a-relationship',
		title: 'Walking on eggshells in a relationship',
		summary: 'When keeping the peace means losing yourself: why it happens, how it affects you, and how individual or couples therapy can help.',
		date: '2026-12-02',
		topic: 'Couples',
		image: '/walking-on-eggshells-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a woman on a sofa glancing towards the doorway, where her partner leans against the frame and looks away.',
	},
	{
		slug: 'key-things-to-include-when-disclosing-infidelity',
		section: 'Relationships',
		series: 'Relationship Notes',
		minutes: 7,
		to: '/insights/key-things-to-include-when-disclosing-infidelity',
		title: 'Disclosing an affair: what to include',
		summary: "A counsellor's guide to preparing an honest, complete disclosure, and what tends to help afterwards.",
		date: '2026-11-19',
		topic: 'Couples',
		image: '/disclosing-an-affair-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a couple at a kitchen table in lamplight, seen from behind, their hands close together on the wood.',
	},
	{
		slug: 'is-therapy-worth-the-investment',
		section: 'Therapy',
		series: 'From the Therapy Space',
		minutes: 5,
		to: '/insights/is-therapy-worth-the-investment',
		title: 'Is therapy worth the investment?',
		summary: 'An honest look at the evidence, the value and the cost of counselling and psychotherapy.',
		date: '2026-11-05',
		topic: 'Getting started',
		image: '/is-therapy-worth-it-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a man in an armchair by a window, a notebook open on his knee, looking out.',
	},
	{
		slug: 'touch-boundaries-and-contracts',
		section: 'Therapy',
		series: 'From the Therapy Space',
		minutes: 14,
		to: '/insights/touch-boundaries-and-contracts',
		title: 'Touch, boundaries and contracts in therapy',
		summary: 'How touch, handshakes and boundaries are agreed in counselling, and why every form of contact is contracted.',
		date: '2026-11-05',
		topic: 'How therapy works',
		image: '/touch-boundaries-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a therapy space: a therapist, seen from behind, sits in an armchair facing a client across the room by the window.',
	},
	{
		slug: 'is-therapy-working',
		section: 'Personal Growth',
		series: 'From the Therapy Space',
		minutes: 7,
		to: '/insights/is-therapy-working',
		title: 'Is my therapy working?',
		summary: 'Why progress is so hard to see from the inside, the small signs that change is happening, and what to do if it isn’t.',
		date: '2026-12-23',
		topic: 'How therapy works',
		image: '/is-therapy-working-bw-hero-800w.webp',
		imageAlt: 'Black-and-white photograph of a woman in a dark coat, seen from behind, pausing in a doorway with her keys in her hand.',
	},
];

export const RESERVED_SLUGS = new Set(BUILT_IN_ARTICLES.map(a => a.slug));
