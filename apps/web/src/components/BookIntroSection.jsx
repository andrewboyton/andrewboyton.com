import React from 'react';
import { Link } from 'react-router';
import { MapPin, Video, Phone, Mail, ArrowRight } from 'lucide-react';
import { CONTACT } from '@/config/site';

const PHONE_TEL = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const EMAIL = CONTACT.email;

/**
 * "Book a free initial conversation" — full two-step section.
 * The free initial conversation is a 15-minute call, then a 30-minute
 * session. Step 1: the call. Step 2: choose in-person or online.
 * Followed by the "Afterwards" paragraph, a primary button and tel/email links.
 */
const BookIntroSection = ({ withEyebrow = true }) => (
    <section className="bg-background border-t border-border/60">
        <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20">
            <div className="max-w-2xl">
                {withEyebrow && (
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Getting started</p>
                )}
                <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">
                    Book a free initial conversation
                </h2>
                <p className="mt-5 text-foreground/70 leading-relaxed">
                    Starting is simple. Your free initial conversation is a 15-minute call to arrange
                    things, then a 30-minute session to see if we&rsquo;re a good fit &mdash; in person or online.
                </p>
            </div>

            {/* Two side-by-side cards (stacked on mobile) */}
            <div className="mt-12 grid gap-6 md:grid-cols-2">
                <div className="border border-border/70 bg-card p-8 sm:p-9">
                    <span className="flex h-10 w-10 items-center justify-center bg-accent text-white font-serif text-lg font-semibold">
                        1
                    </span>
                    <h3 className="font-serif text-2xl text-primary mt-5">Book your call</h3>
                    <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                        Send a quick message or call to arrange the 15-minute call. It&rsquo;s a chance
                        to say hello, share a little of what&rsquo;s bringing you here, and find a time
                        that works for you.
                    </p>
                </div>

                <div className="border border-border/70 bg-card p-8 sm:p-9">
                    <span className="flex h-10 w-10 items-center justify-center bg-accent text-white font-serif text-lg font-semibold">
                        2
                    </span>
                    <h3 className="font-serif text-2xl text-primary mt-5">Choose how we meet</h3>
                    <ul className="mt-4 space-y-3">
                        <li className="flex items-start gap-3 text-sm text-foreground/75">
                            <MapPin size={18} className="text-accent mt-0.5 shrink-0" />
                            <span>In person at 19 Binswood Street, Leamington Spa.</span>
                        </li>
                        <li className="flex items-start gap-3 text-sm text-foreground/75">
                            <Video size={18} className="text-accent mt-0.5 shrink-0" />
                            <span>Online, wherever you feel most at ease.</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Afterwards */}
            <div className="mt-12 max-w-2xl">
                <h3 className="font-serif text-2xl text-primary">Afterwards</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed">
                    If it feels right for both of us, we&rsquo;ll book the 30-minute session of your free
                    initial conversation &mdash; a longer, no-obligation conversation to explore what you&rsquo;d like
                    to work on and whether working together feels like the right fit. There&rsquo;s no
                    pressure to continue.
                </p>
            </div>

            {/* Primary CTA + tel/email */}
            <div className="mt-10">
                <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-accent px-8 py-4 text-[13px] tracking-[0.18em] uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                >
                    Book a free initial conversation <ArrowRight size={16} />
                </Link>
                <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                    <a
                        href={`tel:${PHONE_TEL}`}
                        className="inline-flex items-center gap-2 text-foreground/75 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-sm"
                    >
                        <Phone size={15} className="text-accent" /> {PHONE_DISPLAY}
                    </a>
                    <a
                        href={`mailto:${EMAIL}`}
                        className="inline-flex items-center gap-2 text-foreground/75 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-sm"
                    >
                        <Mail size={15} className="text-accent" /> {EMAIL}
                    </a>
                </div>
            </div>
        </div>
    </section>
);

export default BookIntroSection;
