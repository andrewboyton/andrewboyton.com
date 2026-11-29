import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, Phone, Mail, Calendar, MapPin, Video, Shield, Clock } from 'lucide-react';
import { IMAGES, QUALIFICATIONS } from '@/data';
import BookIntroBanner from '@/components/BookIntroBanner';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

const SITE_URL = 'https://andrewboyton.com';

const SERVICE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Psychotherapy',
    serviceType: 'Psychotherapy',
    description: 'Weekly, longer-term, depth-oriented psychotherapy with Andrew Boyton, Individual Member of BACP. Face to face in Leamington Spa and online across the UK.',
    url: `${SITE_URL}/psychotherapy`,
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
        { '@type': 'City', name: 'Royal Leamington Spa' },
        { '@type': 'City', name: 'Warwick' },
        { '@type': 'City', name: 'Kenilworth' },
        { '@type': 'City', name: 'Whitnash' },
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
    ]
};

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Counselling', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: 'Psychotherapy', item: `${SITE_URL}/psychotherapy` }
    ]
};

const FOUNDATIONS = [
    {
        title: 'Integrative',
        body: 'I do not believe one approach fits every person. My work is integrative, drawing from several therapeutic traditions so that what we do together is shaped around you, not the other way around.'
    },
    {
        title: 'Psychodynamic',
        body: 'We look at how your past experiences, attachments and relationships shape the way you feel and respond now. Awareness of those patterns is where lasting change begins.'
    },
    {
        title: 'Humanistic',
        body: 'I start from the belief that you already have much of what you need to grow. The relationship between us is central: warm, honest and built on genuine regard for who you are.'
    },
    {
        title: 'Relational',
        body: 'Relationships shape everything: the one we have with ourselves, with the people closest to us, and with the wider world. Much of my work focuses there, because that is where both our wounds and our growth live.'
    }
];

const SUITS = [
    'You notice patterns repeating across relationships, work or seasons of life, and want to understand them rather than only manage them.',
    'Past experiences still shape how you feel and respond now, and you would like to work with that at depth.',
    'You are looking for something longer-term and exploratory, rather than a short, focused intervention.',
    'You want a steady, confidential relationship with one therapist, where the work has room to deepen over time.'
];

const FAQS = [
    {
        q: 'Do I need a GP referral?',
        a: 'No. You can contact me directly. There is no need for a referral or a diagnosis.'
    },
    {
        q: 'How often are sessions, and how long do they last?',
        a: 'Sessions are weekly and last 60 minutes.'
    },
    {
        q: 'How long does psychotherapy go on for?',
        a: 'It is open-ended. We review together regularly, and you decide when it is time to end.'
    },
    {
        q: 'Is psychotherapy confidential?',
        a: 'Yes. What you share stays between us, within the BACP Ethical Framework. I explain the limits of confidentiality clearly at the start.'
    },
    {
        q: 'Can I have psychotherapy online?',
        a: (<>Yes. <Link to="/online-therapy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">Online psychotherapy</Link> is available by video across the UK.</>)
    },
    {
        q: 'Should I choose counselling or psychotherapy?',
        a: (<>If you are unsure, that is completely normal. Read about <Link to="/counselling" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">counselling</Link>, or talk it through in your free initial consultation and we can decide together.</>)
    }
];

const PsychotherapyPage = () => (
    <div>
        <Seo
            title="Psychotherapy in Leamington Spa & Warwick | Andrew Boyton"
            description="Psychotherapy in Leamington Spa with Andrew Boyton, BACP psychotherapist. Weekly, longer-term therapy face to face near Warwick and Kenilworth, or online."
            path="/psychotherapy"
            image={IMAGES.counselling}
        />
        <Helmet>
            <title>Psychotherapy in Leamington Spa & Warwick | Andrew Boyton</title>
            <meta
                name="description"
                content="Psychotherapy in Leamington Spa with Andrew Boyton, BACP psychotherapist. Weekly, longer-term therapy face to face near Warwick and Kenilworth, or online."
            />
            <meta name="keywords" content="psychotherapy Leamington Spa, psychotherapist Leamington Spa, long-term therapy Warwickshire, depth psychotherapy online UK, integrative psychotherapy" />
            <script type="application/ld+json">{JSON.stringify(SERVICE_SCHEMA)}</script>
            <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
        </Helmet>

        {/* HERO */}
        <section className="relative min-h-[92dvh] flex items-center bg-primary overflow-hidden">
            <div className="absolute inset-0">
                {/* eslint-disable-next-line react/no-unknown-property */}
                <img src={IMAGES.counselling} alt="A psychotherapist in conversation with clients in a warmly lit therapy room in Leamington Spa, Warwickshire" width={1200} height={675} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
            </div>
            <div className="relative mx-auto max-w-[90rem] px-6 sm:px-10 py-24 w-full">
                <div className="max-w-2xl fade-up">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Leamington Spa · Warwickshire</p>
                    <h1 className="font-serif text-[2.8rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.05] text-primary-foreground">
                        Psychotherapy with Andrew Boyton
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        Longer-term, depth-oriented psychotherapy for adults who want to understand themselves more
                        fully and work with what lies beneath the surface. Weekly sessions face to face in Leamington
                        Spa, close to Warwick and Kenilworth, or online across the UK.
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

        {/* WHAT PSYCHOTHERAPY IS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">What psychotherapy is</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Counselling and psychotherapy, and the difference between them.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        The two words are often used interchangeably, and there is no hard line between them. As a
                        broad guide, counselling tends to be shorter-term and focused on a particular issue or
                        season of life. Psychotherapy is usually longer-term and more exploratory: we look not only
                        at what is happening now, but at where it comes from and how it took root.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        Psychotherapy gives the work time. Patterns that have been years in the making rarely shift
                        in a handful of sessions. Together we make space to understand them, gently and at a pace
                        that feels safe, so that change can be lasting rather than surface-level.
                    </p>
                </div>
                <div className="border border-border/70 bg-card p-8 sm:p-10">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-5">In short</p>
                    <ul className="space-y-4">
                        {[
                            'Counselling is often shorter-term and focused on a specific issue.',
                            'Psychotherapy is usually longer-term and more exploratory.',
                            'Both are confidential and led by what you bring.',
                            'The line between them is fluid; we decide together what fits.'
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

        {/* MY INTEGRATIVE APPROACH */}
        <section className="bg-primary">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="mb-14 max-w-2xl">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">My integrative approach</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary-foreground leading-[1.1]">
                        Psychodynamic, humanistic and relational.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-primary-foreground/70 leading-relaxed">
                        My psychotherapy is integrative, drawing from psychodynamic, humanistic and relational
                        approaches. I also use the R-Model framework to understand how trust, safety and connection
                        shape our experiences and relationships. These are the same foundations that run through all
                        of my work.
                    </p>
                </div>
                <div className="grid gap-px bg-white/10 sm:grid-cols-2 border border-white/10">
                    {FOUNDATIONS.map((f) => (
                        <div key={f.title} className="bg-primary p-8 sm:p-10">
                            <h3 className="font-serif text-2xl text-primary-foreground mb-3">{f.title}</h3>
                            <p className="text-sm text-primary-foreground/70 leading-relaxed">{f.body}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-12 grid gap-10 md:grid-cols-2 items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">The R-Model framework</p>
                        <h3 className="font-serif text-3xl text-primary-foreground leading-[1.1]">Trust, safety and connection.</h3>
                        <p className="mt-5 text-primary-foreground/70 leading-relaxed">
                            Alongside the therapeutic traditions above, I work with the R-Model framework. It offers
                            a way of understanding how trust, safety and connection shape our experiences and our
                            relationships, with ourselves and with others.
                        </p>
                        <p className="mt-4 text-primary-foreground/70 leading-relaxed">
                            When those foundations are damaged, by trauma, by difficult relationships, by the
                            ordinary hardships of life, much of what we struggle with follows. When they are
                            repaired, change becomes possible.
                        </p>
                    </div>
                    <div className="border border-white/15 bg-primary p-8 sm:p-10">
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/50 mb-5">What the R-Model helps us understand</p>
                        <ul className="space-y-4">
                            {[
                                'How early relationships shape the trust we can offer and receive.',
                                'Why safety, not insight alone, makes change possible.',
                                'How connection is built, broken and repaired.',
                                'Where our patterns with others come from, and how they shift.'
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-primary-foreground/80">
                                    <span className="font-serif text-accent text-base leading-none mt-0.5 shrink-0">R</span>
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <p className="mt-10 text-sm text-primary-foreground/60">
                    You can read more about these foundations on the{' '}
                    <Link to="/approach" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">my approach</Link>
                    {' '}page, and the specific therapeutic traditions on the{' '}
                    <Link to="/modalities" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">modalities</Link>
                    {' '}page.
                </p>
            </div>
        </section>

        {/* WHO IT CAN SUIT */}
        <section className="bg-background border-y border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="max-w-2xl mb-14">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Who it can suit</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
                        Is longer-term psychotherapy right for you?
                    </h2>
                    <p className="text-foreground/65 leading-relaxed">
                        Psychotherapy tends to suit people who want to go beyond managing a particular symptom and
                        understand something more fully. There is no need to be in crisis, and no need to have the
                        right words ready.
                    </p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2">
                    {SUITS.map((item) => (
                        <li key={item} className="border border-border/60 bg-card px-6 py-6">
                            <p className="text-sm leading-relaxed text-foreground/70">{item}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-8 text-sm text-muted-foreground">
                    If you are unsure whether psychotherapy or{' '}
                    <Link to="/counselling" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">shorter-term counselling</Link>
                    {' '}is the better fit, we can talk it through in a free initial consultation and decide together.
                </p>
            </div>
        </section>

        {/* WHAT LONGER-TERM WORK LOOKS LIKE */}
        <section className="bg-secondary border-b border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">What longer-term work looks like</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Frequency and duration.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        Psychotherapy usually involves meeting regularly, so the work has continuity and the
                        relationship between us has room to deepen. The exact frequency and the overall length of the
                        work depend on what you bring and what you hope to change.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        Sessions are weekly and last 60 minutes, at a regular agreed time. Psychotherapy is open-ended
                        rather than a fixed number of sessions: we agree the focus together in our first conversations,
                        and review how the work is going as we go. You are not locked into a fixed package.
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
                            <p className="text-sm text-foreground/65 leading-relaxed">You stay for as long as the work feels useful, and you decide when it is time to end.</p>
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
                        Face-to-face psychotherapy takes place at a calm, quiet, private town centre location at
                        19 Binswood Street, Leamington Spa, CV32 5RW, easily reached from Warwick, Kenilworth and
                        across Warwickshire. Everything you share is confidential, and my practice follows the BACP
                        ethical framework.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        If meeting from home suits you better, or you live further afield, the same psychotherapy is
                        available online across the UK.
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
                            <p className="text-sm text-foreground/65 leading-relaxed">Meet online from wherever you feel most at ease, with the same confidentiality and care.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Shield size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">Safe and confidential</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">A trusted, non-judgemental space where you can be yourself, working at a pace that feels right for you.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>

        {/* COMMON QUESTIONS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-24">
                <div className="mb-12 text-center">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">Common questions</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">
                        Questions about psychotherapy.
                    </h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {FAQS.map((item, idx) => {
                        const value = `psychotherapy-faq-${idx}`;
                        return (
                            <AccordionItem key={value} value={value} className="border-b border-border/70">
                                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:no-underline py-5">
                                    {item.q}
                                </AccordionTrigger>
                                <AccordionContent className="text-foreground/75 leading-relaxed text-[0.95rem] pb-5">
                                    {item.a}
                                </AccordionContent>
                            </AccordionItem>
                        );
                    })}
                </Accordion>
                <p className="mt-8 text-sm text-muted-foreground">
                    For more, see the{' '}
                    <Link to="/faq" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">frequently asked questions</Link>.
                </p>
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
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1] mb-4">Fees for psychotherapy</h2>
                    <p className="text-foreground/65 leading-relaxed max-w-2xl">
                        <span className="font-medium text-primary">Psychotherapy sessions are £75 per hour</span>. The initial
                        consultation is free, and there is no obligation to continue. Current fees, session length,
                        payment and cancellation details are on the fees page.
                    </p>
                </div>
                <Link to="/fees" className="inline-flex items-center justify-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                    See fees &amp; practical information <ArrowRight size={14} />
                </Link>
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
                        A first conversation is free and confidential: a chance to talk about what brings you and
                        see whether working together feels like the right fit. Send a message and I will reply
                        personally, usually within 24 hours.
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
                        <Link to="/approach" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">my approach</Link>
                        {' '}or browse the{' '}
                        <Link to="/faq" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">frequently asked questions</Link>.
                    </p>
                </div>
            </div>
        </section>
        <BookIntroBanner />
    </div>
);

export default PsychotherapyPage;
