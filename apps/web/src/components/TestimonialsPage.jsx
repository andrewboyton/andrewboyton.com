import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { GOOGLE_REVIEWS_URL } from '@/config/reviews';
import { IMAGES } from '@/data';
import Img from '@/components/Img';
import BookIntroBanner from '@/components/BookIntroBanner';

const NEXT_STEPS = [
    { to: '/approach', title: 'How I work', text: 'What happens in the room, and the thinking behind it.' },
    { to: '/fees', title: 'What it costs', text: 'Every fee, session length and the cancellation policy.' },
    { to: '/faq', title: 'Common questions', text: 'Plain answers to what people ask before they start.' },
];

const longDate = (iso) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const Stars = ({ count, size = 16 }) =>
    count > 0 && (
        <div className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
            {Array.from({ length: count }, (_, i) => (
                <Star key={i} size={size} className="text-accent fill-accent" strokeWidth={0} />
            ))}
        </div>
    );

const Byline = ({ review }) => (
    <figcaption className="mt-6 border-t border-border/70 pt-5">
        <span className="block font-serif text-xl text-primary">{review.name}</span>
        <span className="mt-1 block text-sm text-muted-foreground">
            {review.date ? `Google review, ${review.date}` : 'Google review'}
        </span>
    </figcaption>
);

const paragraphs = (text) => text.split(/\n+/).map(p => p.trim()).filter(Boolean);

const GoogleLink = ({ className = '', children }) => (
    <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={className}>
        {children} <ExternalLink size={15} aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
    </a>
);

/**
 * /testimonials: the first review in the Sheet's Order with a long text leads
 * the page; the rest sit in two uneven columns, magazine style.
 *
 * @param {{ reviews: import('@/config/reviews').Review[], rating: import('@/config/reviews').GoogleRating | null }} props
 */
const TestimonialsPage = ({ reviews, rating }) => {
    const lead = reviews.find(r => r.full.length > 400) ?? reviews[0];
    const rest = reviews.filter(r => r !== lead);

    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto grid max-w-[90rem] md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                    <div className="px-6 py-16 sm:px-10 sm:py-24 lg:py-28">
                        <p className="mb-6 text-[11px] uppercase tracking-[0.32em] text-accent">Testimonials</p>
                        <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] text-primary-foreground sm:text-6xl lg:text-7xl">
                            What people say about working with me
                        </h1>
                        <div className="my-8 h-px w-12 bg-accent" />
                        <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/80">
                            Choosing a therapist is hard when you&rsquo;ve never met them. These are the words of
                            people who left me a review on Google.
                        </p>
                        {rating && (
                            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                                <span className="font-serif text-4xl leading-none lining-nums text-primary-foreground">{rating.rating}</span>
                                <div>
                                    <p className="text-sm text-primary-foreground">
                                        out of 5, from {rating.count} {rating.count === 1 ? 'review' : 'reviews'} on Google
                                    </p>
                                    <p className="mt-0.5 text-xs text-primary-foreground/70">
                                        Checked <time dateTime={rating.checked}>{longDate(rating.checked)}</time>
                                    </p>
                                </div>
                            </div>
                        )}
                        <div className="mt-10">
                            <Link to="/contact" className="site-btn bg-accent text-white transition-colors hover:bg-accent/85">
                                Book a free initial conversation <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        {/* eslint-disable-next-line react/no-unknown-property */}
                        <Img src={IMAGES.portrait} width="1200" height="1200" sizes="42vw" alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa" fetchPriority="high" className="h-full w-full object-cover" />
                    </div>
                </div>
            </section>

            {/* Lead review */}
            <section aria-label={`Review by ${lead.name}`}>
                <figure className="mx-auto grid max-w-[80rem] gap-10 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
                    <div className="lg:sticky lg:top-28 lg:self-start">
                        <span aria-hidden="true" className="block h-14 font-serif text-[8rem] leading-[0.8] text-accent">&ldquo;</span>
                        <h2 className="font-serif text-5xl leading-[1.02] text-primary sm:text-6xl lg:text-7xl">
                            {lead.heading || lead.name}
                        </h2>
                    </div>
                    <div>
                        <Stars count={lead.stars} size={20} />
                        <blockquote className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
                            {paragraphs(lead.full).map(p => <p key={p}>{p}</p>)}
                        </blockquote>
                        <Byline review={lead} />
                    </div>
                </figure>
            </section>

            {/* The other reviews */}
            {rest.length > 0 && (
                <section className="border-t border-border/70" aria-labelledby="more-reviews">
                    <div className="mx-auto max-w-[80rem] px-6 py-20 sm:px-10 sm:py-24">
                        <h2 id="more-reviews" className="font-serif text-4xl text-primary sm:text-5xl">More reviews</h2>
                        <div className="mt-10 gap-6 md:columns-2">
                            {rest.map((review, i) => (
                                <figure
                                    key={review.id}
                                    className={`mb-6 break-inside-avoid border p-6 sm:p-10 ${i % 3 === 0 ? 'border-transparent bg-secondary/60' : 'border-border/70 bg-white'}`}
                                >
                                    <Stars count={review.stars} />
                                    {review.heading && (
                                        <h3 className="mt-5 font-serif text-3xl leading-tight text-primary sm:text-4xl">
                                            &ldquo;{review.heading}&rdquo;
                                        </h3>
                                    )}
                                    <blockquote className="mt-5 space-y-4 leading-relaxed text-foreground/85">
                                        {paragraphs(review.full).map(p => <p key={p}>{p}</p>)}
                                    </blockquote>
                                    <Byline review={review} />
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* How these were chosen */}
            <section className="border-t border-border/70 bg-secondary/40" aria-labelledby="about-reviews">
                <div className="mx-auto grid max-w-[80rem] gap-8 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-2 md:gap-16">
                    <h2 id="about-reviews" className="font-serif text-4xl leading-tight text-primary">Read every review, not only these</h2>
                    <div className="space-y-4 leading-relaxed text-foreground/80">
                        <p>
                            This page shows a selection, shared with permission. You can read every review on Google,
                            including any I haven&rsquo;t included here.
                        </p>
                        <p>
                            Each one is one person&rsquo;s own experience. Yours will be different, and I can&rsquo;t
                            promise a particular result.
                        </p>
                        <p className="pt-2">
                            <GoogleLink className="site-btn border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                                Read all reviews on Google
                            </GoogleLink>
                        </p>
                    </div>
                </div>
            </section>

            {/* Next steps */}
            <section aria-labelledby="still-deciding">
                <div className="mx-auto max-w-[80rem] px-6 py-16 sm:px-10 sm:py-20">
                    <h2 id="still-deciding" className="font-serif text-4xl text-primary">Still deciding?</h2>
                    <ul className="mt-8 grid gap-6 md:grid-cols-3">
                        {NEXT_STEPS.map(step => (
                            <li key={step.to}>
                                <Link to={step.to} className="block h-full border border-border/70 p-6 no-underline transition-colors hover:border-accent">
                                    <span className="flex items-center justify-between gap-4 font-serif text-2xl text-primary">
                                        {step.title} <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-accent" />
                                    </span>
                                    <span className="mt-2 block text-sm leading-relaxed text-foreground/75">{step.text}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <BookIntroBanner />
        </div>
    );
};

export default TestimonialsPage;
