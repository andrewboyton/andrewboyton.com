import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Img from '@/components/Img';
import { BUILT_IN_ARTICLES } from '@/config/blog';

/**
 * Editorial magazine components for blog articles (style guide section 12,
 * 23 Dec 2026). Use them selectively: never every component in one article.
 * Styles: .mag-* in index.css. Each component keeps the article's own words;
 * the design gives them weight, it never rewrites them.
 */

/** Large, full-width pull quote: a typographic interruption, not decoration. */
export const PullQuote = ({ children, cite }) => (
	<figure className="mag-pull">
		<blockquote>
			<p>{children}</p>
		</blockquote>
		{cite && <figcaption>{cite}</figcaption>}
	</figure>
);

/** One important psychological idea, in a navy panel. */
export const KeyInsight = ({ title = 'The key insight', children }) => (
	<aside className="mag-panel mag-panel--insight" aria-label={title}>
		<p className="mag-panel-label">{title}</p>
		<div className="mag-panel-body">{children}</div>
	</aside>
);

/** How the thinking applies in everyday situations. */
export const InPractice = ({ title = 'In practice', children }) => (
	<aside className="mag-panel mag-panel--practice" aria-label={title}>
		<p className="mag-panel-label">{title}</p>
		<div className="mag-panel-body">{children}</div>
	</aside>
);

/** Added professional context or explanation. */
export const ExpertPerspective = ({ title = 'Expert perspective', children }) => (
	<aside className="mag-panel mag-panel--expert" aria-label={title}>
		<p className="mag-panel-label">{title}</p>
		<div className="mag-panel-body">{children}</div>
	</aside>
);

/** Two ideas side by side that are often confused. */
export const ImportantDistinction = ({ title = 'An important distinction', left, right }) => (
	<aside className="mag-distinction" aria-label={title}>
		<p className="mag-panel-label">{title}</p>
		<dl>
			<div>
				<dt>{left.term}</dt>
				<dd>{left.text}</dd>
			</div>
			<div>
				<dt>{right.term}</dt>
				<dd>{right.text}</dd>
			</div>
		</dl>
	</aside>
);

/** A short prompt that invites the reader to pause. */
export const Reflection = ({ title = 'A moment to reflect', children }) => (
	<aside className="mag-reflection" aria-label={title}>
		<p className="mag-panel-label">{title}</p>
		<p className="mag-reflection-text">{children}</p>
	</aside>
);

/** Large numbered steps or principles. Each item: { title, body }. */
export const NumberedFramework = ({ items }) => (
	<ol className="mag-framework">
		{items.map((item, i) => (
			<li key={item.title}>
				<span className="mag-framework-num" aria-hidden="true">
					{String(i + 1).padStart(2, '0')}
				</span>
				<div>
					<p className="mag-framework-title">{item.title}</p>
					<p className="mag-framework-body">{item.body}</p>
				</div>
			</li>
		))}
	</ol>
);

/**
 * Hand-picked next reading with images. Each item: { slug, why } where slug
 * is a built-in article and `why` is one line on why it is worth reading.
 */
export const FurtherReading = ({ items, heading = 'Further reading' }) => {
	const picks = items
		.map(({ slug, why }) => {
			const a = BUILT_IN_ARTICLES.find(x => x.slug === slug);
			return a ? { ...a, why } : null;
		})
		.filter(Boolean);

	if (!picks.length) return null;

	return (
		<section className="mag-further" aria-labelledby="further-reading">
			<h2 id="further-reading" className="mag-further-heading">
				{heading}
			</h2>
			<ul>
				{picks.map((a, i) => (
					<li key={a.slug} className={i === 0 ? 'mag-further-lead' : ''}>
						<Link to={a.to} className="mag-further-card no-underline group">
							<Img src={a.image} alt={a.imageAlt} width="800" height="400" loading="lazy" decoding="async" sizes="(max-width: 767px) 100vw, 400px" className="mag-further-img" />
							<span className="mag-further-topic">{a.topic}</span>
							<span className="mag-further-title">{a.title}</span>
							<span className="mag-further-why">{a.why}</span>
							<span className="mag-further-more">
								Read the article <ArrowRight size={14} aria-hidden="true" />
							</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
};
