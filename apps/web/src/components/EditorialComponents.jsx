import React from 'react';
import { Link } from 'react-router';
import Img from '@/components/Img';
import { BUILT_IN_ARTICLES } from '@/config/blog';

/**
 * Editorial components for Insights (style guide sections 12 and 13; brief
 * docs/insights-implementation-brief-v2.md). Rules for every component:
 * - content sits under rules, never in boxes; no shadows, icons or spaced capitals;
 * - labels are text (not headings), set in tight Inter SemiBold, sentence case;
 * - gold is used as a whole field with navy text, never as small text on light;
 * - a component may restyle a passage already in the article. It never adds,
 *   cuts or rewords. New wording needs Andrew's approval first.
 * Use them selectively: never every component in one article.
 * Styles: .mag-* in index.css.
 */

const Label = ({ children }) => <p className="mag-label">{children}</p>;

/** Large pull quote across the page. */
export const PullQuote = ({ children, cite }) => (
	<figure className="mag-pull">
		<blockquote>
			<p>{children}</p>
		</blockquote>
		{cite && <figcaption>{cite}</figcaption>}
	</figure>
);

/** The Key Insight: one idea on a whole gold field, beside a photograph when given. */
export const KeyInsight = ({ title = 'The Key Insight', image, imageAlt = '', children }) => (
	<aside className={`mag-insight ${image ? 'mag-insight--photo' : ''}`} aria-label={title}>
		<div className="mag-insight-field">
			<Label>{title}</Label>
			<div className="mag-insight-body">{children}</div>
		</div>
		{image && <Img src={image} alt={imageAlt} width="800" height="1000" loading="lazy" decoding="async" sizes="(max-width: 767px) 100vw, 320px" className="mag-insight-img" />}
	</aside>
);

/** Practical application, under a rule. */
export const InPractice = ({ title = 'In practice', children }) => (
	<aside className="mag-ruled" aria-label={title}>
		<Label>{title}</Label>
		<div className="mag-ruled-body">{children}</div>
	</aside>
);

/** Added professional context, under a rule. */
export const ExpertPerspective = ({ title = 'Expert perspective', children }) => (
	<aside className="mag-ruled mag-ruled--quiet" aria-label={title}>
		<Label>{title}</Label>
		<div className="mag-ruled-body">{children}</div>
	</aside>
);

/** Two ideas that are often confused, side by side under rules. */
export const ImportantDistinction = ({ title = 'An important distinction', left, right }) => (
	<aside className="mag-distinction" aria-label={title}>
		<Label>{title}</Label>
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

/** Pause & Reflect: one question in empty space, with an optional small photograph. */
export const Reflection = ({ title = 'Pause & Reflect', image, imageAlt = '', block = false, children }) => {
	// block: children are their own elements (several questions, or a list).
	const Body = block ? 'div' : 'p';
	return (
		<aside className="mag-reflection" aria-label={title}>
			{image && <Img src={image} alt={imageAlt} width="480" height="600" loading="lazy" decoding="async" sizes="160px" className="mag-reflection-img" />}
			<Label>{title}</Label>
			<Body className={`mag-reflection-text${block ? ' mag-reflection-text--block' : ''}`}>{children}</Body>
		</aside>
	);
};

/** Large numbered steps. Each item: { title, body }. */
export const NumberedFramework = ({ items, title }) => (
	<>
	{title && <Label>{title}</Label>}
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
	</>
);

/** A list set as a ruled checklist. Pass the article's own <li> items as children. */
export const Checklist = ({ title, children }) => (
	<div className="mag-checklist">
		{title && <Label>{title}</Label>}
		<ul>{children}</ul>
	</div>
);

/**
 * Margin note: a term and one line. Sits in the right margin on wide screens
 * and between two rules in the text on phones.
 */
export const MarginNote = ({ term, children }) => (
	<aside className="mag-margin" aria-label={term}>
		<p className="mag-margin-term">{term}</p>
		<p className="mag-margin-text">{children}</p>
	</aside>
);

/**
 * Quote over a photograph (mock-up of 24 Dec 2026): a line already in the
 * article, set large in ivory serif on a dark black-and-white photo.
 */
export const PhotoQuote = ({ image, alt = '', children }) => (
	<figure className="mag-photoquote">
		<Img src={image} alt={alt} width="1600" height="1000" loading="lazy" decoding="async" sizes="(max-width: 1023px) 100vw, 1100px" className="mag-photoquote-img" />
		<blockquote className="mag-photoquote-text">
			<p>{children}</p>
		</blockquote>
	</figure>
);

/** A wide in-article photograph, with an optional caption. */
export const InlineImage = ({ src, alt, children }) => (
	<figure className="mag-inline-figure">
		<Img src={src} alt={alt} width="1600" height="1067" loading="lazy" decoding="async" sizes="(max-width: 1023px) 100vw, 900px" className="mag-inline-img" />
		{children && <figcaption>{children}</figcaption>}
	</figure>
);

/** A captioned picture. */
export const Caption = ({ src, alt, children, width = 800, height = 1000 }) => (
	<figure className="mag-caption">
		<Img src={src} alt={alt} width={String(width)} height={String(height)} loading="lazy" decoding="async" sizes="(max-width: 767px) 100vw, 320px" className="mag-caption-img" />
		{children && <figcaption>{children}</figcaption>}
	</figure>
);

/** Further reading: three hand-picked articles, each { slug, why } for a built-in article, or a full listing with a `why`. */
export const FurtherReading = ({ items, heading = 'Further reading' }) => {
	const picks = items
		.map((item) => {
			if (item.to) return item;
			const a = BUILT_IN_ARTICLES.find(x => x.slug === item.slug);
			return a ? { ...a, why: item.why } : null;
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
							<span className="mag-further-topic">{a.section || a.topic}</span>
							<span className="mag-further-title">{a.title}</span>
							<span className="mag-further-why">{a.why}</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
};
