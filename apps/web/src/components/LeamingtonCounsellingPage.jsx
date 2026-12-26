import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, MapPin, Video, Shield, Phone, Calendar, Mail, CheckCircle } from 'lucide-react';
import { IMAGES, SPECIALISMS } from '@/data';
import { CONTACT, ADDRESS } from '@/config/site';
import Img from '@/components/Img';

const PHONE_TEL = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const EMAIL = CONTACT.email;
const ADDRESS_LINE = ADDRESS.lineWithRoom;
const MAP_EMBED = ADDRESS.mapEmbedUrl;

const PRACTICAL_POINTS = [
	{
		icon: MapPin,
		title: 'Face-to-face in Leamington Spa',
		body: 'Sessions take place at a calm, quiet, private room on the top floor at 19 Binswood Street, in the centre of Leamington Spa, with room to talk in confidence.',
	},
	{
		icon: Video,
		title: 'Online across the UK',
		body: 'If you cannot attend in person, the same counselling and psychotherapy is available online by video, wherever you are in the UK.',
	},
	{
		icon: Shield,
		title: 'Safe and confidential',
		body: 'A trusted, non-judgemental space where you can be yourself, working at a pace that feels right for you, within the BACP ethical framework.',
	},
];

const GETTING_STARTED_STEPS = [
	'A 15-minute call to say hello, share a little of what is bringing you here, and find a time that works.',
	'A 30-minute session, in person or online, to explore what you would like to work on and whether working together feels right.',
	'No obligation to continue. You take time to decide whether it feels like the right fit for you.',
];

const LeamingtonCounsellingPage = () => (
	<div>
		{/* HERO */}
		<section className="relative min-h-[92dvh] flex items-center bg-primary overflow-hidden">
			<div className="absolute inset-0">
				{/* eslint-disable-next-line react/no-unknown-property */}
				<Img
					src={IMAGES.counselling}
					width="1200"
					height="675"
					alt="A calm, private therapy room in Leamington Spa"
					fetchPriority="high"
					decoding="async"
					className="h-full w-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
			</div>
			<div className="relative mx-auto max-w-[90rem] px-6 sm:px-10 py-24 w-full">
				<div className="max-w-2xl fade-up">
					<p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Leamington Spa</p>
					<h1 className="font-serif text-[2.8rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.05] text-primary-foreground">
						Face-to-face counselling in Leamington Spa
					</h1>
					<div className="w-12 h-px bg-accent my-7" />
					<p className="text-primary-foreground/75 leading-relaxed max-w-xl">
						I am Andrew Boyton, a counsellor and psychotherapist offering face-to-face
						sessions from my practice in Leamington Spa, for adults and couples. My work
						draws on an integrative approach, combining psychodynamic, humanistic and
						relational ways of working to suit you. I am an Individual Member of BACP, and
						sessions are held in confidence at a calm, private town centre location.
					</p>
					<div className="mt-9 flex flex-wrap gap-4">
						<Link
							to="/contact"
							className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
						>
							Book a free initial conversation
						</Link>
						<a
							href={`tel:${PHONE_TEL}`}
							className="inline-flex items-center gap-2 border border-primary-foreground/30 px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:border-accent hover:text-accent transition-colors font-medium"
						>
							<Phone size={14} /> {PHONE_DISPLAY}
						</a>
					</div>
					<p className="mt-5 text-sm text-primary-foreground/60 leading-relaxed max-w-xl">
						Your free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.
					</p>
					<p className="mt-6 text-xs text-primary-foreground/55">Enquiries are usually answered within one working day.</p>
				</div>
			</div>
		</section>

		{/* PRACTICAL DETAILS — HOW IN-PERSON SESSIONS WORK */}
		<section className="bg-background">
			<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
				<div>
					<div className="flex items-center gap-3 mb-6">
						<span className="w-8 h-px bg-accent" />
						<p className="text-[11px] uppercase tracking-[0.30em] text-accent">Practical details</p>
					</div>
					<h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
						How in-person sessions work
					</h2>
					<div className="w-10 h-px bg-accent my-6" />
					<p className="text-foreground/65 leading-relaxed">
						Face-to-face sessions take place at a calm, quiet, private room in the centre of
						Leamington Spa. Sessions are typically 60 minutes, weekly or at a pace that suits
						you, and everything you share is held in confidence within the BACP ethical
						framework.
					</p>
					<p className="mt-4 text-foreground/65 leading-relaxed">
						The practice is on the top floor of 19 Binswood Street. If you have any specific
						accessibility requirements, please do mention this when you get in touch and I will
						be glad to help you plan your visit.
					</p>
					<p className="mt-4 text-foreground/65 leading-relaxed">
						If travelling in person is difficult, the same counselling and psychotherapy is
						also available{' '}
						<Link
							to="/online-therapy"
							className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
						>
							online across the UK
						</Link>
						.
					</p>
					<div className="mt-8 border-t border-border/60 pt-6">
						<p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Address</p>
						<p className="text-sm text-foreground/80 leading-relaxed">{ADDRESS_LINE}</p>
					</div>
				</div>
				<ul className="space-y-8">
					{PRACTICAL_POINTS.map(({ icon: Icon, title, body }) => (
						<li key={title} className="flex items-start gap-5">
							<span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
								<Icon size={20} strokeWidth={1} />
							</span>
							<div>
								<h3 className="font-serif text-xl text-primary mb-1.5">{title}</h3>
								<p className="text-sm text-foreground/65 leading-relaxed">{body}</p>
							</div>
						</li>
					))}
				</ul>
			</div>

			{/* Google Map embed */}
			<div className="mx-auto max-w-[90rem] px-6 sm:px-10 pb-24">
				<div className="border border-border/60 overflow-hidden">
					<iframe
						title="Map showing 19 Binswood Street, Leamington Spa CV32 5RW"
						src={MAP_EMBED}
						width="100%"
						height="380"
						style={{ border: 0, display: 'block' }}
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						allowFullScreen
					/>
				</div>
			</div>
		</section>

		{/* ALSO SERVING */}
		<section className="bg-primary">
			<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 grid gap-10 lg:grid-cols-[1fr_2fr] items-start">
				<div>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary-foreground leading-[1.1]">
						Also serving Warwick and Kenilworth
					</h2>
					<div className="w-10 h-px bg-accent my-6" />
					<p className="text-primary-foreground/60 leading-relaxed text-sm">
						The practice is easily reached from the towns and villages around Leamington Spa.
					</p>
				</div>
				<div className="text-primary-foreground/70 leading-relaxed">
					<p>
						Leamington Spa is well placed for clients travelling from across Warwickshire. The
						practice is easily reached from Warwick and Kenilworth, and is also within easy
						reach of the surrounding area, including Stratford-upon-Avon and Rugby.
					</p>
					<p className="mt-4">
						If you are travelling from further afield, or would simply prefer to meet from
						home,{' '}
						<Link
							to="/online-therapy"
							className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors"
						>
							online sessions
						</Link>{' '}
						are available wherever you are in the UK.
					</p>
				</div>
			</div>
		</section>

		{/* AREAS OF SUPPORT */}
		<section className="bg-background border-y border-border/60">
			<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
				<div className="max-w-2xl mb-14">
					<div className="flex items-center gap-3 mb-6">
						<span className="w-8 h-px bg-accent" />
						<p className="text-[11px] uppercase tracking-[0.30em] text-accent">Areas of support</p>
					</div>
					<h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
						What I can help with
					</h2>
					<p className="text-foreground/65 leading-relaxed">
						Face-to-face sessions in Leamington Spa cover the same areas as online work.
						Explore the areas below, or get in touch if you are not sure where to start.
					</p>
				</div>
				<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{SPECIALISMS.map((s) => (
						<li key={s.slug}>
							<Link
								to={`/specialisms/${s.slug}`}
								className="group flex h-full items-start justify-between gap-5 border border-border/60 bg-card px-6 py-6 hover:border-accent/60 transition-colors"
							>
								<div>
									<h3 className="font-serif text-lg text-primary mb-2">{s.title}</h3>
									<p className="text-sm leading-relaxed text-foreground/65">{s.tagline}</p>
								</div>
								<ArrowRight size={15} className="mt-1 text-accent shrink-0 group-hover:translate-x-1 transition-transform" />
							</Link>
						</li>
					))}
				</ul>
				<p className="mt-8 text-sm text-muted-foreground">
					<Link
						to="/couples-counselling"
						className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
					>
						Couples counselling
					</Link>{' '}
					is also available in Leamington Spa, in person or online.
				</p>
			</div>
		</section>

		{/* GETTING STARTED */}
		<section className="bg-secondary border-b border-border/60">
			<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 grid gap-10 lg:grid-cols-[2fr_1fr] items-start">
				<div>
					<div className="flex items-center gap-3 mb-6">
						<span className="w-8 h-px bg-accent" />
						<p className="text-[11px] uppercase tracking-[0.30em] text-accent">Getting started</p>
					</div>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1] mb-4">
						Taking the first step
					</h2>
					<p className="text-foreground/65 leading-relaxed max-w-2xl">
						Therapy begins with a free initial conversation, a low-pressure chance to explore what brings
						you to counselling and see if working together feels like the right fit. There is no
						need to have everything worked out before we speak.
					</p>
					<Link
						to="/contact"
						className="mt-8 inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
					>
						Book a free initial conversation <ArrowRight size={16} />
					</Link>
				</div>
				<ul className="space-y-3 text-sm text-foreground/70">
					{GETTING_STARTED_STEPS.map((step) => (
						<li key={step} className="flex items-start gap-3">
							<CheckCircle size={15} className="text-accent shrink-0 mt-0.5" />
							{step}
						</li>
					))}
				</ul>
			</div>
		</section>

		{/* FINAL CTA */}
		<section className="bg-background">
			<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
				<div className="border border-border/70 bg-card p-10 sm:p-16 text-center">
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-6">Take the first step</p>
					<h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
						Ready to take the next step?
					</h2>
					<p className="text-foreground/65 leading-relaxed max-w-xl mx-auto mb-10">
						The hardest part is reaching out. Send a confidential message and I will get back
						to you, usually within one working day, to arrange a free initial conversation about
						counselling or psychotherapy in Leamington Spa or online.
					</p>
					<div className="flex flex-wrap justify-center gap-4">
						<Link
							to="/contact"
							className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
						>
							<Calendar size={14} /> Book a free initial conversation
						</Link>
						<a
							href={`mailto:${EMAIL}`}
							className="inline-flex items-center gap-2 border border-primary/30 px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium"
						>
							<Mail size={14} /> Email Me
						</a>
					</div>
					<p className="mt-8 text-xs text-muted-foreground">
						Prefer to explore first? Read{' '}
						<Link
							to="/contact"
							className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
						>
							how getting started works
						</Link>{' '}
						or browse the{' '}
						<Link
							to="/faq"
							className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
						>
							frequently asked questions
						</Link>
						. See the{' '}
						<Link
							to="/fees"
							className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
						>
							fees and practical information
						</Link>{' '}
						page.
					</p>
				</div>
			</div>
		</section>
	</div>
);

export default LeamingtonCounsellingPage;
