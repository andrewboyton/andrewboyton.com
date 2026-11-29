import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, Shield, MessageSquare, Leaf, Users } from 'lucide-react';

const PILLARS = [
    { icon: Shield, title: 'Safe & Confidential', desc: 'A trusted space where you can be yourself, without judgement or fear.' },
    { icon: MessageSquare, title: 'Collaborative', desc: 'We work together at your pace, on what matters most to you.' },
    { icon: Leaf, title: 'Insight Led', desc: 'Understanding creates choice. Choice creates change.' },
    { icon: Users, title: 'Meaningful Change', desc: 'Real change that fits your life and your values, not a one-size answer.' },
];

const FOUNDATIONS = [
    {
        title: 'Integrative',
        body: 'I do not believe one approach fits every person. My work is integrative, drawing from several therapeutic traditions so that what we do together is shaped around you, not the other way around.',
    },
    {
        title: 'Psychodynamic',
        body: 'We look at how your past experiences, attachments and relationships shape the way you feel and respond now. Awareness of those patterns is where lasting change begins.',
    },
    {
        title: 'Humanistic',
        body: 'I start from the belief that you already have much of what you need to grow. The relationship between us is central: warm, honest and built on genuine regard for who you are.',
    },
    {
        title: 'Relational',
        body: 'Relationships shape everything: the one we have with ourselves, with the people closest to us, and with the wider world. Much of my work focuses there, because that is where both our wounds and our growth live.',
    },
];

const ApproachPage = () => {
    return (
        <div>
            <Seo
                title="My Therapeutic Approach | Andrew Boyton"
                description="Andrew Boyton's therapeutic approach: integrative, psychodynamic, relational work, grounded in the R-Model framework. Therapy in Leamington Spa and online."
                path="/approach"
            />
            <Helmet>
                <title>My Therapeutic Approach | Andrew Boyton</title>
                <meta name="description" content="Andrew Boyton's therapeutic approach: integrative, psychodynamic, relational work, grounded in the R-Model framework. Therapy in Leamington Spa and online." />
                <meta name="keywords" content="counselling approach Leamington Spa, integrative therapy, psychodynamic, humanistic, relational therapy, R-Model" />
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'WebPage',
                    name: 'My Approach',
                    description: "Andrew Boyton's integrative, psychodynamic, humanistic and relational therapeutic approach, grounded in the R-Model framework.",
                    url: 'https://andrewboyton.com/approach',
                    inLanguage: 'en-GB',
                    isPartOf: { '@type': 'WebSite', name: 'Andrew Boyton Counselling & Psychotherapy', url: 'https://andrewboyton.com' },
                    about: {
                        '@type': 'Thing',
                        name: 'Therapeutic approach',
                        description: 'Integrative, psychodynamic, humanistic and relational counselling grounded in the R-Model framework.'
                    }
                })}</script>
            </Helmet>

            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">How I work</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        My approach to counselling and psychotherapy
                    </h1>
                    <h2 className="font-serif text-xl sm:text-2xl text-primary-foreground/70 leading-snug mt-4 max-w-3xl">
                        Understanding first. Change follows.
                    </h2>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/70 leading-relaxed max-w-xl">
                        My counselling is integrative, drawing from psychodynamic, humanistic and relational
                        approaches. I also use the R-Model framework to understand how trust, safety and connection
                        shape our experiences and relationships.
                    </p>
                </div>
            </section>

            {/* Foundations */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                    <div className="mb-14 max-w-2xl">
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-4">The foundations</h2>
                        <p className="text-foreground/65 leading-relaxed">
                            Four threads run through everything I do. They are not a fixed method, but the lens I work
                            from, adapted to whatever you bring.
                        </p>
                    </div>
                    <div className="grid gap-px bg-border/60 sm:grid-cols-2 border border-border/60">
                        {FOUNDATIONS.map((f) => (
                            <div key={f.title} className="bg-card p-8 sm:p-10">
                                <h3 className="font-serif text-2xl text-primary mb-3">{f.title}</h3>
                                <p className="text-sm text-foreground/70 leading-relaxed">{f.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* R-Model */}
            <section className="bg-secondary border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-24 grid gap-12 md:grid-cols-2 items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">The R-Model framework</p>
                        <h2 className="font-serif text-4xl text-primary leading-[1.1]">Trust, safety and connection.</h2>
                        <p className="mt-6 text-foreground/65 leading-relaxed">
                            Alongside the therapeutic traditions above, I work with the R-Model framework. It offers a
                            way of understanding how trust, safety and connection shape our experiences and our
                            relationships, with ourselves and with others.
                        </p>
                        <p className="mt-4 text-foreground/65 leading-relaxed">
                            When those foundations are damaged, by trauma, by difficult relationships, by the ordinary
                            hardships of life, much of what we struggle with follows. When they are repaired, change
                            becomes possible.
                        </p>
                    </div>
                    <div className="border border-border/70 bg-card p-8 sm:p-10">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-5">What the R-Model helps us understand</p>
                        <ul className="space-y-4">
                            {[
                                'How early relationships shape the trust we can offer and receive.',
                                'Why safety, not insight alone, makes change possible.',
                                'How connection is built, broken and repaired.',
                                'Where our patterns with others come from, and how they shift.',
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                                    <span className="font-serif text-accent text-base leading-none mt-0.5 shrink-0">R</span>
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Pillars */}
            <section className="bg-primary">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                    <div className="mb-14 max-w-2xl">
                        <h2 className="font-serif text-4xl text-primary-foreground leading-tight">What you can expect</h2>
                        <div className="w-10 h-px bg-accent my-6" />
                        <p className="text-primary-foreground/60 leading-relaxed text-sm">
                            Whatever approach we use, these four qualities hold steady throughout our work together.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
                        {PILLARS.map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="text-center">
                                <div className="mx-auto mb-5 w-16 h-16 border border-accent/60 flex items-center justify-center">
                                    <Icon size={28} strokeWidth={1} className="text-accent" />
                                </div>
                                <h3 className="font-serif text-lg text-primary-foreground mb-2">{title}</h3>
                                <p className="text-xs text-primary-foreground/55 leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Link to modalities */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-10 md:grid-cols-2 items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">Want the detail?</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-[1.1]">
                            The therapy approaches, in plain English.
                        </h2>
                        <p className="mt-5 text-foreground/65 leading-relaxed max-w-md">
                            If you would like to understand the specific approaches I draw on, from existential to CBT,
                            gestalt and somatic work, the modalities page explains each one without the jargon.
                        </p>
                        <Link to="/modalities" className="mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:bg-primary/85 transition-colors font-medium">
                            Explore the Modalities <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className="border-l-2 border-accent bg-card p-8 sm:p-10">
                        <p className="font-serif text-2xl italic text-primary/80 leading-snug">
                            "Healing isn't usually about becoming someone new. More often, it's about finding your way
                            back to yourself."
                        </p>
                        <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Andrew Boyton</p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-secondary border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-16 text-center">
                    <h2 className="font-serif text-3xl text-primary">Curious whether this way of working fits?</h2>
                    <p className="mt-4 text-foreground/65 max-w-lg mx-auto leading-relaxed">
                        A first conversation is free and confidential: a chance to see whether we are the right fit.
                    </p>
                    <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium">
                        Book a free chat <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default ApproachPage;
