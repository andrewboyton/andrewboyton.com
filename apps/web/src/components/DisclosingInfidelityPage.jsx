import React from 'react';
import EditorialArticle, { H2, SafetyPanel, articleLinkClass } from '@/components/EditorialArticle';
import { PullQuote, KeyInsight, InPractice, ImportantDistinction, Reflection, NumberedFramework, Checklist } from '@/components/EditorialComponents';
import { Link } from 'react-router';

/**
 * "Telling your partner about an affair": the first article on the magazine
 * layout (style guide section 12, 23 Dec 2026). The article's words are
 * unchanged; passages are set in editorial components instead of plain text.
 */

export const ARTICLE = {
	path: '/insights/key-things-to-include-when-disclosing-infidelity',
	title: 'Telling your partner about an affair',
	subtitle: 'What to include, and how to prepare',
	description: "Thinking of telling your partner about an affair? A counsellor's guide to preparing an honest, complete disclosure, and what tends to help afterwards.",
	date: '2026-11-19',
	minutes: 7,
	hero: '/disclosing-an-affair-bw-hero.webp',
	heroAlt: 'Black-and-white photograph of a couple at a kitchen table in lamplight, seen from behind, their hands close together on the wood.',
	faq: [
		{ q: "Should I tell my partner I cheated?", a: "Only you can decide, and it is worth deciding carefully rather than in a moment of guilt or panic. Secrets rarely stay secret, and finding out without being told often adds to the hurt. A counsellor can help you get clear about what you want to do, and why." },
		{ q: "What should I include when telling my partner about an affair?", a: "Usually what happened, who with, when it started and ended, any sexual health risk, where things stand now, and anything connected to it, such as money spent or lies told to cover it. Be clear and honest, but not graphic." },
		{ q: "Why should I tell the whole truth at once?", a: "Telling part of the truth now and the rest later, sometimes called “trickle truth”, means each new piece of information lands as a fresh shock and resets the clock on rebuilding trust." },
		{ q: "Can counselling help after an affair?", a: "Counselling can help you prepare for a disclosure, be with you both while it happens, or help you make sense of what comes next, whether that means rebuilding the relationship or parting with as much care as possible. It cannot promise a particular outcome." },
	],
};

const SECTIONS = [
	{ id: 'should-i-tell', label: 'Should I tell my partner I cheated?' },
	{ id: 'disclosure-not-discovery', label: 'Why disclosure is different from discovery' },
	{ id: 'whole-story', label: 'Tell the whole story, once' },
	{ id: 'what-to-include', label: 'What a full disclosure usually covers' },
	{ id: 'what-to-leave-out', label: 'What to leave out' },
	{ id: 'preparing-yourself', label: 'Preparing yourself' },
	{ id: 'telling-them', label: 'When you’re telling them' },
	{ id: 'afterwards', label: 'What helps afterwards' },
	{ id: 'how-counselling-helps', label: 'How counselling can help' },
];

const DisclosingInfidelityPage = () => (
	<EditorialArticle
		title={ARTICLE.title}
		subtitle={ARTICLE.subtitle}
		variant="magazine"
		opening="cinematic"
		portrait="/disclosing-an-affair-bw-portrait"
		kicker="Relationships"
		series="Relationship Notes"
		titleAccent="an affair"
		reflectQuestion="What would it take to tell the whole truth once, and then stay for what follows?"
		further={[
			{ slug: 'walking-on-eggshells-in-a-relationship', why: 'Read this if being honest at home has started to feel risky.' },
			{ slug: 'the-most-complex-thing-two-people-ever-build', why: 'Why relationships are so hard to repair, even when both people are trying.' },
			{ slug: 'is-therapy-working', why: 'What progress in therapy looks like when it doesn’t feel like progress.' },
		]}
		minutes={ARTICLE.minutes}
		date={ARTICLE.date}
		topic={{ label: 'Couples', to: '/couples-counselling' }}
		hero={ARTICLE.hero}
		heroAlt={ARTICLE.heroAlt}
		sections={SECTIONS}
		faq={ARTICLE.faq}
		closing="Telling the truth won’t undo the hurt. It can be where rebuilding trust begins."
		inviteHeading="You don’t have to do this alone"
		inviteBody={
			<>
				<p>If you&rsquo;re preparing to tell your partner about an affair, or making sense of what comes next, get in touch. We can take it from there, at a pace that feels right.</p>
			</>
		}
	>
		<div className="eggshells-opening">
			<p>If you&rsquo;re reading this, you may be carrying something you haven&rsquo;t yet said out loud.</p>
		</div>
		<p>Perhaps you&rsquo;ve had an affair, or a connection that crossed a line you both understood, and you&rsquo;ve decided your partner needs to know. Or perhaps you&rsquo;re still deciding.</p>
		<p>
			Choosing to tell is often the first honest step after a long stretch of hiding. How you tell matters too. This article is written mainly for the partner who has been unfaithful and is preparing to disclose. If you&rsquo;re the partner who has been
			hurt, it may also help you understand what a full, honest disclosure can look like.
		</p>
		<p>It isn&rsquo;t a script. Every relationship is different, and there&rsquo;s no way to make this conversation painless. But some ways of telling make it easier to recover from than others.</p>

		<H2 id="should-i-tell">Should I tell my partner I cheated?</H2>
		<p>Only you can make that decision, and it&rsquo;s worth making carefully rather than in a moment of guilt or panic. Some things people weigh up:</p>
		<ul className="eggshells-list">
			<li>Secrets rarely stay secret. When a partner finds out on their own, through a message, a bank statement or a friend, the hurt is usually compounded by the sense that they were never going to be told.</li>
			<li>Keeping the secret often keeps a distance in the relationship, even when the affair has ended.</li>
			<li>Your partner may be making decisions about their life, health and future without information that directly affects them.</li>
		</ul>
		<p>If you&rsquo;re unsure, talking it through with a counsellor first can help you get clear about what you want to do, and why.</p>

		<H2 id="disclosure-not-discovery">Why disclosure is different from discovery</H2>
		<ImportantDistinction
			left={{ term: 'Discovery', text: 'When someone discovers an affair, they lose two things at once: the truth about what happened, and their belief that you would have told them.' }}
			right={{ term: 'Disclosure', text: 'A disclosure you choose, and prepare for, doesn’t take the pain away. It does give the relationship a different starting point, one where you’re beginning to act in a trustworthy way again.' }}
		/>
		<p>
			The guidance below applies to a physical or emotional affair, online relationships, and other serious betrayals such as hidden spending. Where the behaviour has been long-standing or compulsive, it&rsquo;s wise to have professional support in place
			before disclosing.
		</p>

		<PullQuote>Choosing to tell is often the first honest step after a long stretch of hiding.</PullQuote>

		<H2 id="whole-story">Tell the whole story, once</H2>
		<KeyInsight>
			<p>
				The most common mistake is telling part of the truth now and the rest later, or only when it&rsquo;s found out. This is sometimes called <strong>&ldquo;trickle truth&rdquo;</strong>. Each new piece of information lands as a fresh shock and resets the
				clock on rebuilding trust.
			</p>
		</KeyInsight>
		<p>People usually hold things back to protect their partner, or themselves. In practice, partial honesty almost always costs more in the long run.</p>
		<Reflection title="Before you speak, ask yourself">Is there anything I&rsquo;m planning to leave out that they would later feel they had a right to know?</Reflection>

		<H2 id="what-to-include">What a full disclosure usually covers</H2>
		<Checklist>
			<li><strong>What happened.</strong> The nature and extent of it: emotional, physical, online, a single event or something ongoing.</li>
			<li><strong>Who.</strong> Who the other person is and how you know them, especially if they&rsquo;re part of your shared life.</li>
			<li><strong>When, and for how long.</strong> When it started, when it ended, and roughly how often you were in contact.</li>
			<li><strong>Where, in general terms.</strong> For example, whether it happened in your home or on trips you&rsquo;d described differently.</li>
			<li>
				<strong>Health.</strong> Whether there has been any sexual health risk. Your partner&rsquo;s health is not yours to keep private. Confidential testing is available through NHS sexual health services, and it&rsquo;s worth arranging for yourself
				regardless.
			</li>
			<li><strong>Where things stand now.</strong> Whether it&rsquo;s over, whether you&rsquo;ve had contact since, and how it was ended.</li>
			<li><strong>What might come next.</strong> Whether you&rsquo;re likely to see this person at work, socially or elsewhere. It&rsquo;s far better for your partner to hear this now than to be caught off guard later.</li>
			<li><strong>Anything connected to it.</strong> Money spent, lies told to cover it, and anyone else who already knows.</li>
		</Checklist>

		<H2 id="what-to-leave-out">What to leave out</H2>
		<p>Be clear and honest, but not graphic. Sexual or sensory detail tends to create images that are very hard to let go of, and it rarely helps the person hearing it.</p>
		<InPractice>
			<p>
				Avoid two opposite traps. Vague euphemisms (&ldquo;we got close&rdquo;) leave your partner guessing and can feel like more concealment. Minimising (&ldquo;it didn&rsquo;t mean anything&rdquo;) tells them how to feel about something that&rsquo;s
				theirs to make sense of. <strong>Plain, accurate language is kindest.</strong>
			</p>
		</InPractice>
		<p>If your partner asks for details you hadn&rsquo;t planned to share, answer truthfully. It can help to check gently whether a particular detail will help them, and then respect their choice.</p>

		<H2 id="preparing-yourself">Preparing yourself</H2>
		<ul className="eggshells-list">
			<li><strong>Write it down first.</strong> Anxiety makes people vague. Notes help you stay complete and accurate.</li>
			<li>
				<strong>Choose the time and place.</strong> Somewhere private and unhurried, with at least two to three hours free. Avoid the night before work, a family occasion, or a time when children are in the house.
			</li>
			<li>
				<strong>Think about safety.</strong> If there&rsquo;s any risk of violence, or the relationship involves controlling behaviour, don&rsquo;t disclose alone. Get professional support first. You can read more about{' '}
				<Link to="/specialisms/abuse-and-coercive-dynamics" className={articleLinkClass}>abuse and coercive dynamics</Link>.
			</li>
			<li>
				<strong>Consider not doing it alone.</strong> Some couples choose to have the disclosure in a counselling session, where there is someone to help hold what follows. Individual sessions beforehand can help you prepare what you want to say.
			</li>
		</ul>
		<SafetyPanel />

		<H2 id="telling-them">When you&rsquo;re telling them</H2>
		<NumberedFramework
			items={[
				{ title: 'Lead with the truth.', body: 'A long preamble or explanation can feel like stalling, or like you’re building a defence.' },
				{
					title: 'Take responsibility.',
					body: 'Say “I did this”, not “it just happened” or “things had been difficult between us”. There may well be context worth exploring later, ideally in counselling. At the moment of disclosure, it tends to sound like blame.',
				},
				{
					title: 'Apologise, without asking for forgiveness.',
					body: 'A sincere apology acknowledges the hurt you’ve caused. Forgiveness, if it comes, belongs to your partner and can’t be requested on a timetable.',
				},
				{
					title: 'Expect strong reactions.',
					body: 'Shock, anger, tears, numbness, wanting you to leave, wanting to know everything at once. These are normal responses to a serious hurt, not overreactions. Your part is to stay, listen, and not defend yourself.',
				},
			]}
		/>

		<H2 id="afterwards">What helps afterwards</H2>
		<ul className="eggshells-list">
			<li><strong>Answer follow-up questions honestly,</strong> including the ones that get asked again and again. Repetition is often how people make sense of a shock.</li>
			<li><strong>Don&rsquo;t push for decisions.</strong> What&rsquo;s said in the first few days often changes. Neither of you needs to decide the future of the relationship that night.</li>
			<li><strong>Make sure they have support.</strong> Encourage them to talk to someone they trust. Offer them the option of their own counsellor, and let the choice be theirs.</li>
			<li>
				<strong>Get support for yourself.</strong> You may feel shame, grief, and sometimes relief. Having your own space to work through that helps you stay present for your partner, rather than collapsing or becoming defensive.
			</li>
			<li><strong>Be consistent over time.</strong> Trust is rebuilt by what you do over months: openness, keeping your word, and staying with your partner&rsquo;s hurt rather than asking them to move on.</li>
		</ul>

		<H2 id="how-counselling-helps">How counselling can help</H2>
		<p>
			I work with <Link to="/couples-counselling" className={articleLinkClass}>couples</Link> and <Link to="/individual-therapy" className={articleLinkClass}>individuals</Link> after an affair, in person in Leamington Spa and online across the UK. I can
			help you prepare for a disclosure, be with you both while it happens, or help you make sense of what comes next. That might mean rebuilding the relationship, or it might mean parting with as much care as possible.
		</p>
		<p>Counselling can&rsquo;t promise a particular outcome. What it can offer is a steady place where the hardest conversations can happen safely, and where both of you are heard.</p>
		<p>
			Sessions are 60 minutes and take place weekly, either at 19 Binswood Street in Leamington Spa or online. Getting started is simple: a free initial conversation (a 15-minute call, then a 30-minute session), with no obligation to continue.
		</p>
	</EditorialArticle>
);

export default DisclosingInfidelityPage;
