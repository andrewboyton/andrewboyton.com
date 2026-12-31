import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Img from '@/components/Img';

const HERO = '/kasia-hayward-intimacy-coach-associate-hero.webp';

// Kasia's own words, as she supplied them (31 Dec 2026). Change only with her agreement.
const FOCUS = [
    'Establishing a personal wellbeing baseline',
    'Enhancing self-awareness and confidence',
    'Developing a deeper understanding of themselves and others',
    'Cultivating and nurturing healthy, fulfilling connections',
];

const Rule = () => <div className="my-8 h-px w-12 bg-accent" />;

const Section = ({ id, label, title, children }) => (
    <section aria-labelledby={id} className="border-t border-border/70">
        <div className="mx-auto grid max-w-[80rem] gap-8 px-6 py-16 sm:px-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
            <div>
                <p className="text-[11px] uppercase tracking-[0.30em] text-accent-text">{label}</p>
                <h2 id={id} className="mt-3 font-serif text-3xl leading-tight text-primary sm:text-4xl">{title}</h2>
            </div>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/80">{children}</div>
        </div>
    </section>
);

/** /associates/kasia-hayward: profile of an independent associate. */
const KasiaHaywardPage = () => (
    <div className="bg-white">
        {/* Hero: photo with the headline over a dark shade on the left */}
        <section className="relative bg-primary text-primary-foreground">
            {/* eslint-disable-next-line react/no-unknown-property */}
            <Img
                src={HERO}
                width="1600"
                height="800"
                alt="Kasia Hayward speaking into a microphone on a panel, in black and white"
                fetchPriority="high"
                className="h-[26rem] w-full object-cover object-[70%_center] sm:h-[32rem] lg:h-[36rem]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-end">
                <div className="mx-auto w-full max-w-[80rem] px-6 pb-12 sm:px-10 sm:pb-16">
                    <nav aria-label="Breadcrumb" className="mb-6 text-[11px] uppercase tracking-[0.30em] text-white/80">
                        <Link to="/associates" className="text-white/80 no-underline hover:text-white">Associates</Link>
                        <span aria-hidden="true"> · </span>
                        <span>Online</span>
                    </nav>
                    <h1 className="font-serif text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">Kasia Hayward</h1>
                    <p className="mt-4 text-lg text-white/85 sm:text-xl">Intimacy coach</p>
                </div>
            </div>
        </section>

        {/* Standfirst */}
        <section className="mx-auto max-w-[80rem] px-6 py-16 sm:px-10">
            <p className="max-w-3xl font-serif text-2xl leading-snug text-primary sm:text-3xl">
                Kasia has spent two decades in the business of people, consulting across industries, cultures and
                generations, with human behaviour and relationship-building at the heart of her career.
            </p>
            <Rule />
            <p className="max-w-2xl text-sm leading-relaxed text-foreground/70">
                Kasia is an independent associate. She runs her own private coaching practice and is not part of my
                counselling and psychotherapy practice.
            </p>
        </section>

        <Section id="about" label="About" title="About Kasia">
            <p>
                Having experienced a happy and fulfilling 20-year relationship before losing her husband, Kasia brings
                both professional insight and personal perspective to the evolving complexities of intimacy and
                relationships in an increasingly digital world.
            </p>
            <p>
                She believes intimacy and relationships are fundamental to our wellbeing, closely interconnected with
                our physical health, mindset, lifestyle, professional demands and changing life circumstances.
            </p>
        </Section>

        <Section id="practice" label="Her practice" title="Private online coaching">
            <p>
                Her private online coaching practice offers a discreet, confidential space where clients can speak
                openly, express their feelings and frustrations, and gain clarity without fear of judgement.
            </p>
            <p>The focus is on:</p>
            <ol className="space-y-4">
                {FOCUS.map((item, i) => (
                    <li key={item} className="flex gap-5 border-t border-border/70 pt-4">
                        <span aria-hidden="true" className="font-serif text-2xl leading-none text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ol>
        </Section>

        <Section id="who" label="Who she works with" title="Individuals and couples">
            <p>
                Kasia welcomes individuals and couples of all gender identities, sexual orientations and backgrounds,
                aged 18 and above, with no upper age limit.
            </p>
            <p>Her practice is founded on trust, discretion, confidentiality and mutual respect.</p>
        </Section>

        <Section id="coaching-or-therapy" label="A note from Andrew" title="Coaching or therapy?">
            <p>
                Coaching and therapy can sit well side by side, but they aren&rsquo;t the same thing. Coaching tends to
                look forward, at what you want and how to get there. Therapy makes room for what&rsquo;s underneath,
                including the past, and for things like anxiety, trauma or grief.
            </p>
            <p>
                If you&rsquo;re not sure which would suit you, ask. We can talk it through in a free initial
                conversation.
            </p>
        </Section>

        <Section id="contact" label="Getting in touch" title="Arranging an introduction">
            <p>If you&rsquo;d like to speak with Kasia, get in touch and I&rsquo;ll pass on an introduction.</p>
            <div>
                <Link to="/contact" className="site-btn bg-primary text-primary-foreground transition-colors hover:bg-primary/90">
                    Get in touch <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </Section>

        {/* Independence */}
        <section aria-labelledby="independent" className="border-t border-border/70 bg-secondary/30">
            <div className="mx-auto max-w-[80rem] px-6 py-14 sm:px-10">
                <h2 id="independent" className="font-serif text-3xl text-primary">An independent practitioner</h2>
                <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-foreground/80">
                    <p>
                        Kasia is not part of my practice. She runs her own business and is responsible for her own
                        work, fees, insurance, records and professional standards.
                    </p>
                    <p>
                        If you work with Kasia, your agreement is with her, not with me. I don&rsquo;t share anything
                        about you with her unless you&rsquo;ve asked me to.
                    </p>
                </div>
                <Link to="/associates" className="mt-8 inline-flex items-center gap-2 font-serif text-2xl text-primary no-underline hover:text-accent-text">
                    All associates <ArrowRight size={18} aria-hidden="true" className="text-accent" />
                </Link>
            </div>
        </section>
    </div>
);

export default KasiaHaywardPage;
