import React from 'react';
import { Link } from 'react-router';
import Img from '@/components/Img';
import EditorialArticle, { H2, SafetyPanel, articleLinkClass } from '@/components/EditorialArticle';
import { PullQuote, KeyInsight, ImportantDistinction, Reflection, Checklist } from '@/components/EditorialComponents';

/**
 * "Walking on eggshells in a relationship": an editorial, magazine-style
 * article built into the site (Dec 2026). It replaces the Google Doc version
 * at the same address, /insights/walking-on-eggshells-in-a-relationship.
 * Uses the site's own palette (ivory, navy, gold) and fonts (Cormorant
 * Garamond, Inter); the editorial styles live in index.css under .eggshells.
 */

export const EGGSHELLS = {
	slug: 'walking-on-eggshells-in-a-relationship',
	path: '/insights/walking-on-eggshells-in-a-relationship',
	title: 'Walking on eggshells in a relationship',
	subtitle: 'When keeping the peace means losing yourself',
	description:
		'Walking on eggshells with your partner? Why it happens, when it becomes a pattern, and how individual or couples counselling in Leamington Spa can help.',
	date: '2026-12-02',
	minutes: 10,
	hero: '/walking-on-eggshells-bw-hero.webp',
	heroAlt: 'Black-and-white photograph of a woman on a sofa glancing towards the doorway, where her partner leans against the frame and looks away.',
	reflect: '/walking-on-eggshells-reflection.webp',
	reflectAlt: 'Black-and-white photograph of a woman sitting beside a window holding a mug of tea, looking out thoughtfully.',
	faq: [
		{ q: "What does walking on eggshells mean in a relationship?", a: "It means feeling that you have to watch what you say and do so that you don't upset your partner: rehearsing conversations, softening what you need, or saying “it's fine” when it isn't. Over time it can leave you less sure of your own feelings and judgement." },
		{ q: "Is walking on eggshells a sign of emotional abuse?", a: "Not always. It can grow out of a pattern that both partners are caught in. But if your partner frightens, threatens, humiliates or controls you, or punishes you for disagreeing, that is not simply a communication problem. It can be emotional abuse or coercive control, and your safety comes first." },
		{ q: "Can couples counselling help if we walk on eggshells around each other?", a: "It can help couples understand the pattern that has developed between them, communicate more honestly and find ways of repairing after conflict. Couples therapy is not always appropriate where there is coercive control; individual support and specialist domestic abuse advice come first." },
		{ q: "What if my partner won't come to counselling?", a: "You can begin on your own. Individual therapy can help you understand why you have become so careful, recognise your own boundaries and think about what you need, without having to decide first whether to stay or leave." },
	],
};

const SECTIONS = [
	{ id: 'what-it-means', label: 'What does walking on eggshells mean?' },
	{ id: 'how-did-we-get-here', label: 'How did we get here?' },
	{ id: 'when-it-becomes-a-problem', label: 'When does being careful become a problem?' },
	{ id: 'if-it-is-you', label: 'What if I am the person people walk on eggshells around?' },
	{ id: 'more-than-a-pattern', label: 'When is it more than a difficult relationship pattern?' },
	{ id: 'how-therapy-helps', label: 'How can therapy help?' },
	{ id: 'partner-wont-come', label: 'What if my partner won’t come?' },
	{ id: 'room-for-both', label: 'A relationship should have room for both of you' },
];


const WalkingOnEggshellsPage = () => (
	<EditorialArticle
		title={EGGSHELLS.title}
		subtitle={EGGSHELLS.subtitle}
		variant="magazine"
		opening="cinematic"
		kicker="Relationships"
		series="Relationship Notes"
		titleAccent="eggshells"
		further={[
			{ slug: 'the-most-complex-thing-two-people-ever-build', why: 'Why two decent people can still end up stuck in the same argument.' },
			{ slug: 'emotional-contagion-relationships-leamington-spa', why: 'If you can feel the mood in the house change before anyone speaks.' },
			{ slug: 'key-things-to-include-when-disclosing-infidelity', why: 'On telling the whole truth when honesty feels like a risk.' },
		]}
		minutes={EGGSHELLS.minutes}
		date={EGGSHELLS.date}
		topic={{ label: 'Couples', to: '/couples-counselling' }}
		hero={EGGSHELLS.hero}
		heroAlt={EGGSHELLS.heroAlt}
		sections={SECTIONS}
		faq={EGGSHELLS.faq}
		inviteBody={
			<>
				<p>If you recognise yourself in this article, whether as the person walking on eggshells or the person whose reactions have made a partner feel they must, therapy can provide a place to begin understanding what is happening.</p>
				<p>You do not need to arrive with all the answers.</p>
			</>
		}
		closing="Because a relationship should be somewhere you can breathe. Somewhere you can speak. Somewhere you can belong. Not somewhere you are continually afraid of putting a foot wrong."
	>
			<div className="eggshells-opening">
				<p>Have you ever found yourself rehearsing a conversation before you have it?</p>
			</div>
			<p>Perhaps you want to tell your partner something has upset you. You know what you want to say, but you start wondering how they will take it.</p>
			<p className="eggshells-questions">
				Will they get angry?<br />
				Will they go quiet?<br />
				Will they tell you that you are making a fuss about nothing?<br />
				Will you end up apologising for bringing it up in the first place?
			</p>
			<p>So you change the wording. You soften it. You leave something out. You decide that perhaps now is not the right time. And then, quite possibly, you decide that tomorrow would be better.</p>
			<p>If this sounds familiar, you may be walking on eggshells.</p>
			<p>It is an expression we use quite casually, but the experience behind it can be anything but casual. It can be lonely, exhausting and confusing, particularly when the person you are trying not to upset is someone you love.</p>
			<p>Because here is the difficult thing about relationships: <strong>we can love someone very much and still feel frightened of their reactions.</strong></p>

			<PullQuote>A relationship should be somewhere you can breathe.</PullQuote>

			<H2 id="what-it-means">What does walking on eggshells mean?</H2>
			<p>When we fall in love, we generally hope to find someone with whom we can be ourselves. We want to be known. We want to be understood. We want to be able to say what we think, share what we feel and have the occasional disagreement without wondering whether the relationship is about to fall apart.</p>
			<p>But sometimes, without quite noticing, we begin to <em>manage</em> the relationship rather than live in it.</p>
			<p>We watch our partner’s mood. We listen for a change in their voice. We notice whether they seem distant, irritated or preoccupied. We become rather good at predicting what might upset them.</p>
			<p>At first, this might seem like being thoughtful. We tell ourselves that we are being considerate, that we know our partner well, that we are choosing our battles. And sometimes we are.</p>
			<p>There is nothing wrong with being sensitive to another person’s feelings. In fact, it is one of the things that makes relationships possible. But there is a difference between being considerate and feeling responsible for keeping another person emotionally settled.</p>
			<ImportantDistinction
				left={{ term: 'Consideration says', text: '“I care about how this affects you.”' }}
				right={{ term: 'Walking on eggshells says', text: '“I am afraid of what will happen if I get this wrong.”' }}
			/>
			<p>That is a very different experience.</p>

			<H2 id="how-did-we-get-here">How did we get here?</H2>
			<p>It is tempting to look for the person who started it.</p>
			<p>Perhaps one partner has become more critical. Perhaps the other has become more defensive. Perhaps there has been a betrayal, an argument that was never properly repaired, or years of small disappointments that have accumulated. Often, there is a story behind the pattern.</p>
			<h3 className="eggshells-h3">A cycle that feeds itself</h3>
			<p>One person may experience disagreement as rejection. They become upset, angry or withdrawn.</p>
			<p>The other person learns that expressing a concern can lead to a difficult experience. They begin to avoid raising things.</p>
			<p>The first person then feels shut out, unwanted or unimportant. They become more insistent, perhaps more critical. The other retreats further.</p>
			<p>Before long, both people may feel that they are the one trying to keep the relationship together. One is trying to get a response. The other is trying to prevent a reaction. Neither feels particularly understood.</p>
			<p>This is one of the things that can make relationship difficulties so bewildering. We can find ourselves doing things we never intended to do, in response to things we never quite understood. We may be trying to protect ourselves, while inadvertently making the relationship feel less safe for the other person.</p>
			<p>And the pattern can become more powerful than either of us.</p>

			<H2 id="when-it-becomes-a-problem">When does being careful become a problem?</H2>
			<Checklist>
				<li>Perhaps you have stopped telling your partner when you are disappointed.</li>
				<li>Perhaps you have learnt to say “it’s fine” when it isn’t.</li>
				<li>Perhaps you have become very good at apologising, even when you are not sure what you have done.</li>
			</Checklist>
			<p>You might notice that you feel a sense of relief when your partner is in a good mood. You can relax a little. You can be yourself, at least for a while.</p>
			<p>Then something changes. A look. A comment. A silence. And you find yourself wondering what you have done.</p>

			<figure className="eggshells-figure">
				<Img
					src={EGGSHELLS.reflect}
					alt={EGGSHELLS.reflectAlt}
					width="1200"
					height="800"
					loading="lazy"
					decoding="async"
					sizes="(max-width: 767px) 100vw, 700px"
					className="w-full aspect-[3/2] object-cover"
				/>
			</figure>

			<p>Over time, this can affect the way you see yourself. You may become less confident in your own judgement. You may find it difficult to know what you want. You may begin to question whether your feelings are reasonable, whether your needs are too much, or whether you are simply too sensitive.</p>
			<p>Sometimes the person walking on eggshells becomes so focused on the other person’s feelings that they lose touch with their own. It is worth asking yourself:</p>
			<Reflection block>
				<p>What have I stopped saying because I am afraid of the response?</p>
				<p>What parts of myself have I learnt to hide in order to keep this relationship peaceful?</p>
			</Reflection>
			<p>These are not questions about blame. They are questions about what is happening to you.</p>

			<H2 id="if-it-is-you">What if I am the person people walk on eggshells around?</H2>
			<p>This is a difficult question to ask, and an important one.</p>
			<p>Perhaps you have noticed that your partner seems anxious around you. Perhaps they hesitate before telling you something. Perhaps they avoid certain subjects, or you find that they agree with you rather quickly.</p>
			<p>You may feel hurt by this. You may think they are being dishonest, distant or unwilling to communicate. But it might be worth considering whether they have learnt that being honest with you comes at a cost.</p>
			<p>When we feel hurt, frightened or rejected, we can sometimes react in ways that make it harder for the person we love to approach us. We might become defensive. We might raise our voice. We might withdraw affection or refuse to talk. We might insist that the other person explain themselves, while finding it difficult to listen to what they are saying.</p>
			<p>These reactions may have their own history. Perhaps we learnt them in our family, in earlier relationships, or through experiences that left us feeling unsafe. Understanding where a reaction comes from can be helpful. But understanding it does not mean that our partner should have to live with its consequences indefinitely.</p>
			<p>If someone is frightened of upsetting you, the most useful question may not be, “Why are they so sensitive?” It may be:</p>
			<p className="eggshells-pull">“What happens when they tell me something I don’t want to hear?”</p>
			<p>That question can open a rather different conversation.</p>

			<H2 id="more-than-a-pattern">When is it more than a difficult relationship pattern?</H2>
			<p>We need to be careful here.</p>
			<p>Walking on eggshells can happen in relationships where both people are struggling, where conflict has become habitual and where both genuinely want things to change. But it can also be a sign of emotional abuse or coercive control.</p>
			<p>If your partner frightens you, threatens you, humiliates you, controls who you see, monitors your movements, restricts your independence or punishes you for disagreeing, this is not simply a communication problem.</p>
			<p>You may have become careful because you are trying to stay safe. You may know, from experience, what happens when you say no. You may have learnt that even a small disagreement can lead to intimidation, threats or retaliation.</p>
			<p>In these circumstances, the responsibility does not sit equally with both people. <strong>You are not responsible for preventing someone else’s abusive behaviour by becoming more careful, more accommodating or more understanding.</strong></p>
			<p>If you feel unsafe, seek individual support and specialist domestic abuse advice. Couples therapy is not always appropriate where there is coercive control, and your safety must come first. You can read more about my work with <Link to="/specialisms/abuse-and-coercive-dynamics" className={articleLinkClass}>abuse and coercive dynamics</Link>.</p>
			<SafetyPanel />

			<H2 id="how-therapy-helps">How can therapy help?</H2>
			<p>Therapy gives us an opportunity to look at what is happening, rather than simply trying to get through the next argument.</p>
			<p>In <Link to="/couples-counselling" className={articleLinkClass}>couples counselling</Link>, we can begin to understand the pattern that has developed between you. We can explore what happens when one person feels criticised, and what happens when the other feels ignored. We can look at the experiences that make disagreement feel so threatening.</p>
			<p>We can begin to recognise the difference between expressing a need and making a demand, between taking space and withdrawing affection, between being hurt and making someone else responsible for repairing that hurt.</p>
			<p>And we can practise something that sounds simple but can be surprisingly difficult: <strong>listening to another person without immediately preparing our defence.</strong></p>
			<p>Therapy can help couples develop a greater understanding of themselves and one another. It can help them recognise recurring patterns, communicate more honestly, establish boundaries and find ways of repairing the relationship after conflict.</p>
			<KeyInsight>
				<p>The aim is not to make you agree about everything. Nor is it to make one person responsible for keeping the other happy. The aim is to create enough emotional safety for both people to be themselves, while remaining connected.</p>
			</KeyInsight>
			<p>Sometimes this makes it possible to begin again. Sometimes it helps a couple recognise that they have reached the end of their relationship, and find a way of ending it with greater understanding and care.</p>
			<p>Therapy is not about persuading you to stay together at any cost. It is about helping you understand what is happening and what is possible.</p>

			<H2 id="partner-wont-come">What if my partner won’t come?</H2>
			<p>You can begin on your own.</p>
			<p><Link to="/individual-therapy" className={articleLinkClass}>Individual therapy</Link> can help you understand why you have become so careful, what you have learnt to expect from relationships, and what you need in order to feel safe and connected.</p>
			<p>You might explore why you find it difficult to say no, why you feel responsible for another person’s emotions, or why you find yourself repeatedly choosing peace over honesty. You can begin to recognise your own boundaries, and explore what you want from a relationship, and what you might need to change.</p>
			<p>You do not have to wait for your partner to agree that there is a problem before you take your own experience seriously. And you do not have to arrive at therapy knowing whether you want to stay or leave.</p>
			<p>Sometimes clarity comes from having somewhere to think, feel and speak without having to manage another person’s response.</p>

			<H2 id="room-for-both">A relationship should have room for both of you</H2>
			<p>Perhaps the question is not whether we ever walk on eggshells. Most of us have moments when we are careful with someone we love. We all have things that hurt us, and we all have times when we find it difficult to hear what another person is saying.</p>
			<p>The question is whether carefulness has become a condition of belonging.</p>
			<ul className="eggshells-list">
				<li>Can you tell your partner that you are unhappy?</li>
				<li>Can you say no?</li>
				<li>Can you express a need that they may not immediately understand?</li>
				<li>Can you disagree without fearing that the relationship will be withdrawn from you?</li>
				<li>Can you remain yourself, even when your partner is upset?</li>
			</ul>
			<p>A relationship needs room for two people: two people with different histories, different feelings, different needs and different ways of seeing the world.</p>
			<p>The work of a relationship is not to make one person disappear so that the other can feel comfortable. It is to discover whether we can remain connected without losing ourselves.</p>
	</EditorialArticle>
);

export default WalkingOnEggshellsPage;
