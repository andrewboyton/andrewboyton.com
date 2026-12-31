import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Img from '@/components/Img';
import BookIntroBanner from '@/components/BookIntroBanner';

const initials = (name) =>
    name.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();

/** Square portrait frame. Shows the photo when there is one, otherwise initials. */
const PortraitFrame = ({ associate }) => (
    <div className="relative aspect-square w-full max-w-[16rem] overflow-hidden border border-border/70 bg-secondary/40">
        {associate.photo ? (
            <Img
                src={associate.photo}
                width="800"
                height="800"
                alt={`${associate.name}, ${associate.role.toLowerCase()}`}
                className="h-full w-full object-cover grayscale"
                loading="lazy"
                decoding="async"
            />
        ) : (
            <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
                <span className="font-serif text-6xl text-primary/70">{initials(associate.name)}</span>
            </div>
        )}
    </div>
);

/**
 * /associates: independent practitioners Andrew works alongside.
 *
 * @param {{ associates: import('@/config/associates').Associate[] }} props
 */
const AssociatesPage = ({ associates }) => (
    <div className="bg-white">
        <section className="mx-auto max-w-[80rem] px-6 pt-24 pb-14 sm:px-10">
            <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <p className="text-[11px] uppercase tracking-[0.30em] text-accent">About</p>
            </div>
            <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] text-primary sm:text-6xl">Associates</h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/80">
                <p>
                    Sometimes the help a person needs sits a little outside what I offer. When that happens,
                    it&rsquo;s good to know people I trust.
                </p>
                <p>These are independent practitioners I work alongside.</p>
            </div>
        </section>

        <section aria-label="Associates" className="border-t border-border/70">
            <ul className="mx-auto max-w-[80rem] divide-y divide-border/70 px-6 sm:px-10">
                {associates.map(a => (
                    <li key={a.slug} id={a.slug} className="grid gap-8 py-14 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-14">
                        {a.page ? (
                            <Link to={a.page} aria-label={`Read about ${a.name}`} tabIndex={-1}>
                                <PortraitFrame associate={a} />
                            </Link>
                        ) : (
                            <PortraitFrame associate={a} />
                        )}
                        <div className="max-w-2xl">
                            <p className="text-[11px] uppercase tracking-[0.30em] text-accent-text">{a.format}</p>
                            <h2 className="mt-3 font-serif text-4xl leading-tight text-primary">{a.name}</h2>
                            <p className="mt-2 text-lg text-foreground/75">{a.role}</p>
                            {a.bio && <p className="mt-5 leading-relaxed text-foreground/80">{a.bio}</p>}
                            {a.page && (
                                <Link
                                    to={a.page}
                                    className="mt-6 inline-flex items-center gap-2 text-primary underline underline-offset-4 hover:text-accent-text"
                                >
                                    Read about {a.name.split(' ')[0]} <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            )}
                            {a.website && (
                                <a
                                    href={a.website}
                                    target="_blank"
                                    rel="noopener"
                                    className="mt-6 inline-flex items-center gap-2 text-primary underline underline-offset-4 hover:text-accent-text"
                                >
                                    Visit {a.name.split(' ')[0]}&rsquo;s website <ArrowUpRight size={16} aria-hidden="true" />
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>

        <section aria-labelledby="independent" className="border-t border-border/70 bg-secondary/30">
            <div className="mx-auto max-w-[80rem] px-6 py-14 sm:px-10">
                <h2 id="independent" className="font-serif text-3xl text-primary">Independent practitioners</h2>
                <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-foreground/80">
                    <p>
                        The people on this page are not part of my practice. Each runs their own business and
                        is responsible for their own work, fees, insurance, records and professional standards.
                    </p>
                    <p>
                        If you contact or work with an associate, your agreement is with them, not with me. I
                        don&rsquo;t share anything about you with an associate unless you&rsquo;ve asked me to.
                    </p>
                </div>
            </div>
        </section>

        <section className="border-t border-border/70">
            <div className="mx-auto max-w-[80rem] px-6 py-16 sm:px-10">
                <Link to="/about" className="inline-flex items-center gap-2 font-serif text-2xl text-primary no-underline hover:text-accent-text">
                    About Andrew <ArrowRight size={18} aria-hidden="true" className="text-accent" />
                </Link>
            </div>
        </section>

        <BookIntroBanner />
    </div>
);

export default AssociatesPage;
