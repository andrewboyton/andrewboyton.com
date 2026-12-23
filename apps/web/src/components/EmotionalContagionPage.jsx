import React from 'react';
import { Link } from 'react-router';
import EditorialArticle, { H2, H3, articleLinkClass } from '@/components/EditorialArticle';
import { PullQuote, KeyInsight, InPractice, NumberedFramework, Checklist } from '@/components/EditorialComponents';

/** "Emotional contagion" (Dec 2026) on the shared editorial layout. */

export const ARTICLE = {
	path: '/insights/emotional-contagion-relationships-leamington-spa',
	title: 'Emotional contagion: are you carrying someone else’s mood?',
	subtitle: 'How moods travel through couples and families, and how to put down the ones that aren’t yours',
	description: "Ever catch a partner or family member's bad mood? Discover how emotional contagion affects relationships and explore supportive counselling in Leamington Spa.",
	date: '2026-12-04',
	minutes: 8,
	hero: '/emotional-contagion-bw-hero.webp',
	heroAlt: 'Black-and-white photograph of a man in a coat and rucksack arriving home, seen from behind, as his partner stands at the kitchen counter holding a mug.',
	faq: [
		{ q: "What is emotional contagion in a relationship?", a: "Emotional contagion is the subconscious process of mimicking and absorbing the feelings, posture, and tone of the people around you. In a relationship or family home, one person's stress, anxiety, or irritability can quickly ripple through the household, leaving everyone else feeling tense or exhausted without realising why." },
		{ q: "Why do I absorb my partner's or family member's bad mood so easily?", a: "Humans are wired for empathy and social connection, which helps us bond with the people we love. However, if you naturally take on the role of peacemaker or feel responsible for keeping everyone happy, it is very easy to cross the line from supporting a loved one to absorbing their emotional weather as your own." },
		{ q: "How can I stop catching other people's negative emotions at home?", a: "Start by pausing for ten seconds when your mood shifts and asking, 'Did this feeling start with me, or did I pick it up from someone else?' Taking a brief breather, such as making a cup of tea in another room, slowing your breathing or consciously relaxing your shoulders, helps reset your nervous system so you can stay supportive without taking on their stress." },
		{ q: "How can counselling in Leamington Spa help with family and relationship stress?", a: "Working with a qualified counsellor offers a calm, confidential space to untangle what belongs to you and what you are carrying for others. Through counselling in Leamington Spa, you can explore recurring relationship patterns, build healthier emotional boundaries, and feel more grounded at home." },
	],
};

const SECTIONS = [
	{ id: 'what-is-emotional-contagion', label: 'What is emotional contagion?' },
	{ id: 'why-home-is-so-contagious', label: 'Why the people we live with are the most contagious' },
	{ id: 'how-it-shows-up', label: 'How it shows up at home' },
	{ id: 'heavy-rucksack', label: 'The heavy rucksack: signs you are carrying a mood that isn’t yours' },
	{ id: 'self-check', label: 'A quick self-check' },
	{ id: 'emotional-boundaries', label: 'Emotional boundaries in families' },
	{ id: 'more-than-a-mood', label: 'When it is more than a passing mood' },
	{ id: 'how-counselling-helps', label: 'How counselling can help' },
];

const EmotionalContagionPage = () => (
	<EditorialArticle
		title={ARTICLE.title}
		subtitle={ARTICLE.subtitle}
		variant="magazine"
		opening="intellectual"
		kicker="Psychology"
		series="The Emotional Landscape"
		titleAccent="someone else’s mood?"
		further={[
			{ slug: 'walking-on-eggshells-in-a-relationship', why: 'When managing someone’s mood has turned into managing their reactions.' },
			{ slug: 'the-most-complex-thing-two-people-ever-build', why: 'Why the space between two people has a life of its own.' },
			{ slug: 'is-therapy-worth-the-investment', why: 'If you are wondering whether counselling is worth the time and money.' },
		]}
		minutes={ARTICLE.minutes}
		date={ARTICLE.date}
		topic={{ label: 'Couples and families', to: '/couples-counselling' }}
		hero={ARTICLE.hero}
		heroAlt={ARTICLE.heroAlt}
		sections={SECTIONS}
		faq={ARTICLE.faq}
		inviteHeading="You don’t have to carry it all"
		inviteBody={
			<>
				<p>
					If you have recognised yourself somewhere in this article, perhaps as the one who soaks everything up, or the one whose moods seem to set the weather at home, you are very welcome to get in touch. I offer{' '}
					<Link to="/contact" className={articleLinkClass}>counselling in Leamington Spa</Link> and online, for individuals, couples and families.
				</p>
				<p>No pressure, no script. Just a conversation about what is going on, and whether working together might help.</p>
			</>
		}
		closing="Moods are catching. But you get a say in which ones you keep."
	>
		<div className="eggshells-opening">
			<p>Have you ever walked into the kitchen after work in a perfectly good mood, and walked out ten minutes later feeling dreadful?</p>
		</div>
		<p>
			Nothing happened, exactly. Nobody said anything unkind. Your partner was just a bit quiet, a bit clipped, banging the cupboard doors a little harder than strictly necessary. And somehow, by the time the kettle had boiled, their mood had become
			your mood.
		</p>
		<p>
			Or perhaps it works the other way round. You have had a grim crawl home on the M40. You come through the door tense and tired, and within half an hour the children are bickering, the dog is restless and everyone is snapping at everyone else.
		</p>
		<p>
			There is a name for this, and it is not &ldquo;being oversensitive&rdquo;. It is called <strong>emotional contagion</strong>, and it is one of the most ordinary, most human and most overlooked things that happen in relationships and families.
		</p>

		<PullQuote>Not every mood you feel is yours to carry.</PullQuote>

		<H2 id="what-is-emotional-contagion">What is emotional contagion?</H2>
		<p>
			Put simply, emotional contagion is the way moods spread from one person to another, often without anyone noticing. Psychologists Elaine Hatfield, John Cacioppo and Richard Rapson, who studied it in depth in the 1990s, described it as our
			tendency to automatically mirror the facial expressions, voices, postures and movements of the people around us, and in doing so, to drift towards feeling what they feel.
		</p>
		<p>
			It happens fast and mostly below awareness. Someone frowns, and your own face tightens a fraction. Someone sighs heavily, and your shoulders creep up. Your body copies theirs, and your feelings follow your body. Before you know it, you are
			catching other people&rsquo;s moods the way you might catch a cold in a busy office.
		</p>
		<p>
			None of this is a flaw. It is part of how we connect. It is why a friend&rsquo;s laugh can lift you, and why a calm voice can settle a frightened child. The same wiring that lets us share joy also lets us absorb stress, irritability and low
			mood.
		</p>

		<H2 id="why-home-is-so-contagious">Why the people we live with are the most contagious</H2>
		<p>You can shrug off a grumpy stranger on the Parade. The people you share a home with are a different matter.</p>
		<ul className="eggshells-list">
			<li><strong>We pay close attention to them.</strong> We are tuned in to the faces and voices of the people we love, often more than we realise.</li>
			<li><strong>Their moods affect us practically.</strong> If your partner is stressed about money or work, it is your evening, your weekend and your plans that change too.</li>
			<li><strong>We spend a lot of time together.</strong> Shared kitchens, shared sofas, shared car journeys. There is no meeting room to escape to.</li>
			<li><strong>Old patterns run deep.</strong> Many of us learnt as children to watch a parent&rsquo;s mood carefully, because so much depended on it. That early radar does not always switch off when we grow up.</li>
		</ul>

		<H2 id="how-it-shows-up">How it shows up at home</H2>
		<H3>In couples</H3>
		<p>
			One partner comes home flat. The other tries to cheer them up, fails, and ends up flat too. Or one partner is anxious, the other becomes anxious about the anxiety, and the whole evening becomes a quiet competition over who is having the harder
			time. Sometimes it looks like irritability bouncing back and forth across the kitchen until neither of you can remember who started it.
		</p>
		<H3>Between parents and children</H3>
		<p>
			Children are remarkable mood detectors. They may not understand why mum or dad is tense, but they feel it, and they often show it in their behaviour rather than their words. The reverse is true too: a teenager&rsquo;s storm cloud can hang over
			the entire house.
		</p>
		<H3>Across the whole family</H3>
		<p>
			Families can develop something like their own weather system. There may be one person whose mood sets the forecast for everyone else, and one person who quietly works hard to keep things sunny. If you are the second person, you may be very
			good at absorbing other people&rsquo;s emotions and not very good at noticing your own.
		</p>

		<H2 id="heavy-rucksack">The heavy rucksack: signs you are carrying a mood that isn&rsquo;t yours</H2>
		<p>
			Imagine picking up the wrong rucksack at Leamington Spa station. It looks a bit like yours, so you sling it on and head off. It is only halfway up the hill that you start wondering why it is so heavy, and why there are someone else&rsquo;s
			boots inside.
		</p>
		<p>Emotional contagion can feel like that. You may be carrying something that is not yours if you notice that:</p>
		<Checklist>
			<li>your mood changes noticeably depending on who is in the room</li>
			<li>you feel tense or on edge before you have even worked out why</li>
			<li>you find it hard to relax until a particular person seems settled</li>
			<li>you take on responsibility for fixing other people&rsquo;s bad days</li>
			<li>you feel drained after time with someone, even when nothing went wrong</li>
			<li>you struggle to tell where their feelings end and yours begin.</li>
		</Checklist>
		<p>Some people describe themselves as an &ldquo;emotional sponge&rdquo;. Sponges are useful. But a sponge that never gets wrung out gets heavy.</p>

		<H2 id="self-check">A quick self-check</H2>
		<p>Make yourself a cup of tea, find a quiet five minutes, and be honest with yourself. There are no right answers here, only useful ones.</p>
		<NumberedFramework
			title="Three questions to ask yourself"
			items={[
				{ title: 'Whose mood am I in right now?', body: 'If you feel tense, low or irritable, pause and ask: did this start with me, or did I pick it up from someone else today?' },
				{ title: 'What is it costing me?', body: 'Is someone else’s stress, irritability or low mood spilling into your sleep, your appetite, your work, or your ability to enjoy your own time?' },
				{ title: 'What would I feel if they felt better?', body: 'If your sense of calm depends almost entirely on how someone else is doing, that is worth noticing, with kindness rather than judgement.' },
			]}
		/>
		<p>If your answers surprised you, that is not a failing. It is information. And information is where change usually begins.</p>

		<H2 id="emotional-boundaries">Emotional boundaries in families</H2>
		<KeyInsight>
		<p>
			An emotional boundary is not a wall. It does not mean caring less or shutting people out. It is more like the difference between sitting with someone in the rain and lying down in the puddle with them. You can be close, warm and supportive,
			and still keep hold of your own sense of calm.
		</p>
		</KeyInsight>
		<p>A few things that can help:</p>
		<InPractice>
		<ul className="eggshells-list">
			<li>
				<strong>Name it, gently.</strong> &ldquo;I think I&rsquo;ve picked up some of your stress&rdquo; is very different from &ldquo;you&rsquo;ve put me in a bad mood&rdquo;. One invites connection; the other invites an argument.
			</li>
			<li><strong>Notice your body first.</strong> Tight jaw, held breath, raised shoulders. Your body often knows you have caught something before your mind does.</li>
			<li>
				<strong>Create a small pause at the door.</strong> A few minutes in the car before you go in, a walk round the block, or ten quiet minutes before anyone asks anything of anyone. A short stroll through Jephson Gardens can do more than you might
				think.
			</li>
			<li>
				<strong>Offer support without taking ownership.</strong> &ldquo;That sounds really hard. How can I help?&rdquo; is caring. Feeling that you must make the bad mood go away is a much heavier job.
			</li>
			<li><strong>Check in with yourself, not just with them.</strong> Ask how you are doing, and wait long enough to hear the answer.</li>
		</ul>
		</InPractice>

		<H2 id="more-than-a-mood">When it is more than a passing mood</H2>
		<p>
			Everyone has off days, and absorbing a little of each other&rsquo;s weather is part of sharing a life. But it is worth paying closer attention if a low or irritable mood in your home has gone on for weeks, if you are losing sleep over it, or
			if you are starting to feel low or anxious yourself much of the time.
		</p>
		<p>
			Sometimes a persistently low mood in someone you live with is a sign that they need support of their own, and caring for them is easier when you are not running on empty. And sometimes the pattern is less about moods and more about fear: if
			you find yourself constantly managing someone&rsquo;s reactions so that things do not go badly, you may find{' '}
			<Link to="/insights/walking-on-eggshells-in-a-relationship" className={articleLinkClass}>Walking on eggshells in a relationship</Link> useful. If you ever feel frightened, controlled or unsafe at home, that is not emotional contagion, and you
			deserve specialist support. You can read more about my work with{' '}
			<Link to="/specialisms/abuse-and-coercive-dynamics" className={articleLinkClass}>abuse and coercive dynamics</Link>, or in an emergency call 999.
		</p>

		<H2 id="how-counselling-helps">How counselling can help</H2>
		<p>Counselling offers a space that belongs to you, where you do not have to manage anybody else&rsquo;s mood for an hour. That alone can be a relief.</p>
		<ul className="eggshells-list">
			<li>
				In <Link to="/individual-therapy" className={articleLinkClass}>individual therapy</Link>, we can explore why you might be so finely tuned to other people&rsquo;s feelings, where that pattern began, and how to look after your own wellbeing
				without becoming distant.
			</li>
			<li>
				In <Link to="/couples-counselling" className={articleLinkClass}>couples counselling</Link>, we can slow down the moments when moods bounce back and forth between you, so that you can each understand what is yours, what is shared, and what
				you need from each other.
			</li>
			<li>
				In <Link to="/individual-therapy" className={articleLinkClass}>individual therapy</Link>, we can look at the family weather system you live in, so that you don&rsquo;t have to be the permanent forecaster or the permanent storm.
			</li>
		</ul>
		<p>Counselling cannot promise that nobody at home will ever have a bad day again. What it can offer is more understanding, more choice, and a little more room to breathe.</p>
	</EditorialArticle>
);

export default EmotionalContagionPage;
