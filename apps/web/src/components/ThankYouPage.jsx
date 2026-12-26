import React, { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import Img from '@/components/Img';
import { CONTACT } from '@/config/site';
import { takePendingLead } from '@/lib/lead-handoff';
import { trackLead } from '@/lib/trackLead';

const ENQUIRY_STEPS = [
    {
        title: 'I read your message myself',
        body: 'Everything you send comes straight to me and stays confidential.',
    },
    {
        title: 'I reply within one working day',
        body: 'By email or phone, using the details you gave. If you have not heard back, it is worth checking your junk folder.',
    },
    {
        title: 'We arrange your free initial conversation',
        body: 'A 15-minute call, then a 30-minute session, to see whether working together feels right. There is no obligation to continue.',
    },
];

const WHILE_YOU_WAIT = [
    { to: '/about', label: 'About Andrew' },
    { to: '/fees', label: 'Fees and session lengths' },
    { to: '/faq', label: 'Common questions' },
    { to: '/insights', label: 'Read the blog' },
];

const ThankYouPage = () => {
    const [params] = useSearchParams();
    const isMasterclass = params.get('type') === 'masterclass';
    const tracked = useRef(false);

    // Count the lead once, and only when the visitor came here straight from a form.
    useEffect(() => {
        if (tracked.current) return;
        tracked.current = true;
        const lead = takePendingLead();
        if (lead) trackLead(lead);
    }, []);

    return (
        <div>
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16 sm:py-24 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] items-center">
                    <div>
                    <CheckCircle2 size={44} className="text-accent" aria-hidden="true" />
                    <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-accent">
                        {isMasterclass ? 'Interest registered' : 'Message received'}
                    </p>
                    <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        Thank you for getting in touch
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        {isMasterclass
                            ? 'Your interest in From Dating to Relating has been registered. Andrew will be in touch personally with the confirmed dates and details as soon as they are ready.'
                            : 'Your enquiry has arrived safely. Reaching out is often the hardest part, and you have done it.'}
                    </p>
                    </div>
                    <figure className="w-full max-w-sm md:max-w-none mx-auto md:mx-0">
                        <Img
                            src="/andrew-boyton-counsellor-psychotherapist-leamington-spa.webp"
                            alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa"
                            width={1200}
                            height={1200}
                            sizes="(min-width: 1024px) 28rem, (min-width: 768px) 24rem, 24rem"
                            fetchPriority="high"
                            decoding="async"
                            className="aspect-square w-full object-cover object-[center_30%] grayscale"
                        />
                        <figcaption className="mt-3 text-[11px] uppercase tracking-[0.24em] text-primary-foreground/60">
                            Andrew Boyton, Counsellor and Psychotherapist
                        </figcaption>
                    </figure>
                </div>
            </section>

            {!isMasterclass && (
                <section className="bg-background">
                    <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16">
                        <h2 className="font-serif text-3xl text-primary leading-tight">What happens next</h2>
                        <ol className="mt-8 space-y-6">
                            {ENQUIRY_STEPS.map((step, i) => (
                                <li key={step.title} className="flex gap-5">
                                    <span className="flex-none w-9 h-9 rounded-full border border-accent/60 text-accent flex items-center justify-center font-serif" aria-hidden="true">
                                        {i + 1}
                                    </span>
                                    <div>
                                        <p className="font-medium text-primary">{step.title}</p>
                                        <p className="mt-1 text-foreground/70 leading-relaxed">{step.body}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>

                        <div className="mt-12 rounded-2xl border border-border/70 bg-card p-7 sm:p-8">
                            <h2 className="font-serif text-2xl text-primary">Prefer to talk sooner?</h2>
                            <ul className="mt-5 space-y-3 text-foreground/80">
                                <li>
                                    <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent transition-colors">
                                        <MessageCircle size={18} className="text-accent" aria-hidden="true" /> Message on WhatsApp
                                    </a>
                                </li>
                                <li>
                                    <a href={CONTACT.telHref} className="inline-flex items-center gap-3 hover:text-accent transition-colors">
                                        <Phone size={18} className="text-accent" aria-hidden="true" /> Call {CONTACT.phoneDisplay}
                                    </a>
                                </li>
                                <li>
                                    <a href={CONTACT.mailtoHref} className="inline-flex items-center gap-3 hover:text-accent transition-colors">
                                        <Mail size={18} className="text-accent" aria-hidden="true" /> Email {CONTACT.email}
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="mt-8 border border-border/70 bg-card rounded-sm p-5 sm:p-6">
                            <p className="font-medium text-primary">If you need help now</p>
                            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                                Counselling is not an emergency service. If you are in danger or your life is at risk, call 999 or go to A&amp;E.
                                For urgent mental health help, call NHS 111 and choose the mental health option.
                                You can talk to Samaritans at any time on <a href="tel:116123" className="underline decoration-accent/60 underline-offset-4 hover:text-accent">116 123</a>.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-secondary border-t border-border/60">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-14">
                    <h2 className="font-serif text-2xl text-primary">While you wait</h2>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {WHILE_YOU_WAIT.map((link) => (
                            <li key={link.to}>
                                <Link to={link.to} className="inline-flex items-center gap-2 text-foreground/80 hover:text-accent transition-colors">
                                    <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default ThankYouPage;
