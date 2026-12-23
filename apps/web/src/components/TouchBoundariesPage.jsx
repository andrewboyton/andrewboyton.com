import React from 'react';
import EditorialArticle, { H2, H3, articleLinkClass } from '@/components/EditorialArticle';
import { PullQuote, KeyInsight, InPractice, Checklist } from '@/components/EditorialComponents';

/** "Touch, boundaries and contracts" on the shared editorial layout (Dec 2026). Text unchanged. */

export const ARTICLE = {
	path: '/insights/touch-boundaries-and-contracts',
	title: 'Touch, boundaries and contracts in counselling and psychotherapy',
	subtitle: 'What UK guidance and research say, and how touch is agreed in my work',
	description: 'Is touch allowed in counselling? How hugs, handshakes and boundaries are agreed in UK therapy, what guidance says, and how I work in Leamington Spa.',
	date: '2026-11-05',
	minutes: 14,
	hero: '/touch-boundaries-bw-hero.webp',
	heroAlt: 'Black-and-white photograph of a counselling room: a therapist, seen from behind, sits in an armchair facing a client across the room by the window.',
	faq: [
		{ q: "Will my therapist touch me during counselling?", a: "Not without agreement. In Andrew Boyton's work all touch is contracted and he never initiates it: from a greeting at the door onwards, nothing physical is assumed, and anything that happens is agreed together." },
		{ q: "Is touch allowed in counselling and psychotherapy in the UK?", a: "Touch in therapy is neither forbidden nor routine. UK professional guidance asks therapists to discuss touch with the client, ask permission, and explore its purpose and meaning." },
		{ q: "Can I change my mind about touch later?", a: "Yes. Either person can change or withdraw an agreement about touch at any time, and checking in again is normal, not a sign that something is wrong." },
	],
};

const ext = (href, label) => (
	<a href={href} target="_blank" rel="noopener noreferrer" className={articleLinkClass}>
		{label}
	</a>
);

const SECTIONS = [
	{ id: 'why-touch-is-worth-talking-about', label: 'Why touch is worth talking about' },
	{ id: 'what-uk-professional-bodies-say', label: 'What UK professional bodies say' },
	{ id: 'what-the-research-says', label: 'What the research says' },
	{ id: 'rituals-the-handshake-is-touch-too', label: 'Rituals: the handshake is touch too' },
	{ id: 'contracting-the-heart-of-safe-touch', label: 'Contracting: the heart of safe touch' },
	{ id: 'adrienne-lees-process-contract', label: 'Adrienne Lee’s process contract' },
	{ id: 'how-i-work-with-touch', label: 'How I work with touch' },
	{ id: 'questions-you-can-ask-any-therapist', label: 'Questions you can ask any therapist' },
	{ id: 'references', label: 'References' },
];

const TouchBoundariesPage = () => (
	<EditorialArticle
		title={ARTICLE.title}
		subtitle={ARTICLE.subtitle}
		variant="magazine"
		opening="intellectual"
		kicker="Psychology"
		series="From the Consulting Room"
		titleAccent="contracts"
		further={[
			{ slug: 'is-therapy-worth-the-investment', why: 'What you are paying for, and how to tell if it is helping.' },
			{ slug: 'is-therapy-working', why: 'How to notice progress when it doesn’t feel like progress.' },
			{ slug: 'the-most-complex-thing-two-people-ever-build', why: 'Why the relationship in the room matters so much.' },
		]}
		minutes={ARTICLE.minutes}
		date={ARTICLE.date}
		topic={{ label: 'How therapy works' }}
		hero={ARTICLE.hero}
		heroAlt={ARTICLE.heroAlt}
		sections={SECTIONS}
		faq={ARTICLE.faq}
		closing="Every kind of contact in therapy, including none at all, is something we agree together."
		inviteHeading="Ready to take the next step?"
		inviteBody={
			<>
				<p>If you have questions about how I work, including boundaries, contact and touch, you’re welcome to ask them in a free initial conversation, in person or online, before deciding anything.</p>
			</>
		}
	>
		<div className="eggshells-opening">
		<p>Touch in therapy is neither forbidden nor routine.</p>
		</div>
		<p>It’s something to be agreed, openly and in advance, like every other part of how we work together.</p>
		<H2 id="why-touch-is-worth-talking-about">Why touch is worth talking about</H2>
		<p>
			You arrive for a first session and hover for a moment in the doorway. Do you shake hands? Will they? Is it odd if you don’t? Most people wonder about this, and very few ask. This post sets out what UK professional guidance says, what the research shows, and how a contract-based way of working keeps touch, and its absence, safe and meaningful.</p>
		{/* What UK professional bodies say */}
		<H2 id="what-uk-professional-bodies-say">What UK professional bodies say</H2>
		<p>
			Neither the BACP nor the UKCP bans non-sexual touch. Both make sexual contact with clients an absolute prohibition.
		</p>
		<ul className="eggshells-list">
			<li>
				<strong>It depends on the model.</strong> BACP&rsquo;s boundaries guidance ({ext('https://www.bacp.co.uk/media/18188/gpia-110-fs-boundaries-within-the-clg-profs-update-2023.pdf', 'GPiA 110, updated March 2023')}) notes that a hug may be acceptable in some humanistic therapies but seen as crossing a boundary in some psychodynamic ones.
			</li>
			<li>
				<strong>Talk first, touch second.</strong> The same guidance asks therapists to discuss touch with the client, ask permission, and explore its purpose and meaning.
			</li>
			<li>
				<strong>Check your own motives.</strong> BACP&rsquo;s {ext('https://www.bacp.co.uk/about-us/protecting-the-public/professional-conduct/what-complaints-tell-us/boundaries/', 'complaints learning')} advises never touching or hugging a client without checking with them first and reflecting on why.
			</li>
			<li>
				<strong>Flexibility can be an inclusion issue.</strong> A disabled client may need to be guided to the room, while for another client, closeness or touch may feel culturally wrong. The answer is to agree in advance what helps.
			</li>
			<li>
				<strong>Autonomy and no exploitation.</strong> The {ext('https://www.psychotherapy.org.uk/media/v11peyoh/ukcp-code-of-ethics-and-professional-practice-2019.pdf', 'UKCP Code (2019)')} requires respect for client autonomy, no sexual contact, and no exploitation of the relationship for the therapist&rsquo;s emotional, sexual or financial gain.
			</li>
		</ul>
		<p>
			BACP also notes that physical sexual advances to a client may be a criminal offence as well as a professional conduct matter.
		</p>
		{/* What the research says */}
		<H2 id="what-the-research-says">What the research says</H2>
		<p>
			Most clients who are touched in therapy experience it as supportive, but around 1 in 20 experience it as negative or inappropriate. That minority is why consent matters so much.
		</p>
		<p>
			The largest study so far is {ext('https://discovery.ucl.ac.uk/id/eprint/10221312/1/Touch%20in%20psychotherapy%20%20Experiences%20%20desires%20and%20attitudes%20in%20a%20large%20population%20survey.pdf', 'Tanzer et al. (2025)')}, published in <em>Psychotherapy Research</em>. It drew on 6,878 UK adults who had had therapy in the previous ten years.
		</p>
		<div className="eggshells-table" tabIndex={0} role="region" aria-label="Table 1, scrolls sideways on small screens">
			<table>
				<thead>
					<tr>
						<th>Finding</th>
						<th>Result</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>Reported some touch from their therapist</td>
						<td>30%</td>
					</tr>
					<tr>
						<td>Of those, felt it communicated support</td>
						<td>70%</td>
					</tr>
					<tr>
						<td>Of those, rated the experience negative</td>
						<td>5%</td>
					</tr>
					<tr>
						<td>Of those, felt it was inappropriate</td>
						<td>4%</td>
					</tr>
					<tr>
						<td>Had ever wanted their therapist to hug, hold or touch them</td>
						<td>40%</td>
					</tr>
					<tr>
						<td>In talking therapies, never touched beyond a handshake or accident</td>
						<td>75%</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p>
			Attachment style shaped the experience. People higher in avoidant attachment rated touch less positively. People higher in anxious attachment wanted touch more, yet were also more likely to find it inappropriate.
		</p>
		<p>
			The authors are clear that wanting touch doesn’t mean it should be offered. They also point out that choosing not to touch carries its own meaning in the relationship.
		</p>
		<p>
			Earlier work points the same way. In {ext('https://www.paulineroseclance.com/pdf/PR/touchinpsychotherapy.pdf', 'Horton et al. (1995)')}, most of 159 clients said touch deepened their sense of connection. The few negative accounts mostly involved sensing the therapist&rsquo;s discomfort, or feeling the touch did not meet the client&rsquo;s needs. Other research (Geib, 1998) found some clients felt touch served the therapist more than them, or reduced their sense of control.
		</p>
		{/* Rituals */}
		<H2 id="rituals-the-handshake-is-touch-too">Rituals: the handshake is touch too</H2>
		<p>
			The most common touch in therapy is a ritual, not an intervention, and rituals carry meaning precisely because they are predictable.
		</p>
		<p>
			Eric Berne, the founder of transactional analysis (TA), described six ways people structure time together, in <em>Games People Play</em> (1964):
		</p>
		<ol className="eggshells-olist">
			<li><strong>Withdrawal</strong> &mdash; retreating into our own thoughts.</li>
			<li><strong>Rituals</strong> &mdash; familiar, predictable exchanges such as greetings and goodbyes.</li>
			<li><strong>Pastimes</strong> &mdash; light, safe conversation about familiar topics.</li>
			<li><strong>Activities</strong> &mdash; working together on a shared task.</li>
			<li><strong>Games</strong> &mdash; repeated patterns with a hidden payoff.</li>
			<li><strong>Intimacy</strong> &mdash; open, authentic contact without a hidden agenda.</li>
		</ol>
		<p>
			The list runs roughly from least to most emotional risk. Rituals sit near the safe end: they offer recognition (what Berne called &ldquo;strokes&rdquo;) without asking much of either person.
		</p>
		<p>
			In a therapy room, rituals include the greeting at the door, the same chair, the same start time, a handshake on arrival or departure, and &ldquo;see you next week&rdquo;. They help build a dependable frame, which is often what makes harder work possible.
		</p>
		<p>Three things follow for touch:</p>
		<ul className="eggshells-list">
			<li>
				<strong>A ritual can still be unwelcome.</strong> Some people prefer not to shake hands for cultural, religious, health or sensory reasons. Others became less comfortable with handshakes during the pandemic. The ritual should be agreed, not assumed.
			</li>
			<li>
				<strong>Changing a ritual says something.</strong> If a therapist starts or stops shaking hands, or a client asks for a hug at the last session, the change is worth noticing and talking about.
			</li>
			<li>
				<strong>One person&rsquo;s ritual can be another&rsquo;s intimacy.</strong> A hug meant as a polite goodbye may be felt as deep closeness, or as an intrusion. Naming which kind of moment it is helps both people stay on the same page.
			</li>
		</ul>
		{/* Contracting */}
		<H2 id="contracting-the-heart-of-safe-touch">Contracting: the heart of safe touch</H2>
		<p>
			In transactional analysis (TA), nothing important is left to assumption. Client and therapist make an open, two-way agreement about what they are doing together, and touch sits naturally inside that agreement.
		</p>
		<H3>What &ldquo;agreed&rdquo; means</H3>
		<p>
			This post uses the word &ldquo;agreed&rdquo; a lot. Between therapist and client, something counts as agreed only when all of the following are true:
		</p>
		<Checklist>
			<li><strong>Explicit.</strong> It has been put into words. Not objecting, going along with something, or a therapist&rsquo;s assumption isn’t agreement.</li>
			<li><strong>Informed.</strong> The client knows what is being proposed, why, and what it might stir up.</li>
			<li><strong>Freely given.</strong> The client can say no, or not yet, without any cost to the relationship or the work.</li>
			<li><strong>Mutual.</strong> Both people choose it. A therapist can decline too, if something would not serve the work.</li>
			<li><strong>Made when thinking clearly.</strong> Ideally it’s agreed calmly and in advance, not in the middle of acute distress. In TA terms, from the Adult rather than from a wish to please.</li>
			<li><strong>Specific.</strong> It’s clear what kind of contact, when, and for how long.</li>
			<li><strong>Revisable.</strong> Either person can change or withdraw it at any time, and checking in again is normal, not a sign something is wrong.</li>
		</Checklist>
		<p>
			If any of these is missing, the honest answer is that it has not yet been agreed.
		</p>
		<H3>What a contract is: Berne</H3>
		<p>
			Eric Berne defined a contract as &ldquo;an explicit bilateral commitment to a well defined course of action&rdquo; (<em>Principles of Group Treatment</em>, 1966). Explicit means it’s spoken, not assumed. Bilateral means both people commit. Well defined means both know what they are agreeing to.
		</p>
		<p>
			Berne wanted to move away from the idea of the therapist as expert and the client as passive patient. He asked people what they saw as the problem and what they wanted from him, then agreed together whether and how he could help.
		</p>
		<p>
			He described three levels of contract, explained in detail by Charlotte Sills in {ext('https://edge.sagepub.com/sites/default/files/6_Contracts.pdf', 'Contracts in Counselling and Psychotherapy')} (2006).
		</p>
		<div className="eggshells-table" tabIndex={0} role="region" aria-label="Table 2, scrolls sideways on small screens">
			<table>
				<thead>
					<tr>
						<th>Level</th>
						<th>What it covers</th>
						<th>The question it asks about touch</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>Administrative</td>
						<td>Time, place, fees, confidentiality and its limits, ethical code</td>
						<td>What is my stated position on touch, including handshakes?</td>
					</tr>
					<tr>
						<td>Professional</td>
						<td>The goals of the work and the tasks used to reach them</td>
						<td>Does touch serve the agreed goals, or not?</td>
					</tr>
					<tr>
						<td>Psychological</td>
						<td>The unspoken, often unconscious, expectations both people bring</td>
						<td>What might touch mean to this person &mdash; proof of care, a threat, a test?</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p>
			The psychological level is where touch most often goes wrong. A client may hope, without saying so, that a hug will prove they matter. A therapist may feel pulled to comfort rather than stay with distress. Neither is chosen, which is exactly why it needs naming.
		</p>
		<H3>What makes a contract sound: Steiner</H3>
		<p>
			Claude Steiner, in <em>Scripts People Live</em> (1974), borrowed four requirements from contract law:
		</p>
		<ol className="eggshells-olist">
			<li><strong>Mutual consent</strong> &mdash; both people genuinely agree. For touch, either can say no without consequence.</li>
			<li><strong>Valid consideration</strong> &mdash; something of value is exchanged, usually time and skill for a fee. Touch is never part of that exchange: not a reward, a payment or a favour.</li>
			<li><strong>Competency</strong> &mdash; both are able to make the agreement. A yes given in the middle of acute distress isn’t the same as a yes agreed calmly beforehand.</li>
			<li><strong>Lawful object</strong> &mdash; the agreement is legal and ethical. Sexual or sensual touch fails this test and can never be contracted.</li>
		</ol>
		<H3>Holding contracts flexibly: Sills</H3>
		<p>
			Sills distinguishes <strong>hard</strong> contracts, with observable goals (&ldquo;I will make three new friends this year&rdquo;), from <strong>soft</strong> contracts, which are more subjective (&ldquo;I want to start enjoying my life&rdquo;). She warns that hard contracts can backfire: some clients adapt to what they think the therapist wants, or turn the goal into another test to pass.
		</p>
		<p>
			Her contracting matrix offers four kinds of agreement, depending on how clear the goal is and how well the client understands what needs to change:
		</p>
		<div className="eggshells-table" tabIndex={0} role="region" aria-label="Table 3, scrolls sideways on small screens">
			<table>
				<thead>
					<tr>
						<th>&nbsp;</th>
						<th>Client doesn&rsquo;t yet understand the change</th>
						<th>Client understands the change</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td><strong>Hard goal</strong></td>
						<td>Clarifying &mdash; find out what the problem is</td>
						<td>Outcome-focused &mdash; &ldquo;I know what I want to change&rdquo;</td>
					</tr>
					<tr>
						<td><strong>Soft goal</strong></td>
						<td>Exploratory &mdash; &ldquo;I just want to feel better&rdquo;</td>
						<td>Autonomy or discovery &mdash; &ldquo;I want more of myself&rdquo;</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p>
			Sills also nests contracts inside one another, like Russian dolls: with society, with the organisation, with the client for the overall work, for each session, and moment by moment. Each level holds the next safely.
		</p>
		<p>
			On touch she is direct: clearly negotiated contracts protect both people, and any body-based work must be explained at the outset. Her book includes a written touch consent form by body psychotherapist James Kepner. He stresses that a form is only one part of consent: touch work belongs inside an established relationship and an ongoing conversation.
		</p>
		<H3>Making contracts precise: Stewart</H3>
		<p>
			Ian Stewart, author of <em>Transactional Analysis Counselling in Action</em> (1989) and <em>Developing Transactional Analysis Counselling</em> (1996), focuses on the craft of making contracts work. He distinguishes the <strong>outcome</strong> the client wants from the <strong>actions</strong> that lead there. He also recommends contracts that are sensory-based (you would know when they are met), finishable, clear and flexible.
		</p>
		<p>
			With Vann Joines in <em>TA Today</em> (1987), Stewart argues that a key job of the contract is to bring any hidden agenda into the open, and that contracts work best phrased positively &mdash; what someone will do, not what they will stop. Making the hidden explicit helps both people avoid the repeated, unhelpful patterns TA calls games.
		</p>
		<H3>Third parties: English</H3>
		<p>
			Where an employer or insurer pays for sessions, Fanita English&rsquo;s three-cornered contract (1975) is a reminder to be clear what each party expects. An agency&rsquo;s own policy on touch may also apply, and the client should know about it from the start.
		</p>
		<H3>Putting it together: touch at each level of contract</H3>
		<div className="eggshells-table" tabIndex={0} role="region" aria-label="Table 4, scrolls sideways on small screens">
			<table>
				<thead>
					<tr>
						<th>Touch practice</th>
						<th>Where it’s agreed</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>Handshake, wave or nod</td>
						<td>Administrative: a stated position, agreed not assumed</td>
					</tr>
					<tr>
						<td>Passing tissues, offering a hand to stand</td>
						<td>Moment by moment: &ldquo;Would a hand help?&rdquo;</td>
					</tr>
					<tr>
						<td>Hand on the shoulder, holding a hand</td>
						<td>Professional (does it serve the work?), then asked each time</td>
					</tr>
					<tr>
						<td>A hug at the final session</td>
						<td>Agreed in advance as part of how we end</td>
					</tr>
					<tr>
						<td>Grounding or body-based touch</td>
						<td>Professional contract plus written consent; needs specific training</td>
					</tr>
					<tr>
						<td>Touch a client hopes for or fears</td>
						<td>Psychological: named and explored, not acted out</td>
					</tr>
					<tr>
						<td>Sexual or sensual touch</td>
						<td>Never: fails Steiner&rsquo;s lawful object</td>
					</tr>
				</tbody>
			</table>
		</div>
		{/* Adrienne Lee's process contract */}
		<H2 id="adrienne-lees-process-contract">Adrienne Lee&rsquo;s process contract</H2>
		<KeyInsight>
			<p>
				A single agreement at the start isn’t enough for touch. Adrienne Lee&rsquo;s process contracts treat consent as something renewed, moment by moment, as the work unfolds.
			</p>
		</KeyInsight>
		<p>
			Lee wrote the chapter on process contracts in Sills&rsquo; <em>Contracts in Counselling and Psychotherapy</em> (2006). As {ext('https://cdn.ahpweb.org/AHPb/self-and-society/34_04/RSEL_A_11083936_O.pdf', 'summarised in Self & Society')}, she describes contracting as a sequence:
		</p>
		<ol className="eggshells-olist">
			<li><strong>Administrative contract</strong> &mdash; sets the scene and prepares the client for the central question: &ldquo;What do you want now?&rdquo;</li>
			<li><strong>Treatment contract</strong> &mdash; the overall direction of the work, usually held more loosely, and arrived at through experience rather than reasoning alone.</li>
			<li><strong>Process contracts</strong> &mdash; small, spontaneous agreements within a session, which work as miniature versions of the overall contract.</li>
			<li><strong>Completion contracts</strong> &mdash; agreeing how the work ends.</li>
		</ol>
		<p>
			Lee emphasises that change is co-created by client and therapist, not done by one to the other.
		</p>
		<p>Applied to touch, this approach suggests:</p>
		<InPractice>
		<ul className="eggshells-list">
			<li><strong>Ask, don&rsquo;t reach.</strong> In a moment of distress, the therapist asks what would help now, rather than deciding on the client&rsquo;s behalf.</li>
			<li><strong>Yes once isn’t yes always.</strong> A handshake agreed in week one can be revisited in week ten. Either person can change their mind.</li>
			<li><strong>The question is the intervention.</strong> Being asked &ldquo;What do you want now?&rdquo; can matter more than the touch itself, because it returns choice to the client.</li>
			<li><strong>Endings need contracting too.</strong> How to say goodbye, including whether a final handshake or hug is wanted, belongs in the completion contract rather than being improvised at the door.</li>
		</ul>
		</InPractice>
		{/* How I work with touch */}
		<PullQuote>All touch in my work is contracted, and I never initiate it.</PullQuote>
		<H2 id="how-i-work-with-touch">How I work with touch</H2>
		<p>
			All touch in my work is contracted, and I never initiate it. I use contracting for contact and touch with every client: from a greeting at the door to any form of touch, nothing physical between us is assumed, and anything that happens is agreed together in the sense described above.
		</p>
		<ul className="eggshells-list">
			<li><strong>Handshakes.</strong> I won&rsquo;t offer my hand first. If you&rsquo;d like to shake hands, you&rsquo;re welcome to say so; if you&rsquo;d rather not, that’s completely fine and needs no explanation.</li>
			<li><strong>In our first session.</strong> We agree how we will work together, including boundaries around contact and touch, contact between sessions, and confidentiality.</li>
			<li><strong>During the work.</strong> If you’re distressed, I won&rsquo;t reach out to you. I&rsquo;ll ask what would help, and we can talk about it together.</li>
			<li><strong>Changing your mind.</strong> Anything we agree can be revisited at any time, by either of us.</li>
			<li><strong>Endings.</strong> We&rsquo;ll agree together how we say goodbye.</li>
			<li><strong>Online sessions.</strong> Touch doesn&rsquo;t arise, but the same principle applies to any grounding or body-based exercises: they are offered, explained and always optional.</li>
		</ul>
		<p>
			I also support clients in exploring what contact means to them and making sense of it. Touch, and the absence of touch, can stir up feelings, memories and expectations. Understanding what a handshake, a hug or keeping distance means for you can be a valuable part of the work, at your own pace.
		</p>
		<p>
			I am an Individual Member of the BACP and work within its Ethical Framework. I take questions about boundaries, including touch, to regular clinical supervision.
		</p>
		{/* Questions you can ask any therapist */}
		<H2 id="questions-you-can-ask-any-therapist">Questions you can ask any therapist</H2>
		<p>
			A good therapist will welcome these questions in a first session or consultation:
		</p>
		<ul className="eggshells-list">
			<li>Do you ever use touch in your work, and if so, how and why?</li>
			<li>Will you shake my hand, and is it OK if I&rsquo;d rather not?</li>
			<li>What would you do if I became very upset during a session?</li>
			<li>How do we agree, and change, the boundaries of our work?</li>
			<li>Which professional body do you belong to, and how could I raise a concern?</li>
		</ul>
		<p>
			If something in therapy ever felt wrong to you, it’s worth raising with the therapist directly. BACP also runs a {ext('https://www.bacp.co.uk/about-us/protecting-the-public/professional-conduct/what-complaints-tell-us/boundaries/', 'Get help with counselling concerns')} service for clients.
		</p>
		{/* References */}
		<H2 id="references">References</H2>
		<ul className="eggshells-list">
			<li>BACP (2023) {ext('https://www.bacp.co.uk/media/18188/gpia-110-fs-boundaries-within-the-clg-profs-update-2023.pdf', 'Good Practice in Action 110: Boundaries within the counselling professions')}. Lutterworth: BACP.</li>
			<li>BACP {ext('https://www.bacp.co.uk/about-us/protecting-the-public/professional-conduct/what-complaints-tell-us/boundaries/', 'What complaints tell us: boundaries')}.</li>
			<li>Berne, E. (1964) <em>Games People Play</em>. New York: Grove Press.</li>
			<li>Berne, E. (1966) <em>Principles of Group Treatment</em>. New York: Oxford University Press.</li>
			<li>English, F. (1975) The three-cornered contract. <em>Transactional Analysis Journal</em>, 5(4).</li>
			<li>Geib, P. (1998) The experience of nonerotic physical contact in traditional psychotherapy. In E. Smith, P. Clance and S. Imes (eds) <em>Touch in Psychotherapy</em>. New York: Guilford Press.</li>
			<li>Horton, J.A., Clance, P.R., Sterk-Elifson, C. and Emshoff, J. (1995) {ext('https://www.paulineroseclance.com/pdf/PR/touchinpsychotherapy.pdf', 'Touch in psychotherapy: a survey of patients’ experiences')}. <em>Psychotherapy</em>, 32(3), 443&ndash;457.</li>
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
	</EditorialArticle>
);

export default TouchBoundariesPage;
