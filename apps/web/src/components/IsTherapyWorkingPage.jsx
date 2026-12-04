import React from 'react';
import EditorialArticle, { H2, QuotePanel } from '@/components/EditorialArticle';

/** "Is my therapy working?" on the shared editorial layout (Dec 2026). Text unchanged. */

export const ARTICLE = {
	path: '/insights/is-therapy-working',
	title: 'Is my therapy working?',
	subtitle: 'How to know if you are on the right track',
	description: 'Wondering whether counselling is helping? A practical guide to recognising progress, with ten signposts to tell if you are on the right track.',
	date: '',
	minutes: 5,
	hero: '/is-therapy-working-hero.webp',
	heroAlt: 'A calm, contemplative therapy room with a single armchair near a window',
	faq: [
		{ q: "How do I know if my therapy is working?", a: "Look for small shifts rather than dramatic change: noticing unhelpful thoughts sooner, handling feelings with a little more ease, or setting boundaries you would not have set before. Revisiting the goals you started with can also show how far you have come." },
		{ q: "Is it normal to feel worse before feeling better in therapy?", a: "It can be. Therapy can bring difficult feelings to the surface, and setbacks are often part of moving forward rather than a sign of going backwards. What matters is the overall direction over time." },
		{ q: "What should I do if I feel therapy isn't helping?", a: "Talk to your therapist about it. Being open about how things are going makes it possible to reassess your goals or try a different way of working. Feeling understood, supported and safe with your therapist matters a great deal." },
	],
};

const SIGNPOSTS = [
	{
		id: 'reflect-on-progress',
		title: 'Reflect on your progress, even the small bits',
		body: "Think back to where you were when you first began. Progress rarely looks like a neatly edited montage. Sometimes it is simply noticing you kept your cool on the morning commute when you might not have before. Little wins are still wins. You may be more aware of your thoughts and feelings now, or able to spot life's curveballs coming a little earlier than you used to. Progress is often a slow burn beneath the surface rather than fireworks.",
		prompts: ['What has been the most helpful part of therapy so far?', 'Are there any areas you have been side-stepping in sessions?', 'What is next on the list to work on?', 'What does moving forward look like for you?'],
	},
	{
		id: 'revisit-goals',
		title: 'Revisit your goals',
		body: 'When you first came to therapy, you likely had a few goals in mind: easing anxiety, working on a relationship, or simply trying to make sense of what is going on in your head. It is worth revisiting those goals. Are they still the same, or have they shifted? Goals can be a little like flat-pack furniture: we often start with an ideal in mind and end up with something that looks a bit different, and that is completely fine. The key is feeling that things are moving in a meaningful direction.',
	},
	{
		id: 'shifts-in-thinking',
		title: 'Notice shifts in your thinking',
		body: 'Therapy is not only about feeling better; it is about thinking differently. Have you caught yourself noticing unhelpful thought patterns more quickly than before? Are you questioning beliefs that once felt solid and immovable? Even if life still feels like a bit of a circus at times, noticing those small shifts in how you think is a sign that therapy is starting to do its work.',
	},
	{
		id: 'your-emotions',
		title: 'Pay attention to your emotions',
		body: 'Therapy can stir up some heavy feelings and bring old emotions to the surface that you may not have felt brave enough to face for a while. It is common to wonder in the early phases, am I actually getting worse? Those intense feelings are often part of the process. What matters is the overall emotional landscape. Are there more moments of calm or clarity creeping in? Are you starting to handle your feelings with a little more ease? If so, you can take some comfort that you are on the right track.',
	},
	{
		id: 'relationship-with-therapist',
		title: 'Check the relationship with your therapist',
		body: 'The relationship with your therapist matters a great deal. Do you feel understood, supported and safe during your sessions? Can you open up and say what is really on your mind without holding back or censoring yourself? A sound connection makes all the difference. If things feel a bit off, even if you are not sure why, it is worth talking about it together to get things back on track. Therapy is a partnership, not a one-way street.',
	},
	{
		id: 'changes-in-behaviour',
		title: 'Notice changes in your behaviour',
		body: 'Changes in behaviour are where therapy gets real. Are you setting boundaries you would not have dared to before? Perhaps you have found healthier ways to cope with stressful situations. These small shifts are proof that what you are exploring in therapy is making its way into everyday life, and that is when you know it is working.',
	},
	{
		id: 'trust-the-process',
		title: 'Trust the process',
		body: 'Therapy is not a quick fix, and sometimes it can feel as though nothing much is happening at all. This is completely normal. There is no fast-forward button. It is a bit like learning to bake: you will not be producing something remarkable after one session, but with patience you will get there. The key is to trust the process. Big changes often come after a few false starts.',
	},
	{
		id: 'talk-to-your-therapist',
		title: 'Talk to your therapist about it',
		body: 'Still feeling a bit unsure? That is what your therapist is there for. Have a conversation about how things are going. They are there to help steer the ship, especially when the waters feel a bit choppy. Perhaps it is time to reassess your goals or try a different way of working. Being open about how you feel can help make the small tweaks that keep you moving forward.',
	},
	{
		id: 'setbacks',
		title: 'Understand that setbacks are part of the journey',
		body: 'Setbacks do not mean you are going backwards. They are actually part of moving forward. It is a bit like giving your house a spring clean: it usually gets messier before it gets better. Revisiting tough emotions or old wounds can feel rough, but these moments are often where the real breakthroughs happen.',
	},
	{
		id: 'celebrate-the-wins',
		title: 'Celebrate the wins, no matter how small',
		body: 'Last but not least, celebrate the little victories. Therapy is hard graft, and recognising the small steps forward matters. Maybe you managed to broach that difficult conversation you had been avoiding, or you took a moment to pause when you were feeling overwhelmed. Whatever it is, those little wins are proof that you are on the right track.',
	},
];

const SECTIONS = [...SIGNPOSTS.map((s) => ({ id: s.id, label: s.title })), { id: 'every-little-step', label: 'Every little step counts' }];

const IsTherapyWorkingPage = () => (
	<EditorialArticle
		title={ARTICLE.title}
		subtitle={ARTICLE.subtitle}
		kicker="Therapy notes"
		minutes={ARTICLE.minutes}
		date={ARTICLE.date}
		topic={{ label: 'How therapy works' }}
		hero={ARTICLE.hero}
		heroAlt={ARTICLE.heroAlt}
		heroWidth={1024}
		heroHeight={1024}
		heroPosition="object-center"
		sections={SECTIONS}
		faq={ARTICLE.faq}
		inviteHeading="A first conversation is enough to begin"
		inviteBody={
			<>
				<p>If you are thinking about starting counselling, or wondering whether the work you are already doing is on track, get in touch. We can take it from there, at a pace that feels right.</p>
			</>
		}
	>
		<div className="eggshells-opening">
			<p>Therapy is rarely a straight line.</p>
		</div>
		<p>It is more like a two-step, a shuffle and a stumble forward. Here is how to reflect, reset and trust the process, because even the smallest wins mean you are moving in the right direction.</p>
		<p>
			Started therapy? That is a meaningful step, and it is worth acknowledging. But after a few sessions, it is very normal to start wondering whether this is actually doing anything for you. Therapy does not always move in a straight line.
			Sometimes it is two steps forward, one step back, and a bit of an awkward shuffle to the side. That is OK. So let us take a look at how to know whether therapy, in person or online, is getting you where you want to go.
		</p>

		<QuotePanel>Little wins are still wins.</QuotePanel>

		{SIGNPOSTS.map((item) => (
			<React.Fragment key={item.id}>
				<H2 id={item.id}>{item.title}</H2>
				<p>{item.body}</p>
				{item.prompts && (
					<ul className="eggshells-prompts">
						{item.prompts.map((p) => (
							<li key={p}>{p}</li>
						))}
					</ul>
				)}
			</React.Fragment>
		))}

		<H2 id="every-little-step">Every little step counts</H2>
		<p>
			Therapy is a journey, and it is completely normal to wonder whether it is working, especially when progress feels slower than you were hoping. By reflecting on the journey, revisiting your goals and keeping the lines of communication open with your
			therapist, it becomes easier to see the changes happening, even when they are small. Whether online or in person, the work is about the ups, the downs and everything in between. And every little step counts.
		</p>
	</EditorialArticle>
);

export default IsTherapyWorkingPage;
