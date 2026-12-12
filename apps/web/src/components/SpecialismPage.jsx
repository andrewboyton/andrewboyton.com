import React from 'react';
import { Link, useParams } from 'react-router';
import JsonLd from '@/components/JsonLd';
import { ArrowRight, ArrowLeft, ExternalLink, Phone } from 'lucide-react';
import { SPECIALISMS } from '@/data';
import { SPECIALISM_GUIDES } from '@/data/specialism-guides';
import Img from '@/components/Img';
import { faqId, faqSchema } from '@/lib/faq';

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
    const guide = (item && SPECIALISM_GUIDES[item.slug]) || null;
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
        ...(guide?.hero ? { image: `https://andrewboyton.com${guide.hero}` } : {}),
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
            <JsonLd>
                {serviceSchema && <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>}
                {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
                {guide?.faq?.length ? <script type="application/ld+json">{JSON.stringify(faqSchema(guide.faq, `https://andrewboyton.com/specialisms/${item.slug}`))}</script> : null}
            </JsonLd>
            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pt-24 pb-14">
                <Link to="/about" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <ArrowLeft size={15} /> Areas of specialism
                </Link>
                <p className="text-xs uppercase tracking-[0.28em] text-accent mt-8 mb-4">{slug === 'abuse-and-coercive-dynamics' ? 'Abuse and Coercion Counselling · Leamington Spa' : 'Specialism · Leamington Spa'}</p>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.08]">{meta.h1 || item.title}</h1>
                <p className="mt-4 text-xl text-foreground/70">{item.tagline}</p>
            </section>

            {guide?.hero && (
                <figure className="mx-auto max-w-[75rem] sm:px-8 -mt-4 mb-14">
                    <Img
                        src={guide.hero}
                        alt={guide.heroAlt}
                        width="1600"
                        height="800"
                        fetchPriority="high"
                        decoding="async"
                        className="w-full aspect-[3/2] sm:aspect-[2/1] object-cover"
                    />
                </figure>
            )}

            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-16">
                    <h2 className="font-serif text-2xl sm:text-3xl text-primary">Understanding {item.understandingLabel || item.title.toLowerCase()}</h2>
                    <p className="mt-4 text-foreground/75 leading-relaxed text-lg">{item.description}</p>
                    {guide?.signs && (
                        <>
                            <p className="mt-6 text-foreground/75 leading-relaxed">{guide.signsIntro}</p>
                            <ul className="mt-4 space-y-2 text-foreground/80 leading-relaxed">
                                {guide.signs.map((sign) => (
                                    <li key={sign} className="flex items-start gap-3">
                                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                                        <span>{sign}</span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </section>

            {guide?.therapyHelps && (
                <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pt-16">
                    <h2 className="font-serif text-2xl sm:text-3xl text-primary">How therapy can help</h2>
                    {guide.therapyHelps.map((para) => (
                        <p key={para} className="mt-4 text-foreground/75 leading-relaxed text-lg">{para}</p>
                    ))}
                    {guide.therapyPoints && (
                        <>
                            <p className="mt-6 text-foreground/75 leading-relaxed">In counselling, we might work on:</p>
                            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {guide.therapyPoints.map((point) => (
                                    <li key={point} className="border border-border/70 bg-card rounded-sm px-5 py-4 text-foreground/80 leading-relaxed">
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </section>
            )}

            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 py-16">
                <h2 className="font-serif text-2xl sm:text-3xl text-primary">How I work</h2>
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
                        <Link to="/group-therapy" className="mt-5 inline-flex items-center gap-2 text-sm text-accent hover:underline">
                            More about group therapy <ArrowRight size={15} />
                        </Link>
                    </div>
                )}
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                    Book a free initial conversation <ArrowRight size={16} />
                </Link>
                <p className="mt-4 text-sm text-muted-foreground">Your free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.</p>
            </section>

            {guide?.faq?.length ? (
                <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pb-16" aria-labelledby="common-questions">
                    <h2 id="common-questions" className="font-serif text-2xl sm:text-3xl text-primary">Common questions</h2>
                    <div className="mt-6 divide-y divide-border/80 border-y border-border/80">
                        {guide.faq.map((f) => (
                            <div key={f.q} id={faqId(f.q)} className="py-6" style={{ scrollMarginTop: '7rem' }}>
                                <h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug">{f.q}</h3>
                                <p className="mt-2 text-foreground/75 leading-relaxed text-lg">{f.a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            ) : null}

            {guide && (
                <section className="bg-secondary/40 border-t border-border/60">
                    <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-16">
                        <h2 className="font-serif text-2xl sm:text-3xl text-primary">Other support</h2>
                        {guide.safetyNote && (
                            <p className="mt-5 border-l-2 border-accent pl-4 text-foreground/80 leading-relaxed"><strong className="font-medium text-primary">Please note:</strong> {guide.safetyNote}</p>
                        )}
                        {guide.otherSupport && (
                            <p className="mt-5 text-foreground/75 leading-relaxed">{guide.otherSupport}</p>
                        )}
                        {guide.organisationLink && (
                            <p className="mt-5 text-foreground/75 leading-relaxed">
                                {guide.organisationLink.text}{' '}
                                <a href={guide.organisationLink.url} className="underline decoration-accent/60 underline-offset-4 hover:text-accent">{guide.organisationLink.label}</a>.
                            </p>
                        )}
                        {guide.helplines && (
                            <ul className="mt-5 space-y-2 text-foreground/80">
                                {guide.helplines.map((h) => (
                                    <li key={h.label} className="flex items-start gap-2">
                                        <Phone size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                                        {h.href ? <a href={h.href} className="underline decoration-accent/60 underline-offset-4 hover:text-accent">{h.label}</a> : <span>{h.label}</span>}
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div className="mt-8 border border-border/70 bg-card rounded-sm p-5 sm:p-6">
                            <p className="font-medium text-primary">If you need help now</p>
                            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                                Counselling is not an emergency service. If you are in danger or your life is at risk, call 999 or go to A&amp;E.
                                For urgent mental health help, call NHS 111 and choose the mental health option.
                                You can talk to Samaritans at any time on <a href="tel:116123" className="underline decoration-accent/60 underline-offset-4 hover:text-accent">116 123</a>.
                            </p>
                        </div>

                        <h3 className="mt-12 font-serif text-xl text-primary">Further reading from the NHS and Mind</h3>
                        <ul className="mt-4 space-y-2">
                            {guide.sources.map((src) => (
                                <li key={src.url}>
                                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 text-foreground/80 underline decoration-accent/60 underline-offset-4 hover:text-accent">
                                        <span>{src.label}</span>
                                        <ExternalLink size={14} className="mt-1 shrink-0" aria-hidden="true" />
                                        <span className="sr-only">(opens in a new tab)</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-muted-foreground">This page offers general information drawn from NHS and Mind guidance. It is not a diagnosis or a substitute for advice from your GP.</p>
                    </div>
                </section>
            )}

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
