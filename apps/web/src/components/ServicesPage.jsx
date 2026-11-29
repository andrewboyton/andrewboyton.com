import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { Check, ArrowRight, MapPin, Monitor } from 'lucide-react';
import { IMAGES, SPECIALISMS } from '@/data';
import BookIntroBanner from '@/components/BookIntroBanner';

const CLINICAL_SPECIALISMS = [
    'anxiety',
    'identity-and-self-worth',
    'addiction-and-recovery',
    'abuse-and-coercive-dynamics',
    'grief-and-loss',
    'trauma-and-post-traumatic-growth',
];

const specialismBySlug = (slug) => SPECIALISMS.find((s) => s.slug === slug);

const ServicesPage = () => {
    return (
        <div>
            <Seo title="Services | Andrew Boyton" description="An overview of counselling and psychotherapy with Andrew Boyton, in Leamington Spa and online. Find the right way to work together." path="/services" />
            <Helmet>
                <title>Services | Andrew Boyton</title>
                <meta name="description" content="An overview of counselling and psychotherapy with Andrew Boyton, in Leamington Spa and online. Find the right way to work together." />
                <meta name="keywords" content="individual counselling Leamington Spa, couples counselling Leamington Spa, psychotherapy Warwickshire, psychotherapist Leamington Spa" />
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Service',
                    name: 'Counselling and Psychotherapy',
                    serviceType: 'Counselling and Psychotherapy',
                    provider: { '@type': 'Person', name: 'Andrew Boyton' },
                    areaServed: { '@type': 'City', name: 'Leamington Spa' },
                    url: 'https://andrewboyton.com/services'
                })}</script>
            </Helmet>
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 pt-24 pb-12">
                <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">Services in Leamington Spa</p>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary max-w-2xl leading-[1.08]">
                    Counselling and psychotherapy services
                </h1>
                <h2 className="font-serif text-2xl sm:text-3xl text-primary/70 max-w-2xl leading-[1.15] mt-4">
                    Two ways of working, one shared aim.
                </h2>
                <p className="mt-5 text-foreground/70 max-w-xl">
                    Based in Leamington Spa, I offer counselling and psychotherapy for individuals and couples,
                    built on relationship, depth and care. Explore the option that fits you.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
            </section>

            {/* Counselling & Psychotherapy */}
            <section id="counselling" aria-labelledby="counselling-heading" className="scroll-mt-24">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 md:grid-cols-2 items-center">
                    <div className="rounded-2xl overflow-hidden">
                        <img src={IMAGES.individuals} width="1200" height="670" alt="A therapist talking with a woman during an individual counselling session" loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-accent">Individual counselling &amp; psychotherapy</p>
                        <h2 id="counselling-heading" className="font-serif text-3xl text-primary mt-2">Individuals</h2>
                        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
                            At the heart of my practice is a safe, confidential space for adults to slow down and
                            be heard. Whether you are navigating anxiety, trauma, grief, addiction or the
                            patterns that repeat in your relationships, we work together to understand what is
                            happening beneath the surface and find a way forward.
                        </p>
                        <p className="mt-4 text-foreground/70 leading-relaxed">
                            I offer counselling in Leamington Spa and private psychotherapy across Warwickshire,
                            with face-to-face sessions at 19 Binswood Street and online therapy for those who
                            prefer to meet from home. Sessions are held at a pace that respects what you are
                            carrying.
                        </p>
                        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5">
                            {['Anxiety & low mood', 'Trauma & grief', 'Addiction & recovery', 'Relationship patterns', 'Identity & self-worth', 'Abuse & coercive dynamics'].map((f) => (
                                <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                                    <Check size={16} className="text-accent mt-0.5 shrink-0" /> {f}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 flex flex-col gap-2 text-sm text-foreground/70">
                            <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-accent shrink-0" /> Face-to-face sessions at 19 Binswood Street, Leamington Spa</span>
                            <span className="inline-flex items-center gap-2"><Monitor size={15} className="text-accent shrink-0" /> Online therapy, wherever you feel most at ease</span>
                        </div>
                        <h3 className="mt-8 text-xs uppercase tracking-[0.22em] text-foreground/60">Areas I work with</h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {CLINICAL_SPECIALISMS.map((slug) => {
                                const s = specialismBySlug(slug);
                                return (
                                    <Link key={slug} to={`/specialisms/${slug}`}
                                        className="rounded-sm border border-border/70 bg-card px-3 py-1.5 text-sm text-foreground/80 hover:border-accent hover:text-accent transition-colors">
                                        {s.title}
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                            <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                                Book a free chat <ArrowRight size={16} />
                            </Link>
                            <Link to="/individual-therapy" className="text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Individual therapy</Link>
                            <Link to="/modalities" className="text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">How I work</Link>
                            <Link to="/leamington-spa-counselling" className="text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Counselling in Leamington Spa</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Walk and talk therapy */}
            <section className="border-y border-border/60 bg-secondary/40">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16 grid gap-8 md:grid-cols-[1.2fr_0.8fr] items-center">
                    <div>
                        <p className="text-xs uppercase tracking-widest text-accent">Therapy outdoors · Leamington Spa</p>
                        <h2 className="font-serif text-3xl text-primary mt-2">Walk and talk therapy</h2>
                        <p className="mt-4 max-w-2xl text-foreground/75 leading-relaxed">A conversation outdoors can offer space to think more freely, ease some of the pressure of stress and explore the choices ahead at your own pace.</p>
                        <Link to="/walk-and-talk-therapy" className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent">Explore walk and talk therapy <ArrowRight size={16} /></Link>
                    </div>
                    <img src="/walk-and-talk-therapy-walking-in-park.webp" srcSet="/walk-and-talk-therapy-walking-in-park.webp 1200w" sizes="(min-width: 768px) 35vw, 100vw" width="1200" height="670" alt="Two people talking while walking along a leafy park path" loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                </div>
            </section>

            {/* Couples counselling */}
            <section id="couples" aria-labelledby="couples-heading" className="scroll-mt-24">
                <span id="consulting" className="scroll-mt-24" aria-hidden="true" />
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 md:grid-cols-2 items-center">
                    <div className="rounded-2xl overflow-hidden">
                        <img src={IMAGES.couples} width="1200" height="670" alt="A couple walking and talking with a therapist on a wooded path" loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-accent">Couples counselling</p>
                        <h2 id="couples-heading" className="font-serif text-3xl text-primary mt-2">Counselling Couples</h2>
                        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
                            Relationships can become difficult to navigate, especially when the same conversations
                            or patterns keep returning. Couples counselling offers space for both of you to be heard
                            and to explore what is happening between you.
                        </p>
                        <p className="mt-4 text-foreground/70 leading-relaxed">
                            Together we can make sense of your experiences, explore ways to communicate more openly
                            and consider what comes next, whether you want to reconnect or find a way to end well.
                            Sessions are available in Leamington Spa and online.
                        </p>
                        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5">
                            {['Communication', 'Relationship patterns', 'Trust & connection', 'Conflict & repair', 'Life changes', 'Separation'].map((f) => (
                                <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                                    <Check size={16} className="text-accent mt-0.5 shrink-0" /> {f}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                            <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                                Book a free chat <ArrowRight size={16} />
                            </Link>
                            <Link to="/couples-counselling" className="text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">More about couples counselling</Link>
                            <Link to="/approach" className="text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">My approach</Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-secondary/40 border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16 text-center">
                    <h2 className="font-serif text-3xl text-primary max-w-2xl mx-auto">Not sure which fits?</h2>
                    <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
                        Many people arrive unsure which kind of counselling or psychotherapy is the right
                        starting point. A short conversation is usually the simplest way to find out.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                            Book a free chat <ArrowRight size={16} />
                        </Link>
                        <Link to="/contact" className="inline-flex items-center gap-2 border border-primary/30 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors">
                            How getting started works
                        </Link>
                    </div>
                    <p className="mt-6 text-xs text-muted-foreground">
                        See current <Link to="/fees" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">fees and practical information</Link>.
                    </p>
                </div>
            </section>
            <BookIntroBanner />
        </div>
    );
};

export default ServicesPage;
