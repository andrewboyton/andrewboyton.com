import React from 'react';
import { Link } from 'react-router';
import JsonLd from '@/components/JsonLd';
import { ArrowRight, BookOpen, HelpCircle, Layers } from 'lucide-react';
import { formatDate } from '@/lib/format-date';
import Img from '@/components/Img';

const SITE_URL = 'https://andrewboyton.com';

const MORE_RESOURCES = [
    {
        to: '/recommended-books',
        title: 'Recommended books',
        description: 'Books and audiobooks Andrew recommends to counselling and psychotherapy clients.',
        icon: BookOpen,
    },
    {
        to: '/modalities',
        title: 'Types of therapy',
        description: 'The therapeutic approaches Andrew draws on, explained in plain English.',
        icon: Layers,
    },
    {
        to: '/faq',
        title: 'FAQs',
        description: 'Common questions about counselling and getting started.',
        icon: HelpCircle,
    },
];

const BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL },
        { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/insights` }
    ]
};

/** @param {{ posts?: import('@/config/blog').BlogListing[] }} props */
const InsightsPage = ({ posts = [] }) => (
    <div>
        <JsonLd>
            <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
        </JsonLd>

        {/* HERO */}
        <section className="bg-primary text-primary-foreground">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Writing on therapy and relationships</p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                    Blog
                </h1>
                <div className="w-12 h-px bg-accent my-7" />
                <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                    Articles by Andrew Boyton to help you understand therapy and relationships, and decide on your next step.
                </p>
            </div>
        </section>

        {/* POSTS */}
        <section className="bg-background">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20">
                <h2 className="sr-only">Articles</h2>
                <ul className="grid gap-6 md:grid-cols-2">
                    {posts.map(post => (
                        <li key={post.to}>
                            <Link
                                to={post.to}
                                className="group flex h-full flex-col border border-border/60 bg-card p-8 no-underline hover:border-accent/60 transition-colors"
                            >
                                {post.image && (
                                    <Img src={post.image} alt={post.imageAlt} width={800} height={450} loading="lazy" className="mb-6 aspect-[16/9] w-full object-cover" />
                                )}
                                <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/70 mb-3">
                                    {[post.topic, formatDate(post.date)].filter(Boolean).join(' · ') || 'Article'}
                                </p>
                                <h3 className="font-serif text-2xl text-primary group-hover:text-accent transition-colors">{post.title}</h3>
                                {post.summary && <p className="mt-4 text-sm text-foreground/75 leading-relaxed flex-1">{post.summary}</p>}
                                <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-primary">
                                    Read the article <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {/* MORE RESOURCES */}
        <section className="bg-secondary/40 border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16">
                <h2 className="font-serif text-3xl text-primary mb-8">More resources</h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {MORE_RESOURCES.map(({ to, title, description, icon: Icon }) => (
                        <Link key={to} to={to} className="group flex gap-4 border border-border/60 bg-card p-6 no-underline hover:border-accent/60 transition-colors">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/50 text-accent">
                                <Icon size={20} strokeWidth={1} />
                            </span>
                            <span>
                                <span className="block font-serif text-xl text-primary group-hover:text-accent transition-colors">{title}</span>
                                <span className="mt-1 block text-sm text-foreground/75 leading-relaxed">{description}</span>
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
                    These articles sit alongside Andrew's specialist areas of support. If you're navigating <Link to="/specialisms/anxiety" className="text-primary font-medium transition-colors">anxiety</Link>, working through <Link to="/specialisms/addiction-and-recovery" className="text-primary font-medium transition-colors">addiction and recovery</Link>, or facing <Link to="/specialisms/personal-and-professional-transitions" className="text-primary font-medium transition-colors">personal and professional transitions</Link>, you can read more about how Andrew approaches each one.
                </p>
            </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-12 flex flex-wrap items-center gap-6 justify-between">
                <div>
                    <p className="font-serif text-2xl text-primary">Ready to take the next step?</p>
                    <p className="text-sm text-foreground/75 mt-1">Start with a free initial conversation, in person or online.</p>
                </div>
                <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
                >
                    Book a free initial conversation <ArrowRight size={15} />
                </Link>
            </div>
        </section>
    </div>
);

export default InsightsPage;
