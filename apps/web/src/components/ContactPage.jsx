import React, { useEffect, useState } from 'react';
import JsonLd from '@/components/JsonLd';
import { Link, useLocation, useNavigate } from 'react-router';
import BookIntroSection from '@/components/BookIntroSection';
import { Phone, Mail, MessageCircle, FileText, MapPin, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { submitForm } from '@/lib/submit-form';
import { goToThankYou } from '@/lib/lead-handoff';
import { CONTACT, ADDRESS } from '@/config/site';

const FIELD = 'w-full border border-input bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent/50';
const LABEL = 'block text-[11px] uppercase tracking-widest text-muted-foreground mb-2';
// Must match the Google Form's options (config/forms.ts).
const SERVICES = ['Counselling', 'Psychotherapy', 'Couples counselling', 'Group therapy', 'Not sure yet', 'General enquiry'];
const FORMATS = ['Leamington Spa', 'Online', 'Either'];

const PHONE = CONTACT.phoneDisplay;
const PHONE_TEL = CONTACT.phone;
const EMAIL = CONTACT.email;
const ADDRESS_LINE = ADDRESS.line;
const MAP_QUERY = ADDRESS.line;

const ContactPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    // A service page can pass the visitor's choice in link state (kept out of the URL and analytics).
    const preselected = SERVICES.includes(location.state?.service) ? location.state.service : '';
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        service: preselected,
        format: '',
        message: ''
    });

    // Links to /contact#enquiry-form (header, service pages) land on the form itself.
    useEffect(() => {
        if (location.hash !== '#enquiry-form') return;
        const el = document.getElementById('enquiry-form');
        if (el) el.scrollIntoView({ block: 'start' });
    }, [location.hash, location.key]);

    useEffect(() => {
        if (preselected) setForm(f => ({ ...f, service: preselected }));
    }, [preselected]);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');

    const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setError('');
        try {
            await submitForm({ kind: 'enquiry', ...form });
            goToThankYou(navigate, { formName: 'Contact enquiry', kind: 'enquiry' });
        } catch (err) {
            setError(`Something went wrong sending your enquiry. Please try again or email ${CONTACT.email}.`);
            setStatus('idle');
        }
    };

    return (
        <div>
            <JsonLd>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'ContactPage',
                        name: 'Book a Free Initial Conversation',
                        url: 'https://andrewboyton.com/contact',
                        telephone: PHONE_TEL,
                        email: EMAIL
                    })}
                </script>
            </JsonLd>

            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Book a free initial conversation</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        Book a free initial conversation
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        Getting in touch is the first step, and it doesn&rsquo;t commit you to anything. Your
                        free initial conversation is a chance to talk about what&rsquo;s bringing
                        you here, ask questions, and decide together whether working with me feels right.
                    </p>
                    <p className="mt-4 text-sm text-primary-foreground/60 leading-relaxed max-w-xl">Your free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.</p>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <a href="#enquiry-form" className="site-btn bg-accent text-white hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                            Request a free initial call <ArrowRight size={16} aria-hidden="true" />
                        </a>
                        <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="site-btn border border-white/40 text-primary-foreground hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                            Ask a question on WhatsApp <MessageCircle size={16} aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Two-step booking flow */}
            <BookIntroSection />

            {/* Contact options */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Other ways to reach me</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Prefer to get straight in touch?</h2>
                    <p className="mt-4 text-foreground/70 leading-relaxed max-w-xl">
                        You&rsquo;re welcome to call, message me on WhatsApp, email, or send an enquiry using the form below.
                    </p>
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 max-w-4xl">
                        <a href={`tel:${PHONE_TEL}`} className="group flex items-center gap-4 border border-border/70 bg-card p-6 hover:border-accent/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                            <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-accent/10 text-accent">
                                <Phone size={20} />
                            </span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">Call</span>
                                <span className="block font-serif text-lg text-primary group-hover:text-accent transition-colors">{PHONE}</span>
                            </span>
                        </a>
                        <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 border border-border/70 bg-card p-6 hover:border-accent/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                            <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-accent/10 text-accent">
                                <MessageCircle size={20} />
                            </span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">WhatsApp</span>
                                <span className="block font-serif text-lg text-primary group-hover:text-accent transition-colors">Message on WhatsApp</span>
                            </span>
                        </a>
                        <a href={`mailto:${EMAIL}`} className="group flex items-center gap-4 border border-border/70 bg-card p-6 hover:border-accent/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                            <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-accent/10 text-accent">
                                <Mail size={20} />
                            </span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">Email</span>
                                <span className="block font-serif text-lg text-primary group-hover:text-accent transition-colors break-all">{EMAIL}</span>
                            </span>
                        </a>
                        <a href="#enquiry-form" className="group flex items-center gap-4 border border-border/70 bg-card p-6 hover:border-accent/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                            <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-accent/10 text-accent">
                                <FileText size={20} />
                            </span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">Enquiry form</span>
                                <span className="block font-serif text-lg text-primary group-hover:text-accent transition-colors">Send a message</span>
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Enquiry form */}
            <section id="enquiry-form" className="bg-background border-t border-border/60 scroll-mt-24">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Initial call request</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Request your free initial call</h2>
                    <p className="mt-4 text-foreground/70 leading-relaxed max-w-xl">
                        Your name and email are all I need. I&rsquo;ll be in touch personally to arrange your free
                        initial conversation.
                    </p>

                    <div className="mt-10 border border-border/70 bg-card p-6 sm:p-10">
                        {status === 'done' ? (
                            <div className="flex flex-col items-center text-center py-14">
                                <CheckCircle2 size={48} className="text-accent" />
                                <h3 className="font-serif text-2xl text-primary mt-5">Thank you for reaching out.</h3>
                                <p className="mt-3 text-foreground/70 max-w-sm">
                                    Your enquiry has been received. I&rsquo;ll be in touch personally very soon to
                                    arrange your free initial conversation.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="contact-name" className={LABEL}>Name</label>
                                        <input id="contact-name" name="name" className={FIELD} required value={form.name} onChange={update('name')} autoComplete="name" />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-email" className={LABEL}>Email</label>
                                        <input id="contact-email" name="email" type="email" className={FIELD} required value={form.email} onChange={update('email')} autoComplete="email" />
                                    </div>
                                </div>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="contact-phone" className={LABEL}>Phone <span className="text-muted-foreground normal-case tracking-normal">(optional)</span></label>
                                        <input id="contact-phone" name="phone" type="tel" className={FIELD} value={form.phone} onChange={update('phone')} autoComplete="tel" />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-service" className={LABEL}>Are you interested in&hellip; <span className="text-muted-foreground normal-case tracking-normal">(optional)</span></label>
                                        <select id="contact-service" name="service" className={FIELD} value={form.service} onChange={update('service')}>
                                            <option value="">Choose if you know&hellip;</option>
                                            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact-format" className={LABEL}>In person or online? <span className="text-muted-foreground normal-case tracking-normal">(optional)</span></label>
                                    <select id="contact-format" name="format" className={FIELD} value={form.format} onChange={update('format')}>
                                        <option value="">Select&hellip;</option>
                                        {FORMATS.map((f) => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className={LABEL}>Short message <span className="text-muted-foreground normal-case tracking-normal">(optional)</span></label>
                                    <p id="contact-message-help" className="mb-3 text-sm text-foreground/70 leading-relaxed">
                                        Your details are kept confidential and used only to arrange your call. You don&rsquo;t need to
                                        share health details here; we can talk when we speak. Read the{' '}
                                        <Link to="/privacy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">
                                            privacy notice
                                        </Link>.
                                    </p>
                                    <textarea id="contact-message" name="message" rows={4} className={FIELD} value={form.message} onChange={update('message')} aria-describedby="contact-message-help" />
                                </div>
                                {error && <p className="text-sm text-destructive">{error}</p>}
                                <button type="submit" disabled={status === 'loading'} className="site-btn w-full bg-accent text-white hover:bg-accent/85 transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                                    {status === 'loading' ? <><Loader2 size={18} className="animate-spin" /> Sending&hellip;</> : 'Request my free initial call'}
                                </button>
                                <p className="text-xs text-muted-foreground text-center">
                                    I usually reply within one working day.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* What happens next */}
            <section className="bg-secondary/40 border-t border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">What happens next</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight max-w-2xl">
                        A simple, unhurried path to starting
                    </h2>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {[
                            {
                                n: '1',
                                title: 'I reply',
                                body: <>I&rsquo;ll reply personally, usually within one working day, to acknowledge your enquiry.</>
                            },
                            {
                                n: '2',
                                title: 'We meet briefly',
                                body: <>We&rsquo;ll start your free initial conversation with a free 15-minute call on WhatsApp to talk through what you&rsquo;re looking for.</>
                            },
                            {
                                n: '3',
                                title: 'We begin',
                                body: <>If it feels right for both of us, we&rsquo;ll book the 30-minute session and take it from there.</>
                            }
                        ].map((step) => (
                            <div key={step.n} className="border-t border-border/70 pt-6">
                                <span className="font-serif text-4xl text-accent/80">{step.n}</span>
                                <h3 className="font-serif text-xl text-primary mt-3">{step.title}</h3>
                                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{step.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Where to find me */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 grid gap-12 lg:grid-cols-2 items-start">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Where to find me</p>
                        <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">19 Binswood Street, Leamington Spa</h2>
                        <div className="mt-6 flex items-start gap-3 text-foreground/75">
                            <MapPin size={18} className="mt-1 shrink-0 text-accent" />
                            <div>
                                <p className="font-medium text-primary">Andrew Boyton</p>
                                <p className="leading-relaxed">{ADDRESS_LINE}</p>
                            </div>
                        </div>
                        <p className="mt-5 text-foreground/70 leading-relaxed max-w-md">
                            Online sessions are also available across the UK.
                        </p>
                        <p className="mt-8 text-sm text-foreground/65">
                            Have a question first?{' '}
                            <Link to="/faq" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">
                                Read the FAQs.
                            </Link>
                        </p>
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

            {/* Fees */}
            <section className="bg-secondary/40 border-t border-border/60">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-20 text-center">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Fees</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Fees</h2>
                    <p className="mt-6 text-foreground/70 leading-relaxed max-w-xl mx-auto">
                        The initial conversation is free. For ongoing session fees, length, payment,
                        cancellations and availability, see the{' '}
                        <Link to="/fees" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">
                            fees and practical information
                        </Link>{' '}
                        page.
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16 flex flex-wrap items-center gap-6 justify-between">
                    <div>
                        <p className="font-serif text-2xl text-primary-foreground">Ready to take the first step?</p>
                        <p className="text-sm text-primary-foreground/60 mt-1">Book your free initial conversation today.</p>
                    </div>
                    <a href={`tel:${PHONE_TEL}`} className="site-btn bg-accent text-white hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                        {PHONE} <ArrowRight size={15} />
                    </a>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
