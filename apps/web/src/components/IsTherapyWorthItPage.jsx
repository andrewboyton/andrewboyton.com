import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const ARTICLE_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'Article',
	headline: 'Is Therapy Worth the Investment?',
	description:
		'Is counselling or psychotherapy worth the cost? Explore the evidence, benefits and value of therapy with Andrew Boyton in Leamington Spa.',
	author: { '@type': 'Person', name: 'Andrew Boyton' },
	publisher: { '@type': 'Organization', name: 'Andrew Boyton' },
	datePublished: '2026-11-05',
	about: 'Counselling and psychotherapy value, evidence and cost',
};

const ext = (href, label) => (
	<a href={href} target="_blank" rel="noopener">
		{label}
	</a>
);

const IsTherapyWorthItPage = () => {
	return (
		<div>
			<Seo
				title="Is Therapy Worth the Investment? | Andrew Boyton"
				description="Is counselling or psychotherapy worth the cost? Explore the evidence, benefits and value of therapy with Andrew Boyton in Leamington Spa."
				path="/insights/is-therapy-worth-the-investment"
				type="article"
			/>
			<Helmet>
				<title>Is Therapy Worth the Investment? | Andrew Boyton</title>
				<meta
					name="description"
					content="Is counselling or psychotherapy worth the cost? Explore the evidence, benefits and value of therapy with Andrew Boyton in Leamington Spa."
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
						Is Therapy Worth the Investment?
					</h1>
					<p className="mt-6 text-lg text-foreground/75 leading-relaxed">
						Is counselling worth the money? Is psychotherapy worth it? These are fair
						questions, especially when the cost of living is a genuine concern for so
						many people.
					</p>
					<div className="mt-7 flex items-center gap-4 text-xs text-muted-foreground">
						<span>By Andrew Boyton</span>
						<span className="h-3 w-px bg-border" />
						<span>5 November 2026</span>
					</div>
				</div>
			</section>

			{/* Article body */}
			<article className="mx-auto max-w-[50rem] px-5 sm:px-8 py-16">
				<div className="space-y-10">
					{/* Intro */}
					<section>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Counselling and psychotherapy can represent a significant financial
							commitment. It is reasonable to want to understand what you might gain
							from the experience before deciding whether it is right for you.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							There is no simple answer that applies to everyone. However, there is
							good evidence that psychological therapies can help people experiencing
							a range of emotional and psychological difficulties.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							Understanding what therapy offers, what the research tells us and what
							to expect from the process can help you make a more informed decision.
						</p>
					</section>

					{/* What does the evidence tell us? */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What does the evidence tell us?
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The National Institute for Health and Care Excellence (NICE) publishes
							evidence-based guidance on the treatment and management of a range of
							mental health difficulties in England.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							NICE recommends psychological therapies as treatment options for a
							number of conditions, including {ext('https://www.nice.org.uk/guidance/ng222', 'depression')}, {ext('https://www.nice.org.uk/guidance/cg113', 'generalised anxiety disorder and panic disorder')}, {ext('https://www.nice.org.uk/guidance/ng116', 'post-traumatic stress disorder (PTSD)')} and {ext('https://www.nice.org.uk/guidance/cg31', 'obsessive-compulsive disorder (OCD)')}.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							These recommendations are based on clinical research into the
							effectiveness of different treatments. Importantly, NICE does not
							recommend the same therapy, or the same number of sessions, for every
							condition. Each guideline sets out specific approaches for specific
							difficulties. For example, the {ext('https://www.nice.org.uk/guidance/ng222', 'NICE guideline on depression in adults')} lists a range of treatment options, including cognitive behavioural therapy, behavioural activation, interpersonal psychotherapy, counselling and short-term psychodynamic psychotherapy, and emphasises matching treatment to the person&rsquo;s needs and preferences.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							It is also worth being clear that research into a particular therapy
							for a particular condition is not the same as a promise about any one
							person&rsquo;s experience of counselling or psychotherapy. Research
							describes what tends to help groups of people; it cannot guarantee an
							individual outcome.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							Psychological therapy is not simply a nice idea. For many people, it
							can provide an effective and structured way of understanding
							difficulties, developing new ways of responding and improving
							emotional wellbeing. The right approach depends on the individual,
							their circumstances and the nature of their difficulties.
						</p>
					</section>

					{/* What is the cost of not addressing difficulties? */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What is the cost of not addressing difficulties?
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							It is also worth considering the impact that unresolved emotional and
							psychological difficulties can have on everyday life.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-3">
							Anxiety, depression and other mental health difficulties can affect:
						</p>
						<ul className="space-y-3 mb-5">
							<li className="text-foreground/75 leading-relaxed">our ability to concentrate and function at work</li>
							<li className="text-foreground/75 leading-relaxed">our relationships with partners, family and friends</li>
							<li className="text-foreground/75 leading-relaxed">our physical health and general wellbeing</li>
							<li className="text-foreground/75 leading-relaxed">our confidence and sense of self</li>
							<li className="text-foreground/75 leading-relaxed">our ability to enjoy life and engage with the things that matter to us.</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed mb-5">
							For some people, these difficulties can become harder to manage
							without support.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							This does not mean that everyone needs therapy, or that choosing not to
							begin therapy is a failure. It simply recognises that emotional
							difficulties can have a real impact on our lives, and that seeking
							support can be a worthwhile step.
						</p>
					</section>

					{/* Is therapy a worthwhile investment? */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Is therapy a worthwhile investment?
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							A course of counselling or psychotherapy may involve a number of
							sessions over a period of time.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Some people benefit from a relatively short period of therapy. Others
							need, or choose, to work over a longer period. The number of sessions
							depends on the individual, their circumstances, the therapeutic
							approach and what they hope to explore.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							<Link to="/individual-therapy" className="text-primary font-medium transition-colors">Individual therapy</Link> offers an opportunity to dedicate time and attention to understanding yourself, recognising familiar patterns and developing different ways of responding to difficulties. <Link to="/psychotherapy" className="text-primary font-medium transition-colors">Psychotherapy</Link> can offer space to explore these patterns in greater depth, often over a longer period.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							For couples, <Link to="/couples-counselling" className="text-primary font-medium transition-colors">couples counselling</Link> can provide a space to understand one another more deeply, address relationship difficulties or consciously develop a stronger connection. For couples who would like a more defined structure, I also offer an <Link to="/packages" className="text-primary font-medium transition-colors">eight-session couples programme</Link>.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							The value of therapy is not simply measured by the number of sessions
							completed. It may also be reflected in the understanding, awareness and
							changes that emerge through the process. If you are already in therapy
							and wondering whether it is helping, you may find <Link to="/insights/is-therapy-working" className="text-primary font-medium transition-colors">Is Therapy Working?</Link> useful.
						</p>
					</section>

					{/* What can therapy realistically offer? */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What can therapy realistically offer?
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Therapy is not a magic fix, and no ethical therapist should promise
							guaranteed results.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							What it can offer is a structured and supportive process for exploring
							difficulties, developing greater understanding and considering
							different ways of moving forward.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-3">
							Depending on the person and the therapeutic approach, this may involve:
						</p>
						<ul className="space-y-3 mb-5">
							<li className="text-foreground/75 leading-relaxed">understanding the experiences that have shaped you</li>
							<li className="text-foreground/75 leading-relaxed">recognising patterns in thoughts, feelings and relationships</li>
							<li className="text-foreground/75 leading-relaxed">developing greater emotional awareness</li>
							<li className="text-foreground/75 leading-relaxed">exploring difficult experiences in a supportive setting</li>
							<li className="text-foreground/75 leading-relaxed">finding different ways of responding to familiar difficulties</li>
							<li className="text-foreground/75 leading-relaxed">developing a greater understanding of yourself and others.</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Therapy is a collaborative process. The relationship between therapist
							and client, the therapeutic approach and the individual&rsquo;s
							circumstances all matter.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							For many people, the opportunity to explore their experiences with care,
							curiosity and compassion represents genuine value.
						</p>
					</section>

					{/* What about the cost? */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What about the cost?
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							It is important to acknowledge that therapy is not financially
							accessible to everyone.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The cost of living, family commitments and other financial
							responsibilities are genuine considerations. Choosing to begin therapy
							should not mean placing yourself or your family under financial
							pressure.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							If you are considering counselling or psychotherapy, it can help to
							talk through the fees, session arrangements and possible duration of
							therapy before making any decision. You can also ask about the
							therapeutic approach and whether it feels appropriate for your
							circumstances.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							To make that easier, the first steps with me are free: a short phone
							call, followed by a free initial session, either face to face in
							Leamington Spa or <Link to="/online-therapy" className="text-primary font-medium transition-colors">online</Link>. There is no obligation to continue afterwards. You can see my current fees on the <Link to="/fees" className="text-primary font-medium transition-colors">counselling and psychotherapy fees page</Link>.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							The aim is to make an informed decision that feels right for you.
						</p>
					</section>

					{/* An investment in understanding yourself and your relationships */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							An investment in understanding yourself and your relationships
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							For some people, therapy is an opportunity to address a particular
							difficulty.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							For others, it is a space to explore their experiences, understand
							themselves more deeply or develop a different relationship with the
							people around them.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							There is no single reason to seek therapy, and there is no single
							measure of its value. What matters is whether the process offers
							something meaningful to you.
						</p>
					</section>
				</div>
			</article>

			{/* Closing CTA — Is therapy right for you? */}
			<section className="bg-primary text-primary-foreground">
				<div className="mx-auto max-w-[50rem] px-5 sm:px-8 py-20 text-center">
					<p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
						Is therapy right for you?
					</p>
					<h2 className="font-serif text-3xl sm:text-4xl max-w-xl mx-auto leading-tight">
						Deciding whether to begin therapy is a personal decision.
					</h2>
					<p className="mt-5 text-primary-foreground/70 max-w-lg mx-auto leading-relaxed">
						It is reasonable to consider the financial commitment, ask questions and
						take your time. If you would like to explore whether <Link to="/leamington-spa-counselling" className="text-accent font-medium transition-colors">counselling in Leamington Spa</Link> or online might be helpful, you are welcome to get in touch. We can discuss what brings you to therapy, the approach I offer and the practical arrangements, including fees.
					</p>
					<p className="mt-4 text-primary-foreground/70 max-w-lg mx-auto leading-relaxed">
						There is no obligation to begin therapy simply because you make an enquiry.
					</p>
					<div className="mt-8 flex flex-wrap items-center justify-center gap-4">
						<Link
							to="/fees"
							className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
						>
							Explore my counselling and psychotherapy fees <ArrowRight size={16} />
						</Link>
						<Link
							to="/contact"
							className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:border-accent hover:text-accent transition-colors"
						>
							Get in touch to discuss counselling or psychotherapy
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
};

export default IsTherapyWorthItPage;
