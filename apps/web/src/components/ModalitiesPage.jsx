import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, Check } from 'lucide-react';
import { MODALITIES } from '@/data';

const ModalitiesPage = () => {
    return (
        <div>
            <Seo title="Types of Therapy Explained | Andrew Boyton" description="A clear guide to the therapy approaches Andrew Boyton draws on in Leamington Spa and online: existential, psychodynamic, CBT, gestalt, somatic and more." path="/modalities" />
            <Helmet>
                <title>Types of Therapy Explained | Andrew Boyton</title>
                <meta name="description" content="A clear guide to the therapy approaches Andrew Boyton draws on in Leamington Spa and online: existential, psychodynamic, CBT, gestalt, somatic and more." />
                <meta name="keywords" content="therapy modalities Leamington Spa, existential therapy, psychodynamic therapy, integrative therapy, humanistic therapy, CBT Leamington Spa, gestalt therapy, somatic experiencing, transactional analysis" />
            </Helmet>

            {/* Intro */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 pt-24 pb-12">
                <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">A guide to the approaches I use</p>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary max-w-3xl leading-[1.08]">
                    Types of therapy, explained in plain English
                </h1>
                <p className="mt-5 text-foreground/70 max-w-2xl leading-relaxed">
                    If you don't know your CBT from your TA, you're in the right place. Here you'll find clear
                    explanations of the approaches I draw on and how each one can help. No jargon, no unexplained
                    acronyms, just useful information written in everyday language.
                </p>
                <p className="mt-4 text-foreground/70 max-w-2xl leading-relaxed">
                    Take a look, see what feels familiar or interesting, and remember that most people start therapy
                    without knowing which approach will suit them. That's completely fine. Part of the work is finding
                    what fits, and we can do that together.
                </p>
            </section>

            {/* Quick jump */}
            <section className="border-y border-border/60 bg-secondary/40">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-8">
                    <p className="text-[10px] uppercase tracking-widest text-foreground/50 mb-4">Looking for something in particular?</p>
                    <div className="flex flex-wrap gap-2.5">
                        {MODALITIES.map((m) => (
                            <a key={m.slug} href={`#${m.slug}`}
                                className="rounded-none border border-border bg-card px-4 py-2 text-[13px] text-foreground/75 hover:border-accent hover:text-accent transition-colors">
                                {m.title}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Modality sections */}
            {MODALITIES.map((m, i) => (
                <section key={m.slug} id={m.slug}
                    className={`scroll-mt-24 ${i % 2 === 1 ? 'bg-secondary/40 border-y border-border/60' : ''}`}>
                    <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16 sm:py-20 grid gap-10 md:grid-cols-12">
                        <div className="md:col-span-7">
                            <p className="text-xs uppercase tracking-widest text-accent mb-3">
                                {String(i + 1).padStart(2, '0')} / {String(MODALITIES.length).padStart(2, '0')}
                            </p>
                            <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">{m.title}</h2>
                            <p className="mt-3 text-lg text-foreground/80 font-serif italic">{m.subtitle}</p>
                            <p className="mt-5 text-foreground/70 leading-relaxed">{m.description}</p>
                        </div>
                        <div className="md:col-span-5 md:pl-6 lg:pl-10">
                            <div className="rounded-sm border-l-2 border-accent bg-card p-6">
                                <p className="text-[10px] uppercase tracking-widest text-accent mb-4">Might suit you if</p>
                                <ul className="space-y-3.5">
                                    {m.suits.map((s, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                                            <span className="font-serif text-accent text-base leading-none mt-0.5 shrink-0">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                            <span className="leading-relaxed">{s}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* Closing CTA */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">Not sure which approach fits?</p>
                    <h2 className="font-serif text-3xl sm:text-4xl max-w-2xl mx-auto leading-tight">
                        You don't have to choose before we begin.
                    </h2>
                    <p className="mt-5 text-primary-foreground/70 max-w-xl mx-auto leading-relaxed">
                        Most people start without knowing which approach will suit them. We can explore that together,
                        at a pace that feels right. Reach out when you're ready.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link to="/contact"
                            className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                            Book a free chat <ArrowRight size={16} />
                        </Link>
                        <a href="mailto:enquiries@andrewboyton.com"
                            className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:border-accent hover:text-accent transition-colors">
                            Email Andrew
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ModalitiesPage;
