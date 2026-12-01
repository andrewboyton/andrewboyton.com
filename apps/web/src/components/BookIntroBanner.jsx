import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

/**
 * Short "Book a free initial conversation" banner — placed above the footer on
 * the homepage and Counselling pages.
 */
const BookIntroBanner = () => (
    <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-12 flex flex-col sm:flex-row items-center gap-6 justify-between text-center sm:text-left">
            <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-primary-foreground leading-tight">
                    Book a free initial conversation
                </h2>
                <p className="mt-2 text-sm text-primary-foreground/70 leading-relaxed max-w-xl">
                    Your free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.
                </p>
            </div>
            <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-accent px-8 py-4 text-[12px] tracking-[0.18em] uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
                Book a free initial conversation <ArrowRight size={15} />
            </Link>
        </div>
    </section>
);

export default BookIntroBanner;
