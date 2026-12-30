import React, { useState } from 'react';
import { Link } from 'react-router';
import { Star, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { BUILT_IN_REVIEWS, GOOGLE_REVIEWS_URL } from '@/config/reviews';

/**
 * "What clients say": the reviews Andrew has approved in his Google Sheet
 * (see src/config/reviews.ts), one at a time.
 *
 * The visitor moves between reviews with Previous/Next or the numbered dots.
 * Nothing moves on its own (brand guidelines: no autoplaying carousels), and
 * with one review the controls are hidden. The first review is in the server
 * HTML, so it shows without JavaScript.
 *
 * No review count is shown: a hard-coded count goes out of date. Visitors
 * can see the current reviews through "Read all reviews on Google".
 */

/** @param {{ reviews?: import('@/config/reviews').Review[] }} props */
const ClientReviews = ({ reviews = BUILT_IN_REVIEWS }) => {
    const list = reviews.length ? reviews : BUILT_IN_REVIEWS;
    const [current, setCurrent] = useState(0);
    const index = Math.min(current, list.length - 1);
    const review = list[index];
    const several = list.length > 1;
    const go = (step) => setCurrent((index + step + list.length) % list.length);

    const caption = [review.name, review.about, review.date ? `Google review, ${review.date}` : 'Google review']
        .filter(Boolean)
        .join(', ');

    return (
        <section className="bg-background border-y border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                <div
                    className="mx-auto max-w-[640px] text-center"
                    role={several ? 'region' : undefined}
                    aria-roledescription={several ? 'carousel' : undefined}
                    aria-label={several ? 'What clients say' : undefined}
                >
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-10">What clients say</p>

                    <figure
                        className="border border-border/70 bg-card p-6 sm:p-10 shadow-sm min-h-[18rem] flex flex-col justify-center"
                        role={several ? 'group' : undefined}
                        aria-roledescription={several ? 'slide' : undefined}
                        aria-label={several ? `${index + 1} of ${list.length}` : undefined}
                        aria-live={several ? 'polite' : undefined}
                    >
                        {review.stars > 0 && (
                            <div
                                className="flex items-center justify-center gap-0.5 mb-5"
                                role="img"
                                aria-label={`${review.stars} out of 5 stars`}
                            >
                                {Array.from({ length: review.stars }, (_, i) => (
                                    <Star key={i} size={18} className="text-accent fill-accent" strokeWidth={0} />
                                ))}
                            </div>
                        )}
                        <blockquote className="font-serif text-2xl sm:text-3xl text-primary leading-[1.35] italic">
                            &ldquo;{review.quote}&rdquo;
                        </blockquote>
                        <figcaption className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                            {caption}
                        </figcaption>
                    </figure>

                    {several && (
                        <div className="mt-6 flex items-center justify-center gap-4">
                            <button
                                type="button"
                                onClick={() => go(-1)}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                aria-label="Previous review"
                            >
                                <ChevronLeft size={18} aria-hidden="true" />
                            </button>
                            <div className="flex items-center gap-1">
                                {list.map((item, i) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setCurrent(i)}
                                        className="inline-flex h-11 w-7 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                        aria-label={`Review ${i + 1} of ${list.length}`}
                                        aria-current={i === index ? 'true' : undefined}
                                    >
                                        <span
                                            className={`block h-2 w-2 rounded-full ${i === index ? 'bg-primary' : 'bg-foreground/30'}`}
                                            aria-hidden="true"
                                        />
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={() => go(1)}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                aria-label="Next review"
                            >
                                <ChevronRight size={18} aria-hidden="true" />
                            </button>
                        </div>
                    )}

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                        <Link to="/testimonials" className="text-sm text-accent hover:underline underline-offset-4">
                            Read these reviews in full
                        </Link>
                        <a
                            href={GOOGLE_REVIEWS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-accent hover:underline underline-offset-4"
                        >
                            Read all reviews on Google <ExternalLink size={14} aria-hidden="true" />
                        </a>
                    </div>

                    <p className="mt-4 text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                        Shared with permission. Each review is one person&rsquo;s own view.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ClientReviews;
