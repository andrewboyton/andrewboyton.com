import React from 'react';
import LocalArea from '@/components/LocalArea';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const STEPS = [
	'Understand what has happened.',
	'Stabilise the relationship and address immediate difficulties.',
	'Explore recurring patterns and relationship dynamics.',
	"Understand each partner's experience and needs.",
	'Identify what needs to change.',
	'Explore repair, recovery and future possibilities.',
	'Establish a shared direction.',
];

export const FAQS = [
	{
		q: 'Do we both need to come?',
		a: 'Yes, this is joint work with both partners, in the room or online together.',
	},
	{
		q: 'What if we are not sure we want to stay together?',
		a: 'You do not need to be certain; the programme can help you understand where you are and decide a direction together.',
	},
	{
		q: 'Is it confidential?',
		a: 'Yes, held to BACP ethical standards with regular clinical supervision.',
	},
	{
		q: 'What happens after eight sessions?',
		a: 'We review together and agree whether to continue, pause or finish.',
	},
];

const PackagesPage = () => {
	return (
		<div>
			{/* Hero */}
			<section className="bg-primary text-primary-foreground">
				<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
					<p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Packages</p>
					<h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
						Couples in Chaos
					</h1>
					<div className="w-12 h-px bg-accent my-7" />
					<p className="font-serif text-xl sm:text-2xl text-primary-foreground/85 leading-snug max-w-2xl">
						An eight-session programme for couples facing significant difficulty, rupture, loss of trust or emotional disconnection.
					</p>
					<p className="mt-6 text-primary-foreground/75 leading-relaxed max-w-xl">
						When a relationship is in difficulty, it can be hard to know where to begin. Couples in Chaos is a
						structured therapeutic programme that gives the work a clear shape: understanding what has happened,
						steadying things now, and finding a shared direction from here.
					</p>
					<div className="mt-8">
						<Link
							to="/contact"
							className="site-btn bg-accent text-white hover:bg-accent/85 transition-colors"
						>
							Book a free initial conversation <ArrowRight size={15} />
						</Link>
						<p className="mt-3 text-xs text-primary-foreground/55 leading-relaxed max-w-md">
							Your free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.
						</p>
					</div>
				</div>
			</section>

			{/* The work — seven numbered steps */}
			<section className="bg-background">
				<div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">The work</p>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
						The work
					</h2>
					<ol className="mt-10 space-y-5">
						{STEPS.map((step, i) => (
							<li key={i} className="flex gap-4">
								<span className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-primary text-primary-foreground font-serif text-base">
									{i + 1}
								</span>
								<p className="pt-1.5 text-foreground/80 leading-relaxed">{step}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			{/* Eight sessions */}
			<section className="bg-secondary/40 border-t border-border/60">
				<div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">The journey</p>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
						Eight sessions, one defined journey
					</h2>
					<p className="mt-6 text-foreground/75 leading-relaxed max-w-xl">
						Eight 60-minute sessions, usually weekly, in person at 19 Binswood Street, Leamington Spa, or online.
						Progress and suitability are reviewed throughout, so together we can decide at each stage whether the
						programme is helping and whether to continue.
					</p>
					<p className="mt-4 text-foreground/75 leading-relaxed max-w-xl">
						If you would rather start without a set programme, read about{' '}
						<Link to="/couples-counselling" className="text-accent underline underline-offset-2 hover:opacity-80 transition-opacity">
							couples counselling
						</Link>
						.
					</p>
				</div>
			</section>

			{/* Who it may suit / When it may not */}
			<section className="bg-background">
				<div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20 grid gap-10 md:grid-cols-2">
					<div>
						<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Suitability</p>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-tight">Who it may suit</h2>
						<p className="mt-5 text-foreground/75 leading-relaxed">
							Couples experiencing significant difficulty, rupture, loss of trust or emotional disconnection who
							would value a clear structure and a defined path.
						</p>
					</div>
					<div className="md:border-l md:border-border/60 md:pl-10">
						<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Important</p>
						<h2 className="font-serif text-2xl sm:text-3xl text-primary leading-tight">
							When it may not be the right fit
						</h2>
						<p className="mt-5 text-foreground/75 leading-relaxed">
							If either of you feels afraid of or unsafe with the other, or there is abuse or coercion in the
							relationship, couples work may not be safe and individual support is usually the better first step.
							Please say so when you get in touch and we can talk through the right starting point.
						</p>
					</div>
				</div>
			</section>

			{/* What to expect */}
			<section className="bg-secondary/40 border-t border-border/60">
				<div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">What to expect</p>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">What to expect</h2>
					<p className="mt-6 text-foreground/75 leading-relaxed max-w-xl">
						I cannot promise a particular outcome. The aim is understanding, steadier ground and a shared direction,
						whether that means reconnecting or ending well.
					</p>
				</div>
			</section>

			{/* Fees */}
			<section className="bg-background border-t border-border/60">
				<div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Fees</p>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Fees</h2>
					<p className="mt-6 text-foreground/75 leading-relaxed max-w-xl">
						Eight 60-minute sessions at the standard couples session fee, £120 on weekdays or £150 at weekends. See
						the{' '}
						<Link to="/fees" className="text-accent underline underline-offset-2 hover:opacity-80 transition-opacity">
							full fees page
						</Link>{' '}
						for details.
					</p>
				</div>
			</section>

			{/* FAQ */}
			<section className="bg-secondary/40 border-t border-border/60">
				<div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Questions</p>
					<h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Frequently asked questions</h2>
					<div className="mt-10 divide-y divide-border/70 border-t border-border/70">
						{FAQS.map((item) => (
							<div key={item.q} className="py-6">
								<h3 className="font-serif text-xl text-primary">{item.q}</h3>
								<p className="mt-3 text-foreground/75 leading-relaxed">{item.a}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Closing CTA */}
			<section className="bg-primary text-primary-foreground">
				<div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16 flex flex-wrap items-center gap-6 justify-between">
					<div>
						<p className="font-serif text-2xl text-primary-foreground">Ready to talk it through?</p>
						<p className="text-sm text-primary-foreground/60 mt-1">
							Start with a free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.
						</p>
					</div>
					<Link
						to="/contact"
						className="site-btn bg-accent text-white hover:bg-accent/85 transition-colors"
					>
						Book a free initial conversation <ArrowRight size={15} />
					</Link>
				</div>
			</section>
		    <LocalArea />
		</div>
	);
};

export default PackagesPage;
