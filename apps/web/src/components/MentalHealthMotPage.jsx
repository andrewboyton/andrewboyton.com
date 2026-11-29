import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import {
    AlertTriangle,
    ArrowRight,
    BatteryWarning,
    Brain,
    CalendarCheck,
    Compass,
    Gauge,
    HelpCircle,
    LifeBuoy,
    MapPin,
    MessageSquareWarning,
    Milestone,
    Search,
    ShieldAlert,
    Shuffle,
    Sparkles,
    Wrench,
} from 'lucide-react';
import { IMAGES } from '@/data';

const SITE_URL = 'https://andrewboyton.com';
const HERO_IMG = '/mental-health-mot-hero.webp';
const PHONE_TEL = '+447343055940';
const PHONE = '+44 7343 055940';
const ADDRESS_LINE = '19 Binswood Street, Leamington Spa, CV32 5RW';
const MAP_QUERY = '19 Binswood Street, Leamington Spa CV32 5RW';

// Price, questionnaire, bio and cancellation policy are left as clearly
// labelled placeholders for Andrew to confirm before publishing.
const PRICE_PLACEHOLDER = '£[PRICE — to be confirmed]';

const WARNING_LIGHTS = [
    {
        icon: AlertTriangle,
        q: 'Am I a wreck?',
        a: 'Probably not. Most people who wonder this are simply overdue a proper look under the bonnet. Two hours is plenty of time to find out what is actually going on.',
    },
    {
        icon: ShieldAlert,
        q: 'Am I a write-off?',
        a: 'Nobody is a write-off. That is not motivational flannel — it is the honest starting point. Whatever has happened, you are not beyond repair, and you do not have to figure it out alone.',
    },
    {
        icon: Gauge,
        q: 'I keep stalling',
        a: 'Stalling usually means something is asking for attention, not that the engine is finished. We can look at where you keep getting stuck and what might be getting in the way.',
    },
    {
        icon: Compass,
        q: 'Have I taken a wrong turn?',
        a: 'Maybe. Maybe not. A wrong turn is not the same as a write-off. We can trace the route back, see where things shifted, and work out whether to reverse, reroute or keep going.',
    },
    {
        icon: Milestone,
        q: 'Where did I go wrong?',
        a: 'It is rarely one moment. More often it is a series of small turns that made sense at the time. We can map them out together without the hindsight blame.',
    },
    {
        icon: Wrench,
        q: 'Should I scrap my marriage?',
        a: 'That is your decision to make, not mine, and I will not make it for you. What I can do is help you think it through clearly — about your partner, your marriage and what you actually want — so you reach your own answer with a steadier head.',
    },
    {
        icon: Brain,
        q: 'Do I need therapy?',
        a: 'We will explore that honestly together. Some people leave knowing they do; others realise they just needed a good check-up. Either way, the decision is yours, and there is no pressure either way.',
    },
    {
        icon: Search,
        q: 'Is my therapy working?',
        a: 'A second opinion on therapy you have had or are having. We can reflect on whether it is moving in the right direction for you — without disparaging your therapist or the work you have done.',
    },
    {
        icon: BatteryWarning,
        q: 'Am I stressed, or is this just life?',
        a: 'A fair question, and harder to answer alone than it sounds. We can tell apart the ordinary bumps in the road from something that needs a closer look.',
    },
    {
        icon: Compass,
        q: 'Am I lost?',
        a: 'Being lost is a feeling, not a verdict. Two hours gives us room to find a few landmarks and work out which direction is actually forward for you.',
    },
    {
        icon: HelpCircle,
        q: 'Do I have a problem?',
        a: 'Naming it is half the work. We can look at what is bothering you and decide together whether it is a problem to solve or simply a part of being human.',
    },
    {
        icon: Sparkles,
        q: 'Am I normal?',
        a: 'Almost certainly more normal than you fear. Plenty of people sit down wondering the same thing. You do not need to be unusual to deserve a couple of hours to think.',
    },
    {
        icon: MessageSquareWarning,
        q: 'That weird idea I\'ve never said out loud',
        a: 'Strange noises under the bonnet: odd thoughts, theories or ideas you want to talk through with someone who will not flinch. Bring them. Nothing here gets you towed away.',
    },
    {
        icon: Shuffle,
        q: 'Should I change lane and career?',
        a: 'It might be the right move, and it might be the wrong reason to move. We can look at what is driving the urge — is it the work itself, the people, the money, or something closer to home — so the decision, when it comes, is yours and not a reaction.',
    },
];

const DAY_STEPS = [
    {
        icon: CalendarCheck,
        title: 'Booking in',
        body: 'Get in touch through the contact page and we will find a time that works. You book the MOT, pick in person or online, and that is that.',
    },
    {
        icon: HelpCircle,
        title: 'Optional questionnaire',
        body: 'If you would like, you can fill in a short pre-session questionnaire so we can make the most of the time. [CONFIRM whether to include this.]',
    },
    {
        icon: Wrench,
        title: 'Under the bonnet',
        body: 'Your two hours. You set the agenda; I hold the space and ask the useful questions. There is a comfort break if you want one.',
    },
    {
        icon: Milestone,
        title: 'Back on the road',
        body: 'You leave with a clearer picture of where things stand and, if you want them, one or two next steps. No obligation to book anything further.',
    },
];

const FAQS = [
    {
        q: 'Is this counselling?',
        a: 'It is a single, extended counselling-informed session, not an ongoing course of therapy. Think of it as one thorough check rather than the beginning of a programme — though if you decide you would like ongoing counselling afterwards, we can talk about what that would look like.',
    },
    {
        q: 'Will you tell me if I need therapy?',
        a: 'We will explore it together, honestly. Some people leave knowing they would like to begin therapy; others realise the MOT was enough for now. The decision is always yours, and there is no pressure either way.',
    },
    {
        q: 'Will you tell me whether to leave my partner?',
        a: 'No. That is your decision, and I will not make it for you. What you can expect is a clearer view of your own thinking — about your partner, your marriage and what matters to you — so whatever you decide feels considered rather than reactive.',
    },
    {
        q: 'I\'m already in therapy. Can I still book?',
        a: 'Yes. Many people want space to reflect on how their therapy is going, or a second opinion on whether it is moving in the right direction. I will not undermine your current therapist or the work you are doing together.',
    },
    {
        q: 'How is this different from the free initial consultation?',
        a: 'The free initial consultation is a short chat to see whether we are a good fit and what kind of support might help. The MOT is the full two-hour session — a proper look under the bonnet, not just a glance at the dashboard.',
    },
    {
        q: 'Do I have to book more sessions afterwards?',
        a: 'No. The MOT is designed to stand on its own. If you decide you would like to continue, we can shape a plan together. If you do not, there is no obligation and no guilt.',
    },
    {
        q: 'Is it confidential?',
        a: 'What you share is held in confidence, within the usual professional limits. That means I would only consider breaking confidentiality in serious situations — for example, if I believed you or someone else, especially a child or vulnerable adult, was at serious risk of harm, or where the law requires it. Wherever it is safe and legal, I would talk to you first. You can read more in the privacy notice.',
    },
    {
        q: 'Cancellations and rescheduling?',
        a: '[INSERT CANCELLATION POLICY — to be confirmed. The full cancellation policy is on the fees and practical information page.]',
    },
    {
        q: 'Who is this not right for?',
        a: 'Anyone in crisis or at immediate risk. The MOT is a check-in, not emergency support. If that is where you are, please see the support note below — there are services that can help right now.',
    },
];

const MentalHealthMotPage = () => {
    return (
        <div className="pb-20 md:pb-0">
            <Seo
                title="Mental Health MOT | Leamington Spa | Andrew Boyton"
                description="A two-hour, no-pass-no-fail check-in with counsellor Andrew Boyton, in Leamington Spa or online. Take stock of your life, head or therapy."
                path="/mental-health-mot"
            />
            <Helmet>
                <title>Mental Health MOT | Leamington Spa | Andrew Boyton</title>
                <meta
                    name="description"
                    content="A two-hour, no-pass-no-fail check-in with counsellor Andrew Boyton, in Leamington Spa or online. Take stock of your life, head or therapy."
                />
                <meta
                    name="keywords"
                    content="mental health MOT, MOT check-in Leamington Spa, second opinion therapy, two-hour therapy session, online check-in UK"
                />
                <link rel="canonical" href={`${SITE_URL}/mental-health-mot`} />
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Service',
                    name: 'The Mental Health MOT',
                    serviceType: 'One-off counselling-informed check-in session',
                    description:
                        'A two-hour, no-pass-no-fail check-in for adults who want to take stock of their life, their head or their therapy, without committing to ongoing counselling. In person in Leamington Spa or online across the UK.',
                    provider: { '@type': 'Person', name: 'Andrew Boyton' },
                    areaServed: [
                        { '@type': 'City', name: 'Leamington Spa' },
                        { '@type': 'Country', name: 'United Kingdom' },
                    ],
                    url: `${SITE_URL}/mental-health-mot`,
                    duration: 'PT2H',
                })}</script>
            </Helmet>

            {/* Hero */}
            <section className="bg-secondary/50 border-b border-border/60">
                <div className="mx-auto max-w-[90rem] px-5 sm:px-8 pt-20 pb-16 grid gap-12 lg:grid-cols-2 items-center">
                    <div className="fade-up">
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
                            The Mental Health MOT · Leamington Spa
                        </p>
                        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-primary leading-[1.08] max-w-xl">
                            The Mental Health MOT: no pass, no fail, no one judging you.
                        </h1>
                        <p className="mt-5 text-lg text-foreground/75 max-w-md leading-relaxed">
                            Two hours to take stock of your life, your head or your therapy — in person in Leamington Spa or online anywhere in the UK.
                        </p>
                        <div className="mt-8 flex flex-col gap-4">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                                Book a free chat
                            </Link>
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
                            >
                                Ask a question <ArrowRight size={14} />
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-foreground/60 leading-relaxed max-w-md">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
                    </div>
                    <div className="overflow-hidden rounded-sm border border-border/70 shadow-sm">
                        <img
                            src={HERO_IMG}
                            width="1024"
                            height="1024"
                            alt="A calm counselling room prepared for a two-hour Mental Health MOT session"
                            className="w-full aspect-[16/10] object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                <div className="max-w-3xl">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Not broken down. Just a few lights on the dashboard.</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        You do not need to be in crisis to deserve two hours to think.
                    </h2>
                    <p className="mt-6 text-foreground/70 leading-relaxed">
                        People book a Mental Health MOT for all sorts of reasons: a check-up, a second opinion, or simply to finally say the thing that has been rattling around for months. It is a single, focused session — no ongoing commitment, no ten-step plan, no one telling you what is wrong with you.
                    </p>
                    <p className="mt-4 text-foreground/70 leading-relaxed">
                        There is no pass and no fail. Nobody is a write-off. You bring what is on your mind, and we spend two hours making sense of it together.
                    </p>
                </div>
            </section>

            {/* The offer */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16 grid gap-8 md:grid-cols-3">
                    <div>
                        <p className="text-[11px] uppercase tracking-widest text-accent mb-2">The session</p>
                        <p className="font-serif text-xl">The Mental Health MOT</p>
                        <p className="mt-2 text-sm text-primary-foreground/65 leading-relaxed">One session, two hours, with a comfort break if you want one.</p>
                    </div>
                    <div>
                        <p className="text-[11px] uppercase tracking-widest text-accent mb-2">Where</p>
                        <p className="font-serif text-xl">Leamington Spa or online</p>
                        <p className="mt-2 text-sm text-primary-foreground/65 leading-relaxed">In person at 19 Binswood Street, or online anywhere in the UK.</p>
                    </div>
                    <div>
                        <p className="text-[11px] uppercase tracking-widest text-accent mb-2">Price</p>
                        <p className="font-serif text-xl">{PRICE_PLACEHOLDER}</p>
                        <p className="mt-2 text-sm text-primary-foreground/65 leading-relaxed">No obligation to book anything further afterwards.</p>
                    </div>
                </div>
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 pb-16">
                    <p className="text-sm text-primary-foreground/60 max-w-2xl">
                        Optional: a short pre-session questionnaire so we can make the most of the time. [CONFIRM whether to include.]
                    </p>
                </div>
            </section>

            {/* Dashboard warning lights */}
            <section className="mx-auto max-w-[90rem] px-5 sm:px-8 py-20">
                <div className="max-w-2xl mb-12">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Dashboard warning lights</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        What we can look at under the bonnet
                    </h2>
                    <p className="mt-5 text-foreground/70 leading-relaxed">
                        A few of the questions people bring to the MOT. Yours might be one of these, or something else entirely. The replies below are honest, never a diagnosis, and never a promise of an answer.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {WARNING_LIGHTS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.q}
                                className="border border-border/70 bg-card p-6 flex flex-col gap-4 min-h-[11rem]"
                            >
                                <div className="flex items-center gap-3">
                                    <Icon size={20} className="text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                    <h3 className="font-serif text-lg text-primary leading-snug">{item.q}</h3>
                                </div>
                                <p className="text-sm text-foreground/70 leading-relaxed">{item.a}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Why two hours */}
            <section className="bg-secondary/50 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 lg:grid-cols-2 items-start">
                    <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Why two hours?</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                            Enough time to go beyond the first answer
                        </h2>
                    </div>
                    <div className="space-y-5 text-foreground/70 leading-relaxed">
                        <p>
                            Two hours is long enough to cover past therapy, the present and what might come next — without watching the clock. The first answer is rarely the whole story, and a longer session gives us room to get past it.
                        </p>
                        <p>
                            It also means you do not have to pack everything into sixty minutes and then spend a week wondering what you meant to say. You can slow down, go sideways, come back to something, and still leave with a clearer picture.</p>
                    </div>
                </div>
            </section>

            {/* What happens on the day */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">What happens on the day</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight max-w-2xl">
                    From booking in to back on the road
                </h2>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {DAY_STEPS.map((step, i) => {
                        const Icon = step.icon;
                        return (
                            <div key={step.title} className="border-t border-border/70 pt-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="font-serif text-accent text-lg">{String(i + 1).padStart(2, '0')}</span>
                                    <Icon size={18} className="text-accent" strokeWidth={1.5} aria-hidden="true" />
                                </div>
                                <h3 className="font-serif text-xl text-primary">{step.title}</h3>
                                <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{step.body}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* MOT vs ongoing counselling */}
            <section className="bg-secondary/50 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 lg:grid-cols-2 items-start">
                    <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">MOT vs ongoing counselling</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                            A one-off look, or regular work over time
                        </h2>
                        <p className="mt-5 text-foreground/70 leading-relaxed max-w-md">
                            The MOT is a single, two-hour look at everything that is on your mind. Counselling is regular, ongoing work that builds week by week. One is a check-up; the other is the journey. Some people want the first, some want the second, and plenty start with the MOT and decide later.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link to="/services" className="inline-flex items-center gap-2 border border-primary/25 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary hover:border-accent hover:text-accent transition-colors">
                                Counselling <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                    <div className="grid gap-4">
                        <div className="border border-border/70 bg-card p-7">
                            <p className="font-serif text-xl text-primary">The Mental Health MOT</p>
                            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">One session, two hours. A broad look at where things stand, a second opinion, or space to say the unsaid. No ongoing commitment.</p>
                        </div>
                        <div className="border border-border/70 bg-card p-7">
                            <p className="font-serif text-xl text-primary">Ongoing counselling</p>
                            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">Regular sessions over time, working deeper into patterns, relationships and the things that keep returning. The journey, not the check-up.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Andrew */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 grid gap-12 md:grid-cols-12 items-start">
                <div className="md:col-span-5">
                    <div className="overflow-hidden rounded-sm border border-border/70">
                        <img
                            src={IMAGES.portrait}
                            width="1200"
                            height="1200"
                            alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors"
                            className="w-full aspect-[4/5] object-cover"
                        />
                    </div>
                </div>
                <div className="md:col-span-7 md:pl-4 lg:pl-10">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">About Andrew</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        Your MOT is with Andrew Boyton
                    </h2>
                    <div className="mt-6 space-y-4 text-foreground/70 leading-relaxed max-w-xl">
                        <p>
                            [INSERT 2–3 SENTENCES OF GENUINE BACKGROUND AND APPROACH — to be confirmed. Andrew is a counsellor and psychotherapist based in Leamington Spa, working with individuals, couples and leaders.]
                        </p>
                    </div>
                    <p className="mt-6 text-sm text-foreground/80">
                        <strong>Individual Member of the BACP.</strong>
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link to="/about" className="inline-flex items-center gap-2 text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">
                            More about Andrew <ArrowRight size={14} />
                        </Link>
                        <Link to="/approach" className="inline-flex items-center gap-2 text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">
                            Andrew&apos;s approach <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Where */}
            <section className="bg-secondary/50 border-y border-border/60">
                <div className="mx-auto max-w-[90rem] px-5 sm:px-8 py-20 grid gap-12 lg:grid-cols-2 items-start">
                    <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Where</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">19 Binswood Street, Leamington Spa</h2>
                        <div className="mt-6 flex items-start gap-3 text-foreground/75">
                            <MapPin size={18} className="mt-1 shrink-0 text-accent" />
                            <div>
                                <p className="font-medium text-primary">Andrew Boyton</p>
                                <p className="leading-relaxed">{ADDRESS_LINE}</p>
                            </div>
                        </div>
                        <p className="mt-5 text-foreground/70 leading-relaxed max-w-md">
                            Prefer to meet from home? Online sessions are available across the UK — same two hours, same conversation, wherever you feel most at ease.
                        </p>
                        <Link to="/online-therapy" className="mt-6 inline-flex items-center gap-2 text-sm text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">
                            Online sessions <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="overflow-hidden border border-border/70 rounded-sm min-h-[320px]">
                        <iframe
                            title="Map of 19 Binswood Street, Leamington Spa"
                            src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
                            width="100%"
                            height="100%"
                            style={{ minHeight: 360, border: 0 }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <p className="text-xs uppercase tracking-[0.28em] text-accent mb-4">Questions</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                            MOT FAQs
                        </h2>
                        <p className="mt-4 text-foreground/70 leading-relaxed max-w-sm">
                            Still unsure? Reach out and we can talk it through before you book.
                        </p>
                        <a
                            href={`mailto:enquiries@andrewboyton.com`}
                            className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:underline"
                        >
                            enquiries@andrewboyton.com <ArrowRight size={14} />
                        </a>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-border/70 border-y border-border/70">
                        {FAQS.map((item) => (
                            <div key={item.q} className="py-6">
                                <h3 className="font-serif text-lg text-primary">{item.q}</h3>
                                <p className="mt-2 text-foreground/70 leading-relaxed max-w-2xl text-sm">
                                    {item.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20 text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">Ready when you are</p>
                    <h2 className="font-serif text-3xl sm:text-4xl max-w-2xl mx-auto leading-tight">
                        Book a free chat.
                    </h2>
                    <p className="mt-5 text-primary-foreground/70 max-w-xl mx-auto leading-relaxed">
                        Two hours, no pass, no fail. If you would rather start with a shorter chat first, the free initial consultation is always there too.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
                        >
                            Book a free chat <ArrowRight size={16} />
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:border-accent hover:text-accent transition-colors"
                        >
                            Ask a question
                        </Link>
                    </div>
                    <p className="mt-6 text-xs text-primary-foreground/50">
                        See current <Link to="/fees" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">fees and practical information</Link>.
                    </p>
                </div>
            </section>

            {/* Support note — serious, no humour, no car language */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-14">
                    <div className="flex items-start gap-4 border-l-2 border-destructive/60 pl-5">
                        <LifeBuoy size={20} className="text-destructive mt-1 shrink-0" aria-hidden="true" />
                        <div>
                            <p className="text-[11px] uppercase tracking-widest text-destructive mb-2">If you are in crisis</p>
                            <p className="text-foreground/80 leading-relaxed">
                                If you are in crisis or at risk, this service isn&apos;t the right place to start. Call 999 or go to A&amp;E in an emergency, call NHS 111, or contact Samaritans on 116 123 (free, 24/7).
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sticky mobile book button */}
            <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-primary border-t border-white/10 px-5 py-3">
                <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
                >
                    Book a free chat <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    );
};

export default MentalHealthMotPage;
