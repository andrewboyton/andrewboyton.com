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

const ROOM_IMG = '/individual-therapy-room.webp';

const SERVICE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Counselling',
    serviceType: 'Counselling',
    description: 'Focused, short- to medium-term counselling with Andrew Boyton, Individual Member of BACP. Face to face in Leamington Spa and online across the UK.',
    url: `${SITE_URL}/counselling`,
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
        { '@type': 'ListItem', position: 3, name: 'Counselling', item: `${SITE_URL}/counselling` }
    ]
};

const HELP_CARDS = [
    { title: 'Anxiety and stress', body: 'When worry, pressure or panic make everyday life harder.', to: '/specialisms/anxiety' },
    { title: 'Grief and loss', body: 'Bereavement counselling and support with other kinds of loss.', to: '/specialisms/grief-and-loss' },
    { title: 'Trauma and difficult experiences', body: 'Making sense of what happened, at your own pace.', to: '/specialisms/trauma-and-post-traumatic-growth' },
    { title: 'Identity and self-worth', body: 'Confidence, shame and how you see yourself.', to: '/specialisms/identity-and-self-worth' },
    { title: 'Life and work transitions', body: 'Change, uncertainty and decisions about what comes next.', to: '/specialisms/personal-and-professional-transitions' },
    { title: 'Neurodivergence, autism and ADHD', body: 'Neurodiversity-affirming counselling for adults.', to: '/specialisms/neurodivergence-autism-adhd' },
    { title: 'Addiction and recovery', body: 'Understanding patterns of use and building recovery.', to: '/specialisms/addiction-and-recovery' },
    { title: 'Abuse and coercive dynamics', body: 'Recognising harmful patterns and rebuilding safety.', to: '/specialisms/abuse-and-coercive-dynamics' }
];

const SESSION_CARDS = [
    { title: 'Focused on what matters now', body: 'We start with what brought you, and keep the work relevant to your life.' },
    { title: 'Reviewed together', body: 'We check in regularly on what is helping and adjust the focus or pace.' },
    { title: 'No fixed package', body: 'You stay for as long as counselling feels useful, and you decide when to end.' }
];

const PLACE_CARDS = [
    { title: 'In person in Leamington Spa', body: 'A calm, quiet and private town centre location, with room to talk in confidence.' },
    { title: 'Online across the UK', body: 'Meet online from wherever you feel most at ease, with the same confidentiality and care.' },
    { title: 'Safe and confidential', body: 'A trusted, non-judgemental space where you can be yourself, at a pace that feels right for you.' }
];

const FAQS = [
    {
        q: 'Do I need a GP referral?',
        a: 'No. You can contact me directly. There is no need for a referral or a diagnosis.'
    },
    {
        q: 'How long is a counselling session?',
        a: 'Sessions are usually weekly and last 60 minutes.'
    },
    {
        q: 'Is counselling confidential?',
        a: 'Yes. What you share stays between us, within the BACP Ethical Framework. I explain the limits of confidentiality clearly at the start.'
    },
    {
        q: 'Should I choose counselling or psychotherapy?',
        a: 'If you are unsure, that is completely normal. We can talk it through in your free initial consultation and decide together.'
    },
    {
        q: 'Can I have counselling online?',
        a: (<>Yes. <Link to="/online-therapy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">Online counselling</Link> is available by video across the UK.</>)
    }
];

const CounsellingPage = () => (
    <div>
        <Seo
            title="Counsellor in Leamington Spa & Warwickshire | Andrew Boyton"
            description="Counselling in Leamington Spa with Andrew Boyton, BACP counsellor. Focused support face to face, close to Warwick and Kenilworth, or online."
            path="/counselling"
            image={IMAGES.individuals}
        />
        <Helmet>
            <title>Counsellor in Leamington Spa & Warwickshire | Andrew Boyton</title>
            <meta
                name="description"
                content="Counselling in Leamington Spa with Andrew Boyton, BACP counsellor. Focused support face to face, close to Warwick and Kenilworth, or online."
            />
            <meta name="keywords" content="counselling Leamington Spa, counsellor Leamington Spa, counselling Warwickshire, counselling online UK, BACP counsellor Warwick" />
            <script type="application/ld+json">{JSON.stringify(SERVICE_SCHEMA)}</script>
            <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
        </Helmet>

        {/* HERO — Option C: portrait always on the right, side-by-side from md */}
        <section className="relative min-h-[92dvh] md:min-h-0 md:h-[clamp(520px,50vw,720px)] flex flex-col md:flex-row bg-primary overflow-hidden">
            {/* Text column — left on md+, full width over the portrait on mobile */}
            <div className="relative z-10 flex items-center px-6 sm:px-10 py-16 md:py-0 md:w-[58%] md:order-1">
                <div className="max-w-xl md:max-w-[520px] fade-up">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">BACP COUNSELLOR · LEAMINGTON SPA</p>
                    <h1 className="font-serif text-[2.8rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.05] text-primary-foreground">
                        Counselling with<br className="hidden md:block" /> Andrew Boyton
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/80 leading-relaxed max-w-xl">
                        Focused, confidential counselling in Leamington Spa for adults working through a difficult time.
                        Face to face, close to Warwick and Kenilworth, or online.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-4">
                        <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium w-full md:w-auto">
                            Book a free chat
                        </Link>
                        <a href="tel:+447343055940" className="inline-flex items-center justify-center gap-2 border border-primary-foreground/30 px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:border-accent hover:text-accent transition-colors font-medium w-full md:w-auto">
                            <Phone size={14} /> +44 7343 055940
                        </a>
                    </div>
                </div>
            </div>
            {/* Portrait column — right side at every breakpoint */}
            <div className="absolute inset-y-0 right-0 w-[65%] md:relative md:inset-auto md:w-[42%] md:order-2">
                <img
                    src="/andrew-boyton-counsellor-psychotherapist-leamington-spa.jpg"
                    alt="Andrew Boyton, BACP counsellor in Leamington Spa, Warwickshire"
                    width={1600}
                    height={1600}
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-[center_30%] grayscale"
                />
                {/* md+ overlay: horizontal navy fade on the left edge of the portrait */}
                <div
                    aria-hidden="true"
                    className="hidden md:block absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary))_0%,transparent_45%)]"
                />
            </div>
            {/* Mobile overlay: full-hero horizontal navy fade, portrait shows through faded on the right */}
            <div
                aria-hidden="true"
                className="md:hidden absolute inset-0 z-[1] bg-[linear-gradient(to_right,hsl(var(--primary))_0%,hsl(var(--primary))_40%,hsl(var(--primary)_/_0.55)_75%,hsl(var(--primary)_/_0.35)_100%)]"
            />
        </section>

        {/* SECTION 1 — WHAT COUNSELLING IS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">What counselling is</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Counselling, and how it differs from psychotherapy.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        The two words are often used interchangeably, and there is no hard line between them. As a broad
                        guide, counselling tends to be shorter-term and focused on something specific: a loss, a period
                        of anxiety, a relationship under strain, or a decision you are struggling with.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        Counselling gives you a confidential space to talk openly, make sense of what is happening and
                        find a steadier way forward. We focus on what matters to you now, at a pace that feels manageable.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        If you would like to explore longer-standing patterns in more depth,{' '}
                        <Link to="/psychotherapy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">psychotherapy</Link>
                        {' '}may suit you better. Many people are unsure which they need, and that is fine. We can decide
                        together in a free initial consultation.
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

        {/* SECTION 2 — WHAT COUNSELLING CAN HELP WITH */}
        <section className="bg-primary">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="mb-14 max-w-2xl">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">What counselling can help with</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary-foreground leading-[1.1]">
                        Support for the things life brings.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-primary-foreground/70 leading-relaxed">
                        People come to counselling for many reasons. You do not need to be in crisis, and you do not
                        need to have the right words ready. Some of the areas I work with include:
                    </p>
                </div>
                <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4 border border-white/10">
                    {HELP_CARDS.map((c) => (
                        <Link
                            key={c.title}
                            to={c.to}
                            className="bg-primary p-8 sm:p-10 hover:bg-white/5 transition-colors"
                        >
                            <h3 className="font-serif text-2xl text-primary-foreground mb-3">{c.title}</h3>
                            <p className="text-sm text-primary-foreground/70 leading-relaxed">{c.body}</p>
                        </Link>
                    ))}
                </div>
                <p className="mt-10 text-sm text-primary-foreground/60 leading-relaxed">
                    Counselling for relationship difficulties is available individually, or together with your partner
                    through{' '}
                    <Link to="/couples-counselling" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">couples counselling</Link>.
                </p>
            </div>
        </section>

        {/* SECTION 3 — HOW I WORK */}
        <section className="bg-background border-y border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">How I work</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Relational, integrative and human.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        My counselling is integrative: I draw on humanistic, psychodynamic and relational traditions,
                        informed by my training in Transactional Analysis, rather than applying one fixed method to
                        everyone. Underneath any technique is the relationship between us. Feeling safe, heard and taken
                        seriously is often where change begins.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        You can read more on the{' '}
                        <Link to="/approach" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">my approach</Link>
                        {' '}and{' '}
                        <Link to="/modalities" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">therapeutic modalities</Link>
                        {' '}pages.
                    </p>
                </div>
            </div>
        </section>

        {/* SECTION 4 — HOW COUNSELLING WORKS */}
        <section className="bg-secondary border-b border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">How counselling works</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Sessions and length of counselling.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        Sessions last 60 minutes. Some people find a small number of sessions is enough to get through a
                        difficult period; others choose to continue for longer. Sessions are usually weekly, and we
                        review how things are going as we go.
                    </p>
                </div>
                <ul className="space-y-8">
                    {SESSION_CARDS.map((c) => (
                        <li key={c.title} className="flex items-start gap-5">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                                <Clock size={20} strokeWidth={1} />
                            </span>
                            <div>
                                <h3 className="font-serif text-xl text-primary mb-1.5">{c.title}</h3>
                                <p className="text-sm text-foreground/65 leading-relaxed">{c.body}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {/* SECTION 5 — WHERE SESSIONS TAKE PLACE */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Where sessions take place</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Counselling in Leamington Spa, across Warwickshire, or online.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        Face-to-face counselling takes place at a calm, quiet, private town centre location at
                        19 Binswood Street, Leamington Spa, CV32 5RW, easily reached from Warwick, Kenilworth, Whitnash
                        and across Warwickshire. Everything you share is confidential, and my practice follows the BACP
                        Ethical Framework.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        If you prefer to talk outdoors,{' '}
                        <Link to="/walk-and-talk-therapy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">walk and talk therapy</Link>
                        {' '}is available locally. If meeting from home suits you better, or you live further afield,{' '}
                        <Link to="/online-therapy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">online counselling</Link>
                        {' '}is available across the UK.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link to="/leamington-spa-counselling" className="inline-flex items-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                            <MapPin size={14} /> Counselling in Leamington Spa
                        </Link>
                        <Link to="/online-therapy" className="inline-flex items-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                            <Video size={14} /> Online Counselling
                        </Link>
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="overflow-hidden border border-border/70">
                        <img
                            src={ROOM_IMG}
                            width="1200"
                            height="686"
                            alt="A quiet counselling room with an armchair beside a sash window, for face-to-face counselling in Leamington Spa"
                            className="w-full aspect-[16/11] object-cover"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                    <ul className="space-y-8">
                        {PLACE_CARDS.map((c) => (
                            <li key={c.title} className="flex items-start gap-5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                                    <MapPin size={20} strokeWidth={1} />
                                </span>
                                <div>
                                    <h3 className="font-serif text-xl text-primary mb-1.5">{c.title}</h3>
                                    <p className="text-sm text-foreground/65 leading-relaxed">{c.body}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

        {/* SECTION 6 — ABOUT YOUR COUNSELLOR */}
        <section className="bg-secondary border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-center">
                <div className="order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">About your counsellor</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">
                        Working with Andrew.
                    </h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        I have been supporting individuals, couples and families since 2005. I am an Individual Member
                        of the British Association for Counselling and Psychotherapy (BACP) and hold a Post Graduate
                        Clinical Diploma and an MSc from Middlesex University.
                    </p>
                    <Link to="/about" className="mt-8 inline-flex items-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                        Read more about Andrew <ArrowRight size={14} />
                    </Link>
                </div>
                <div className="order-1 lg:order-2 overflow-hidden">
                    <img
                        src="/hero-therapy-room.webp"
                        width="1280"
                        height="832"
                        alt="A calm counselling room with an armchair in warm light, in Leamington Spa"
                        className="w-full aspect-[4/5] object-cover object-top"
                        loading="lazy"
                        decoding="async"
                    />
                </div>
            </div>
        </section>

        {/* SECTION 7 — COMMON QUESTIONS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-24">
                <div className="mb-12 text-center">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">Common questions</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">
                        Questions about counselling.
                    </h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {FAQS.map((item, idx) => {
                        const value = `counselling-faq-${idx}`;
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

        {/* SECTION 8 — FEES */}
        <section className="bg-secondary border-t border-border/60">
            <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-10 lg:grid-cols-[2fr_1fr] items-center">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Fees</p>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1] mb-4">Fees for counselling</h2>
                    <p className="text-foreground/65 leading-relaxed max-w-2xl">
                        <span className="font-medium text-primary">Individual counselling sessions are £75 per hour</span>. The initial
                        consultation is free, and there is no obligation to continue. Current fees, payment and cancellation
                        details are on the fees page. For couples, see{' '}
                        <Link to="/couples-counselling" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">couples counselling</Link>.
                    </p>
                </div>
                <Link to="/fees" className="inline-flex items-center justify-center gap-2 border border-primary/30 px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                    See fees &amp; practical information <ArrowRight size={14} />
                </Link>
            </div>
        </section>

        {/* CLOSING BAND */}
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

export default CounsellingPage;
