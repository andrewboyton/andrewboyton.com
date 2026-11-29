import React, { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import {
    ArrowRight,
    Check,
    ChevronDown,
    Heart,
    Lightbulb,
    MessageCircle,
    Users,
    Ear,
    RefreshCw,
    Shield,
    Sparkles,
} from 'lucide-react';

const HERO_IMG = '/family-therapy-hero.webp';
const FAMILY_IMG = '/family-therapy-secondary.webp';

const INVOLVED = [
    {
        icon: MessageCircle,
        title: 'Talk, listen and actually hear each other',
        label: 'Improved communication',
    },
    {
        icon: Heart,
        title: 'Feel closer while managing conflict well',
        label: 'Enhanced relationships',
    },
    {
        icon: Lightbulb,
        title: 'Understand what is going on under the surface',
        label: 'Build emotional intelligence',
    },
    {
        icon: Users,
        title: 'Understand and shape your family identity',
        label: 'Family identity',
    },
    {
        icon: RefreshCw,
        title: 'Work through big changes or long-held tension',
        label: 'Support through transitions',
    },
    {
        icon: Ear,
        title: 'Create space for everyone to feel seen and heard',
        label: 'Equity within the family',
    },
    {
        icon: Shield,
        title: 'Build a shared toolkit for the tough moments',
        label: 'Ongoing mental maintenance',
    },
    {
        icon: Sparkles,
        title: 'Get to know each other again',
        label: 'Strengthen bonds',
    },
];

const PRINCIPLES = [
    {
        title: 'Tailored for your family',
        body: 'No cookie-cutter approach. Every family is different, so the work is shaped around yours.',
    },
    {
        title: 'Start before it is broken',
        body: 'Family therapy is not only for crises. It is a space to grow stronger together.',
    },
    {
        title: 'Come as you are',
        body: 'No masks. No judgement. Real conversation and support, wherever you are starting from.',
    },
    {
        title: 'For the big and little moments',
        body: 'New baby. Teen years. Loss. Distance. A place to hold it all, together.',
    },
];

const HOW_IT_WORKS = [
    {
        title: 'Initial conversation',
        body: 'A no-obligation chat to explore what is going on, how family therapy works, and whether it feels like a good fit. This is usually the essential first step.',
    },
    {
        title: 'Standard family sessions',
        body: 'Flexible sessions booked with you, shaped around your family\'s pace and focus. We work with who can attend and what needs attention most.',
    },
    {
        title: 'Longer consultation',
        body: 'A deeper, solution-focused session when you want more time in one sitting, either as a standalone or to decide on ongoing work.',
    },
    {
        title: 'A structured course of work',
        body: 'When lasting change needs room to unfold, we agree a clear arc of sessions so there is enough containment, momentum and space to practise between meetings.',
    },
];

const FOR_FAMILIES = [
    'Flexible support for modern family dynamics, without rigid formats.',
    'In person in Leamington Spa or online, fitting around busy schedules.',
    'Understanding of blended families, co-parenting, LGBTQ+ dynamics and diverse family structures.',
    'Focus on preventative wellbeing where relevant, not only intervention when things fall apart.',
];

const FAQS = [
    {
        q: 'Is family therapy only for families in crisis?',
        a: 'Not at all. Therapy is often most powerful as a proactive step. You do not have to be falling apart to want to come closer together. Many families come to deepen connection, build understanding, or simply communicate better.',
    },
    {
        q: 'What kinds of families do you work with?',
        a: 'All kinds. Chosen families, blended, separated, queer, interracial, adoptive, and siblings exploring family dynamics together. No two families are the same, and the work respects that.',
    },
    {
        q: 'What happens in a family therapy session?',
        a: 'We create a space where every voice matters. Sessions might involve talking, listening, reflecting, and sometimes structured exercises. Think of it as a supported conversation to understand your family system more clearly.',
    },
    {
        q: 'Can we come just once to see how it feels?',
        a: 'Yes. An initial conversation or longer consultation can stand alone. You leave with insight and a clearer sense of direction, then decide together whether ongoing work feels right.',
    },
    {
        q: 'What if one of us is not sure about coming?',
        a: 'That is completely normal. Therapy can feel like a big step. We meet you where you are, with curiosity rather than pressure. Sometimes starting with a shorter conversation helps everyone decide.',
    },
    {
        q: 'Do we have to attend in person every time?',
        a: 'Not necessarily. Some sessions can be online when that suits your family better. We will agree what works safely and practically for everyone involved.',
    },
    {
        q: 'How often should we come?',
        a: 'A steady rhythm helps momentum, often monthly or more frequent at the start. We find a pace that is realistic for your family life, including holidays and big events.',
    },
    {
        q: 'What can we expect over a course of sessions?',
        a: 'Early sessions are about getting to know your patterns, communication and emotional landscape. The middle deepens work on rupture, repair and being heard. Later sessions look forward: trying change, building confidence, and deciding what you take with you.',
    },
];

const FamilyTherapyPage = () => {
    const [openFaq, setOpenFaq] = useState(null);

    return (
        <div>
            <Seo title="Family Therapy in Leamington Spa | Andrew Boyton" description="Family therapy in Leamington Spa and online with Andrew Boyton, Individual Member of BACP. A calm space for families to listen, speak and rebuild connection together." path="/family-therapy" />
            <Helmet>
                <title>Family Therapy in Leamington Spa | Andrew Boyton</title>
                <meta
                    name="description"
                    content="Family therapy in Leamington Spa and online with Andrew Boyton, Individual Member of BACP. A calm space for families to listen, speak and rebuild connection together."
                />
                <meta
                    name="keywords"
                    content="family therapy Leamington Spa, family counselling Leamington Spa, family therapist Warwickshire, blended family therapy, online family therapy UK"
                />
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Service',
                    name: 'Family Therapy',
                    serviceType: 'Family Therapy',
                    provider: { '@type': 'Person', name: 'Andrew Boyton' },
                    areaServed: { '@type': 'City', name: 'Leamington Spa' },
                    url: 'https://andrewboyton.com/family-therapy'
                })}</script>
            </Helmet>

            {/* Hero */}
            <section className="bg-secondary/50 border-b border-border/60">
                <div className="mx-auto max-w-[90rem] px-5 sm:px-8 pt-20 pb-16 grid gap-12 lg:grid-cols-2 items-center">
                    <div className="fade-up">
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
                            Family therapy · Leamington Spa
                        </p>
                        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-primary leading-[1.08] max-w-xl">
                            Family therapy in Leamington Spa
                        </h1>
                        <p className="mt-5 text-lg text-foreground/75 max-w-md leading-relaxed">
                            A space to listen, to speak, and be held, together.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#whats-involved"
                                className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                                Find out more
                            </a>
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 border border-primary/25 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors"
                            >
                                Book a free chat
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-md">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
                    </div>
                    <div className="overflow-hidden rounded-sm border border-border/70 shadow-sm">
                        <img
                            src={HERO_IMG}
                            width="1200"
                            height="686"
                            alt="Calm counselling room prepared for family therapy"
                            className="w-full aspect-[16/10] object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Opening story */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 md:grid-cols-12 items-center">
                <div className="md:col-span-5 overflow-hidden rounded-sm border border-border/70">
                    <img
                        src={FAMILY_IMG}
                        width="1200"
                        height="884"
                        alt="Family talking together in a calm home setting"
                        className="w-full aspect-[4/3] object-cover"
                    />
                </div>
                <div className="md:col-span-7 md:pl-4 lg:pl-10">
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight max-w-xl">
                        Every family has its stuff. We are here to walk you through it. Together.
                    </h2>
                    <p className="mt-6 text-foreground/70 leading-relaxed max-w-xl">
                        Family therapy does not mean your family is broken. It means you care enough to work through
                        the hard stuff, together. Whether it is communication breakdowns, generational wounds, blended
                        families, or growing pains, we create a space to listen, understand and rebuild.
                    </p>
                </div>
            </section>

            {/* What's involved */}
            <section id="whats-involved" className="scroll-mt-24 bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4 text-center">What&apos;s involved</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-center max-w-2xl mx-auto leading-tight">
                        What family therapy can open up
                    </h2>
                    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {INVOLVED.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="border border-white/10 bg-white/5 p-6 flex flex-col gap-4 min-h-[11rem]"
                                >
                                    <Icon size={22} className="text-accent" strokeWidth={1.5} />
                                    <p className="font-serif text-lg leading-snug text-primary-foreground">
                                        {item.title}
                                    </p>
                                    <p className="text-[11px] uppercase tracking-widest text-primary-foreground/45 mt-auto">
                                        {item.label}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-12 text-center">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
                        >
                            Ask a question <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Principles */}
            <section className="border-b border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {PRINCIPLES.map((p, i) => (
                        <div
                            key={p.title}
                            className={`border border-border/70 p-6 ${
                                i % 4 === 0
                                    ? 'bg-secondary'
                                    : i % 4 === 1
                                      ? 'bg-card'
                                      : i % 4 === 2
                                        ? 'bg-muted/60'
                                        : 'bg-primary text-primary-foreground'
                            }`}
                        >
                            <h3
                                className={`font-serif text-xl leading-snug ${
                                    i % 4 === 3 ? 'text-primary-foreground' : 'text-primary'
                                }`}
                            >
                                {p.title}
                            </h3>
                            <p
                                className={`mt-3 text-sm leading-relaxed ${
                                    i % 4 === 3 ? 'text-primary-foreground/70' : 'text-foreground/70'
                                }`}
                            >
                                {p.body}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 lg:grid-cols-2 items-start">
                <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">How it works</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        A clear path into the work
                    </h2>
                    <ul className="mt-10 space-y-8">
                        {HOW_IT_WORKS.map((step, i) => (
                            <li key={step.title} className="flex gap-4">
                                <span className="font-serif text-accent text-lg shrink-0 w-8">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="font-serif text-xl text-primary">{step.title}</h3>
                                    <p className="mt-2 text-foreground/70 leading-relaxed text-sm sm:text-base">
                                        {step.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <Link
                        to="/contact"
                        className="mt-10 inline-flex items-center gap-2 border border-primary/25 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors"
                    >
                        Ask a question <ArrowRight size={16} />
                    </Link>
                </div>
                <div className="overflow-hidden rounded-sm border border-border/70 lg:sticky lg:top-28">
                    <img
                        src={HERO_IMG}
                        width="1200"
                        height="686"
                        alt="Therapy room ready for a family session"
                        className="w-full aspect-[4/5] object-cover"
                    />
                </div>
            </section>

            {/* For families */}
            <section className="bg-secondary/50 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 lg:grid-cols-2 items-center">
                    <div>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">For families.</h2>
                        <p className="mt-5 text-foreground/70 leading-relaxed max-w-xl">
                            Sessions hold a deep understanding of what it means to be human. We acknowledge social,
                            racial and financial stressors, and know that no two families are the same.
                        </p>
                        <ul className="mt-8 space-y-3.5">
                            {FOR_FAMILIES.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                                    <Check size={16} className="text-accent mt-0.5 shrink-0" />
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <Link
                            to="/contact"
                            className="mt-10 inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
                        >
                            Ask a question <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="border border-border/70 bg-card p-8 sm:p-10">
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Why this work</p>
                        <p className="font-serif text-2xl sm:text-3xl text-primary leading-snug">
                            The greatest change often happens when we impact the whole ecosystem, not just one person.
                        </p>
                        <p className="mt-6 text-foreground/70 leading-relaxed">
                            Family therapy offers a space for reflection, emotional expression and the exploration of
                            different experiences. The past can be processed, the present shaped, and the future can
                            feel more hopeful and progressive.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Questions</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                            Family therapy FAQs
                        </h2>
                        <p className="mt-4 text-foreground/70 leading-relaxed max-w-sm">
                            Still unsure? Reach out and we can talk it through before you commit to anything.
                        </p>
                        <a
                            href="mailto:enquiries@andrewboyton.com"
                            className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:underline"
                        >
                            enquiries@andrewboyton.com <ArrowRight size={14} />
                        </a>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-border/70 border-y border-border/70">
                        {FAQS.map((item, i) => {
                            const open = openFaq === i;
                            return (
                                <div key={item.q}>
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(open ? null : i)}
                                        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                                        aria-expanded={open}
                                    >
                                        <span className="font-serif text-lg text-primary group-hover:text-accent transition-colors pr-4">
                                            {item.q}
                                        </span>
                                        <ChevronDown
                                            size={18}
                                            className={`shrink-0 text-foreground/40 transition-transform ${
                                                open ? 'rotate-180 text-accent' : ''
                                            }`}
                                        />
                                    </button>
                                    {open && (
                                        <p className="pb-5 text-foreground/70 leading-relaxed max-w-2xl -mt-1">
                                            {item.a}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">Ready when you are</p>
                    <h2 className="font-serif text-3xl sm:text-4xl max-w-2xl mx-auto leading-tight">
                        A first conversation is enough to begin.
                    </h2>
                    <p className="mt-5 text-primary-foreground/70 max-w-xl mx-auto leading-relaxed">
                        If your family is carrying something heavy, or simply wants to understand each other better,
                        get in touch. We can take it from there, at a pace that feels right.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
                        >
                            Book a free chat <ArrowRight size={16} />
                        </Link>
                        <a
                            href="mailto:enquiries@andrewboyton.com"
                            className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:border-accent hover:text-accent transition-colors"
                        >
                            Email Andrew
                        </a>
                    </div>
                    <p className="mt-6 text-xs text-primary-foreground/50">
                        See current <Link to="/fees" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">fees and practical information</Link>.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default FamilyTherapyPage;
