import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, BookOpen, HelpCircle, Activity, Layers } from 'lucide-react';

const SITE_URL = 'https://andrewboyton.com';

const RESOURCES = [
    {
        to: '/insights/is-therapy-working',
        title: 'Is Therapy Working?',
        description: 'How to tell whether therapy is helping you move in the right direction.',
        icon: Activity,
    },
    {
        to: '/insights/is-therapy-worth-the-investment',
        title: 'Is Therapy Worth the Investment?',
        description: 'An honest look at the evidence, the value and the cost of counselling and psychotherapy.',
        icon: Activity,
    },
    {
        to: '/insights/touch-boundaries-and-contracts',
        title: 'Touch, Boundaries and Contracts in Therapy',
        description: 'How touch, handshakes and boundaries are agreed in counselling, and why every form of contact is contracted.',
        icon: Activity,
    },
    {
        to: '/insights/key-things-to-include-when-disclosing-infidelity',
        title: 'Disclosing an Affair: What to Include',
        description: 'A counsellor\'s guide to preparing an honest, complete disclosure, and what tends to help afterwards.',
        icon: Activity,
    },
    {
        to: '/recommended-books',
        title: 'Recommended Reading',
        description: 'A curated library of books Andrew recommends to therapy and counselling clients.',
        icon: BookOpen,
    },
    {
        to: '/modalities',
        title: 'Therapy Modalities',
        description: 'The therapeutic approaches Andrew draws on, explained in plain English.',
        icon: Layers,
    },
    {
        to: '/faq',
        title: 'Frequently Asked Questions',
        description: 'Common questions about counselling and getting started.',
        icon: HelpCircle,
    },
];

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL },
        { '@type': 'ListItem', 'position': 2, 'name': 'Insights and resources', 'item': `${SITE_URL}/insights` }
    ]
};

const InsightsPage = () => (
    <div>
        <Seo
            title="Insights on Therapy & Relationships | Andrew Boyton"
            description="Explore insights and resources from Andrew Boyton: how to tell if therapy is working, recommended reading, therapy modalities and frequently asked questions."
            path="/insights"
        />
        <Helmet>
            <title>Insights on Therapy &amp; Relationships | Andrew Boyton</title>
            <meta
                name="description"
                content="Explore insights and resources from Andrew Boyton: how to tell if therapy is working, recommended reading, therapy modalities and frequently asked questions."
            />
            <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
        </Helmet>

        {/* HERO */}
        <section className="bg-primary text-primary-foreground">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Resources</p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                    Insights and resources
                </h1>
                <div className="w-12 h-px bg-accent my-7" />
                <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                    A growing collection of articles, reading lists and guides to help you understand therapy and relationships, and decide on your next step.
                </p>
            </div>
        </section>

        {/* RESOURCE CARDS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20">
                <div className="grid gap-6 md:grid-cols-2">
                    {RESOURCES.map(({ to, title, description, icon: Icon }) => (
                        <Link
                            key={to}
                            to={to}
                            className="group flex h-full flex-col border border-border/60 bg-card p-8 hover:border-accent/60 transition-colors"
                        >
                            <div className="flex items-center gap-4 mb-5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent/50 text-accent">
                                    <Icon size={22} strokeWidth={1} />
                                </span>
                                <h2 className="font-serif text-2xl text-primary group-hover:text-accent transition-colors">{title}</h2>
                            </div>
                            <p className="text-sm text-foreground/65 leading-relaxed flex-1">{description}</p>
                            <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-accent">
                                Read more <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>

        {/* AREAS OF SUPPORT — contextual links to specialism pages */}
        <section className="bg-background border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20">
                <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">Areas of support</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1] mb-6 max-w-2xl">Explore specific areas of support</h2>
                <p className="text-foreground/65 leading-relaxed max-w-2xl">
                    These resources sit alongside Andrew's specialist areas of support. If you're navigating <Link to="/specialisms/anxiety" className="text-primary font-medium transition-colors">anxiety</Link>, working through <Link to="/specialisms/addiction-and-recovery" className="text-primary font-medium transition-colors">addiction and recovery</Link>, or facing <Link to="/specialisms/personal-and-professional-transitions" className="text-primary font-medium transition-colors">personal and professional transitions</Link>, you can read more about how Andrew approaches each one.
                </p>
            </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-12 flex flex-wrap items-center gap-6 justify-between">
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

export default InsightsPage;
