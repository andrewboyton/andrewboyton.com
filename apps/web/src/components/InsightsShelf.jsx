import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * The magazine shelf on Insights: one cover for each month, on a shelf you
 * swipe along, and the open issue with its index. Styles: .shelf-* in index.css.
 * Nothing moves by itself, and nothing moves at all for visitors who ask their
 * device for less motion.
 */

const issueHref = issue => `/insights?issue=${issue.id}#issue`;
const headline = (title = '') => {
	const at = title.indexOf(': ');
	return at > 8 ? title.slice(0, at) : title;
};
const portraitSrc = p => {
	if (!p) return {};
	if (p.portrait && !p.portrait.startsWith('http')) {
		const base = p.portrait.replace(/\.webp$/, '');
		return { src: `${base}-800w.webp`, srcSet: `${base}-480w.webp 480w, ${base}-800w.webp 800w` };
	}
	return { src: p.portrait || p.image?.replace(/-800w\.webp$/, '.webp') };
};

/** One magazine cover. The words are live text, taken from the articles. */
export const MagazineCover = ({ issue, eager = false }) => {
	const { cover, coming } = issue;
	const lines = issue.stories.filter(p => p !== cover).slice(0, 3);
	return (
		<span className={`cov ${issue.upcoming ? 'cov--next' : ''}`}>
			{cover && <img {...portraitSrc(cover)} sizes="(max-width: 767px) 74vw, 400px" alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="cov-img" style={{ objectPosition: issue.focus }} />}
			<span className="cov-top">
				<span>No. {issue.number}</span>
				<span>{issue.month} {issue.year}</span>
			</span>
			<span className="cov-name" aria-hidden="true">Insights</span>
			{issue.upcoming ? (
				<span className="cov-body">
					<span className="cov-kicker">Coming in {issue.month}</span>
					<span className="cov-story">{coming ? coming.title : 'The next issue'}</span>
				</span>
			) : (
				<span className="cov-body">
					<span className="cov-story">{headline(cover?.title)}</span>
					{lines.length > 0 && (
						<span className="cov-lines">
							{lines.map(p => <span key={p.to}>{headline(p.title)}</span>)}
						</span>
					)}
				</span>
			)}
		</span>
	);
};

/** Words that rise into place one after another when the issue in front changes. */
const Rising = ({ text }) => (
	<>
		{text.split(' ').map((w, i) => (
			<React.Fragment key={`${w}-${i}`}>
				<span className="rise"><span style={{ animationDelay: `${i * 55}ms` }}>{w}</span></span>{' '}
			</React.Fragment>
		))}
	</>
);

export const MagazineShelf = ({ issues }) => {
	const latest = Math.max(0, issues.findLastIndex(i => !i.upcoming));
	const [active, setActive] = useState(latest);
	const track = useRef(null);
	const frame = useRef(0);

	/** Size, tilt and shade follow how far each cover is from the middle. */
	const settle = useCallback(() => {
		const el = track.current;
		if (!el) return;
		const mid = el.scrollLeft + el.clientWidth / 2;
		let best = 0;
		let bestGap = Infinity;
		[...el.children].forEach((li, i) => {
			const gap = (li.offsetLeft + li.offsetWidth / 2 - mid) / li.offsetWidth;
			li.style.setProperty('--gap', String(Math.max(-1.5, Math.min(1.5, gap)).toFixed(3)));
			li.style.setProperty('--far', String(Math.min(1, Math.abs(gap)).toFixed(3)));
			if (Math.abs(gap) < bestGap) {
				bestGap = Math.abs(gap);
				best = i;
			}
		});
		setActive(best);
	}, []);

	const goTo = useCallback((i, behavior = 'smooth') => {
		const el = track.current;
		const li = el?.children[i];
		if (!li) return;
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: calm ? 'auto' : behavior });
	}, []);

	useEffect(() => {
		goTo(latest, 'instant');
		settle();
		window.addEventListener('resize', settle);
		return () => {
			window.removeEventListener('resize', settle);
			cancelAnimationFrame(frame.current);
		};
	}, [goTo, settle, latest]);

	const onScroll = () => {
		cancelAnimationFrame(frame.current);
		frame.current = requestAnimationFrame(settle);
	};

	const issue = issues[active] ?? issues[latest];
	const title = issue.upcoming ? issue.coming?.title ?? 'The next issue' : issue.cover?.title ?? '';
	const line = issue.upcoming ? issue.coming?.line : issue.cover?.summary;

	return (
		<section className="shelf" aria-labelledby="shelf-heading">
			<h2 id="shelf-heading" className="sr-only">The magazine, issue by issue</h2>
			<ul className="shelf-track" ref={track} onScroll={onScroll}>
				{issues.map((it, i) => (
					<li key={it.id} className={i === active ? 'is-front' : ''}>
						{it.upcoming ? (
							<div className="shelf-item"><MagazineCover issue={it} /></div>
						) : (
							<Link to={issueHref(it)} onFocus={() => goTo(i)} className="shelf-item no-underline" aria-label={`Open issue ${it.number}, ${it.month} ${it.year}. Cover story: ${it.cover?.title}`}>
								<MagazineCover issue={it} eager={i === latest} />
							</Link>
						)}
					</li>
				))}
			</ul>
			<div className="shelf-edge" aria-hidden="true" />

			<div className="shelf-info ins-wrap">
				<button type="button" className="shelf-arrow" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous issue"><ChevronLeft size={22} /></button>
				<div className="shelf-words" aria-live="polite" key={issue.id}>
					<p className="shelf-date">{issue.upcoming ? `Coming in ${issue.month}` : `${issue.month} ${issue.year}`}</p>
					<p className="shelf-title"><Rising text={title} /></p>
					{line && <p className="shelf-line">{line}</p>}
					{issue.upcoming && issue.letter.length > 0 && (
						<p className="shelf-links"><Link to={issueHref(issue)} className="shelf-read no-underline">Read Drew&rsquo;s letter</Link></p>
					)}
					{!issue.upcoming && (
						<p className="shelf-links">
							<Link to={issue.cover.to} className="shelf-read no-underline">Read the cover story</Link>
							<Link to={issueHref(issue)}>See all {issue.stories.length} stories</Link>
						</p>
					)}
				</div>
				<button type="button" className="shelf-arrow" onClick={() => goTo(active + 1)} disabled={active === issues.length - 1} aria-label="Next issue"><ChevronRight size={22} /></button>
			</div>
		</section>
	);
};

/** The book's title, wherever it appears in a letter, links to its page. */
const BOOK = 'Love, Lust, and Leadership';
const withBook = p => {
	const [before, after] = p.split(BOOK);
	return after === undefined ? p : <>{before}<Link to="/love-lust-and-leadership"><em>{BOOK}</em></Link>{after}</>;
};

/** The month's letter. */
export const IssueLetter = ({ issue }) => (
	<div className="ins-letter-body">
		<p className="mag-panel-label">{issue.month} {issue.year}</p>
		<h2 className="ins-letter-title">A letter from Drew</h2>
		{issue.letter.map((p, i) => <p key={p} className={i === 0 ? 'ins-letter-lede' : undefined}>{withBook(p)}</p>)}
		<p className="ins-letter-sign">
			Drew
			<span>Andrew Boyton, counsellor and psychotherapist</span>
		</p>
	</div>
);

/** One issue, opened: its cover beside a numbered index of every story in it. */
export const OpenIssue = ({ issue, issues }) => {
	const others = issues.filter(i => i.id !== issue.id && !i.upcoming);
	return (
		<section id="issue" className="issue" aria-label={`${issue.month} ${issue.year} issue`}>
			<div className="ins-wrap issue-grid">
				<div className="issue-cover">
					{issue.cover ? (
						<Link to={issue.cover.to} className="shelf-item no-underline" aria-label={`Read the cover story: ${issue.cover.title}`}>
							<MagazineCover issue={issue} eager />
						</Link>
					) : <MagazineCover issue={issue} />}
				</div>
				{issue.upcoming ? <IssueLetter issue={issue} /> : <div>
					<p className="mag-panel-label">Issue {issue.number}</p>
					<h2 className="ins-h2 issue-title">{issue.month} {issue.year}</h2>
					<ol className="issue-index">
						{issue.stories.map((p, i) => (
							<li key={p.to} style={{ animationDelay: `${Math.min(i, 10) * 45}ms` }}>
								<Link to={p.to} className="no-underline">
									<span className="issue-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
									<span>
										<span className="ins-contents-sec">{p === issue.cover ? 'Cover story' : p.section || p.topic}</span>
										<span className="issue-story">{p.title}</span>
									</span>
								</Link>
							</li>
						))}
					</ol>
					<p className="issue-more">
						<Link to="/insights">Back to the shelf</Link>
						{others.map(i => <Link key={i.id} to={issueHref(i)}>{i.month} {i.year}</Link>)}
					</p>
				</div>}
			</div>
			{!issue.upcoming && issue.letter.length > 0 && <div className="issue-letter"><div className="ins-wrap"><IssueLetter issue={issue} /></div></div>}
		</section>
	);
};
