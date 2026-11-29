import React from 'react';
import { Link, useParams } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { SPECIALISMS } from '@/data';

// Unique, length-constrained metadata per specialism route.
// Titles follow the pattern `[Topic] | Andrew Boyton, Leamington Spa`
// and stay under 60 characters; descriptions stay under 155 characters.
export const SPECIALISM_META = {
    anxiety: {
        title: 'Counselling for Anxiety in Leamington Spa | Andrew Boyton',
        h1: 'Counselling for anxiety',
        description:
            'Specialist counselling for anxiety in Leamington Spa and online with Andrew Boyton. Find steadiness when the mind races ahead. Individual Member of BACP.',
    },
    'identity-and-self-worth': {
        title: 'Counselling for Self-Worth & Identity | Andrew Boyton',
        h1: 'Counselling for identity and self-worth',
        description:
            'Counselling for identity and self-worth in Leamington Spa and online with Andrew Boyton. Know who you are, and that you are enough.',
    },
    'addiction-and-recovery': {
        title: 'Addiction & Recovery Counselling | Andrew Boyton',
        h1: 'Counselling for addiction and recovery',
        description:
            'Counselling for addiction and recovery in Leamington Spa and online with Andrew Boyton. Understand the need beneath the habit, without shame.',
    },
    'abuse-and-coercive-dynamics': {
        title: 'Counselling After Abuse & Coercive Control | Andrew Boyton',
        h1: 'Counselling after abuse and coercive control',
        description:
            'Abuse and coercion counselling in Leamington Spa and online with Andrew Boyton. Reclaim clarity, safety and your own voice.',
    },
    'grief-and-loss': {
        title: 'Bereavement & Grief Counselling | Andrew Boyton',
        h1: 'Counselling for grief and loss',
        description:
            'Counselling for grief and loss in Leamington Spa and online with Andrew Boyton. Room to mourn at your own pace, without hurry.',
    },
    'trauma-and-post-traumatic-growth': {
        title: 'Trauma Therapy in Leamington Spa | Andrew Boyton',
        h1: 'Therapy for trauma and post-traumatic growth',
        description:
            'Counselling for trauma and post-traumatic growth in Leamington Spa and online with Andrew Boyton. Move from surviving towards meaning and growth.',
    },
    'leadership-and-organisational-culture': {
        title: 'Leadership & Culture | Andrew Boyton, Leamington Spa',
        description:
            'Counselling in Leamington Spa and online for people exploring leadership, workplace relationships and the pressures of work.',
    },
    'psychological-safety': {
        title: 'Psychological Safety | Andrew Boyton, Leamington Spa',
        description:
            'Counselling in Leamington Spa and online to explore psychological safety, communication and feeling heard.',
    },
    'personal-and-professional-transitions': {
        title: 'Counselling for Life & Career Transitions | Andrew Boyton',
        h1: 'Support through personal and professional transitions',
        description:
            'Counselling for personal and professional transitions in Leamington Spa and online with Andrew Boyton. Meet change with clarity and courage.',
    },
    'neurodivergence-autism-adhd': {
        title: 'Autism & ADHD Therapy, Leamington Spa | Andrew Boyton',
        h1: 'Neurodivergence, autism and ADHD',
        description:
            'Neurodiversity-affirming support for autism, ADHD and neurodivergence with Andrew Boyton, Individual Member of BACP, in Leamington Spa and online.',
    },
};

const SpecialismPage = () => {
    const { slug } = useParams();
    const item = SPECIALISMS.find((s) => s.slug === slug);
    const others = SPECIALISMS.filter((s) => s.slug !== slug);

    const meta = item
        ? (SPECIALISM_META[slug] || { title: `${item.title} | Andrew Boyton, Leamington Spa`, description: item.tagline })
        : { title: 'Specialism | Andrew Boyton, Leamington Spa', description: '' };

    const serviceSchema = item && {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: item.title,
        description: item.tagline,
        serviceType: 'Counselling',
        provider: { '@type': 'Person', name: 'Andrew Boyton' },
        areaServed: { '@type': 'City', name: 'Leamington Spa' },
        url: `https://andrewboyton.com/specialisms/${item.slug}`
    };
    const breadcrumbSchema = item && {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://andrewboyton.com/' },
            { '@type': 'ListItem', position: 2, name: 'About', item: 'https://andrewboyton.com/about' },
            { '@type': 'ListItem', position: 3, name: item.title, item: `https://andrewboyton.com/specialisms/${item.slug}` }
        ]
    };

    if (!item) {
        return (
            <div className="mx-auto max-w-[56rem] px-5 sm:px-8 pt-28 pb-24 text-center">
                <h1 className="font-serif text-3xl text-primary">Specialism not found</h1>
                <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-accent hover:underline">
                    <ArrowLeft size={16} /> Back to about
                </Link>
            </div>
        );
    }

    return (
        <div>
            <Seo title={meta.title} description={meta.description} path={`/specialisms/${item.slug}`} />
            <Helmet>
                <title>{meta.title}</title>
                <meta name="description" content={meta.description} />
                <meta name="keywords" content={`${item.title} Leamington Spa, ${item.title.toLowerCase()} therapy Leamington Spa, counselling Leamington Spa`} />
                {serviceSchema && <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>}
                {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
            </Helmet>
            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pt-24 pb-14">
                <Link to="/about" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <ArrowLeft size={15} /> Areas of specialism
                </Link>
                <p className="text-xs uppercase tracking-[0.28em] text-accent mt-8 mb-4">{slug === 'abuse-and-coercive-dynamics' ? 'Abuse and Coercion Counselling · Leamington Spa' : 'Specialism · Leamington Spa'}</p>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.08]">{meta.h1 || item.title}</h1>
                <p className="mt-4 text-xl text-foreground/70">{item.tagline}</p>
            </section>

            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-16">
                    <h2 className="font-serif text-2xl text-primary">Understanding {item.understandingLabel || item.title.toLowerCase()}</h2>
                    <p className="mt-4 text-foreground/75 leading-relaxed text-lg">{item.description}</p>
                </div>
            </section>

            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 py-16">
                <h2 className="font-serif text-2xl text-primary">How I can help</h2>
                <p className="mt-4 text-foreground/75 leading-relaxed text-lg">{item.approach}</p>
                <p className="mt-5 text-foreground/75 leading-relaxed">
                    This work takes place as part of{' '}
                    <Link to="/individual-therapy" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">individual therapy</Link>
                    {', held in person at 19 Binswood Street, Leamington Spa, or '}
                    <Link to="/online-therapy" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">online across the UK</Link>
                    . Sessions are typically 60 minutes, at a pace that respects what you are carrying.
                </p>
                {item.groupDetails && (
                    <div className="mt-8 border border-border/70 bg-card rounded-sm p-6 sm:p-8">
                        <h3 className="font-serif text-xl text-primary">{item.groupDetails.heading}</h3>
                        <p className="mt-3 text-foreground/75 leading-relaxed">{item.groupDetails.text}</p>
                        <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                            {item.groupDetails.details.map((d, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span className="text-accent mt-0.5 shrink-0">·</span>
                                    <span>{d}</span>
                                </li>
                            ))}
                        </ul>
                        <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm text-accent hover:underline">
                            Get in touch to find out more or book a place <ArrowRight size={15} />
                        </Link>
                    </div>
                )}
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                    Book a free chat <ArrowRight size={16} />
                </Link>
                <p className="mt-4 text-sm text-muted-foreground">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
            </section>

            <section className="border-y border-border/60 bg-card">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-10 grid gap-6 sm:grid-cols-3">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Location</p>
                        <p className="text-sm text-foreground/80 leading-relaxed">19 Binswood Street, Leamington Spa, CV32 5RW, or online.</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Sessions</p>
                        <p className="text-sm text-foreground/80 leading-relaxed">{item.sessionsInfo || 'Typically 60 minutes, weekly or at a pace that suits you.'}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Confidentiality</p>
                        <p className="text-sm text-foreground/80 leading-relaxed">Held in confidence, within BACP ethical standards.</p>
                    </div>
                </div>
            </section>

            <section className="bg-secondary/40 border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <h2 className="font-serif text-2xl text-primary mb-8">Other areas of specialism</h2>
                    <div className="flex flex-wrap gap-3">
                        {others.map((s) => (
                            <Link key={s.slug} to={`/specialisms/${s.slug}`}
                                className="rounded-full bg-card border border-border/70 px-5 py-2.5 text-sm text-foreground/80 hover:border-accent hover:text-primary transition-colors">
                                {s.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SpecialismPage;
