import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Img from '@/components/Img';
import { CONTACT, ADDRESS } from '@/config/site';
import { formatDate } from '@/lib/format-date';
import { faqId } from '@/lib/faq';
import { FurtherReading } from '@/components/EditorialComponents';

/**
 * The shared editorial layout for every blog article (Dec 2026), first built
 * for "Walking on eggshells in a relationship". Every post gets the same
 * structure: breadcrumb, kicker and reading time, headline and subtitle,
 * hero image, "In this article" contents (sticky on desktop, collapsible on
 * phones), the article body, a therapy invitation for individuals and
 * couples, and an author footer. Styles: .eggshells-* in index.css.
 */

export const articleLinkClass = 'eggshells-link';

/** Section heading with an anchor the contents list can jump to. */
export const H2 = ({ id, children }) => (
	<h2 id={id} className="eggshells-h2">
		{children}
	</h2>
);

export const H3 = ({ children, className = '' }) => <h3 className={`eggshells-h3 ${className}`}>{children}</h3>;

/** Wide pull-quote panel that gives the reader a pause. */
export const QuotePanel = ({ children }) => (
	<figure className="eggshells-quote">
		<span aria-hidden="true" className="eggshells-quote-mark">
			&ldquo;
		</span>
		<blockquote>
			<p>{children}</p>
		</blockquote>
	</figure>
);

/** UK domestic abuse helplines, for any article that touches on safety. */
export const SafetyPanel = () => (
	<aside className="eggshells-safety" aria-labelledby="help-now">
		<h3 id="help-now" className="eggshells-h3 !mt-0">
			Where to get help now (UK)
		</h3>
		<ul>
			<li>
				If you are in immediate danger, call <a href="tel:999" className={articleLinkClass}><strong>999</strong></a>.
			</li>
			<li>
				Refuge’s National Domestic Abuse Helpline: <a href="tel:08082000247" className={articleLinkClass}><strong>0808 2000 247</strong></a> (free, 24 hours) ·{' '}
				<a href="https://www.nationaldahelpline.org.uk/" className={articleLinkClass} rel="noopener">nationaldahelpline.org.uk</a>
			</li>
			<li>
				Respect Men’s Advice Line: <a href="tel:08088010327" className={articleLinkClass}><strong>0808 801 0327</strong></a> ·{' '}
				<a href="https://mensadviceline.org.uk/" className={articleLinkClass} rel="noopener">mensadviceline.org.uk</a>
			</li>
			<li>
				Galop National LGBT+ Domestic Abuse Helpline: <a href="tel:08009995428" className={articleLinkClass}><strong>0800 999 5428</strong></a> ·{' '}
				<a href="https://galop.org.uk/" className={articleLinkClass} rel="noopener">galop.org.uk</a>
			</li>
		</ul>
	</aside>
);

const Contents = ({ sections }) => (
	<ol className="space-y-3">
		{sections.map((s, i) => (
			<li key={s.id} className="flex gap-3">
				<span className="font-serif text-lg leading-6 text-accent-text tabular-nums" aria-hidden="true">
					{i + 1}
				</span>
				<a href={`#${s.id}`} className="text-[15px] leading-6 text-primary hover:text-accent-text underline-offset-4 hover:underline">
					{s.label}
				</a>
			</li>
		))}
	</ol>
);

/** Visible "Common questions" block. The same items feed the FAQPage data (lib/article-meta.ts). */
export const ArticleFaq = ({ items }) => (
	<section aria-labelledby="common-questions">
		<h2 id="common-questions" className="eggshells-h2">Common questions</h2>
		<div className="eggshells-faq">
			{items.map((item) => (
				<div key={item.q} id={faqId(item.q)} className="eggshells-faq-item">
					<h3 className="eggshells-faq-q">{item.q}</h3>
					<p>{item.a}</p>
				</div>
			))}
		</div>
	</section>
);

/**
 * Running head (brief v2, phase 3): once the reader is past the opening, a thin
 * bar shows the title and roughly how many minutes are left. Purely visual;
 * hidden from screen readers, which already have the page title.
 */
const RunningHead = ({ title, minutes }) => {
	const [state, setState] = useState({ show: false, left: minutes });
	useEffect(() => {
		const body = document.querySelector('.eggshells-body');
		if (!body) return undefined;
		const onScroll = () => {
			const r = body.getBoundingClientRect();
			const total = r.height - window.innerHeight;
			const done = Math.min(Math.max(-r.top / Math.max(total, 1), 0), 1);
			setState({ show: r.top < 0 && done < 1, left: Math.max(1, Math.ceil(minutes * (1 - done))) });
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, [minutes]);
	return (
		<div className={`mag-running ${state.show ? 'is-visible' : ''}`} aria-hidden="true">
			<span className="mag-running-title">{title}</span>
			<span className="mag-running-left">{state.left} min left</span>
		</div>
	);
};

/** Full class names, written out so the CSS build keeps them. */
const OPENING_CLASS = {
	cinematic: 'mag-opening--cinematic',
	intellectual: 'mag-opening--intellectual',
	reflective: 'mag-opening--reflective',
	immersive: 'mag-opening--cinematic mag-opening--immersive',
};

/** Headline length band, so long titles are set smaller and stay above the fold. */
const titleLength = (title = '') => (title.length > 64 ? 'mag-title--xlong' : title.length > 40 ? 'mag-title--long' : '');

/**
 * Puts `accent` (a phrase inside the title) in italic serif, for the magazine
 * headline. With no accent, a title with a colon is set as a headline and an
 * italic deck on its own line ("The chloroform effect: / is it forgiveness…").
 * The words never change, only how they are set.
 */
const accentTitle = (title, accent) => {
	if (!accent) {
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
	}
	if (!title.includes(accent)) return title;
	const [before, after] = title.split(accent);
	return (
		<>
			{before}
			<em className="mag-title-accent">{accent}</em>
			{after}
		</>
	);
};

/**
 * Magazine openings (style guide section 12). Three treatments:
 * - cinematic: full-bleed black-and-white photo, navy overlay, ivory headline
 *   (relationships, affairs, intimacy, conflict, personal stories);
 * - intellectual: split screen, headline beside the photo on ivory
 *   (psychology, work, leadership, complex ideas);
 * - reflective: centred headline on parchment with a wide photo beneath
 *   (personal growth, emotional wellbeing, life transitions).
 * On phones the headline is never hidden behind the photo.
 */
const MagazineOpening = ({ opening = 'cinematic', portrait, title, titleAccent, subtitle, kicker, series, minutes, date, dateLabel, topic, hero, heroAlt }) => (
	<header className={`mag-opening ${OPENING_CLASS[opening] || OPENING_CLASS.cinematic}`}>
		<nav aria-label="Breadcrumb" className="mag-breadcrumb">
			<ol>
				<li><Link to="/">Home</Link></li>
				<li aria-hidden="true">/</li>
				<li><Link to="/insights">Insights</Link></li>
				{topic && (
					<>
						<li aria-hidden="true">/</li>
						<li>{topic.to ? <Link to={topic.to}>{topic.label}</Link> : topic.label}</li>
					</>
				)}
			</ol>
		</nav>
		<div className="mag-opening-frame">
			{hero && portrait ? (
				<picture>
					<source media="(max-width: 767px)" srcSet={/\.(webp|avif|jpe?g|png)$/i.test(portrait) ? portrait : `${portrait}-480w.webp 480w, ${portrait}-800w.webp 800w`} sizes="100vw" width="800" height="1000" />
					<Img src={hero} alt={heroAlt} width="1600" height="800" fetchPriority="high" decoding="async" sizes="100vw" className="mag-opening-img mag-opening-img--portrait" />
				</picture>
			) : hero ? (
				<Img src={hero} alt={heroAlt} width="1600" height="800" fetchPriority="high" decoding="async" sizes="100vw" className="mag-opening-img" />
			) : null}
			<div className="mag-opening-text">
				<p className="mag-labels">
					<span>{kicker}</span>
					{series && (
						<>
							<span aria-hidden="true" className="mag-labels-rule" />
							<span>{series}</span>
						</>
					)}
				</p>
				<h1 className={`mag-title ${titleLength(title)}`}>{accentTitle(title, titleAccent)}</h1>
				{subtitle && <p className="mag-standfirst">{subtitle}</p>}
				<p className="mag-byline">
					<img src="/andrew-boyton-counsellor-psychotherapist-leamington-spa-480w.webp" alt="" width="40" height="40" decoding="async" className="mag-byline-portrait" />
					Words by <Link to="/about">Andrew Boyton</Link>
					<span aria-hidden="true"> · </span>
					{minutes} min read
					{dateLabel && (
						<>
							<span aria-hidden="true"> · </span>
							<time dateTime={date}>{dateLabel}</time>
						</>
					)}
				</p>
			</div>
		</div>
	</header>
);

const DEFAULT_INVITE_BODY = (
	<>
		<p>If something in this article feels familiar, therapy can offer a calm, confidential place to begin understanding what is happening, on your own or together with your partner.</p>
		<p>You do not need to arrive with all the answers.</p>
	</>
);

/**
 * @param {object} props
 * @param {string} props.title         The H1.
 * @param {string} [props.subtitle]    Serif italic standfirst under the H1.
 * @param {string} [props.kicker]      Small label above the H1 (e.g. "Relationship notes").
 * @param {number} props.minutes       Reading time.
 * @param {string} [props.date]        ISO date (YYYY-MM-DD).
 * @param {{label: string, to: string}} [props.topic]  Third breadcrumb item.
 * @param {string} [props.hero]        Hero image path (2:1).
 * @param {string} [props.heroAlt]
 * @param {Array<{id: string, label: string}>} props.sections  Contents list.
 * @param {string} [props.inviteHeading]
 * @param {React.ReactNode} [props.inviteBody]
 * @param {{label: string, to: string}} [props.service]  Matching service page, linked in the invitation.
 * @param {React.ReactNode} [props.closing]  Serif italic closing line.
 * @param {React.ReactNode} [props.notice]   Banner above the page (e.g. preview).
 */
const EditorialArticle = ({
	title,
	subtitle,
	kicker = 'Insights',
	minutes,
	date,
	topic,
	hero,
	heroAlt = '',
	heroWidth = 1600,
	heroHeight = 800,
	heroPosition = 'object-[55%_50%] sm:object-center',
	sections = [],
	inviteHeading = 'You don’t have to work this out alone',
	inviteBody = DEFAULT_INVITE_BODY,
	closing,
	notice,
	faq,
	variant = 'standard',
	opening = 'cinematic',
	portrait,
	series,
	titleAccent,
	reflectQuestion,
	further,
	service,
	children,
}) => {
	const dateLabel = formatDate(date);
	if (faq?.length) sections = [...sections, { id: 'common-questions', label: 'Common questions' }];
	const hasContents = sections.length > 1;
	const magazine = variant === 'magazine';
	// Individual therapy and couples counselling are always linked in the invitation.
	const extraService = service && !['/individual-therapy', '/couples-counselling'].includes(service.to) ? service : null;

	const authorBlock = (
	<footer className="eggshells-author" aria-label="About the author">
		<Img
			src="/andrew-boyton-counsellor-psychotherapist-leamington-spa.webp"
			alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa"
			width="1200"
			height="1200"
			loading="lazy"
			decoding="async"
			sizes="112px"
			className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-full object-cover"
		/>
		<div>
			<p className="font-serif text-2xl text-primary">Andrew Boyton</p>
			<p className="mt-1 text-[12px] font-medium uppercase tracking-[0.22em] text-accent-text">Counsellor and Psychotherapist</p>
			<p className="mt-3 text-[16px] leading-relaxed text-foreground/80">Helping individuals and couples find greater understanding, connection and wellbeing.</p>
			<p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
				Individual Member of BACP · Post Graduate Clinical Diploma and MSc, Middlesex University · Supporting individuals, couples and families since 2005.
			</p>
			<p className="mt-3 text-[15px]">
				<Link to="/about" className={articleLinkClass}>About Andrew</Link>
				<span aria-hidden="true"> · </span>
				<Link to="/contact" className={articleLinkClass}>Contact Andrew</Link>
			</p>
		</div>
	</footer>
	);

	return (
		<div className={`eggshells ${magazine ? `mag mag--${OPENING_CLASS[opening] ? opening : 'cinematic'}` : 'bg-background'}`}>
			{notice}

			{magazine && <RunningHead title={title} minutes={minutes} />}

			{magazine ? (
				<MagazineOpening
					opening={opening}
					portrait={portrait}
					title={title}
					titleAccent={titleAccent}
					subtitle={subtitle}
					kicker={kicker}
					series={series}
					minutes={minutes}
					date={date}
					dateLabel={dateLabel}
					topic={topic}
					hero={hero}
					heroAlt={heroAlt}
				/>
			) : (
			<header className="border-t border-accent/50">
				<div className="mx-auto max-w-[60rem] px-5 sm:px-8 pt-8 sm:pt-12">
					<nav aria-label="Breadcrumb">
						<ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted-foreground">
							<li><Link to="/" className="hover:text-accent-text hover:underline underline-offset-4">Home</Link></li>
							<li aria-hidden="true">/</li>
							<li><Link to="/insights" className="hover:text-accent-text hover:underline underline-offset-4">Insights</Link></li>
							{topic && (
								<>
									<li aria-hidden="true">/</li>
									<li>
										{topic.to ? (
											<Link to={topic.to} className="hover:text-accent-text hover:underline underline-offset-4">{topic.label}</Link>
										) : (
											topic.label
										)}
									</li>
								</>
							)}
						</ol>
					</nav>

					<p className="mt-10 text-[12px] font-medium uppercase tracking-[0.28em] text-accent-text">
						{kicker} <span aria-hidden="true">·</span> {minutes} min read
					</p>
					<h1 className="mt-5 font-serif text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4.5rem] text-primary max-w-[16ch] lg:max-w-[20ch] [text-wrap:balance]">
						{title}
					</h1>
					{subtitle && (
						<p className="mt-6 max-w-[40rem] font-serif italic text-2xl sm:text-3xl text-foreground/75 [text-wrap:balance]">{subtitle}</p>
					)}
					<p className="mt-8 text-[13px] text-muted-foreground">
						By <Link to="/about" className="text-primary hover:text-accent-text underline underline-offset-4 decoration-accent/50">Andrew Boyton</Link>
						{dateLabel && (
							<>
								<span aria-hidden="true"> · </span>
								<time dateTime={date}>{dateLabel}</time>
							</>
						)}
					</p>
				</div>

				{hero && (
					<figure className="mx-auto mt-10 sm:mt-14 max-w-[75rem] sm:px-8">
						{hero.startsWith('/') ? (
							<Img
								src={hero}
								alt={heroAlt}
								width={String(heroWidth)}
								height={String(heroHeight)}
								fetchPriority="high"
								decoding="async"
								className={`w-full aspect-[3/2] sm:aspect-[2/1] object-cover ${heroPosition}`}
							/>
						) : (
							<img
								src={hero}
								alt={heroAlt}
								width={heroWidth}
								height={heroHeight}
								decoding="async"
								className={`w-full aspect-[3/2] sm:aspect-[2/1] object-cover ${heroPosition}`}
							/>
						)}
					</figure>
				)}
			</header>
			)}

			<div
				className={
					magazine
						? 'mag-columns mx-auto max-w-[76rem] px-5 sm:px-8 py-12 sm:py-16'
						: `mx-auto max-w-[66rem] px-5 sm:px-8 py-12 sm:py-16 ${hasContents ? 'lg:grid lg:grid-cols-[minmax(0,700px)_220px] lg:justify-between lg:gap-16' : 'max-w-[48rem]'}`
				}
			>
				<article className="eggshells-body min-w-0">
					{hasContents && (
						<details className="eggshells-contents lg:hidden mb-12 bg-secondary/70 px-5 py-4">
							<summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[12px] font-medium uppercase tracking-[0.24em] text-primary">
								In this article
								<ChevronDown size={18} aria-hidden="true" className="eggshells-chevron shrink-0" />
							</summary>
							<div className="pt-5 pb-1">
								<Contents sections={sections} />
							</div>
						</details>
					)}

					{children}

					{magazine && <span className="mag-endmark" aria-hidden="true" />}

					{faq?.length ? <ArticleFaq items={faq} /> : null}

					{magazine && closing && (
						<div className="mag-conclusion">
							<p className="mag-panel-label">A closing thought</p>
							<p className="mag-conclusion-text">{closing}</p>
							{reflectQuestion && <p className="mag-conclusion-question">{reflectQuestion}</p>}
						</div>
					)}

					{magazine && authorBlock}

					{magazine && further?.length ? <FurtherReading items={further} /> : null}

					<section className="eggshells-invite" aria-labelledby="invite-heading">
						<h2 id="invite-heading" className="font-serif text-3xl sm:text-4xl leading-tight text-primary">
							{inviteHeading}
						</h2>
						{inviteBody}
						<p className="text-[16px] text-foreground/80">
							I work with individuals and couples, face to face at {ADDRESS.lineWithRoom}, easy to reach from Warwick, Kenilworth, Coventry, Stratford-upon-Avon, Rugby and Solihull, and online across the UK (more on <Link to="/leamington-spa-counselling" className={articleLinkClass}>counselling in Leamington Spa</Link>). The first step is a free initial conversation: a 15-minute call, then a 30-minute session, with no obligation to continue. I reply within one working day.
						</p>
						<div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4">
							<Link to="/services" className="site-btn eggshells-button">
								Explore individual or couples therapy {!magazine && <ArrowRight size={16} aria-hidden="true" />}
							</Link>
							<Link to="/contact" className="site-btn eggshells-button eggshells-button--secondary border-primary">
								Get in touch
							</Link>
						</div>
						<p className="mt-6 text-[15px] text-foreground/80">
							Or read about {extraService && <><Link to={extraService.to} className={articleLinkClass}>{extraService.label}</Link>, </>}<Link to="/individual-therapy" className={articleLinkClass}>individual therapy</Link>, <Link to="/couples-counselling" className={articleLinkClass}>couples counselling</Link> and{' '}
							<Link to="/fees" className={articleLinkClass}>fees</Link>, or <a href={CONTACT.whatsappHref} className={articleLinkClass} rel="noopener">message me on WhatsApp</a>.
						</p>
					</section>

					{!magazine && closing && <p className="eggshells-closing">{closing}</p>}

					{!magazine && authorBlock}
				</article>

				{hasContents && (
					<aside className={`hidden lg:block ${magazine ? 'mag-notes' : ''}`} aria-labelledby="contents-heading">
						<nav className={magazine ? 'sticky top-32' : 'sticky top-28 bg-secondary/70 px-6 py-7'} aria-labelledby="contents-heading">
							<p id="contents-heading" className="mb-5 text-[12px] font-medium uppercase tracking-[0.24em] text-primary">
								In this article
							</p>
							<Contents sections={sections} />
						</nav>
					</aside>
				)}
			</div>
		</div>
	);
};

export default EditorialArticle;
