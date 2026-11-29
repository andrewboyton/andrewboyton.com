import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, Video, Clock, Wifi, Shield, Phone, Calendar, Mail, MapPin } from 'lucide-react';
import { IMAGES, QUALIFICATIONS, SPECIALISMS } from '@/data';

const SITE_URL = 'https://andrewboyton.com';

const SERVICE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': 'Online counselling and psychotherapy',
    'serviceType': 'Online counselling and psychotherapy',
    'description': 'Online counselling and psychotherapy by video with Andrew Boyton, Individual Member of BACP psychotherapist. Available across the UK.',
    'url': `${SITE_URL}/online-therapy`,
    'provider': {
        '@type': 'Person',
        '@id': `${SITE_URL}/#business`,
        'name': 'Andrew Boyton',
        'jobTitle': 'Counsellor and Psychotherapist',
        'qualificationCategory': QUALIFICATIONS.join(', '),
        'telephone': '+447343055940',
        'email': 'enquiries@andrewboyton.com'
    },
    'areaServed': {
        '@type': 'Country',
        'name': 'United Kingdom'
    },
    'availableChannel': {
        '@type': 'ServiceChannel',
        'name': 'Online video sessions',
        'serviceUrl': `${SITE_URL}/contact`
    }
};

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL },
        { '@type': 'ListItem', 'position': 2, 'name': 'Counselling', 'item': `${SITE_URL}/services` },
        { '@type': 'ListItem', 'position': 3, 'name': 'Online Counselling & Psychotherapy', 'item': `${SITE_URL}/online-therapy` }
    ]
};

const OnlineTherapyPage = () => (
    <div>
        <Seo
            title="Online Counselling & Psychotherapy (UK) | Andrew Boyton"
            description="Online counselling and psychotherapy by video with Andrew Boyton, Individual Member of BACP psychotherapist. Available across the UK. Book a free initial consultation."
            path="/online-therapy"
            image={IMAGES.counselling}
        />
        <Helmet>
            <title>Online Counselling &amp; Psychotherapy (UK) | Andrew Boyton</title>
            <meta
                name="description"
                content="Online counselling and psychotherapy by video with Andrew Boyton, Individual Member of BACP psychotherapist. Available across the UK. Book a free initial consultation."
            />
            <meta name="keywords" content="online counselling UK, online psychotherapy, video therapy UK, online therapist, online counselling Leamington Spa" />
            <script type="application/ld+json">{JSON.stringify(SERVICE_SCHEMA)}</script>
            <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
        </Helmet>

        {/* HERO */}
        <section className="relative min-h-[92dvh] flex items-center bg-primary overflow-hidden">
            <div className="absolute inset-0">
                {/* eslint-disable-next-line react/no-unknown-property */}
                <img src={IMAGES.counselling} width="1200" height="675" alt="A calm, private space for online therapy" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
            </div>
            <div className="relative mx-auto max-w-[90rem] px-6 sm:px-10 py-24 w-full">
                <div className="max-w-2xl fade-up">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Online · Across the UK</p>
                    <h1 className="font-serif text-[2.8rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.05] text-primary-foreground">
                        Online counselling and psychotherapy
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        Online sessions offer the same counselling and psychotherapy as face-to-face work, from wherever you feel comfortable. They suit people who live further from Leamington Spa, have busy or unpredictable schedules, or simply prefer to talk from home.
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

        {/* HOW ONLINE SESSIONS WORK */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-2 items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Practical details</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">How online sessions work</h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-foreground/65 leading-relaxed">
                        Online sessions take place by <span className="font-medium text-primary">Google Meet</span> at a pre-arranged time, last <span className="font-medium text-primary">60 minutes</span>, and need a private space and a stable internet connection. Phone sessions <span className="font-medium text-primary">are available on request</span>.
                    </p>
                    <p className="mt-4 text-foreground/65 leading-relaxed">
                        Before our first session I will send you clear joining instructions, so you know exactly what to expect and can settle in without any last-minute technical worry.
                    </p>
                </div>
                <ul className="space-y-8">
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Video size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">By video, at a pre-arranged time</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">We meet online at a time we agree together, just as we would in person.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Clock size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">A private space and a stable connection</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">A quiet, private room where you will not be overheard, and a reliable internet connection, are all you need.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                            <Wifi size={20} strokeWidth={1} />
                        </span>
                        <div>
                            <h3 className="font-serif text-xl text-primary mb-1.5">Available across the UK</h3>
                            <p className="text-sm text-foreground/65 leading-relaxed">Wherever you are in the United Kingdom, online sessions bring the same support to you.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>

        {/* IS ONLINE THERAPY RIGHT FOR YOU */}
        <section className="bg-primary">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-[1fr_2fr] items-start">
                <div>
                    <h2 className="font-serif text-4xl text-primary-foreground leading-[1.1]">Is online therapy right for you?</h2>
                    <div className="w-10 h-px bg-accent my-6" />
                    <p className="text-primary-foreground/60 leading-relaxed text-sm">
                        Online work suits many people well. It is worth taking a moment to consider whether it feels like the right fit for you.
                    </p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                    <div className="border-t-2 border-accent/50 pt-6">
                        <h3 className="font-serif text-xl text-primary-foreground mb-3">It can work well when</h3>
                        <ul className="space-y-3 text-sm text-primary-foreground/65 leading-relaxed">
                            <li>You live too far from Leamington Spa to attend in person.</li>
                            <li>Your schedule or travel makes regular face-to-face sessions difficult.</li>
                            <li>You feel more at ease talking from your own home.</li>
                        </ul>
                    </div>
                    <div className="border-t-2 border-accent/50 pt-6">
                        <h3 className="font-serif text-xl text-primary-foreground mb-3">Worth considering</h3>
                        <ul className="space-y-3 text-sm text-primary-foreground/65 leading-relaxed">
                            <li>You will need a genuinely private space where you can speak freely.</li>
                            <li>A stable internet connection matters for the quality of the session.</li>
                            <li>Some people simply prefer being in the same room as their therapist.</li>
                        </ul>
                    </div>
                </div>
                <p className="lg:col-span-2 text-primary-foreground/70 leading-relaxed max-w-2xl">
                    There is no single right answer. In the free consultation we can talk through your circumstances and decide together whether online, face-to-face or a mix of the two would work best for you.
                </p>
            </div>
        </section>

        {/* WHAT I CAN HELP WITH */}
        <section className="bg-background border-y border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="max-w-2xl mb-14">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Areas of support</p>
                    </div>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">What I can help with</h2>
                    <p className="text-foreground/65 leading-relaxed">
                        Online sessions cover the same areas as face-to-face work. Explore the areas below, or get in touch if you are not sure where to start.
                    </p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {SPECIALISMS.map((s) => (
                        <li key={s.slug}>
                            <Link to={`/specialisms/${s.slug}`} className="group flex h-full items-start justify-between gap-5 border border-border/60 bg-card px-6 py-6 hover:border-accent/60 transition-colors">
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
                    Also available online: <Link to="/couples-counselling" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">couples counselling</Link>.
                </p>
            </div>
        </section>

        {/* PRIVACY AND CONFIDENTIALITY */}
        <section className="bg-secondary border-b border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 grid gap-10 lg:grid-cols-[1fr_2fr] items-start">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent" />
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Your privacy</p>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1]">Privacy and confidentiality</h2>
                </div>
                <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                        <Shield size={20} strokeWidth={1} />
                    </span>
                    <p className="text-foreground/70 leading-relaxed">
                        Everything you share in online sessions is held in confidence, just as it would be in person. My practice follows the BACP ethical framework, and I use a secure platform and a private setting on my side too. Sessions are not recorded. If you have any questions about how your information is kept, you are welcome to ask before we begin.
                    </p>
                </div>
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
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">Questions about online therapy</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    {[
                        {
                            q: 'Is online therapy as effective as meeting in person?',
                            a: 'For most people and most difficulties, yes. The relationship and the conversation are the work, and those carry just as well over video. Some people find they actually settle more quickly when they are in their own space.',
                        },
                        {
                            q: 'What will I need for an online session?',
                            a: 'A quiet, private room where you will not be overheard, a device with a camera, and a stable internet connection. Before our first session I will send clear joining instructions so you know exactly what to expect.',
                        },
                        {
                            q: 'Can I switch between online and in-person sessions?',
                            a: 'Yes. Some people begin online and later meet in person in Leamington Spa, or move online when life makes travelling harder. We can talk about what works best for you as we go.',
                        },
                        {
                            q: 'Is what I share online confidential?',
                            a: 'Everything you share is held in confidence, just as it would be in person. My practice follows the BACP ethical framework, I use a secure platform, and sessions are not recorded.',
                        },
                        {
                            q: 'Can I have online couples counselling too?',
                            a: 'Yes. Couples counselling is available online as well as in person, so you and your partner can join from the same room or from separate locations.',
                        },
                        {
                            q: 'How do I get started?',
                            a: 'Send a confidential message or call. We begin with a free initial conversation to understand what is bringing you and whether online feels like the right fit, with no obligation to continue.',
                        },
                    ].map((item) => (
                        <div key={item.q} className="border border-border/60 bg-card p-7">
                            <h3 className="font-serif text-xl text-primary leading-snug mb-3">{item.q}</h3>
                            <p className="text-sm text-foreground/70 leading-relaxed">{item.a}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-8 text-sm text-muted-foreground">
                    More answers on the <Link to="/faq" className="underline underline-offset-4 hover:text-accent">frequently asked questions</Link> page.
                </p>
            </div>
        </section>

        {/* CTA */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div className="border border-border/70 bg-card p-10 sm:p-16 text-center">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-6">Take the first step</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-5">
                        Ready to talk?
                    </h2>
                    <p className="text-foreground/65 leading-relaxed max-w-xl mx-auto mb-10">
                        The hardest part is reaching out. Send a confidential message and I will get back to you, usually within 24 hours, to arrange a free initial conversation about online counselling or psychotherapy.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium">
                            <Calendar size={14} /> Book a free chat
                        </Link>
                        <a href="mailto:enquiries@andrewboyton.com" className="inline-flex items-center gap-2 border border-primary/30 px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors font-medium">
                            <Mail size={14} /> Email Me
                        </a>
                    </div>
                    <p className="mt-8 text-xs text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
                        <MapPin size={13} className="text-accent" />
                        Prefer to meet in person?{' '}
                        <Link to="/leamington-spa-counselling" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">
                            Counselling in Leamington Spa
                        </Link>
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                        See current <Link to="/fees" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">fees and practical information</Link>.
                    </p>
                </div>
            </div>
        </section>
    </div>
);

export default OnlineTherapyPage;
