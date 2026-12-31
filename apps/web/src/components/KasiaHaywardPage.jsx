import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Img from '@/components/Img';

const HERO = '/kasia-hayward-intimacy-coach-associate-hero.webp';

// Built from Kasia's own bio (31 Dec 2026), made plainer at Andrew's request.
// Facts must stay as she gave them; change only with her agreement.
const FOCUS = [
    'Getting a clear picture of where you are now: your own wellbeing baseline',
    'Growing your self-awareness and confidence',
    'Understanding yourself, and the people you are close to, a little better',
    'Building connections that feel healthy and fulfilling',
];


const Section = ({ id, label, title, children, tinted = false }) => (
    <section aria-labelledby={id} className={`border-t border-border/70 ${tinted ? 'bg-secondary/30' : ''}`}>
        <div className="mx-auto grid max-w-[80rem] gap-8 px-6 py-16 sm:px-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
            <div>
                <p className="text-[11px] uppercase tracking-[0.30em] text-accent-text">{label}</p>
                <h2 id={id} className="mt-3 font-serif text-3xl leading-tight text-primary sm:text-4xl">{title}</h2>
            </div>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/80">{children}</div>
        </div>
    </section>
);

const Numbered = ({ items }) => (
    <ol className="space-y-4">
        {items.map((item, i) => (
            <li key={item} className="flex gap-5 border-t border-border/70 pt-4">
                <span aria-hidden="true" className="font-serif text-2xl leading-none text-accent-text">{String(i + 1).padStart(2, '0')}</span>
                <span>{item}</span>
            </li>
        ))}
    </ol>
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
                        <span>Independent associate</span>
                    </nav>
                    <h1 className="font-serif text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">Kasia Hayward</h1>
                    <p className="mt-4 text-lg text-white/85 sm:text-xl">Intimacy coach, working online</p>
                </div>
            </div>
        </section>

        {/* Standfirst */}
        <section className="mx-auto max-w-[80rem] px-6 py-16 sm:px-10">
            <p className="max-w-3xl font-serif text-2xl leading-snug text-primary sm:text-3xl">
                Kasia offers private intimacy coaching online, for individuals and couples. She runs her own
                independent practice, and I&rsquo;m glad to work alongside her.
            </p>
            <div className="my-8 h-px w-12 bg-accent" />
            <p className="max-w-2xl text-foreground/75">
                Intimacy is hard to talk about. Kasia gives you somewhere private to do it, at your own pace, with
                someone who won&rsquo;t judge you.
            </p>
        </section>

        <Section id="practice" label="Her practice" title="What working with Kasia is like">
            <p>
                Sessions are online, discreet and confidential. You can speak openly, say what&rsquo;s been
                frustrating or hard to put into words, and come away a bit clearer.
            </p>
            <p>What you might work on together:</p>
            <Numbered items={FOCUS} />
            <p>
                Kasia sees intimacy as part of your whole life. It&rsquo;s tied up with your health, your mindset, the
                way you live, the demands of work and the changes life brings.
            </p>
        </Section>

        <Section id="who" label="Who it's for" title="Individuals and couples">
            <p>
                You can come on your own or as a couple. Kasia works with adults aged 18 and over, with no upper age
                limit, of any gender identity, sexual orientation and background.
            </p>
            <p>Her practice rests on four things: trust, discretion, confidentiality and mutual respect.</p>
        </Section>

        <Section id="independent" label="Independent" title="Her own practice, not mine" tinted>
            <p>
                Kasia is not part of my practice. She runs her own business and is responsible for her own work,
                fees, insurance, records and professional standards.
            </p>
            <p>
                If you work with Kasia, your agreement is with her, not with me. I don&rsquo;t share anything about you
                with her unless you&rsquo;ve asked me to.
            </p>
            <p>
                Coaching and therapy can work well side by side, but they aren&rsquo;t the same. If you&rsquo;re not
                sure which would suit you, ask me. We can talk it through in a free initial conversation.
            </p>
        </Section>

        <Section id="about" label="About" title="About Kasia">
            <figure className="mb-4">
                {/* eslint-disable-next-line react/no-unknown-property */}
                <Img
                    src="/kasia-hayward-intimacy-coach-associate-seated.webp"
                    width="900"
                    height="1206"
                    alt="Kasia Hayward sitting in an armchair, smiling, in black and white"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full max-w-md object-cover"
                />
            </figure>
            <p>
                Kasia has spent twenty years working with people, consulting across industries, cultures and
                generations. Human behaviour and building relationships have always been at the centre of her work.
            </p>
            <p>
                She was married for twenty happy years before losing her husband. So alongside her professional
                insight, she brings a personal understanding of how intimacy and relationships change, including in
                a world that is more and more digital.
            </p>
        </Section>

        <Section id="contact" label="Getting in touch" title="Speaking with Kasia">
            <p>
                If you&rsquo;d like to talk to Kasia, get in touch with me and I&rsquo;ll pass on an introduction.
            </p>
            <div className="flex flex-wrap items-center gap-6">
                <Link to="/contact" className="site-btn bg-primary text-primary-foreground transition-colors hover:bg-primary/90">
                    Ask for an introduction <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/associates" className="inline-flex items-center gap-2 text-primary underline underline-offset-4 hover:text-accent-text">
                    All associates
                </Link>
            </div>
        </Section>
    </div>
);

export default KasiaHaywardPage;
