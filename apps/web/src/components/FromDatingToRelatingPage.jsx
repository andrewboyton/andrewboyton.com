import React, { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import {
    ArrowRight,
    CheckCircle2,
    Loader2,
    Send,
    AlertCircle,
    Heart,
    Compass,
    Sparkles,
    ShieldCheck,
    Users,
    Mail,
    Phone,
    Lock,
} from 'lucide-react';
import pocketbaseClient from '@/lib/pocketbase-client';
import { trackLead } from '@/lib/trackLead';
import { IMAGES } from '@/data';

const PILLARS = [
    {
        icon: Compass,
        title: 'Relationship readiness',
        body: 'Understand the patterns that have shaped your relationships so far, and what you want the next chapter to feel like.',
    },
    {
        icon: Heart,
        title: 'Emotional resilience',
        body: 'Build the steadiness to stay present with difficult feelings, your own and another person\u2019s, without retreating or overreaching.',
    },
    {
        icon: Sparkles,
        title: 'Self-awareness',
        body: 'Notice the stories you carry about worth, belonging and intimacy, and begin to loosen the ones that no longer fit.',
    },
    {
        icon: Users,
        title: 'Relational intelligence',
        body: 'Practical skills for honest conversation, repair after rupture, and staying connected without losing yourself.',
    },
];

const MODULES = [
    {
        n: '01',
        title: 'Where you are now',
        body: 'A clear-eyed look at your relational history, the chapters that shaped you, and what feels unfinished.',
    },
    {
        n: '02',
        title: 'What you carry',
        body: 'The beliefs about love, worth and safety you inherited, and how they show up in the present moment.',
    },
    {
        n: '03',
        title: 'What you want',
        body: 'Defining the kind of relating you are reaching for, in your own words, not anyone else\u2019s template.',
    },
    {
        n: '04',
        title: 'How you get there',
        body: 'Concrete practices for connection, boundaries and repair you can take into real conversations.',
    },
];

const FAQS = [
    {
        q: 'Who is the From Dating to Relating masterclass for?',
        a: 'It is designed for adults in their 40s and 50s who are single again, between relationships, or simply ready to approach connection differently. You do not need to be dating, or to want to be, to take part.',
    },
    {
        q: 'Do I need to be in therapy already?',
        a: 'No. The masterclass stands alone. If you are also in therapy, the work can complement it, but it is not a substitute for individual or couples therapy.',
    },
    {
        q: 'Is it in person or online?',
        a: 'Both options are planned. When you register your interest you can tell us which format suits you, and we will share dates and details as soon as they are confirmed.',
    },
    {
        q: 'How much does it cost?',
        a: 'Pricing and dates are being finalised. Registering your interest carries no obligation; you will receive the details first and can decide then.',
    },
    {
        q: 'Is what I share confidential?',
        a: 'Yes. Your registration is stored securely and read only by Andrew. Nothing you write here is shared with third parties.',
    },
];

const AGE_RANGES = [
    { value: '', label: 'Prefer not to say' },
    { value: '40-44', label: '40 to 44' },
    { value: '45-49', label: '45 to 49' },
    { value: '50-54', label: '50 to 54' },
    { value: '55-59', label: '55 to 59' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

const FORMATS = [
    { value: '', label: 'No preference' },
    { value: 'either', label: 'Either' },
    { value: 'in-person', label: 'In person (Leamington Spa)' },
    { value: 'online', label: 'Online' },
];

const initialForm = {
    first_name: '',
    email: '',
    age_range: '',
    preferred_format: '',
    question: '',
    marketing_consent: false,
    website: '', // honeypot
};

const FromDatingToRelatingPage = () => {
    const [form, setForm] = useState(initialForm);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
        if (fieldErrors[name]) {
            setFieldErrors((fe) => {
                const next = { ...fe };
                delete next[name];
                return next;
            });
        }
    };

    const validate = () => {
        const errors = {};
        if (!form.first_name.trim()) errors.first_name = 'Please enter your first name.';
        if (!form.email.trim()) {
            errors.email = 'Please enter your email address.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            errors.email = 'Please enter a valid email address.';
        }
        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status === 'loading') return;

        // Honeypot: a real visitor leaves the hidden website field empty.
        if (form.website) {
            setStatus('done');
            return;
        }

        const errors = validate();
        if (Object.keys(errors).length) {
            setFieldErrors(errors);
            return;
        }

        setStatus('loading');
        setError('');
        setFieldErrors({});
        try {
            await pocketbaseClient.collection('masterclass_interest').create({
                first_name: form.first_name.trim(),
                email: form.email.trim(),
                age_range: form.age_range || undefined,
                preferred_format: form.preferred_format || undefined,
                question: form.question.trim() || undefined,
                marketing_consent: !!form.marketing_consent,
                website: '',
            });
            setStatus('done');
            trackLead('Masterclass interest registration');
        } catch {
            setError('Something went wrong registering your interest. Please try again, or call +44 7343 055940.');
            setStatus('idle');
        }
    };

    return (
        <div>
            <Seo
                title="From Dating to Relating | Andrew Boyton"
                description="A relationship readiness masterclass for adults in their 40s and 50s. Build emotional resilience, self-awareness and relational intelligence. Leamington Spa and online."
                path="/from-dating-to-relating"
            />
            <Helmet>
                <title>From Dating to Relating | Andrew Boyton</title>
                <meta
                    name="description"
                    content="A relationship readiness masterclass for adults in their 40s and 50s. Build emotional resilience, self-awareness and relational intelligence. Leamington Spa and online."
                />
                <meta
                    name="keywords"
                    content="relationship readiness masterclass, dating to relating, relational intelligence, emotional resilience, relationships in your 40s, Leamington Spa, online"
                />
                <meta property="og:title" content="From Dating to Relating | Andrew Boyton" />
                <meta
                    property="og:description"
                    content="A relationship readiness masterclass for adults in their 40s and 50s. Build emotional resilience, self-awareness and relational intelligence."
                />
                <meta property="og:url" content="https://andrewboyton.com/from-dating-to-relating" />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="From Dating to Relating | Andrew Boyton" />
                <meta
                    name="twitter:description"
                    content="A relationship readiness masterclass for adults in their 40s and 50s, with Andrew Boyton."
                />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Course',
                        name: 'From Dating to Relating',
                        description:
                            'A relationship readiness masterclass for adults in their 40s and 50s, focused on emotional resilience, self-awareness and relational intelligence.',
                        provider: {
                            '@type': 'Person',
                            name: 'Andrew Boyton',
                            jobTitle: 'Counsellor and Psychotherapist',
                            telephone: '+447343055940',
                            email: 'enquiries@andrewboyton.com',
                        },
                        url: 'https://andrewboyton.com/from-dating-to-relating',
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://andrewboyton.com/' },
                            { '@type': 'ListItem', position: 2, name: 'From Dating to Relating', item: 'https://andrewboyton.com/from-dating-to-relating' },
                        ],
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: FAQS.map((item) => ({
                            '@type': 'Question',
                            name: item.q,
                            acceptedAnswer: { '@type': 'Answer', text: item.a },
                        })),
                    })}
                </script>
            </Helmet>

            {/* Hero */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 pt-16 pb-14 lg:pt-24 lg:pb-20 grid gap-12 lg:grid-cols-2 items-center">
                    <div className="fade-up">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-5">
                            A masterclass for your 40s and 50s
                        </p>
                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] leading-[0.95] text-primary">
                            From Dating to Relating
                        </h1>
                        <p className="mt-7 text-lg leading-relaxed text-foreground/75 max-w-md">
                            A grounded, practical masterclass for adults who want to approach connection
                            differently. Less performance, more presence. Less pattern, more choice.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#register" className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors">
                                Register your interest
                            </a>
                            <Link to="/about" className="inline-flex items-center gap-2 border border-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                                Meet Andrew
                            </Link>
                        </div>
                        <p className="mt-7 text-sm text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck size={14} className="text-accent" /> Confidential
                            </span>
                            <span className="text-border">/</span>
                            <span>No obligation to join</span>
                        </p>
                    </div>
                    <div className="overflow-hidden">
                        <img
                            src={IMAGES.portrait}
                            alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors"
                            className="w-full aspect-[4/5] object-cover object-top"
                            // eslint-disable-next-line react/no-unknown-property
                            fetchPriority="high"
                            decoding="async"
                        />
                    </div>
                </div>
            </section>

            {/* Intro band */}
            <section className="bg-accent text-accent-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="font-serif text-xl sm:text-2xl">
                        For the chapter that comes after the swiping.
                    </p>
                    <a href="#register" className="inline-flex items-center justify-center bg-primary px-5 py-3 text-[12px] tracking-[0.16em] uppercase text-primary-foreground shrink-0">
                        Save my place
                    </a>
                </div>
            </section>

            {/* Pillars */}
            <section className="bg-secondary/50 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <div className="max-w-2xl">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">What we explore</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            Four threads, woven together.
                        </h2>
                        <p className="mt-5 text-foreground/70 leading-relaxed">
                            The masterclass brings together the threads that turn dating into relating:
                            self-knowledge, steadiness, and the courage to stay in the room when it matters.
                        </p>
                    </div>
                    <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                        {PILLARS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.title} className="text-center px-4">
                                    <Icon size={28} strokeWidth={1.4} className="mx-auto text-primary" />
                                    <h3 className="font-serif text-2xl text-primary mt-4">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">{item.body}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Modules */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <div className="max-w-xl">
                        <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05]">How the masterclass moves</h2>
                        <p className="mt-4 text-primary-foreground/70 leading-relaxed">
                            Four connected sessions, each building on the last. You can come to one or to all
                            of them, though they are designed to be taken together.
                        </p>
                    </div>
                    <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4 border border-white/10">
                        {MODULES.map((step) => (
                            <li key={step.n} className="bg-primary p-8">
                                <p className="text-[11px] tracking-[0.22em] uppercase text-accent">Part {step.n}</p>
                                <h3 className="font-serif text-2xl mt-3">{step.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{step.body}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Who it's for */}
            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-12 lg:grid-cols-2 items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">Who it is for</p>
                        <h2 className="font-serif text-4xl text-primary leading-[1.08]">
                            For people who have lived enough to know better, and want to do differently.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed">
                            This is not a dating course. It is for adults in their 40s and 50s who have
                            gathered enough experience to recognise their own patterns, and who want to
                            approach the next relationship, or the current one, with more honesty and less
                            reactivity.
                        </p>
                        <p className="mt-4 text-foreground/75 leading-relaxed">
                            You might be single again after a long relationship, between chapters, or simply
                            curious about why the same dynamics keep returning. Wherever you are, you are welcome.
                        </p>
                        <Link to="/couples-counselling" className="mt-7 inline-flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-primary hover:text-accent">
                            Already in a relationship? Couples counselling <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="bg-secondary/50 border border-border p-8 sm:p-10">
                        <p className="font-serif text-2xl text-primary leading-snug">
                            &ldquo;The work is not to find the right person. It is to become someone who can
                            stay present with another person, and with yourself.&rdquo;
                        </p>
                        <p className="mt-5 text-sm text-muted-foreground">Andrew Boyton, <strong>Individual Member of BACP</strong></p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-secondary/40 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <h2 className="font-serif text-4xl text-primary">Questions about the masterclass</h2>
                    <div className="mt-10 divide-y divide-border border-y border-border">
                        {FAQS.map((item) => (
                            <div key={item.q} className="py-6 grid gap-2 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
                                <h3 className="font-serif text-xl text-primary leading-snug">{item.q}</h3>
                                <p className="text-sm leading-relaxed text-foreground/75">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Registration form */}
            <section id="register" className="scroll-mt-24">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-14 lg:grid-cols-2">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">Register your interest</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            Be first to hear the dates.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed max-w-md">
                            Leave your details and Andrew will send you the confirmed dates, format and pricing
                            before they are announced publicly. No obligation, and nothing shared with anyone else.
                        </p>
                        <div className="mt-8 space-y-3 text-sm text-foreground/70">
                            <p className="flex items-center gap-2">
                                <Mail size={15} className="text-accent" />
                                <a href="mailto:enquiries@andrewboyton.com" className="hover:text-accent">enquiries@andrewboyton.com</a>
                            </p>
                            <p className="flex items-center gap-2">
                                <Phone size={15} className="text-accent" />
                                <a href="tel:+447343055940" className="hover:text-accent">+44 7343 055940</a>
                            </p>
                            <p className="flex items-center gap-2">
                                <Lock size={15} className="text-accent" />
                                Your details are stored securely and read only by Andrew.
                            </p>
                        </div>
                    </div>

                    <div className="bg-card border border-border p-7 sm:p-9">
                        {status === 'done' ? (
                            <div className="flex flex-col items-center text-center py-12">
                                <CheckCircle2 size={44} className="text-accent" />
                                <h3 className="font-serif text-2xl text-primary mt-5">Interest registered</h3>
                                <p className="mt-3 text-sm text-foreground/70 max-w-sm">
                                    Thank you. Andrew will be in touch personally with the confirmed dates and
                                    details as soon as they are ready.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                                {/* Honeypot field — hidden from real visitors */}
                                <div className="hidden" aria-hidden="true">
                                    <label htmlFor="fdtr-website">Website</label>
                                    <input
                                        id="fdtr-website"
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={form.website}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="fdtr-first-name" className="block text-[11px] uppercase tracking-widest text-muted-foreground">
                                        First name
                                    </label>
                                    <input
                                        id="fdtr-first-name"
                                        name="first_name"
                                        required
                                        value={form.first_name}
                                        onChange={handleChange}
                                        aria-invalid={!!fieldErrors.first_name}
                                        aria-describedby={fieldErrors.first_name ? 'fdtr-first-name-error' : undefined}
                                        className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                                    />
                                    {fieldErrors.first_name && (
                                        <p id="fdtr-first-name-error" className="text-sm text-destructive flex items-start gap-2">
                                            <AlertCircle size={15} className="mt-0.5 shrink-0" /> {fieldErrors.first_name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="fdtr-email" className="block text-[11px] uppercase tracking-widest text-muted-foreground">
                                        Email
                                    </label>
                                    <input
                                        id="fdtr-email"
                                        name="email"
                                        type="email"
                                        required
                                        value={form.email}
                                        onChange={handleChange}
                                        aria-invalid={!!fieldErrors.email}
                                        aria-describedby={fieldErrors.email ? 'fdtr-email-error' : undefined}
                                        className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                                    />
                                    {fieldErrors.email && (
                                        <p id="fdtr-email-error" className="text-sm text-destructive flex items-start gap-2">
                                            <AlertCircle size={15} className="mt-0.5 shrink-0" /> {fieldErrors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label htmlFor="fdtr-age" className="block text-[11px] uppercase tracking-widest text-muted-foreground">
                                            Age range <span className="normal-case tracking-normal">(optional)</span>
                                        </label>
                                        <select
                                            id="fdtr-age"
                                            name="age_range"
                                            value={form.age_range}
                                            onChange={handleChange}
                                            className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                                        >
                                            {AGE_RANGES.map((opt) => (
                                                <option key={opt.value || opt.label} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="fdtr-format" className="block text-[11px] uppercase tracking-widest text-muted-foreground">
                                            Preferred format <span className="normal-case tracking-normal">(optional)</span>
                                        </label>
                                        <select
                                            id="fdtr-format"
                                            name="preferred_format"
                                            value={form.preferred_format}
                                            onChange={handleChange}
                                            className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                                        >
                                            {FORMATS.map((opt) => (
                                                <option key={opt.value || opt.label} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="fdtr-question" className="block text-[11px] uppercase tracking-widest text-muted-foreground">
                                        Anything you would like to ask? <span className="normal-case tracking-normal">(optional)</span>
                                    </label>
                                    <textarea
                                        id="fdtr-question"
                                        name="question"
                                        rows={4}
                                        maxLength={2000}
                                        value={form.question}
                                        onChange={handleChange}
                                        className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                                    />
                                </div>

                                <label htmlFor="fdtr-consent" className="flex items-start gap-3 text-sm text-foreground/75 cursor-pointer">
                                    <input
                                        id="fdtr-consent"
                                        name="marketing_consent"
                                        type="checkbox"
                                        checked={form.marketing_consent}
                                        onChange={handleChange}
                                        className="mt-1 h-4 w-4 border border-input accent-accent"
                                    />
                                    <span>
                                        Send me occasional updates about this masterclass and related events.
                                        Unticked by default; you can change this at any time. See our{' '}
                                        <Link to="/contact" className="underline underline-offset-4 hover:text-accent">privacy notice</Link>.
                                    </span>
                                </label>

                                {error && (
                                    <p className="text-sm text-destructive flex items-start gap-2">
                                        <AlertCircle size={15} className="mt-0.5 shrink-0" /> {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="w-full inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-accent-foreground disabled:opacity-60"
                                >
                                    {status === 'loading' ? (
                                        <><Loader2 size={15} className="animate-spin" /> Registering</>
                                    ) : (
                                        <><Send size={14} /> Register my interest</>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FromDatingToRelatingPage;
