import React from 'react';
import { Link } from 'react-router';
import EditorialArticle, { H2, articleLinkClass } from '@/components/EditorialArticle';
import { PullQuote } from '@/components/EditorialComponents';

/** "Is therapy worth the investment?" on the shared editorial layout (Dec 2026). Text unchanged. */

export const ARTICLE = {
	path: '/insights/is-therapy-worth-the-investment',
	title: 'Is therapy worth the investment?',
	subtitle: 'What the evidence says, what therapy can realistically offer, and how to think about the cost',
	description: 'Is counselling or psychotherapy worth the cost? Explore the evidence, benefits and value of therapy with Andrew Boyton in Leamington Spa.',
	date: '2026-11-05',
	minutes: 5,
	hero: '/is-therapy-worth-it-bw-hero.webp',
	heroAlt: 'Black-and-white photograph of a man in an armchair by a window, a notebook open on his knee, looking out.',
	faq: [
		{ q: "Is counselling worth the money?", a: "There is no answer that fits everyone, but there is good evidence that psychological therapies can help with a range of difficulties, and NICE recommends them for conditions such as depression, anxiety, PTSD and OCD. What matters is whether the process offers something meaningful to you." },
		{ q: "How many therapy sessions will I need?", a: "It depends on you, your circumstances, the therapeutic approach and what you hope to explore. Some people benefit from a relatively short period of therapy; others need, or choose, to work over a longer period." },
		{ q: "What is the first step with Andrew Boyton, and is it free?", a: "Yes, the first step is free: a free initial conversation, which is a short phone call followed by a 30-minute session, face to face in Leamington Spa or online. There is no obligation to continue, and current fees are on the fees page." },
	],
};

const ext = (href, label) => (
	<a href={href} target="_blank" rel="noopener" className={articleLinkClass}>
		{label}
	</a>
);

const SECTIONS = [
	{ id: 'evidence', label: 'What does the evidence tell us?' },
	{ id: 'cost-of-not-addressing', label: 'What is the cost of not addressing difficulties?' },
	{ id: 'worthwhile-investment', label: 'Is therapy a worthwhile investment?' },
	{ id: 'realistic-offer', label: 'What can therapy realistically offer?' },
	{ id: 'the-cost', label: 'What about the cost?' },
	{ id: 'understanding-yourself', label: 'An investment in understanding yourself and your relationships' },
];

const IsTherapyWorthItPage = () => (
	<EditorialArticle
		title={ARTICLE.title}
		subtitle={ARTICLE.subtitle}
		variant="magazine"
		opening="intellectual"
		titleAccent="worth the investment?"
		kicker="Psychology"
		series="From the Consulting Room"
		minutes={ARTICLE.minutes}
		date={ARTICLE.date}
		topic={{ label: 'Getting started' }}
		hero={ARTICLE.hero}
		heroAlt={ARTICLE.heroAlt}
		sections={SECTIONS}
		faq={ARTICLE.faq}
		closing="Therapy is an investment in yourself. It’s worth taking the time to choose it well."
		inviteHeading="Is therapy right for you?"
		inviteBody={
			<>
				<p>
					Deciding whether to begin therapy is a personal decision. It’s reasonable to consider the financial commitment, ask questions and take your time. If you would like to explore whether{' '}
					<Link to="/leamington-spa-counselling" className={articleLinkClass}>counselling in Leamington Spa</Link> or online might be helpful, you’re welcome to get in touch. We can discuss what brings you to therapy, the approach I offer and the practical arrangements, including fees.
				</p>
				<p>There is no obligation to begin therapy simply because you make an enquiry.</p>
			</>
		}
	>
		<div className="eggshells-opening">
			<p>You’ve found a therapist you like the sound of. You’ve read their About page twice. Then you reach the fees page, and a more awkward question arrives: is this actually worth the money?</p>
		</div>
		<p>It’s a fair question, and an honest one, especially when the cost of living is weighing on so many of us. Therapy is a real financial commitment, and it’s reasonable to want some idea of what you might get from it before you decide.</p>
		<p>There isn’t one answer that fits everyone. But there is good evidence that talking therapies help many people with a wide range of difficulties, and it’s worth knowing what that evidence says, what it doesn’t, and what to expect from the work itself.</p>

		<H2 id="evidence">What does the evidence tell us?</H2>
		<p>The National Institute for Health and Care Excellence (NICE) publishes evidence-based guidance on the treatment and management of a range of mental health difficulties in England.</p>
		<p>
			NICE recommends psychological therapies as treatment options for a number of conditions, including {ext('https://www.nice.org.uk/guidance/ng222', 'depression')}, {ext('https://www.nice.org.uk/guidance/cg113', 'generalised anxiety disorder and panic disorder')},{' '}
			{ext('https://www.nice.org.uk/guidance/ng116', 'post-traumatic stress disorder (PTSD)')} and {ext('https://www.nice.org.uk/guidance/cg31', 'obsessive-compulsive disorder (OCD)')}.
		</p>
		<p>
			These recommendations are based on clinical research into the effectiveness of different treatments. Importantly, NICE doesn’t recommend the same therapy, or the same number of sessions, for every condition. Each guideline sets out specific
			approaches for specific difficulties. For example, the {ext('https://www.nice.org.uk/guidance/ng222', 'NICE guideline on depression in adults')} lists a range of treatment options, including cognitive behavioural therapy, behavioural activation,
			interpersonal psychotherapy, counselling and short-term psychodynamic psychotherapy, and emphasises matching treatment to the person&rsquo;s needs and preferences.
		</p>
		<p>
			It’s also worth being clear that research into a particular therapy for a particular condition isn’t the same as a promise about any one person&rsquo;s experience of counselling or psychotherapy. Research describes what tends to help groups of
			people; it can’t guarantee an individual outcome.
		</p>
		<p>
			Psychological therapy isn’t simply a nice idea. For many people, it can provide an effective and structured way of understanding difficulties, developing new ways of responding and improving emotional wellbeing. The right approach depends on
			the individual, their circumstances and the nature of their difficulties.
		</p>

		<H2 id="cost-of-not-addressing">What is the cost of not addressing difficulties?</H2>
		<p>It’s also worth considering the impact that unresolved emotional and psychological difficulties can have on everyday life.</p>
		<p>Anxiety, depression and other mental health difficulties can affect:</p>
		<ul className="eggshells-list">
			<li>our ability to concentrate and function at work</li>
			<li>our relationships with partners, family and friends</li>
			<li>our physical health and general wellbeing</li>
			<li>our confidence and sense of self</li>
			<li>our ability to enjoy life and engage with the things that matter to us.</li>
		</ul>
		<p>For some people, these difficulties can become harder to manage without support.</p>
		<p>
			This doesn’t mean that everyone needs therapy, or that choosing not to begin therapy is a failure. It simply recognises that emotional difficulties can have a real impact on our lives, and that seeking support can be a worthwhile step.
		</p>

		<H2 id="worthwhile-investment">Is therapy a worthwhile investment?</H2>
		<p>A course of counselling or psychotherapy may involve a number of sessions over a period of time.</p>
		<p>
			Some people benefit from a relatively short period of therapy. Others need, or choose, to work over a longer period. The number of sessions depends on the individual, their circumstances, the therapeutic approach and what they hope to explore.
		</p>
		<p>
			<Link to="/individual-therapy" className={articleLinkClass}>Individual therapy</Link> offers an opportunity to dedicate time and attention to understanding yourself, recognising familiar patterns and developing different ways of responding to
			difficulties. <Link to="/psychotherapy" className={articleLinkClass}>Psychotherapy</Link> can offer space to explore these patterns in greater depth, often over a longer period.
		</p>
		<p>
			For couples, <Link to="/couples-counselling" className={articleLinkClass}>couples counselling</Link> can provide a space to understand one another more deeply, address relationship difficulties or consciously develop a stronger connection. For
			couples who would like a more defined structure, I also offer an <Link to="/packages" className={articleLinkClass}>eight-session couples programme</Link>.
		</p>
		<p>
			The value of therapy isn’t simply measured by the number of sessions completed. It may also be reflected in the understanding, awareness and changes that emerge through the process. If you’re already in therapy and wondering whether it is
			helping, you may find <Link to="/insights/is-therapy-working" className={articleLinkClass}>Is Therapy Working?</Link> useful.
		</p>

		<PullQuote>What matters is whether the process offers something meaningful to you.</PullQuote>

		<H2 id="realistic-offer">What can therapy realistically offer?</H2>
		<p>Therapy is not a magic fix, and no ethical therapist should promise guaranteed results.</p>
		<p>What it can offer is a structured and supportive process for exploring difficulties, developing greater understanding and considering different ways of moving forward.</p>
		<p>Depending on the person and the therapeutic approach, this may involve:</p>
		<ul className="eggshells-list">
			<li>understanding the experiences that have shaped you</li>
			<li>recognising patterns in thoughts, feelings and relationships</li>
			<li>developing greater emotional awareness</li>
			<li>exploring difficult experiences in a supportive setting</li>
			<li>finding different ways of responding to familiar difficulties</li>
			<li>developing a greater understanding of yourself and others.</li>
		</ul>
		<p>Therapy is a collaborative process. The relationship between therapist and client, the therapeutic approach and the individual&rsquo;s circumstances all matter.</p>
		<p>For many people, the opportunity to explore their experiences with care, curiosity and compassion represents genuine value.</p>

		<H2 id="the-cost">What about the cost?</H2>
		<p>It’s important to acknowledge that therapy isn’t financially accessible to everyone.</p>
		<p>
			The cost of living, family commitments and other financial responsibilities are genuine considerations. Choosing to begin therapy should not mean placing yourself or your family under financial pressure.
		</p>
		<p>
			If you’re considering counselling or psychotherapy, it can help to talk through the fees, session arrangements and possible duration of therapy before making any decision. You can also ask about the therapeutic approach and whether it feels
			appropriate for your circumstances.
		</p>
		<p>
			To make that easier, the first step with me is free: a free initial conversation, which is a short phone call followed by a 30-minute session, either face to face in Leamington Spa or{' '}
			<Link to="/online-therapy" className={articleLinkClass}>online</Link>. There is no obligation to continue afterwards. You can see my current fees on the{' '}
			<Link to="/fees" className={articleLinkClass}>counselling and psychotherapy fees page</Link>.
		</p>
		<p>The aim is to make an informed decision that feels right for you.</p>

		<H2 id="understanding-yourself">An investment in understanding yourself and your relationships</H2>
		<p>For some people, therapy is an opportunity to address a particular difficulty.</p>
		<p>For others, it’s a space to explore their experiences, understand themselves more deeply or develop a different relationship with the people around them.</p>
		<p>There is no single reason to seek therapy, and there is no single measure of its value. What matters is whether the process offers something meaningful to you.</p>
	</EditorialArticle>
);

export default IsTherapyWorthItPage;
