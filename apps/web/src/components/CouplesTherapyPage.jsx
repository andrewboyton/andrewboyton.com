import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import BookIntroBanner from '@/components/BookIntroBanner';
import { ArrowRight, Phone, Mail, Calendar, MapPin, Video, Shield, Clock, Brain, Scale, HeartHandshake, Compass } from 'lucide-react';
import { QUALIFICATIONS } from '@/data';

const SITE_URL = 'https://andrewboyton.com';

const HERO_IMG = '/couples-counselling-hero.webp';
const SECONDARY_IMG = '/couples-counselling-secondary.webp';

const SERVICE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Couples Counselling and Pre-Legal Separation Support',
    serviceType: 'Couples Counselling',
    description: 'Specialist couples counselling in Leamington Spa and online for couples navigating relationship distress, legal separation or divorce. Integrative, R-Model and neurodivergence-aware.',
    url: `${SITE_URL}/couples-counselling`,
    provider: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#business`,
        name: 'Andrew Boyton',
        jobTitle: 'Counsellor and Psychotherapist',
        qualificationCategory: QUALIFICATIONS.join(', '),
        telephone: '+447343055940',
        email: 'enquiries@andrewboyton.com'
    },
    areaServed: [
        { '@type': 'City', name: 'Leamington Spa' },
        { '@type': 'City', name: 'Warwick' },
        { '@type': 'City', name: 'Kenilworth' },
        { '@type': 'AdministrativeArea', name: 'Warwickshire' },
        { '@type': 'Country', name: 'United Kingdom (online sessions)' }
    ],
    availableChannel: [
        {
            '@type': 'ServiceChannel',
            name: 'In-person sessions',
            serviceLocation: {
                '@type': 'Place',
                name: 'Private therapy room, 19 Binswood Street',
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: '19 Binswood Street',
                    addressLocality: 'Leamington Spa',
                    postalCode: 'CV32 5RW',
                    addressRegion: 'Warwickshire',
                    addressCountry: 'GB'
                }
            }
        },
        {
            '@type': 'ServiceChannel',
            name: 'Online sessions',
            serviceUrl: `${SITE_URL}/online-therapy`
        }
    ],
    offers: {
        '@type': 'Offer',
        price: '120',
        priceCurrency: 'GBP',
        description: '60-minute couples session. Concession and flexible terms available.'
    }
};

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Counselling', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: 'Couples Counselling', item: `${SITE_URL}/couples-counselling` }
    ]
};

const PILLARS = [
    {
        icon: Compass,
        title: 'Relational Clarity',
        body: 'Unpacking attachment triggers and breaking the toxic argument cycles that intensify under legal pressure.'
    },
    {
        icon: Shield,
        title: 'De-escalating Conflict',
        body: 'Reducing anger and anxiety so decisions are made with a clear head rather than reactivity.'
    },
    {
        icon: HeartHandshake,
        title: 'Constructive Transition',
        body: 'Whether healing the relationship or parting ways, doing so with dignity, respect and emotional maturity.'
    }
];

const SITUATIONS = [
    {
        icon: Scale,
        title: 'Clarity before permanent decisions',
        body: 'One or both of us has spoken to a family lawyer, but we need emotional clarity before making permanent life decisions.'
    },
    {
        icon: HeartHandshake,
        title: 'Deep work to heal the relationship',
        body: 'We want to attempt structured, deep couples therapy to heal relational patterns before concluding our marriage.'
    },
    {
        icon: Compass,
        title: 'A constructive separation',
        body: 'We have decided to separate and want to de-escalate conflict, protect our children, and navigate mediation or legal proceedings constructively.'
    }
];

const WHAT_COUPLES_BRING = [
    {
        title: 'Crisis, rupture and repair',
        body: 'When something has broken between you and you both want to understand what happened and what could come next.'
    },
    {
        title: 'Affair recovery and rebuilding trust',
        body: 'Space to talk about betrayal honestly, at a pace you can both manage, and to look at whether and how trust can be rebuilt.'
    },
    {
        title: 'Communication and conflict',
        body: 'When the same arguments keep repeating, or you have stopped talking about what matters.'
    },
    {
        title: 'Emotional distance and intimacy',
        body: 'When you feel more like housemates than partners and want to understand the distance between you.'
    },
    {
        title: 'Separation and difficult decisions',
        body: 'Clarity before a permanent decision, or support to separate with less harm, especially where children are involved.'
    }
];

const FAQS = [
    {
        q: 'Do we have to be separating to come for couples counselling?',
        a: 'Not at all. Many couples come during a crisis to find clarity before any permanent decisions are made. Seeking legal advice does not mean communication has to collapse, and it does not mean reconciliation is impossible. Therapy offers the psychological space to think clearly, whatever you ultimately decide.'
    },
    {
        q: 'We have already spoken to a family lawyer. Is it too late for counselling?',
        a: 'No. In fact, this is often exactly the right moment. Legal processes manage the practical and legal dimensions; counselling holds the emotional ones. Working alongside legal advice can help you make calmer, more considered decisions and reduce conflict throughout.'
    },
    {
        q: 'Can counselling help if we have decided to separate?',
        a: 'Yes. Separation counselling supports couples to de-escalate conflict, communicate constructively, protect their children, and navigate mediation or legal proceedings with dignity. The aim is a healthier transition, whether or not you stay together.'
    },
    {
        q: 'Is the neurodivergence-aware approach relevant to us?',
        a: 'It may be. Where one or both partners are ADHD or autistic, communication differences can be misunderstood and escalate during high-stress legal transitions. A neurodivergence-affirming approach helps translate those differences rather than pathologise them.'
    },
    {
        q: 'How long is a session and what does it cost?',
        a: 'Couples sessions are 60 minutes at £120, held in person in Leamington Spa or online. Concession and flexible terms are available, so please do ask if cost is a concern. A free 15 to 30 minute initial consultation helps us explore whether this feels like the right fit.'
    },
    {
        q: 'Is couples counselling the same as couples therapy or marriage counselling?',
        a: 'Broadly, yes. People use the terms interchangeably. You do not need to be married, and couples of any gender or background are welcome.'
    }
];

const FAQ_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
};

const CouplesTherapyPage = () => (
    <div>
        <Seo
            title="Couples Therapy & Counselling, Leamington Spa | Andrew Boyton"
            description="Couples counselling and marriage counselling in Leamington Spa and online with Andrew Boyton, Individual Member of BACP, in practice since 2005. Starts with a free 15-minute call."
            path="/couples-counselling"
            image={HERO_IMG}
        />
        <Helmet>
            <title>Couples Therapy & Counselling, Leamington Spa | Andrew Boyton</title>
            <meta
                name="description"
                content="Couples counselling and marriage counselling in Leamington Spa and online with Andrew Boyton, Individual Member of BACP, in practice since 2005. Starts with a free 15-minute call."
            />
            <meta name="keywords" content="couples counselling Leamington Spa, separation support Leamington Spa, divorce counselling Warwickshire, pre-legal separation therapy, relationship breakdown support, family lawyer counselling" />
            <link rel="canonical" href={`${SITE_URL}/couples-counselling`} />
            <meta property="og:title" content="Couples Counselling in Leamington Spa | Andrew Boyton" />
            <meta property="og:description" content="Specialist couples counselling in Leamington Spa and online for relationship transitions, separation and divorce. Individual Member of BACP. Free consultation." />
            <meta property="og:url" content={`${SITE_URL}/couples-counselling`} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Couples Counselling in Leamington Spa | Andrew Boyton" />
            <meta name="twitter:description" content="Specialist couples counselling in Leamington Spa and online for relationship transitions, separation and divorce. Individual Member of BACP. Free consultation." />
            <script type="application/ld+json">{JSON.stringify(SERVICE_SCHEMA)}</script>
            <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
            <script type="application/ld+json">{JSON.stringify(FAQ_SCHEMA)}</script>
        </Helmet>

        {/* HERO */}
        <section className="relative min-h-[92dvh] flex items-center bg-primary overflow-hidden">
            <div className="absolute inset-0">
                {/* eslint-disable-next-line react/no-unknown-property */}
                <img src={HERO_IMG} width="1200" height="675" alt="A calm, warmly lit therapy room where a counsellor sits with a couple in comfortable armchairs" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
            </div>
            <div className="relative mx-auto max-w-[90rem] px-6 sm:px-10 py-24 w-full">
                <div className="max-w-2xl fade-up">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Leamington Spa</p>
                    <h1 className="font-serif text-[2.8rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.05] text-primary-foreground">
                        Couples counselling in Leamington Spa
                    </h1>
                    <p className="mt-4 text-primary-foreground/70 leading-relaxed max-w-xl">Couples therapy and relationship counselling, face to face in Leamington Spa or online.</p>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        Support for couples navigating relationship distress, legal separation, or contemplating
                        divorce. A calm, non-judgemental space to find clarity before permanent decisions are
                        made, whether that means healing the relationship or parting ways with dignity.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium">
                            Book a free chat
                        </Link>
                        <a href="tel:+447343055940" className="inline-flex items-center gap-2 border border-primary-foreground/30 px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:border-accent hover:text-accent transition-colors font-medium">
                            <Phone size={14} /> +44 7343 055940
                        </a>
                    </div>
                    <p className="mt-5 text-sm text-primary-foreground/60 leading-relaxed max-w-xl">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
                    <p className="mt-6 text-xs text-primary-foreground/55">Enquiries are usually answered within 24 hours.</p>
                </div>
            </div>
        </section>

        {/* WHAT COUPLES COUNSELLING IS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">The legal &amp; emotional crossroads</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Navigating relationship crisis before or alongside family law.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        When a relationship reaches crisis point, the emotional and the legal can become tangled.
                        You may feel overwhelmed, stuck in high-conflict cycles, or facing the reality of divorce.
                        Seeking legal advice does not mean communication has to collapse, and it does not mean
                        reconciliation is impossible. Therapy offers a steady space to think clearly before
                        permanent decisions are made.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        Andrew is an <span className="font-medium text-primary">Individual Member of BACP</span>, working
                        integratively with couples at every stage of this crossroads, from repairing the
                        relationship to navigating a constructive separation.
                    </p>
                </div>
                <div className="border border-border/70 bg-card p-8 sm:p-10">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-5">In short</p>
                    <ul className="space-y-4">
                        {[
                            'Couples counselling is for couples in crisis, not only those who are separating.',
                            'Seeking legal advice does not mean communication has to collapse.',
                            'It does not mean reconciliation is impossible, either.',
                            'Therapy offers space to think clearly before permanent decisions are made.'
                        ].map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                                <span className="font-serif text-accent text-base leading-none mt-0.5 shrink-0">·</span>
                                <span className="leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

        {/* WHAT COUPLES OFTEN BRING */}
        <section className="bg-background border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="max-w-2xl mb-14">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Common reasons</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
                        What couples often bring
                    </h2>
                    <p className="text-foreground/65 leading-relaxed">
                        Couples come for many different reasons. These are some of the most common.
                    </p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {WHAT_COUPLES_BRING.map((item) => (
                        <li key={item.title} className="border border-border/60 bg-card p-7">
                            <h3 className="font-serif text-xl text-primary mb-3 leading-snug">{item.title}</h3>
                            <p className="text-sm text-foreground/70 leading-relaxed">{item.body}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-8 text-sm text-muted-foreground leading-relaxed max-w-3xl">
                    Couples counselling does not promise a particular outcome. It gives you both a fair, structured space to understand what is happening and decide what you want.{' '}
                    <Link to="/fees" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">See fees</Link>{' '}
                    or{' '}
                    <Link to="/contact" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Book a free 15-minute call</Link>.
                </p>
            </div>
        </section>

        {/* THE APPROACH */}
        <section className="bg-primary">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="mb-14 max-w-2xl">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">The approach</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary-foreground leading-[1.1]">
                        A calm, non-judgemental space for significant decisions.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-primary-foreground/70 leading-relaxed">
                        Andrew&apos;s integrative approach combines psychodynamic depth, relational intelligence and
                        the R-Model framework to understand how trust, safety and connection shape your relationship.
                        Legal processes manage the practical and legal dimensions; therapy provides the psychological
                        safety they cannot. Here, decisions are made with clarity rather than reactivity.
                    </p>
                </div>
                <div className="grid gap-px bg-white/10 sm:grid-cols-3 border border-white/10">
                    {PILLARS.map((p) => {
                        const Icon = p.icon;
                        return (
                            <div key={p.title} className="bg-primary p-8 sm:p-10">
                                <span className="flex h-12 w-12 items-center justify-center border border-accent/50 text-accent mb-5">
                                    <Icon size={22} strokeWidth={1.5} />
                                </span>
                                <h3 className="font-serif text-2xl text-primary-foreground mb-3">{p.title}</h3>
                                <p className="text-sm text-primary-foreground/70 leading-relaxed">{p.body}</p>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-12 grid gap-10 md:grid-cols-2 items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">Neurodivergence-aware practice</p>
                        <h3 className="font-serif text-3xl text-primary-foreground leading-[1.1]">Translating differences, not pathologising them.</h3>
                        <p className="mt-5 text-primary-foreground/70 leading-relaxed">
                            Where one or both partners are ADHD or autistic, communication differences are often
                            misunderstood and can escalate relationship breakdown during high-stress legal
                            transitions. Andrew works in a neurodivergence-affirming way, helping translate those
                            differences rather than pathologise them, so both partners feel understood.
                        </p>
                    </div>
                    <div className="border border-white/15 bg-primary p-8 sm:p-10">
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/50 mb-5">What this helps us understand</p>
                        <ul className="space-y-4">
                            {[
                                'How communication differences are often misunderstood during high-stress transitions.',
                                'Why neurodivergence-affirming work translates rather than pathologises.',
                                'How both partners can feel understood, whatever their wiring.',
                                'Where escalation comes from, and how to reduce it.'
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-primary-foreground/80">
                                    <span className="font-serif text-accent text-base leading-none mt-0.5 shrink-0">·</span>
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* WHEN IT CAN HELP */}
        <section className="bg-background border-y border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="max-w-2xl mb-14">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">When it can help</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
                        Is couples counselling right for us?
                    </h2>
                    <p className="text-foreground/65 leading-relaxed">
                        Couples come at many different points. Some are seeking clarity before any decisions are
                        made; others have already spoken to a family lawyer or decided to separate. Whatever stage
                        you are at, the work meets you there.
                    </p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-3">
                    {SITUATIONS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li key={item.title} className="border border-border/60 bg-card p-7">
                                <span className="flex h-12 w-12 items-center justify-center border border-accent/50 text-accent mb-5">
                                    <Icon size={22} strokeWidth={1.5} />
                                </span>
                                <h3 className="font-serif text-xl text-primary mb-3 leading-snug">{item.title}</h3>
                                <p className="text-sm text-foreground/70 leading-relaxed">{item.body}</p>
                            </li>
                        );
                    })}
                </ul>
                <p className="mt-8 text-sm text-muted-foreground">
                    If you are unsure whether couples counselling or{' '}
                    <Link to="/services" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">individual therapy</Link>
                    {' '}is the better fit, we can talk it through in a free initial consultation and decide together.
                </p>
            </div>
        </section>

        {/* WHAT COUPLES WORK LOOKS LIKE */}
        <section className="bg-secondary border-b border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">What couples work looks like</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Frequency and duration.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        Couples sessions are <span className="font-medium text-primary">60 minutes at £120</span>,
                        held in person in Leamington Spa or online. The exact frequency and the overall length of
                        the work depend on what you bring and what you hope to change.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        Concession and flexible terms are available, so please do ask if cost is a concern. A free
                        15 to 30 minute initial consultation helps us explore whether this feels like the right fit,
                        and you are not locked into a fixed package.
                    </p>
                </div>
                <ul className="space-y-8">
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Clock size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">A regular rhythm</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">Meeting at a consistent, agreed time gives the work continuity and safety.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Calendar size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">Reviewed as we go</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">We check in on how the work is going and adjust the pace and focus together.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Shield size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">No fixed package</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">You stay for as long as the work feels useful, and you decide together when it is time to end.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>

        {/* FACE-TO-FACE OR ONLINE */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Where sessions take place</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Face-to-face in Leamington Spa, or online.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        Face-to-face couples sessions take place at a calm, quiet, private town centre location at
                        19 Binswood Street, Leamington Spa, CV32 5RW, easily reached from Warwick, Kenilworth and
                        across Warwickshire. Everything you share is confidential, and the practice follows the BACP
                        ethical framework.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        If meeting from home suits you better, or you live further afield, the same couples
                        counselling is available online across the UK.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link to="/leamington-spa-counselling" className="inline-flex items-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                            <MapPin size={14} /> Counselling in Leamington Spa
                        </Link>
                        <Link to="/online-therapy" className="inline-flex items-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                            <Video size={14} /> Online Counselling
                        </Link>
                    </div>
                    <div className="mt-10 border-t border-border/60 pt-8">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-5">Contact</p>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone size={16} className="mt-0.5 shrink-0 text-accent" />
                                <a href="tel:+447343055940" className="text-sm text-foreground/80 hover:text-accent transition-colors">+44 7343 055940</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={16} className="mt-0.5 shrink-0 text-accent" />
                                <a href="mailto:enquiries@andrewboyton.com" className="text-sm text-foreground/80 hover:text-accent transition-colors break-all">enquiries@andrewboyton.com</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                                <div>
                                    <p className="text-sm text-foreground/80 leading-relaxed">19 Binswood Street, Leamington Spa, CV32 5RW</p>
                                    <Link to="/leamington-spa-counselling" className="mt-1 inline-block text-sm text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">Counselling in Leamington Spa</Link>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
                <ul className="space-y-8">
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <MapPin size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">In person in Leamington Spa</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">A calm, quiet and private town centre location, with room to talk in confidence.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Video size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">Online across the UK</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">Meet online from wherever you both feel most at ease, with the same confidentiality and care.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Shield size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">Safe and confidential</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">A trusted, non-judgemental space where you can be yourselves, working at a pace that feels right.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>

        {/* FAQ */}
        <section className="bg-secondary/40 border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="max-w-2xl mb-14">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Questions</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">Common questions</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    {FAQS.map((item) => (
                        <div key={item.q} className="border border-border/60 bg-card p-7">
                            <h3 className="font-serif text-xl text-primary leading-snug mb-3">{item.q}</h3>
                            <p className="text-sm text-foreground/70 leading-relaxed">{item.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* FEES */}
        <section className="bg-secondary border-t border-border/60">
            <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-10 lg:grid-cols-[2fr_1fr] items-center">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Fees</p>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1] mb-4">Fees for couples counselling</h2>
                    <p className="text-foreground/65 leading-relaxed max-w-2xl">
                        Couples sessions are <span className="font-medium text-primary">£120 for 60 minutes</span>.
                        The initial consultation is free, and there is no obligation to continue. Concession and
                        flexible terms are available. Current fees, session length, payment and cancellation details
                        are on the fees page.
                    </p>
                </div>
                <Link to="/fees" className="inline-flex items-center justify-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                    See fees &amp; practical information <ArrowRight size={14} />
                </Link>
            </div>
        </section>

        {/* Disclosure guide link */}
        <section className="bg-background border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-10 text-center">
                <p className="text-sm text-foreground/70 leading-relaxed">
                    Preparing to tell your partner about an affair?{' '}
                    <Link to="/insights/key-things-to-include-when-disclosing-infidelity" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">
                        Read my guide
                    </Link>
                    .
                </p>
            </div>
        </section>

        {/* CTA */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="border border-border/70 bg-card p-10 sm:p-16 text-center">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-6">Take the first step</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
                        Book a free chat
                    </h2>
                    <p className="text-foreground/65 leading-relaxed max-w-xl mx-auto mb-10">
                        Reaching out during a crisis is difficult. A first conversation is free and confidential: a
                        chance to talk about what brings you and see whether working together feels like the right
                        fit. Send a message and Andrew will reply personally, usually within 24 hours.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium">
                            <Calendar size={14} /> Book a free chat
                        </Link>
                        <a href="mailto:enquiries@andrewboyton.com" className="inline-flex items-center gap-2 border border-primary/30 px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                            <Mail size={14} /> Email Me
                        </a>
                    </div>
                    <p className="mt-8 text-xs text-muted-foreground">
                        Prefer to explore first? Read about{' '}
                        <Link to="/approach" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">the approach</Link>
                        {' '}or browse the{' '}
                        <Link to="/faq" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">frequently asked questions</Link>.
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                        Looking for a structured programme? See{' '}
                        <Link to="/packages" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Couples in Chaos</Link>.
                    </p>
                </div>
            </div>
        </section>
        <BookIntroBanner />
    </div>
);

export default CouplesTherapyPage;
