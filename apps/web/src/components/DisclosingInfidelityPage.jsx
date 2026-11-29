import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, ArrowLeft, Clock } from 'lucide-react';

const ARTICLE_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'Article',
	headline: 'Telling Your Partner About an Affair: What to Include, and How to Prepare',
	description:
		'Thinking of telling your partner about an affair? A counsellor\'s guide to preparing an honest, complete disclosure, and what tends to help afterwards.',
	author: { '@type': 'Person', name: 'Andrew Boyton' },
	publisher: { '@type': 'Organization', name: 'Andrew Boyton Counselling' },
	about: 'Disclosing infidelity, affair recovery and couples counselling',
};

const DisclosingInfidelityPage = () => {
	return (
		<div>
			<Seo
				title="Disclosing an Affair: What to Include | Andrew Boyton"
				description="Thinking of telling your partner about an affair? A counsellor's guide to preparing an honest, complete disclosure, and what tends to help afterwards."
				path="/insights/key-things-to-include-when-disclosing-infidelity"
				type="article"
			/>
			<Helmet>
				<title>Disclosing an Affair: What to Include | Andrew Boyton</title>
				<meta
					name="description"
					content="Thinking of telling your partner about an affair? A counsellor's guide to preparing an honest, complete disclosure, and what tends to help afterwards."
				/>
				<script type="application/ld+json">{JSON.stringify(ARTICLE_SCHEMA)}</script>
			</Helmet>

			{/* Article header */}
			<section className="border-b border-border/60 bg-secondary/40">
				<div className="mx-auto max-w-[50rem] px-5 sm:px-8 pt-16 pb-12">
					<Link
						to="/insights"
						className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors mb-8"
					>
						<ArrowLeft size={14} /> Back to Insights
					</Link>
					<p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
						Insights · Counselling
					</p>
					<h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-primary leading-[1.08]">
						Telling Your Partner About an Affair: What to Include, and How to Prepare
					</h1>
					<div className="mt-7 flex items-center gap-4 text-xs text-muted-foreground">
						<span className="inline-flex items-center gap-1.5">
							<Clock size={13} /> 6 min read
						</span>
						<span className="h-3 w-px bg-border" />
						<span>By Andrew Boyton</span>
					</div>
				</div>
			</section>

			{/* Article body */}
			<article className="mx-auto max-w-[50rem] px-5 sm:px-8 py-16">
				<div className="space-y-10">
					{/* Intro */}
					<section className="space-y-5">
						<p className="text-foreground/75 leading-relaxed">
							If you&rsquo;re reading this, you may be carrying something you haven&rsquo;t yet said out loud. Perhaps you&rsquo;ve had an affair, or a connection that crossed a line you both understood, and you&rsquo;ve decided your partner needs to know. Or perhaps you&rsquo;re still deciding.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							Choosing to tell is often the first honest step after a long stretch of hiding. How you tell matters too. This article is written mainly for the partner who has been unfaithful and is preparing to disclose. If you&rsquo;re the partner who has been hurt, it may also help you understand what a full, honest disclosure can look like.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							It isn&rsquo;t a script. Every relationship is different, and there&rsquo;s no way to make this conversation painless. But some ways of telling make it easier to recover from than others.
						</p>
					</section>

					{/* Should I tell my partner I cheated? */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Should I tell my partner I cheated?
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Only you can make that decision, and it&rsquo;s worth making carefully rather than in a moment of guilt or panic. Some things people weigh up:
						</p>
						<ul className="space-y-4 mb-5">
							<li className="text-foreground/75 leading-relaxed">
								Secrets rarely stay secret. When a partner finds out on their own, through a message, a bank statement or a friend, the hurt is usually compounded by the sense that they were never going to be told.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								Keeping the secret often keeps a distance in the relationship, even when the affair has ended.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								Your partner may be making decisions about their life, health and future without information that directly affects them.
							</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed">
							If you&rsquo;re unsure, talking it through with a counsellor first can help you get clear about what you want to do, and why.
						</p>
					</section>

					{/* Why disclosure is different from discovery */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Why disclosure is different from discovery
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							When someone discovers an affair, they lose two things at once: the truth about what happened, and their belief that you would have told them. A disclosure you choose, and prepare for, doesn&rsquo;t take the pain away. It does give the relationship a different starting point, one where you&rsquo;re beginning to act in a trustworthy way again.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							The guidance below applies to a physical or emotional affair, online relationships, and other serious betrayals such as hidden spending. Where the behaviour has been long-standing or compulsive, it&rsquo;s wise to have professional support in place before disclosing.
						</p>
					</section>

					{/* Tell the whole story, once */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Tell the whole story, once
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The most common mistake is telling part of the truth now and the rest later, or only when it&rsquo;s found out. This is sometimes called &ldquo;trickle truth&rdquo;. Each new piece of information lands as a fresh shock and resets the clock on rebuilding trust.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							People usually hold things back to protect their partner, or themselves. In practice, partial honesty almost always costs more in the long run. Before you speak, ask yourself: is there anything I&rsquo;m planning to leave out that they would later feel they had a right to know?
						</p>
					</section>

					{/* What a full disclosure usually covers */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What a full disclosure usually covers
						</h2>
						<ul className="space-y-4">
							<li className="text-foreground/75 leading-relaxed">
								<strong>What happened.</strong> The nature and extent of it: emotional, physical, online, a single event or something ongoing.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Who.</strong> Who the other person is and how you know them, especially if they&rsquo;re part of your shared life.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>When, and for how long.</strong> When it started, when it ended, and roughly how often you were in contact.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Where, in general terms.</strong> For example, whether it happened in your home or on trips you&rsquo;d described differently.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Health.</strong> Whether there has been any sexual health risk. Your partner&rsquo;s health is not yours to keep private. Confidential testing is available through NHS sexual health services, and it&rsquo;s worth arranging for yourself regardless.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Where things stand now.</strong> Whether it&rsquo;s over, whether you&rsquo;ve had contact since, and how it was ended.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>What might come next.</strong> Whether you&rsquo;re likely to see this person at work, socially or elsewhere. It&rsquo;s far better for your partner to hear this now than to be caught off guard later.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Anything connected to it.</strong> Money spent, lies told to cover it, and anyone else who already knows.
							</li>
						</ul>
					</section>

					{/* What to leave out */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What to leave out
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Be clear and honest, but not graphic. Sexual or sensory detail tends to create images that are very hard to let go of, and it rarely helps the person hearing it.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Avoid two opposite traps. Vague euphemisms (&ldquo;we got close&rdquo;) leave your partner guessing and can feel like more concealment. Minimising (&ldquo;it didn&rsquo;t mean anything&rdquo;) tells them how to feel about something that&rsquo;s theirs to make sense of. Plain, accurate language is kindest.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							If your partner asks for details you hadn&rsquo;t planned to share, answer truthfully. It can help to check gently whether a particular detail will help them, and then respect their choice.
						</p>
					</section>

					{/* Preparing yourself */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Preparing yourself
						</h2>
						<ul className="space-y-4">
							<li className="text-foreground/75 leading-relaxed">
								<strong>Write it down first.</strong> Anxiety makes people vague. Notes help you stay complete and accurate.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Choose the time and place.</strong> Somewhere private and unhurried, with at least two to three hours free. Avoid the night before work, a family occasion, or a time when children are in the house.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Think about safety.</strong> If there&rsquo;s any risk of violence, or the relationship involves controlling behaviour, don&rsquo;t disclose alone. Get professional support first. You can read more about{' '}
								<Link to="/specialisms/abuse-and-coercive-dynamics" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">
									abuse and coercive dynamics
								</Link>
								.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Consider not doing it alone.</strong> Some couples choose to have the disclosure in a counselling session, where there is someone to help hold what follows. Individual sessions beforehand can help you prepare what you want to say.
							</li>
						</ul>
					</section>

					{/* When you're telling them */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							When you&rsquo;re telling them
						</h2>
						<div className="space-y-5">
							<p className="text-foreground/75 leading-relaxed">
								<strong>Lead with the truth.</strong> A long preamble or explanation can feel like stalling, or like you&rsquo;re building a defence.
							</p>
							<p className="text-foreground/75 leading-relaxed">
								<strong>Take responsibility.</strong> Say &ldquo;I did this&rdquo;, not &ldquo;it just happened&rdquo; or &ldquo;things had been difficult between us&rdquo;. There may well be context worth exploring later, ideally in counselling. At the moment of disclosure, it tends to sound like blame.
							</p>
							<p className="text-foreground/75 leading-relaxed">
								<strong>Apologise, without asking for forgiveness.</strong> A sincere apology acknowledges the hurt you&rsquo;ve caused. Forgiveness, if it comes, belongs to your partner and can&rsquo;t be requested on a timetable.
							</p>
							<p className="text-foreground/75 leading-relaxed">
								<strong>Expect strong reactions.</strong> Shock, anger, tears, numbness, wanting you to leave, wanting to know everything at once. These are normal responses to a serious hurt, not overreactions. Your part is to stay, listen, and not defend yourself.
							</p>
						</div>
					</section>

					{/* What helps afterwards */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What helps afterwards
						</h2>
						<ul className="space-y-4">
							<li className="text-foreground/75 leading-relaxed">
								<strong>Answer follow-up questions honestly,</strong> including the ones that get asked again and again. Repetition is often how people make sense of a shock.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Don&rsquo;t push for decisions.</strong> What&rsquo;s said in the first few days often changes. Neither of you needs to decide the future of the relationship that night.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Make sure they have support.</strong> Encourage them to talk to someone they trust. Offer them the option of their own counsellor, and let the choice be theirs.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Get support for yourself.</strong> You may feel shame, grief, and sometimes relief. Having your own space to work through that helps you stay present for your partner, rather than collapsing or becoming defensive.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Be consistent over time.</strong> Trust is rebuilt by what you do over months: openness, keeping your word, and staying with your partner&rsquo;s hurt rather than asking them to move on.
							</li>
						</ul>
					</section>

					{/* How counselling can help */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							How counselling can help
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							I work with couples and individuals after an affair, in person in Leamington Spa and online across the UK. I can help you prepare for a disclosure, be with you both while it happens, or help you make sense of what comes next. That might mean rebuilding the relationship, or it might mean parting with as much care as possible.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Counselling can&rsquo;t promise a particular outcome. What it can offer is a steady place where the hardest conversations can happen safely, and where both of you are heard.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							Sessions are 60 minutes and take place weekly, either at 19 Binswood Street in Leamington Spa or online. Getting started is simple: a free 15-minute call, then a free 30-minute session, with no obligation to continue.
						</p>
					</section>
				</div>
			</article>

			{/* CTA */}
			<section className="bg-primary text-primary-foreground">
				<div className="mx-auto max-w-[50rem] px-5 sm:px-8 py-20 text-center">
					<p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
						Take the next step
					</p>
					<h2 className="font-serif text-3xl sm:text-4xl max-w-xl mx-auto leading-tight">
						You don&rsquo;t have to do this alone.
					</h2>
					<p className="mt-5 text-primary-foreground/70 max-w-lg mx-auto leading-relaxed">
						If you&rsquo;re preparing to tell your partner about an affair, or making sense of what comes next, get in touch. We can take it from there, at a pace that feels right.
					</p>
					<div className="mt-8 flex flex-wrap items-center justify-center gap-4">
						<Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium">
							Book a free chat <ArrowRight size={16} />
						</Link>
					</div>
					<p className="mt-8 text-sm text-primary-foreground/70 leading-relaxed">
						<Link to="/couples-counselling" className="text-primary-foreground/85 underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Find out about couples counselling</Link>
						{' '}·{' '}
						<Link to="/counselling" className="text-primary-foreground/85 underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Individual counselling</Link>
						{' '}·{' '}
						<Link to="/fees" className="text-primary-foreground/85 underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Fees</Link>
					</p>
				</div>
			</section>
		</div>
	);
};

export default DisclosingInfidelityPage;
