import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const ARTICLE_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'Article',
	headline: 'Touch, Boundaries and Contracts in Counselling and Psychotherapy',
	description:
		'How touch and physical contact are agreed in counselling and psychotherapy: UK guidance, research, TA contracting, and how Andrew works.',
	author: { '@type': 'Person', name: 'Andrew Boyton' },
	publisher: { '@type': 'Organization', name: 'Andrew Boyton Counselling' },
	datePublished: '2026-11-05',
	about: 'Counselling and psychotherapy boundaries, touch and contracting',
};

const ext = (href, label) => (
	<a href={href} target="_blank" rel="noopener noreferrer">
		{label}
	</a>
);

const TouchBoundariesPage = () => {
	return (
		<div>
			<Seo
				title="Touch, Boundaries and Contracts in Therapy | Andrew Boyton"
				description="How touch and physical contact are agreed in counselling and psychotherapy: UK guidance, research, TA contracting, and how Andrew works."
				path="/insights/touch-boundaries-and-contracts"
				type="article"
			/>
			<Helmet>
				<title>Touch, Boundaries and Contracts in Therapy | Andrew Boyton</title>
				<meta
					name="description"
					content="How touch and physical contact are agreed in counselling and psychotherapy: UK guidance, research, TA contracting, and how Andrew works."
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
						Touch, Boundaries and Contracts in Counselling and Psychotherapy
					</h1>
					<div className="mt-7 flex items-center gap-4 text-xs text-muted-foreground">
						<span>Andrew Boyton</span>
						<span className="h-3 w-px bg-border" />
						<span>5 November 2026</span>
					</div>
				</div>
			</section>

			{/* Article body */}
			<article className="mx-auto max-w-[50rem] px-5 sm:px-8 py-16">
				<div className="space-y-10">
					{/* Why touch is worth talking about */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Why touch is worth talking about
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Touch in therapy is neither forbidden nor routine. It is something to be agreed, openly and in advance, like every other part of how we work together.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							Many people arriving for a first session wonder, quietly, whether the therapist will shake their hand, offer a hug, or keep a careful distance. Few ask. This post sets out what UK professional guidance says, what the research shows, and how a contract-based way of working keeps touch, and its absence, safe and meaningful.
						</p>
					</section>

					{/* What UK professional bodies say */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What UK professional bodies say
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Neither the BACP nor the UKCP bans non-sexual touch. Both make sexual contact with clients an absolute prohibition.
						</p>
						<ul className="space-y-4">
							<li className="text-foreground/75 leading-relaxed">
								<strong>It depends on the model.</strong> BACP&rsquo;s boundaries guidance ({ext('https://www.bacp.co.uk/media/18188/gpia-110-fs-boundaries-within-the-clg-profs-update-2023.pdf', 'GPiA 110, updated March 2023')}) notes that a hug may be acceptable in some humanistic therapies but seen as crossing a boundary in some psychodynamic ones.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Talk first, touch second.</strong> The same guidance asks therapists to discuss touch with the client, ask permission, and explore its purpose and meaning.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Check your own motives.</strong> BACP&rsquo;s {ext('https://www.bacp.co.uk/about-us/protecting-the-public/professional-conduct/what-complaints-tell-us/boundaries/', 'complaints learning')} advises never touching or hugging a client without checking with them first and reflecting on why.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Flexibility can be an inclusion issue.</strong> A disabled client may need to be guided to the room, while for another client, closeness or touch may feel culturally wrong. The answer is to agree in advance what helps.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Autonomy and no exploitation.</strong> The {ext('https://www.psychotherapy.org.uk/media/v11peyoh/ukcp-code-of-ethics-and-professional-practice-2019.pdf', 'UKCP Code (2019)')} requires respect for client autonomy, no sexual contact, and no exploitation of the relationship for the therapist&rsquo;s emotional, sexual or financial gain.
							</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed mt-5">
							BACP also notes that physical sexual advances to a client may be a criminal offence as well as a professional conduct matter.
						</p>
					</section>

					{/* What the research says */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							What the research says
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Most clients who are touched in therapy experience it as supportive, but around 1 in 20 experience it as negative or inappropriate. That minority is why consent matters so much.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The largest study so far is {ext('https://discovery.ucl.ac.uk/id/eprint/10221312/1/Touch%20in%20psychotherapy%20%20Experiences%20%20desires%20and%20attitudes%20in%20a%20large%20population%20survey.pdf', 'Tanzer et al. (2025)')}, published in <em>Psychotherapy Research</em>. It drew on 6,878 UK adults who had had therapy in the previous ten years.
						</p>
						<div className="overflow-x-auto my-6 border border-border/70">
							<table className="w-full border-collapse text-sm">
								<thead className="bg-secondary/60">
									<tr className="border-b border-border">
										<th className="text-left py-3 px-4 font-medium text-primary">Finding</th>
										<th className="text-left py-3 px-4 font-medium text-primary">Result</th>
									</tr>
								</thead>
								<tbody>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75">Reported some touch from their therapist</td>
										<td className="py-3 px-4 text-foreground/75">30%</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75">Of those, felt it communicated support</td>
										<td className="py-3 px-4 text-foreground/75">70%</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75">Of those, rated the experience negative</td>
										<td className="py-3 px-4 text-foreground/75">5%</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75">Of those, felt it was inappropriate</td>
										<td className="py-3 px-4 text-foreground/75">4%</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75">Had ever wanted their therapist to hug, hold or touch them</td>
										<td className="py-3 px-4 text-foreground/75">40%</td>
									</tr>
									<tr>
										<td className="py-3 px-4 text-foreground/75">In talking therapies, never touched beyond a handshake or accident</td>
										<td className="py-3 px-4 text-foreground/75">75%</td>
									</tr>
								</tbody>
							</table>
						</div>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Attachment style shaped the experience. People higher in avoidant attachment rated touch less positively. People higher in anxious attachment wanted touch more, yet were also more likely to find it inappropriate.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The authors are clear that wanting touch does not mean it should be offered. They also point out that choosing not to touch carries its own meaning in the relationship.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							Earlier work points the same way. In {ext('https://www.paulineroseclance.com/pdf/PR/touchinpsychotherapy.pdf', 'Horton et al. (1995)')}, most of 159 clients said touch deepened their sense of connection. The few negative accounts mostly involved sensing the therapist&rsquo;s discomfort, or feeling the touch did not meet the client&rsquo;s needs. Other research (Geib, 1998) found some clients felt touch served the therapist more than them, or reduced their sense of control.
						</p>
					</section>

					{/* Rituals */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Rituals: the handshake is touch too
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The most common touch in therapy is a ritual, not an intervention, and rituals carry meaning precisely because they are predictable.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Eric Berne, the founder of transactional analysis (TA), described six ways people structure time together, in <em>Games People Play</em> (1964):
						</p>
						<ol className="space-y-3 mb-5">
							<li className="text-foreground/75 leading-relaxed"><strong>Withdrawal</strong> &mdash; retreating into our own thoughts.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Rituals</strong> &mdash; familiar, predictable exchanges such as greetings and goodbyes.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Pastimes</strong> &mdash; light, safe conversation about familiar topics.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Activities</strong> &mdash; working together on a shared task.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Games</strong> &mdash; repeated patterns with a hidden payoff.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Intimacy</strong> &mdash; open, authentic contact without a hidden agenda.</li>
						</ol>
						<p className="text-foreground/75 leading-relaxed mb-5">
							The list runs roughly from least to most emotional risk. Rituals sit near the safe end: they offer recognition (what Berne called &ldquo;strokes&rdquo;) without asking much of either person.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							In a therapy room, rituals include the greeting at the door, the same chair, the same start time, a handshake on arrival or departure, and &ldquo;see you next week&rdquo;. They help build a dependable frame, which is often what makes harder work possible.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-3">Three things follow for touch:</p>
						<ul className="space-y-4">
							<li className="text-foreground/75 leading-relaxed">
								<strong>A ritual can still be unwelcome.</strong> Some people prefer not to shake hands for cultural, religious, health or sensory reasons. Others became less comfortable with handshakes during the pandemic. The ritual should be agreed, not assumed.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>Changing a ritual says something.</strong> If a therapist starts or stops shaking hands, or a client asks for a hug at the last session, the change is worth noticing and talking about.
							</li>
							<li className="text-foreground/75 leading-relaxed">
								<strong>One person&rsquo;s ritual can be another&rsquo;s intimacy.</strong> A hug meant as a polite goodbye may be felt as deep closeness, or as an intrusion. Naming which kind of moment it is helps both people stay on the same page.
							</li>
						</ul>
					</section>

					{/* Contracting */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Contracting: the heart of safe touch
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							In transactional analysis (TA), nothing important is left to assumption. Client and therapist make an open, two-way agreement about what they are doing together, and touch sits naturally inside that agreement.
						</p>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							What &ldquo;agreed&rdquo; means
						</h3>
						<p className="text-foreground/75 leading-relaxed mb-5">
							This post uses the word &ldquo;agreed&rdquo; a lot. Between therapist and client, something counts as agreed only when all of the following are true:
						</p>
						<ul className="space-y-4 mb-5">
							<li className="text-foreground/75 leading-relaxed"><strong>Explicit.</strong> It has been put into words. Not objecting, going along with something, or a therapist&rsquo;s assumption is not agreement.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Informed.</strong> The client knows what is being proposed, why, and what it might stir up.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Freely given.</strong> The client can say no, or not yet, without any cost to the relationship or the work.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Mutual.</strong> Both people choose it. A therapist can decline too, if something would not serve the work.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Made when thinking clearly.</strong> Ideally it is agreed calmly and in advance, not in the middle of acute distress. In TA terms, from the Adult rather than from a wish to please.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Specific.</strong> It is clear what kind of contact, when, and for how long.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Revisable.</strong> Either person can change or withdraw it at any time, and checking in again is normal, not a sign something is wrong.</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed">
							If any of these is missing, the honest answer is that it has not yet been agreed.
						</p>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							What a contract is: Berne
						</h3>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Eric Berne defined a contract as &ldquo;an explicit bilateral commitment to a well defined course of action&rdquo; (<em>Principles of Group Treatment</em>, 1966). Explicit means it is spoken, not assumed. Bilateral means both people commit. Well defined means both know what they are agreeing to.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Berne wanted to move away from the idea of the therapist as expert and the client as passive patient. He asked people what they saw as the problem and what they wanted from him, then agreed together whether and how he could help.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							He described three levels of contract, explained in detail by Charlotte Sills in {ext('https://edge.sagepub.com/sites/default/files/6_Contracts.pdf', 'Contracts in Counselling and Psychotherapy')} (2006).
						</p>
						<div className="overflow-x-auto my-6 border border-border/70">
							<table className="w-full border-collapse text-sm">
								<thead className="bg-secondary/60">
									<tr className="border-b border-border">
										<th className="text-left py-3 px-4 font-medium text-primary">Level</th>
										<th className="text-left py-3 px-4 font-medium text-primary">What it covers</th>
										<th className="text-left py-3 px-4 font-medium text-primary">The question it asks about touch</th>
									</tr>
								</thead>
								<tbody>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Administrative</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Time, place, fees, confidentiality and its limits, ethical code</td>
										<td className="py-3 px-4 text-foreground/75 align-top">What is my stated position on touch, including handshakes?</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Professional</td>
										<td className="py-3 px-4 text-foreground/75 align-top">The goals of the work and the tasks used to reach them</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Does touch serve the agreed goals, or not?</td>
									</tr>
									<tr>
										<td className="py-3 px-4 text-foreground/75 align-top">Psychological</td>
										<td className="py-3 px-4 text-foreground/75 align-top">The unspoken, often unconscious, expectations both people bring</td>
										<td className="py-3 px-4 text-foreground/75 align-top">What might touch mean to this person &mdash; proof of care, a threat, a test?</td>
									</tr>
								</tbody>
							</table>
						</div>
						<p className="text-foreground/75 leading-relaxed">
							The psychological level is where touch most often goes wrong. A client may hope, without saying so, that a hug will prove they matter. A therapist may feel pulled to comfort rather than stay with distress. Neither is chosen, which is exactly why it needs naming.
						</p>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							What makes a contract sound: Steiner
						</h3>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Claude Steiner, in <em>Scripts People Live</em> (1974), borrowed four requirements from contract law:
						</p>
						<ol className="space-y-3 mb-5">
							<li className="text-foreground/75 leading-relaxed"><strong>Mutual consent</strong> &mdash; both people genuinely agree. For touch, either can say no without consequence.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Valid consideration</strong> &mdash; something of value is exchanged, usually time and skill for a fee. Touch is never part of that exchange: not a reward, a payment or a favour.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Competency</strong> &mdash; both are able to make the agreement. A yes given in the middle of acute distress is not the same as a yes agreed calmly beforehand.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Lawful object</strong> &mdash; the agreement is legal and ethical. Sexual or sensual touch fails this test and can never be contracted.</li>
						</ol>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							Holding contracts flexibly: Sills
						</h3>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Sills distinguishes <strong>hard</strong> contracts, with observable goals (&ldquo;I will make three new friends this year&rdquo;), from <strong>soft</strong> contracts, which are more subjective (&ldquo;I want to start enjoying my life&rdquo;). She warns that hard contracts can backfire: some clients adapt to what they think the therapist wants, or turn the goal into another test to pass.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Her contracting matrix offers four kinds of agreement, depending on how clear the goal is and how well the client understands what needs to change:
						</p>
						<div className="overflow-x-auto my-6 border border-border/70">
							<table className="w-full border-collapse text-sm">
								<thead className="bg-secondary/60">
									<tr className="border-b border-border">
										<th className="text-left py-3 px-4 font-medium text-primary">&nbsp;</th>
										<th className="text-left py-3 px-4 font-medium text-primary">Client doesn&rsquo;t yet understand the change</th>
										<th className="text-left py-3 px-4 font-medium text-primary">Client understands the change</th>
									</tr>
								</thead>
								<tbody>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top font-medium"><strong>Hard goal</strong></td>
										<td className="py-3 px-4 text-foreground/75 align-top">Clarifying &mdash; find out what the problem is</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Outcome-focused &mdash; &ldquo;I know what I want to change&rdquo;</td>
									</tr>
									<tr>
										<td className="py-3 px-4 text-foreground/75 align-top font-medium"><strong>Soft goal</strong></td>
										<td className="py-3 px-4 text-foreground/75 align-top">Exploratory &mdash; &ldquo;I just want to feel better&rdquo;</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Autonomy or discovery &mdash; &ldquo;I want more of myself&rdquo;</td>
									</tr>
								</tbody>
							</table>
						</div>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Sills also nests contracts inside one another, like Russian dolls: with society, with the organisation, with the client for the overall work, for each session, and moment by moment. Each level holds the next safely.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							On touch she is direct: clearly negotiated contracts protect both people, and any body-based work must be explained at the outset. Her book includes a written touch consent form by body psychotherapist James Kepner. He stresses that a form is only one part of consent: touch work belongs inside an established relationship and an ongoing conversation.
						</p>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							Making contracts precise: Stewart
						</h3>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Ian Stewart, author of <em>Transactional Analysis Counselling in Action</em> (1989) and <em>Developing Transactional Analysis Counselling</em> (1996), focuses on the craft of making contracts work. He distinguishes the <strong>outcome</strong> the client wants from the <strong>actions</strong> that lead there. He also recommends contracts that are sensory-based (you would know when they are met), finishable, clear and flexible.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							With Vann Joines in <em>TA Today</em> (1987), Stewart argues that a key job of the contract is to bring any hidden agenda into the open, and that contracts work best phrased positively &mdash; what someone will do, not what they will stop. Making the hidden explicit helps both people avoid the repeated, unhelpful patterns TA calls games.
						</p>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							Third parties: English
						</h3>
						<p className="text-foreground/75 leading-relaxed">
							Where an employer or insurer pays for sessions, Fanita English&rsquo;s three-cornered contract (1975) is a reminder to be clear what each party expects. An agency&rsquo;s own policy on touch may also apply, and the client should know about it from the start.
						</p>

						<h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-8 mb-4">
							Putting it together: touch at each level of contract
						</h3>
						<div className="overflow-x-auto my-6 border border-border/70">
							<table className="w-full border-collapse text-sm">
								<thead className="bg-secondary/60">
									<tr className="border-b border-border">
										<th className="text-left py-3 px-4 font-medium text-primary">Touch practice</th>
										<th className="text-left py-3 px-4 font-medium text-primary">Where it is agreed</th>
									</tr>
								</thead>
								<tbody>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Handshake, wave or nod</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Administrative: a stated position, agreed not assumed</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Passing tissues, offering a hand to stand</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Moment by moment: &ldquo;Would a hand help?&rdquo;</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Hand on the shoulder, holding a hand</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Professional (does it serve the work?), then asked each time</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">A hug at the final session</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Agreed in advance as part of how we end</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Grounding or body-based touch</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Professional contract plus written consent; needs specific training</td>
									</tr>
									<tr className="border-b border-border/60">
										<td className="py-3 px-4 text-foreground/75 align-top">Touch a client hopes for or fears</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Psychological: named and explored, not acted out</td>
									</tr>
									<tr>
										<td className="py-3 px-4 text-foreground/75 align-top">Sexual or sensual touch</td>
										<td className="py-3 px-4 text-foreground/75 align-top">Never: fails Steiner&rsquo;s lawful object</td>
									</tr>
								</tbody>
							</table>
						</div>
					</section>

					{/* Adrienne Lee's process contract */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Adrienne Lee&rsquo;s process contract
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							A single agreement at the start is not enough for touch. Adrienne Lee&rsquo;s process contracts treat consent as something renewed, moment by moment, as the work unfolds.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Lee wrote the chapter on process contracts in Sills&rsquo; <em>Contracts in Counselling and Psychotherapy</em> (2006). As {ext('https://cdn.ahpweb.org/AHPb/self-and-society/34_04/RSEL_A_11083936_O.pdf', 'summarised in Self & Society')}, she describes contracting as a sequence:
						</p>
						<ol className="space-y-3 mb-5">
							<li className="text-foreground/75 leading-relaxed"><strong>Administrative contract</strong> &mdash; sets the scene and prepares the client for the central question: &ldquo;What do you want now?&rdquo;</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Treatment contract</strong> &mdash; the overall direction of the work, usually held more loosely, and arrived at through experience rather than reasoning alone.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Process contracts</strong> &mdash; small, spontaneous agreements within a session, which work as miniature versions of the overall contract.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Completion contracts</strong> &mdash; agreeing how the work ends.</li>
						</ol>
						<p className="text-foreground/75 leading-relaxed mb-5">
							Lee emphasises that change is co-created by client and therapist, not done by one to the other.
						</p>
						<p className="text-foreground/75 leading-relaxed mb-3">Applied to touch, this approach suggests:</p>
						<ul className="space-y-4">
							<li className="text-foreground/75 leading-relaxed"><strong>Ask, don&rsquo;t reach.</strong> In a moment of distress, the therapist asks what would help now, rather than deciding on the client&rsquo;s behalf.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Yes once is not yes always.</strong> A handshake agreed in week one can be revisited in week ten. Either person can change their mind.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>The question is the intervention.</strong> Being asked &ldquo;What do you want now?&rdquo; can matter more than the touch itself, because it returns choice to the client.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Endings need contracting too.</strong> How to say goodbye, including whether a final handshake or hug is wanted, belongs in the completion contract rather than being improvised at the door.</li>
						</ul>
					</section>

					{/* How I work with touch */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							How I work with touch
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							All touch in my work is contracted, and I never initiate it. I use contracting for contact and touch with every client: from a greeting at the door to any form of touch, nothing physical between us is assumed, and anything that happens is agreed together in the sense described above.
						</p>
						<ul className="space-y-4 mb-5">
							<li className="text-foreground/75 leading-relaxed"><strong>Handshakes.</strong> I won&rsquo;t offer my hand first. If you&rsquo;d like to shake hands, you&rsquo;re welcome to say so; if you&rsquo;d rather not, that is completely fine and needs no explanation.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>In our first session.</strong> We agree how we will work together, including boundaries around contact and touch, contact between sessions, and confidentiality.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>During the work.</strong> If you are distressed, I won&rsquo;t reach out to you. I&rsquo;ll ask what would help, and we can talk about it together.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Changing your mind.</strong> Anything we agree can be revisited at any time, by either of us.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Endings.</strong> We&rsquo;ll agree together how we say goodbye.</li>
							<li className="text-foreground/75 leading-relaxed"><strong>Online sessions.</strong> Touch doesn&rsquo;t arise, but the same principle applies to any grounding or body-based exercises: they are offered, explained and always optional.</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed mb-5">
							I also support clients in exploring what contact means to them and making sense of it. Touch, and the absence of touch, can stir up feelings, memories and expectations. Understanding what a handshake, a hug or keeping distance means for you can be a valuable part of the work, at your own pace.
						</p>
						<p className="text-foreground/75 leading-relaxed">
							I am an Individual Member of the BACP and work within its Ethical Framework. I take questions about boundaries, including touch, to regular clinical supervision.
						</p>
					</section>

					{/* Questions you can ask any therapist */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							Questions you can ask any therapist
						</h2>
						<p className="text-foreground/75 leading-relaxed mb-5">
							A good therapist will welcome these questions in a first session or consultation:
						</p>
						<ul className="space-y-3 mb-5">
							<li className="text-foreground/75 leading-relaxed">Do you ever use touch in your work, and if so, how and why?</li>
							<li className="text-foreground/75 leading-relaxed">Will you shake my hand, and is it OK if I&rsquo;d rather not?</li>
							<li className="text-foreground/75 leading-relaxed">What would you do if I became very upset during a session?</li>
							<li className="text-foreground/75 leading-relaxed">How do we agree, and change, the boundaries of our work?</li>
							<li className="text-foreground/75 leading-relaxed">Which professional body do you belong to, and how could I raise a concern?</li>
						</ul>
						<p className="text-foreground/75 leading-relaxed">
							If something in therapy ever felt wrong to you, it is worth raising with the therapist directly. BACP also runs a {ext('https://www.bacp.co.uk/about-us/protecting-the-public/professional-conduct/what-complaints-tell-us/boundaries/', 'Get help with counselling concerns')} service for clients.
						</p>
					</section>

					{/* References */}
					<section>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-snug mb-5">
							References
						</h2>
						<ul className="space-y-3 text-sm text-foreground/75 leading-relaxed">
							<li>BACP (2023) {ext('https://www.bacp.co.uk/media/18188/gpia-110-fs-boundaries-within-the-clg-profs-update-2023.pdf', 'Good Practice in Action 110: Boundaries within the counselling professions')}. Lutterworth: BACP.</li>
							<li>BACP {ext('https://www.bacp.co.uk/about-us/protecting-the-public/professional-conduct/what-complaints-tell-us/boundaries/', 'What complaints tell us: boundaries')}.</li>
							<li>Berne, E. (1964) <em>Games People Play</em>. New York: Grove Press.</li>
							<li>Berne, E. (1966) <em>Principles of Group Treatment</em>. New York: Oxford University Press.</li>
							<li>English, F. (1975) The three-cornered contract. <em>Transactional Analysis Journal</em>, 5(4).</li>
							<li>Geib, P. (1998) The experience of nonerotic physical contact in traditional psychotherapy. In E. Smith, P. Clance and S. Imes (eds) <em>Touch in Psychotherapy</em>. New York: Guilford Press.</li>
							<li>Horton, J.A., Clance, P.R., Sterk-Elifson, C. and Emshoff, J. (1995) {ext('https://www.paulineroseclance.com/pdf/PR/touchinpsychotherapy.pdf', 'Touch in psychotherapy: a survey of patients&rsquo; experiences')}. <em>Psychotherapy</em>, 32(3), 443&ndash;457.</li>
							<li>Lee, A. (2006) Process contracts. In C. Sills (ed.) <em>Contracts in Counselling and Psychotherapy</em>, 2nd edn. London: Sage.</li>
							<li>Sills, C. (2006) {ext('https://edge.sagepub.com/sites/default/files/6_Contracts.pdf', 'Contracts and contract making')}. In C. Sills (ed.) <em>Contracts in Counselling and Psychotherapy</em>, 2nd edn. London: Sage.</li>
							<li>Steiner, C. (1974) <em>Scripts People Live</em>. New York: Grove Press.</li>
							<li>Stewart, I. (1989) <em>Transactional Analysis Counselling in Action</em>. London: Sage.</li>
							<li>Stewart, I. (1996) <em>Developing Transactional Analysis Counselling</em>. London: Sage.</li>
							<li>Stewart, I. (2006) Outcome-focused contracts. In C. Sills (ed.) <em>Contracts in Counselling and Psychotherapy</em>, 2nd edn. London: Sage.</li>
							<li>Stewart, I. and Joines, V. (1987) <em>TA Today</em>. Nottingham: Lifespace Publishing.</li>
							<li>Tanzer, M. et al. (2025) {ext('https://discovery.ucl.ac.uk/id/eprint/10221312/1/Touch%20in%20psychotherapy%20%20Experiences%20%20desires%20and%20attitudes%20in%20a%20large%20population%20survey.pdf', 'Touch in psychotherapy: experiences, desires and attitudes in a large population survey')}. <em>Psychotherapy Research</em>.</li>
							<li>UKCP (2019) {ext('https://www.psychotherapy.org.uk/media/v11peyoh/ukcp-code-of-ethics-and-professional-practice-2019.pdf', 'Code of Ethics and Professional Practice')}.</li>
						</ul>
					</section>
				</div>
			</article>

			{/* CTA */}
			<section className="bg-secondary border-t border-border/60">
				<div className="mx-auto max-w-[50rem] px-5 sm:px-8 py-12 flex flex-wrap items-center gap-6 justify-between">
					<div>
						<p className="font-serif text-2xl text-primary">Ready to take the next step?</p>
						<p className="text-sm text-foreground/60 mt-1">Book a free initial consultation, in person or online.</p>
					</div>
					<Link
						to="/contact"
						className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
					>
						Get in Touch <ArrowRight size={15} />
					</Link>
				</div>
			</section>
		</div>
	);
};

export default TouchBoundariesPage;
