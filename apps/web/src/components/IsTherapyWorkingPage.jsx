import React from 'react';
import { Link } from 'react-router';
import EditorialArticle, { H2, articleLinkClass } from '@/components/EditorialArticle';
import { PullQuote } from '@/components/EditorialComponents';

/** "Is my therapy working?" rewritten to the Voice and Image Style Guide (Dec 2026). */

export const ARTICLE = {
	path: '/insights/is-therapy-working',
	title: 'Is my therapy working?',
	subtitle: 'Why progress is so hard to see from the inside, and what to look for instead',
	description:
		'Wondering whether counselling is helping? A therapist on why progress is hard to see from the inside, the small signs that change is happening, and what to do if it isn’t.',
	date: '2026-12-23',
	minutes: 7,
	hero: '/is-therapy-working-bw-hero.webp',
	heroAlt: 'Black-and-white photograph of a woman in a dark wool coat, seen from behind, pausing in an open doorway with her keys in her hand as she leaves.',
	faq: [
		{
			q: 'How do I know if my therapy is working?',
			a: 'Look for small, ordinary shifts rather than big breakthroughs: catching a familiar thought sooner, an argument ending sooner, saying no without the world falling in, or noticing your body tense before you react. Looking back at what brought you to therapy in the first place often shows more change than you can feel week to week.',
		},
		{
			q: 'Is it normal to feel worse before feeling better in therapy?',
			a: 'It can be. Therapy often brings up feelings you’ve kept at arm’s length for a long time, and that can feel worse for a while. What matters is whether you feel safe and understood while it happens. Feeling unsettled is common; feeling dismissed, judged or unsafe is not, and is worth raising straight away.',
		},
		{
			q: 'What should I do if I feel therapy isn’t helping?',
			a: 'Say so in your next session. A good therapist will welcome it, because your doubt is useful information about the work. Together you can look again at what you came for and how you are working. If, after an honest conversation, it still doesn’t fit, it is fine to try a different therapist.',
		},
		{
			q: 'Does the relationship with my therapist matter?',
			a: 'Yes. Decades of research suggest that the working relationship between client and therapist is one of the strongest predictors of whether therapy helps, across many different approaches. Feeling understood, able to disagree, and safe enough to be honest all matter.',
		},
	],
};

const SECTIONS = [
	{ id: 'hard-to-see', label: 'Why progress is so hard to see from the inside' },
	{ id: 'small-signs', label: 'What change usually looks like first' },
	{ id: 'worse-before-better', label: 'When it feels worse before it feels better' },
	{ id: 'the-relationship', label: 'The relationship in the room' },
	{ id: 'why-you-came', label: 'Look back at why you came' },
	{ id: 'say-it', label: 'Say it in the room' },
];

const IsTherapyWorkingPage = () => (
	<EditorialArticle
		title={ARTICLE.title}
		subtitle={ARTICLE.subtitle}
		variant="magazine"
		opening="reflective"
		titleAccent="working?"
		kicker="Personal Growth"
		series="From the Consulting Room"
		minutes={ARTICLE.minutes}
		date={ARTICLE.date}
		topic={{ label: 'How therapy works', to: '/individual-therapy' }}
		hero={ARTICLE.hero}
		heroAlt={ARTICLE.heroAlt}
		sections={SECTIONS}
		faq={ARTICLE.faq}
		inviteHeading="If you’re wondering about therapy"
		inviteBody={
			<>
				<p>
					Whether you’re thinking about starting therapy, or unsure about the therapy you’re already in, you’re welcome to get in touch. I offer <Link to="/individual-therapy" className={articleLinkClass}>individual counselling</Link> and{' '}
					<Link to="/couples-counselling" className={articleLinkClass}>couples counselling</Link> in Leamington Spa and online.
				</p>
				<p>No pressure and no script. Just a conversation about what’s going on, and whether working together might help.</p>
			</>
		}
		closing="You don’t have to feel better every week for something to be getting better."
	>
		<div className="eggshells-opening">
			<p>You’re walking back to the car after your sixth session, and a small, awkward question arrives before you’ve found your keys. Is this actually doing anything?</p>
		</div>
		<p>
			You talked for fifty minutes. It felt useful at the time, mostly. But last weekend’s argument at home went the way it always goes. The 3 am worry still turns up on schedule. And you’re paying for this. So somewhere between the car park and the
			kettle, you start rehearsing whether to cancel next week.
		</p>
		<p>
			If that sounds familiar, you’re in good company. Most people wonder this at some point, and it’s a fair question to ask. It isn’t disloyal to your therapist, and it isn’t a sign that you’re doing therapy wrong.{' '}
			<strong>It’s usually a sign that you’re taking it seriously.</strong>
		</p>
		<p>The trouble is that therapy is one of the hardest places to judge your own progress, for reasons that have very little to do with whether it’s working.</p>

		<H2 id="hard-to-see">Why progress is so hard to see from the inside</H2>
		<p>
			Anyone with children will know this one. You see them every day, so you never quite see them grow. Then an aunt who hasn’t visited since the summer walks in at Christmas and says, before her coat is off, “Haven’t you shot up?” She isn’t
			cleverer than you. She just wasn’t standing quite so close.
		</p>
		<p>
			Change in therapy tends to work the same way. We live inside our own heads all week, so the shifts are small, gradual and easy to miss. We also tend to measure ourselves on our worst days rather than our ordinary ones, and we remember the argument far
			more vividly than the three evenings that didn’t turn into one.
		</p>
		<p>So rather than asking “Do I feel better?”, which can change by the hour, it often helps to step back the way the aunt does, and ask a slightly different question: what am I doing now that I wasn’t doing when I started?</p>

		<PullQuote>You don’t always see yourself grow. Other people often do first.</PullQuote>

		<H2 id="small-signs">What change usually looks like first</H2>
		<p>Real change is rarely dramatic. It tends to show up in small, ordinary moments, often before we have the words for it. You might notice that:</p>
		<ul className="eggshells-list">
			<li>you catch a familiar thought sooner, and recognise it as a pattern rather than the truth;</li>
			<li>an argument still happens, but it ends sooner, or someone comes back to repair it;</li>
			<li>you say no to something, and the sky doesn’t fall in;</li>
			<li>you notice your shoulders rising or your jaw tightening before you react, rather than afterwards;</li>
			<li>you talk in a session about something you have never said out loud to anyone;</li>
			<li>someone close to you says, almost in passing, that you seem a bit different.</li>
		</ul>
		<p>Each one looks small on its own. Together, they are usually what change looks like while it is still happening.</p>

		<H2 id="worse-before-better">When it feels worse before it feels better</H2>
		<p>
			Here is the part that catches many people out. Sometimes therapy feels worse for a while. Feelings you’ve kept at arm’s length for years start to come closer. Memories surface. You might leave a session more unsettled than when you arrived.
		</p>
		<p>
			That can be a sign the work is reaching something that matters, not a sign that it’s failing. But there is an important difference worth holding on to. Feeling unsettled is common. Feeling dismissed, judged, ashamed or unsafe is not. If therapy is
			leaving you feeling smaller rather than more understood, that is something to raise straight away.
		</p>
		<p>
			And if at any point you feel unable to keep yourself safe, please don’t wait for your next session. Call 999 in an emergency, NHS 111, or Samaritans on 116 123, any time, day or night.
		</p>

		<H2 id="the-relationship">The relationship in the room</H2>
		<p>
			Of everything that shapes whether therapy helps, one of the most consistent is the relationship itself. Decades of research across many different approaches suggest that the working relationship between client and therapist is one of the strongest
			predictors of a good outcome. The method matters. The person you’re sitting with, and how it feels to sit with them, matters at least as much.
		</p>
		<p>A few honest questions can tell you a lot:</p>
		<ul className="eggshells-list">
			<li>Do I feel understood here, even when I’m not explaining myself well?</li>
			<li>Could I disagree with my therapist, and would it be all right if I did?</li>
			<li>Am I editing what I say, and if so, what am I leaving out?</li>
		</ul>
		<p>
			Every relationship has its moments of misunderstanding, and the therapy relationship is no different. What matters is whether those moments can be talked about and repaired. In my experience, some of the most useful work happens in exactly those
			conversations.
		</p>

		<H2 id="why-you-came">Look back at why you came</H2>
		<p>
			Most people arrive in therapy with something specific: anxiety that won’t settle, a relationship in trouble, a loss, a decision, or simply a sense that something isn’t right. It’s worth looking back at that now. Is it still the thing you want help
			with, or has it changed shape?
		</p>
		<p>
			In Transactional Analysis, the approach I trained in, this is called a contract: a clear, shared agreement about what you want from therapy and how you’ll know when you’ve got there. It isn’t a legal document. It’s more like a map you draw
			together and keep checking against the ground. Goals often shift as the work goes on, and that’s fine. What matters is that you both know what you are working towards now.
		</p>

		<H2 id="say-it">Say it in the room</H2>
		<p>
			If you’re unsure whether therapy is helping, the most useful thing you can do is say so, in the session, to your therapist. That can feel rude, or risky, as though you’re criticising someone who is trying to help. It isn’t. It’s some of the most
			useful information a therapist can be given, and a good one will welcome it.
		</p>
		<p>
			I would always rather know. It gives us the chance to look again at what you came for, what’s working, what isn’t, and whether we need to work differently. And if, after an honest conversation, it still doesn’t feel right, it is completely fine
			to try a different therapist. Finding the right fit is part of the work, not a failure of it.
		</p>

		<aside className="eggshells-checkin" aria-labelledby="checkin-heading">
			<p id="checkin-heading" className="eggshells-checkin-title">Some questions to sit with before your next session</p>
			<ol className="eggshells-olist">
				<li>What am I doing now that I wasn’t doing when I started?</li>
				<li>What have I been side-stepping in sessions, and why?</li>
				<li>What would I like to be different three months from now?</li>
				<li>Is there something I haven’t yet said to my therapist about how this is going?</li>
			</ol>
		</aside>
		<p>You don’t need tidy answers. Bringing even one of these questions into the room is often enough to move things on.</p>
	</EditorialArticle>
);

export default IsTherapyWorkingPage;
