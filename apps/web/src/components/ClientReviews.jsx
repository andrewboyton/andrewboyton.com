import React from 'react';
import { Star, ExternalLink } from 'lucide-react';

const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=Andrew+Boyton+counselling+reviews';

/**
 * "What clients say" — a single approved Google review card, centred at a
 * maximum width of 640px. Used on the homepage, About page and service pages.
 *
 * No review count is shown: a hard-coded count goes out of date. Visitors
 * can see the current count through the "Read all reviews on Google" link.
 */
const ClientReviews = () => (
    <section className="bg-background border-y border-border/60">
        <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
            <div className="mx-auto max-w-[640px] text-center">
                <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-10">What clients say</p>

                <figure className="border border-border/70 bg-card p-8 sm:p-10 shadow-sm">
                    <div className="flex items-center justify-center gap-0.5 mb-5" role="img" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((i) => (
                            <Star key={i} size={18} className="text-accent fill-accent" strokeWidth={0} />
                        ))}
                    </div>
                    <blockquote className="font-serif text-2xl sm:text-3xl text-primary leading-[1.35] italic">
                        &ldquo;Great advice, professional and straight to the point.&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                        Chris, counselling client, Google review, September 2026
                    </figcaption>
                </figure>

                <div className="mt-8">
                    <a
                        href={GOOGLE_REVIEWS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-accent hover:underline underline-offset-4"
                    >
                        Read all reviews on Google <ExternalLink size={14} />
                    </a>
                </div>

                <p className="mt-4 text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                    Shared with permission. Reviews are the personal views of named clients.
                </p>
            </div>
        </div>
    </section>
);

export default ClientReviews;
