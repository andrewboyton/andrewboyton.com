import React from 'react';
import { Link } from 'react-router';
import JsonLd from '@/components/JsonLd';
import Img from '@/components/Img';
import { INSIGHTS_SECTIONS } from '@/config/blog';

/**
 * Insights as a publication (style guide section 12, 23 Dec 2026): a masthead
 * with its own positioning, magazine sections, a cover story, a varied grid,
 * editorial series and hand-picked reading. Styles: .ins-* in index.css.
 */

const SITE_URL = 'https://andrewboyton.com';

/** The magazine's sections, in the order readers see them. */
export const SECTIONS = INSIGHTS_SECTIONS;

/**
 * The cover story: chosen by hand, not by date. A Sheet row with Cover = Yes
 * wins; otherwise this one leads.
 */
const COVER_STORY = 'key-things-to-include-when-disclosing-infidelity';

/** How many of the newest stories the "In this edition" index shows. */
const CONTENTS_COUNT = 6;

/** A series earns its own panel once it holds at least this many stories. */
const MIN_SERIES = 3;

/** Editor's picks, chosen by hand, with a line on why each is worth reading. */
const EDITORS_PICKS = [
	{ slug: 'the-most-complex-thing-two-people-ever-build', why: 'The essay the rest of this publication grows out of.' },
	{ slug: 'walking-on-eggshells-in-a-relationship', why: 'For anyone who rehearses what they say at home.' },
	{ slug: 'is-therapy-working', why: 'What progress looks like when it doesn\u2019t feel like progress.' },
];

/** A line lifted word for word from an article, set as a full-width interruption. */
const INTERSTITIAL = { quote: 'You don\u2019t have to feel better every week for something to be getting better.', slug: 'is-therapy-working' };

/** The publication's edition line (Monocle / The Gentlewoman style folio). */
const EDITION = 'Edition 01 \u00b7 Winter 2026';

/** Series shown as collections on the front page. */
const COLLECTIONS = [
	{ series: 'Relationship Notes', blurb: 'Honest writing on what happens between two people, and what it takes to repair it.' },
	{ series: 'From the Consulting Room', blurb: 'How therapy really works: the questions people ask before, during and after.' },
];

const MORE_RESOURCES = [
	{ to: '/recommended-books', title: 'Recommended books', description: 'Books and audiobooks Andrew recommends to counselling and psychotherapy clients.' },
	{ to: '/modalities', title: 'Types of therapy', description: 'The therapeutic approaches Andrew draws on, explained in plain English.' },
	{ to: '/faq', title: 'FAQs', description: 'Common questions about counselling and getting started.' },
];

const BREADCRUMB_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: [
		{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
		{ '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
	],
};

const sectionHref = s => `/insights?section=${encodeURIComponent(s)}#stories`;

/**
 * Cover headline: a title with a colon is set as a headline and an italic deck,
 * and long titles get a smaller size, as on the articles. The words never change.
 */
const coverTitle = (title = '') => {
	const at = title.indexOf(': ');
	if (at > 8 && at < title.length - 8) {
		return (
			<>
				{title.slice(0, at + 1)}
				<span className="mag-title-deck"> {title.slice(at + 2)}</span>
			</>
		);
	}
	return title;
};
const coverLength = (title = '') => (title.length > 64 ? 'ins-cover-title--xlong' : title.length > 40 ? 'ins-cover-title--long' : '');

/** Card label: the section only, the same on every card. */
const Meta = ({ post, light }) => <p className={`ins-meta ${light ? 'ins-meta--light' : ''}`}>{post.section || post.topic}</p>;

/**
 * One story card. `shape` sets the image proportion so the grid never repeats
 * itself; `text` sets the story as type only, an essay card with no picture.
 */
const StoryCard = ({ post, shape = 'landscape', size = 'md', text = false }) => (
	<Link to={post.to} className={`ins-card ins-card--${size} ${text ? 'ins-card--text' : ''} no-underline group`}>
		{post.image && !text && (
			<span className={`ins-card-frame ins-shape--${shape}`}>
				<Img src={post.image} alt={post.imageAlt} width="800" height="400" loading="lazy" decoding="async" sizes="(max-width: 767px) 100vw, 50vw" className="ins-card-img" />
			</span>
		)}
		<Meta post={post} />
		<span className="ins-card-title">{post.title}</span>
		{post.summary && <span className="ins-card-summary">{post.summary}</span>}
	</Link>
);

/**
 * Grid rhythm in rows of three columns: a wide lead beside a tall card, then a
 * row of three with one essay card set in type only, then the mirror of the
 * first row. The last row is always filled: one card left spans the row, two
 * share it as wide and narrow.
 */
const ROWS = [
	[{ shape: 'landscape', size: 'lg', span: 2 }, { shape: 'portrait', size: 'md', span: 1 }],
	[{ shape: 'square', size: 'sm', span: 1 }, { shape: 'landscape', size: 'sm', span: 1, text: true }, { shape: 'portrait', size: 'sm', span: 1 }],
	[{ shape: 'portrait', size: 'md', span: 1 }, { shape: 'landscape', size: 'lg', span: 2 }],
];
const SPAN_CLASS = { 1: '', 2: 'ins-span-2', 3: 'ins-span-3' };

export function layoutStories(count) {
	const cells = [];
	let r = 0;
	while (cells.length < count) {
		const row = ROWS[r % ROWS.length];
		const left = count - cells.length;
		if (left >= row.length) cells.push(...row);
		else if (left === 1) cells.push({ shape: 'landscape', size: 'lg', span: 3, wide: true });
		else cells.push({ shape: 'landscape', size: 'lg', span: 2 }, { shape: 'portrait', size: 'md', span: 1 });
		r += 1;
	}
	return cells.slice(0, count);
}

const Stories = ({ posts }) => {
	const cells = layoutStories(posts.length);
	return (
		<ul className="ins-grid">
			{posts.map((post, i) => {
				const g = cells[i];
				return (
					<li key={post.to} className={`${SPAN_CLASS[g.span]} ${g.wide ? 'ins-cell--wide' : ''}`}>
						<StoryCard post={post} shape={g.shape} size={g.size} text={g.text} />
					</li>
				);
			})}
		</ul>
	);
};

/** A full-width black-and-white landscape between rows, with a line lifted from its article. */
const PHOTO_BREAK = {
	slug: 'the-chloroform-effect',
	image: '/the-chloroform-effect-lake.webp',
	alt: 'A still lake under low mist at dusk, in black and white',
	quote: 'One partner experiences it as progress. The other experiences it as withdrawal.',
};

const PhotoBreak = ({ posts }) => {
	const source = posts.find(p => p.slug === PHOTO_BREAK.slug);
	if (!source) return null;
	return (
		<figure className="ins-photobreak">
			<Img src={PHOTO_BREAK.image} alt={PHOTO_BREAK.alt} width="1600" height="1000" loading="lazy" decoding="async" sizes="100vw" className="ins-photobreak-img" />
			<figcaption className="ins-photobreak-text">
				<span className="ins-photobreak-quote">{PHOTO_BREAK.quote}</span>
				<span className="ins-photobreak-source">
					From <Link to={source.to}>{source.title}</Link>
				</span>
			</figcaption>
		</figure>
	);
};

/** A Psychologies-style full-width quote between rows of stories. */
const Interstitial = ({ posts }) => {
	const source = posts.find(p => p.slug === INTERSTITIAL.slug);
	if (!source) return null;
	return (
		<figure className="ins-interstitial">
			<blockquote>
				<p>{INTERSTITIAL.quote}</p>
			</blockquote>
			<figcaption>
				From <Link to={source.to}>{source.title}</Link>
			</figcaption>
		</figure>
	);
};

/** Monocle-style contents index: the newest stories, numbered, with their section. */
const Contents = ({ posts }) => (
	<ol className="ins-contents-list">
		{posts.map((p, i) => (
			<li key={p.to}>
				<Link to={p.to} className="no-underline">
					<span className="ins-contents-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
					<span className="ins-contents-sec">{p.section || p.topic}</span>
					<span className="ins-contents-title">{p.title}</span>
				</Link>
			</li>
		))}
	</ol>
);

/** @param {{ posts?: (import('@/config/blog').BlogListing)[], section?: string | null }} props */
const InsightsPage = ({ posts = [], section = null }) => {
	const cover = !section && (posts.find(p => p.cover) || posts.find(p => p.slug === COVER_STORY) || posts[0]);
	const picks = section
		? []
		: EDITORS_PICKS.map(({ slug, why }) => {
				const p = posts.find(x => x.slug === slug);
				return p && p !== cover ? { ...p, why } : null;
			}).filter(Boolean);
	// Each story appears once, in the grid or the picks, and never twice beside the cover.
	const filtered = section ? posts.filter(p => p.section === section) : posts.filter(p => p !== cover && !picks.some(k => k.to === p.to));
	const sectionsWithStories = SECTIONS.filter(s => posts.some(p => p.section === s));
	const collections = COLLECTIONS.map(c => ({ ...c, items: posts.filter(p => p.series === c.series) })).filter(c => c.items.length >= MIN_SERIES);

	return (
		<div className="mag ins">
			<JsonLd>
				<script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
			</JsonLd>

			{/* MASTHEAD */}
			<header className="ins-masthead">
				<div className="ins-folio ins-wrap" aria-hidden="true">
					<span>Insights</span>
					<span>{EDITION}</span>
					<span>andrewboyton.com</span>
				</div>
				<div className="ins-wrap">
					<p className="ins-masthead-top">
						<span>Andrew Boyton</span>
						<span aria-hidden="true" className="ins-dot" />
						<span>Counselling and psychotherapy</span>
					</p>
					<h1 className="ins-masthead-title">Insights</h1>
					<p className="ins-masthead-line">
						An intelligent perspective on the <em>complexities of being human</em>.
					</p>
					<p className="ins-masthead-strap">Relationships. Wellbeing. Work. Life.</p>
				</div>
			</header>

			{/* SECTIONS */}
			<nav className="ins-sections" aria-label="Insights sections">
				<ul className="ins-wrap">
					<li>
						<Link to="/insights#stories" aria-current={!section ? 'page' : undefined} className="no-underline">All stories</Link>
					</li>
					{sectionsWithStories.map((s, i) => (
						<li key={s}>
							<Link to={sectionHref(s)} aria-current={section === s ? 'page' : undefined} className="no-underline">
								<span className="ins-sections-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
								{s}
							</Link>
						</li>
					))}
				</ul>
			</nav>

			{/* COVER STORY */}
			{cover && (
				<section className="ins-cover" aria-labelledby="cover-title">
					<Link to={cover.to} className="ins-cover-link no-underline group">
						<Img src={cover.image} alt={cover.imageAlt} width="1600" height="800" fetchPriority="high" decoding="async" sizes="100vw" className="ins-cover-img" />
						<span className="ins-cover-text ins-wrap">
							<span className="mag-labels">
								<span>Cover story</span>
								{cover.series && (
									<>
										<span aria-hidden="true" className="mag-labels-rule" />
										<span>{cover.series}</span>
									</>
								)}
							</span>
							<span id="cover-title" className={`ins-cover-title ${coverLength(cover.title)}`}>{coverTitle(cover.title)}</span>
							<span className="ins-cover-summary">{cover.summary}</span>
							<span className="ins-cover-more">
								{cover.minutes && (
									<>
										{cover.minutes} min read
										<span aria-hidden="true" className="ins-dot" />
									</>
								)}
								Read the story
							</span>
						</span>
					</Link>
				</section>
			)}

			{/* FROM THE EDITOR + CONTENTS (front page only) */}
			{!section && (
				<section className="ins-letter" aria-labelledby="letter-heading">
					<div className="ins-wrap ins-letter-grid">
						<div className="ins-letter-body">
							<p className="mag-panel-label">From the editor</p>
							<h2 id="letter-heading" className="ins-letter-title">A note before you read</h2>
							<p className="ins-letter-lede">
								Most of what I write here starts in the consulting room, though none of it is about anyone in particular.
							</p>
							<p>
								It comes from the questions people bring again and again: why love is harder than it looks, why honesty can feel so dangerous, and why change is so hard to see from the inside.
							</p>
							<p>
								Insights is where I try to answer those questions properly. Slowly, without promises, and as honestly as I can. Some pieces are practical, and some are more reflective. They&rsquo;re not a substitute for talking to someone, but I hope they make that conversation a little easier to start.
							</p>
							<p className="ins-letter-sign">
								Andrew Boyton
								<span>Counsellor and psychotherapist, Leamington Spa</span>
							</p>
						</div>
						<nav className="ins-contents" aria-labelledby="contents-heading">
							<p className="mag-panel-label" id="contents-heading">In this edition</p>
							<Contents posts={posts.slice(0, CONTENTS_COUNT)} />
							{posts.length > CONTENTS_COUNT && (
								<a href="#stories" className="ins-contents-all">
									All {posts.length} stories
								</a>
							)}
						</nav>
					</div>
				</section>
			)}

			{/* STORIES */}
			<section id="stories" className="ins-stories" aria-labelledby="stories-heading">
				<div className="ins-wrap">
					<div className="ins-section-head">
						<p className="mag-panel-label">{section ? 'Section' : '01 \u00b7 Latest'}</p>
						<h2 id="stories-heading" className="ins-h2">{section || 'Recent stories'}</h2>
					</div>
					{!filtered.length && <p className="ins-empty">New writing for this section is on its way.</p>}
					{filtered.length > 0 && section && <Stories posts={filtered} />}
					{filtered.length > 0 && !section && (
						<>
							<Stories posts={filtered.slice(0, 5)} />
							<Interstitial posts={posts} />
							<Stories posts={filtered.slice(5, 10)} />
							<PhotoBreak posts={posts} />
							<Stories posts={filtered.slice(10)} />
						</>
					)}
				</div>
			</section>

			{/* COLLECTIONS AND PICKS (front page only) */}
			{!section && (
				<>
					{collections.length > 0 && (
					<section className="ins-collections" aria-labelledby="series-heading">
						<div className="ins-wrap">
							<p className="mag-panel-label">02 · Editorial series</p>
							<h2 id="series-heading" className="ins-h2 ins-h2--light">Read by series</h2>
							<div className={`ins-collections-grid ${collections.length === 1 ? 'ins-collections-grid--one' : ''}`}>
								{collections.map(({ series, blurb, items }) => {
									return (
										<div key={series} className="ins-collection">
											<h3 className="ins-collection-title">{series}</h3>
											<p className="ins-collection-blurb">{blurb}</p>
											<ol>
												{items.map(p => (
													<li key={p.to}>
														<Link to={p.to} className="no-underline">
															<span className="ins-collection-item">{p.title}</span>
															{p.minutes && <span className="ins-collection-min">{p.minutes} min</span>}
														</Link>
													</li>
												))}
											</ol>
										</div>
									);
								})}
							</div>
						</div>
					</section>
					)}

					{picks.length > 0 && (
						<section className="ins-picks" aria-labelledby="picks-heading">
							<div className="ins-wrap">
								<p className="mag-panel-label">03 · Essential reading</p>
								<h2 id="picks-heading" className="ins-h2">Editor&rsquo;s picks</h2>
								<ol className="ins-picks-list">
									{picks.map((p, i) => (
										<li key={p.to}>
											<Link to={p.to} className="no-underline group">
												{p.image && (
													<span className="ins-picks-frame">
														<Img src={p.image} alt={p.imageAlt} width="800" height="400" loading="lazy" decoding="async" sizes="(max-width: 1023px) 100vw, 33vw" className="ins-picks-img" />
													</span>
												)}
												<span className="ins-picks-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
												<span>
													<span className="ins-picks-title">{p.title}</span>
													<span className="ins-picks-why">{p.why}</span>
												</span>
											</Link>
										</li>
									))}
								</ol>
							</div>
						</section>
					)}
				</>
			)}

			{/* MORE RESOURCES */}
			<section className="ins-resources">
				<div className="ins-wrap">
					<h2 className="ins-h2">More resources</h2>
					<div className="mt-8 grid gap-6 md:grid-cols-3">
						{MORE_RESOURCES.map(({ to, title, description }) => (
							<Link key={to} to={to} className="group block border-t border-[#202B3C] pt-5 no-underline">
								<span>
									<span className="block font-serif text-xl text-[#202B3C]">{title}</span>
									<span className="mt-1 block text-sm leading-relaxed text-[#343434]/80">{description}</span>
								</span>
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* AREAS OF SUPPORT: contextual links to specialism pages */}
			<section className="ins-support">
				<div className="ins-wrap">
					<p className="mag-panel-label">Areas of support</p>
					<h2 className="ins-h2 mt-4 max-w-2xl">Explore specific areas of support</h2>
					<p className="mt-6 max-w-2xl leading-relaxed text-[#343434]/85">
						These articles sit alongside Andrew&apos;s specialist areas of support. If you&apos;re navigating <Link to="/specialisms/anxiety" className="font-medium text-[#202B3C]">anxiety</Link>, working through{' '}
						<Link to="/specialisms/addiction-and-recovery" className="font-medium text-[#202B3C]">addiction and recovery</Link>, or facing{' '}
						<Link to="/specialisms/personal-and-professional-transitions" className="font-medium text-[#202B3C]">personal and professional transitions</Link>, you can read more about how Andrew approaches each one.
					</p>
				</div>
			</section>

			{/* CTA */}
			<section className="ins-cta">
				<div className="ins-wrap flex flex-wrap items-center justify-between gap-6">
					<div>
						<p className="font-serif text-3xl text-[#F2EEE6]">Ready to take the next step?</p>
						<p className="mt-1 text-sm text-[#F2EEE6]/80">Start with a free initial conversation, in person or online.</p>
					</div>
					<Link to="/contact" className="inline-flex items-center gap-2 bg-[#B69A61] px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#202B3C] no-underline transition-colors hover:bg-[#c7ad77]">
						Book a free initial conversation
					</Link>
				</div>
			</section>
		</div>
	);
};

export default InsightsPage;
