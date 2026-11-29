import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight } from 'lucide-react';
import { SPECIALISMS, MODALITIES } from '@/data';

const SITE_URL = 'https://andrewboyton.com';

const SECTIONS = [
    {
        heading: 'Main Pages',
        links: [
            { to: '/', label: 'Home', desc: 'Counselling and psychotherapy in Leamington Spa and online.' },
            { to: '/about', label: 'About Andrew', desc: (<>Andrew Boyton, <strong>Individual Member of BACP</strong> psychotherapist.</>) },
            { to: '/services', label: 'Counselling & Approach', desc: 'How Andrew works and the services offered to individuals and couples.' },
            { to: '/leamington-spa-counselling', label: 'Leamington Spa Counselling & Psychotherapy', desc: 'Face-to-face counselling and psychotherapy at 19 Binswood Street, Leamington Spa, and online for adults and couples.' },
            { to: '/counselling', label: 'Counselling', desc: 'Focused, short- to medium-term counselling in Leamington Spa and online with Andrew Boyton, BACP counsellor, for adults working through a difficult time or a particular problem.' },
            { to: '/online-therapy', label: 'Online Counselling & Psychotherapy', desc: 'Online counselling and psychotherapy by video, available across the UK with Andrew Boyton.' },
            { to: '/contact', label: 'Contact & Book a Free Consultation', desc: 'Send a confidential enquiry or arrange a free initial consultation by phone, email or form.' },
            { to: '/fees', label: 'Fees & Practical Information', desc: 'Session fees for counselling and psychotherapy, plus session length, payment, cancellations and availability.' },
            { to: '/media', label: 'Media Enquiries', desc: 'Information for journalists, producers and researchers seeking expert comment or interviews from Andrew Boyton.' },
            { to: '/packages', label: 'Couples in Chaos Programme', desc: 'An eight-session structured programme for couples facing rupture, lost trust or disconnection, in Leamington Spa and online.' },
        ],
    },
    {
        heading: 'Counselling',
        links: [
            { to: '/contact', label: 'Getting Started', desc: 'Book a free initial consultation and find out what happens next.' },
            { to: '/family-therapy', label: 'Family Therapy', desc: 'Therapy for families working through conflict, change and communication.' },
            { to: '/individual-therapy', label: 'Individual Therapy', desc: 'Confidential one-to-one counselling and psychotherapy in Leamington Spa and online.' },
            { to: '/walk-and-talk-therapy', label: 'Walk and Talk Therapy', desc: 'Outdoor counselling in Leamington Spa, with space to talk, reflect and explore what comes next.' },
            { to: '/psychotherapy', label: 'Psychotherapy', desc: 'Longer-term, depth-oriented psychotherapy in Leamington Spa and online, drawing on psychodynamic, humanistic and relational approaches.' },
            { to: '/couples-counselling', label: 'Couples Counselling', desc: 'Couples counselling for couples seeking to repair, reconnect or end well.' },
            { to: '/group-therapy', label: 'Group Therapy', desc: 'A small, facilitated group to understand relational patterns, ease loneliness and grow alongside others, in Leamington Spa and online.' },
            { to: '/mental-health-mot', label: 'Mental Health MOT', desc: 'A two-hour, no-pass-no-fail check-in to take stock of your life, your head or your therapy, in Leamington Spa or online.' },
        ],
    },
    {
        heading: 'Approach',
        links: [
            { to: '/approach', label: 'My Approach', desc: 'How Andrew works: an integrative, psychodynamic, humanistic and relational approach grounded in the R-Model framework.' },
            { to: '/modalities', label: 'Therapy Modalities', desc: 'The therapeutic approaches Andrew draws on, in plain English.' },
        ],
    },
    {
        heading: 'Insights',
        links: [
            { to: '/insights', label: 'Insights & Resources', desc: 'A hub of articles, reading lists and guides on therapy and relationships.' },
            { to: '/from-dating-to-relating', label: 'From Dating to Relating', desc: 'A relationship readiness masterclass for adults in their 40s and 50s, exploring the resilience and relational intelligence needed for healthier relationships.' },
            { to: '/faq', label: 'Frequently Asked Questions', desc: 'Common questions about counselling and getting started.' },
            { to: '/insights/is-therapy-working', label: 'Is Therapy Working?', desc: 'How to tell whether therapy is helping you move in the right direction.' },
            { to: '/insights/is-therapy-worth-the-investment', label: 'Is Therapy Worth the Investment?', desc: 'An honest look at the evidence, the value and the cost of counselling and psychotherapy.' },
            { to: '/insights/touch-boundaries-and-contracts', label: 'Touch, Boundaries and Contracts in Therapy', desc: 'How touch, handshakes and boundaries are agreed in counselling, and why every form of contact is contracted.' },
            { to: '/insights/key-things-to-include-when-disclosing-infidelity', label: 'Disclosing an Affair: What to Include', desc: 'A counsellor\'s guide to preparing an honest, complete disclosure of an affair, and what tends to help afterwards.' },
            { to: '/recommended-books', label: 'Recommended Reading', desc: 'A curated library of books Andrew recommends to therapy and counselling clients, with links to Amazon UK.' },
        ],
    },
];

const SitemapPage = () => {
    // Build a machine-readable ItemList of every public URL so search engines
    // and AI assistants can discover and reference the full site from one page.
    const staticUrls = SECTIONS.flatMap(s => s.links.map(l => l.to));
    const specialismUrls = SPECIALISMS.map(s => `/specialisms/${s.slug}`);
    const allUrls = [...staticUrls, ...specialismUrls, '/sitemap'];

    const itemListSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Andrew Boyton Counselling & Psychotherapy Sitemap',
        'description': 'Complete index of every public page on the Andrew Boyton Counselling and Psychotherapy website.',
        'itemListElement': allUrls.map((path, i) => ({
            '@type': 'ListItem',
            'position': i + 1,
            'url': `${SITE_URL}${path}`
        }))
    };

    return (
        <div>
            <Seo
                title="Sitemap | Andrew Boyton, Leamington Spa"
                description="A complete index of every page on the Andrew Boyton counselling and psychotherapy website, including services, specialisms, modalities and insights."
                path="/sitemap"
            />
            <Helmet>
                <title>Sitemap | Andrew Boyton, Leamington Spa</title>
                <meta name="description" content="A complete index of every page on the Andrew Boyton counselling and psychotherapy website, including services, specialisms, modalities and insights." />
                <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
            </Helmet>

            {/* Page header */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Site Index</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground">
                        Sitemap
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/70 leading-relaxed max-w-xl">
                        A complete index of every page on the Andrew Boyton Counselling and Psychotherapy website. Use it to find what you are looking for, or get in touch if you have a question.
                    </p>
                    <a
                        href="/sitemap-andrewboyton.xml"
                        className="inline-flex items-center gap-2 mt-8 text-[12px] tracking-[0.18em] uppercase text-accent hover:text-accent/85 transition-colors"
                    >
                        Machine-readable XML sitemap
                        <ArrowRight size={15} />
                    </a>
                </div>
            </section>

            {/* Link sections */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20">
                    <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
                        {SECTIONS.map((section) => (
                            <div key={section.heading}>
                                <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">{section.heading}</p>
                                <ul className="space-y-5 border-l border-border/70 pl-5">
                                    {section.links.map((link) => (
                                        <li key={link.to}>
                                            <Link
                                                to={link.to}
                                                className="inline-flex items-center gap-1.5 text-sm text-foreground/90 hover:text-accent transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                            <p className="text-xs text-muted-foreground leading-relaxed mt-1">{link.desc}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Specialisms */}
                    <div className="mt-16 pt-12 border-t border-border/60">
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-2">Specialisms</p>
                        <p className="text-sm text-muted-foreground mb-6 max-w-2xl">Areas Andrew can help with. Each page explains the difficulty and how he approaches it.</p>
                        <div className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                            {SPECIALISMS.map((s) => (
                                <Link
                                    key={s.slug}
                                    to={`/specialisms/${s.slug}`}
                                    className="inline-flex items-center gap-1.5 text-sm text-foreground/75 hover:text-accent transition-colors"
                                >
                                    {s.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Modalities */}
                    <div className="mt-16 pt-12 border-t border-border/60">
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-2">Therapy Modalities</p>
                        <p className="text-sm text-muted-foreground mb-6 max-w-2xl">The therapeutic approaches Andrew draws on. Read more about each on the modalities page.</p>
                        <div className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
                            {MODALITIES.map((m) => (
                                <Link
                                    key={m.slug}
                                    to="/modalities"
                                    className="inline-flex items-center gap-1.5 text-sm text-foreground/75 hover:text-accent transition-colors"
                                >
                                    {m.title}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA strip */}
            <section className="bg-secondary border-t border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-12 flex flex-wrap items-center gap-6 justify-between">
                    <div>
                        <p className="font-serif text-2xl text-primary">Can't find what you're looking for?</p>
                        <p className="text-sm text-foreground/60 mt-1">Send a message and I'll get back to you within 24 hours.</p>
                    </div>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
                    >
                        Book a free chat <ArrowRight size={15} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default SitemapPage;
