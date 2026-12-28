import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import JsonLd from '@/components/JsonLd';
import { BookOpen, Search, X, Star, ExternalLink, BookMarked, Headphones } from 'lucide-react';
import { AMAZON_ASSOCIATE_TAG, BOOK_PAGE_PATH, BOOK_TOPICS as TOPICS } from '@/config/books';
import { SITE } from '@/config/site';
import Img from '@/components/Img';

const DISCLOSURE =
    'Some links on this page are Amazon affiliate links. If you buy through them I may earn a small commission at no extra cost to you. I only recommend books I genuinely use with clients.';

const FORMATS = [
    { value: 'all', label: 'All' },
    { value: 'book', label: 'Books' },
    { value: 'audiobook', label: 'Audiobooks' },
];

// Amazon UK search link for a title with no product link yet (a search, not a guessed product URL).
const amazonSearchUrl = (title, author) =>
    `https://www.amazon.co.uk/s?k=${encodeURIComponent(`${title} ${author}`)}`;

// Adds Andrew's Associates tag to Amazon UK links that don't already carry it.
// Links that already have the tag (copied from Amazon Associates) stay exactly as they are.
const withAffiliateTag = (url) => {
    try {
        const parsed = new URL(url);
        if (!/(^|\.)amazon\.co\.uk$/i.test(parsed.hostname) || parsed.searchParams.get('tag') === AMAZON_ASSOCIATE_TAG) return url;
        parsed.searchParams.set('tag', AMAZON_ASSOCIATE_TAG);
        return parsed.toString();
    } catch {
        return url;
    }
};

const bookHref = (book) => withAffiliateTag(book.link || amazonSearchUrl(book.title, book.author));

// Andrew's own book has a page on this site (Sheet: Page = Yes). Its card says "Look inside" and links
// there instead of to a shop; the buy button, once there is a shop link, is on that page.
const hasOwnPage = (book) => book.page === 'yes' && Boolean(book.pageDocId);

// With the page switched off and no shop link yet, his book shows no button: an Amazon search would not find it.
const hasShopLink = (book) => !hasOwnPage(book) && (Boolean(book.link) || book.author !== 'Andrew Boyton');

const linkLabel = (book) => {
    const host = (() => { try { return new URL(bookHref(book)).hostname; } catch { return ''; } })();
    if (/audible\./i.test(host)) return 'Listen on Audible';
    if (/amazon\./i.test(host)) return book.format === 'audiobook' ? 'Listen on Amazon' : 'View on Amazon';
    return book.format === 'audiobook' ? 'Listen now' : 'View book';
};

// Cover image, or a navy placeholder when there is none or the image fails to load.
const BookCover = ({ book, isAudio }) => {
    const [failed, setFailed] = useState(false);
    const img = useRef(null);
    // An image that failed before hydration fires no onError; check it once mounted.
    useEffect(() => {
        if (img.current?.complete && img.current.naturalWidth === 0) setFailed(true);
    }, []);
    if (book.cover && !failed) {
        return (
            <Img
                ref={img}
                src={book.cover}
                alt={book.coverAlt || `Cover of ${book.title} by ${book.author}`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
        );
    }
    return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary to-primary/80 p-4 text-center">
            {isAudio ? <Headphones size={26} className="text-accent/80" /> : <BookOpen size={26} className="text-accent/80" />}
            <span className="mt-3 font-serif text-[13px] leading-snug text-primary-foreground/90">{book.title}</span>
            <span className="mt-2 text-[11px] text-primary-foreground/70">{book.author}</span>
        </div>
    );
};

const RecommendedBooksPage = ({ books }) => {
    const [activeTopics, setActiveTopics] = useState([]);
    const [query, setQuery] = useState('');
    const [format, setFormat] = useState('all');
    const hasAudiobooks = books.some((b) => b.format === 'audiobook');

    // Per-topic counts across all books (so chips always reflect the library).
    const topicCounts = useMemo(() => {
        const counts = {};
        TOPICS.forEach((t) => { counts[t] = 0; });
        books.forEach((b) => {
            const topics = b.topics || [];
            topics.forEach((t) => {
                if (counts[t] !== undefined) counts[t] += 1;
            });
        });
        return counts;
    }, [books]);

    const toggleTopic = (topic) => {
        setActiveTopics((prev) =>
            prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
        );
    };

    const clearFilters = () => {
        setActiveTopics([]);
        setQuery('');
        setFormat('all');
    };

    const hasFilters = activeTopics.length > 0 || query.trim().length > 0 || format !== 'all';

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return books.filter((b) => {
            const topics = b.topics || [];
            const topicMatch =
                activeTopics.length === 0 ||
                activeTopics.some((t) => topics.includes(t));
            const textMatch =
                q === '' ||
                (b.title || '').toLowerCase().includes(q) ||
                (b.author || '').toLowerCase().includes(q);
            const formatMatch = format === 'all' || b.format === format;
            return topicMatch && textMatch && formatMatch;
        });
    }, [books, activeTopics, query, format]);

    // JSON-LD: Person (Andrew) + ItemList of books. Injected once books load so
    // crawlers that render JavaScript see the full curated list.
    const itemListLd = useMemo(() => {
        if (!books.length) return null;
        return {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Recommended Reading by Andrew Boyton',
            description:
                'Books and audiobooks recommended by relational psychologist Andrew Boyton on therapy, marriage, relationships, personal growth and Transactional Analysis.',
            itemListElement: books.map((b, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                    '@type': b.format === 'audiobook' ? 'Audiobook' : 'Book',
                    name: b.title,
                    author: { '@type': 'Person', name: b.author },
                    ...(hasOwnPage(b) ? { url: `${SITE.url}${BOOK_PAGE_PATH}` } : hasShopLink(b) ? { url: bookHref(b) } : {}),
                    ...(b.cover ? { image: b.cover } : {}),
                },
            })),
        };
    }, [books]);

    const personLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Andrew Boyton',
        jobTitle: 'Relational Psychologist, Counsellor & Psychotherapist',
        url: 'https://andrewboyton.com',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Leamington Spa',
            addressRegion: 'Warwickshire',
            addressCountry: 'GB',
        },
        knowsAbout: [
            'Counselling', 'Psychotherapy', 'Transactional Analysis',
            'Relationships', 'Attachment', 'Trauma', 'Personal Growth',
        ],
    };

    return (
        <div>
            <JsonLd>
                <script type="application/ld+json">{JSON.stringify(personLd)}</script>
                {itemListLd && <script type="application/ld+json">{JSON.stringify(itemListLd)}</script>}
            </JsonLd>

            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">A curated library</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] text-primary-foreground max-w-4xl">
                        Recommended Reading: Books for Relationships, Therapy and Personal Growth
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-2xl">
                        These are books I personally recommend to my therapy and counselling clients.
                        Reading alongside our work deepens the conversation: it gives us a shared language, gently
                        introduces new ideas between sessions, and helps you reflect on your own story. Choose what
                        speaks to where you are right now.
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
                        >
                            <BookOpen size={16} /> Book a free initial conversation
                        </Link>
                        <Link
                            to="/services"
                            className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                            Explore my services
                        </Link>
                    </div>
                    {/* Affiliate disclosure (near the top) */}
                    <p className="mt-10 max-w-2xl text-[11px] leading-relaxed text-primary-foreground/60 border-l-2 border-accent/40 pl-3">
                        {DISCLOSURE}
                    </p>
                </div>
            </section>

            {/* Sticky filter + search bar */}
            <div className="sticky top-[68px] z-30 bg-background/95 backdrop-blur border-b border-border/70">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div className="relative w-full lg:max-w-xs">
                            <label htmlFor="book-search" className="sr-only">Search books by title or author</label>
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                            <input
                                id="book-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search by title or author"
                                className="w-full border border-input bg-card pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[11px] uppercase tracking-widest text-muted-foreground hidden sm:inline">Topics</span>
                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="inline-flex items-center gap-1 text-[12px] text-accent hover:text-accent/80 transition-colors"
                                >
                                    <X size={13} /> Clear filters
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Format: books / audiobooks (shown once the list has an audiobook) */}
                    {hasAudiobooks && (
                        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Format">
                            {FORMATS.map((f) => (
                                <button
                                    key={f.value}
                                    type="button"
                                    onClick={() => setFormat(f.value)}
                                    aria-pressed={format === f.value}
                                    className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                                        format === f.value
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-card text-foreground/75 hover:border-accent/60 hover:text-foreground'
                                    }`}
                                >
                                    {f.value === 'audiobook' && <Headphones size={13} />}
                                    {f.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Topic chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setActiveTopics([])}
                            aria-pressed={activeTopics.length === 0}
                            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                                activeTopics.length === 0
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border bg-card text-foreground/75 hover:border-accent/60 hover:text-foreground'
                            }`}
                        >
                            All <span className="ml-1 opacity-80">({books.length})</span>
                        </button>
                        {TOPICS.map((topic) => {
                            const count = topicCounts[topic] || 0;
                            const active = activeTopics.includes(topic);
                            if (count === 0 && !active) return null;
                            return (
                                <button
                                    key={topic}
                                    type="button"
                                    onClick={() => toggleTopic(topic)}
                                    aria-pressed={active}
                                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                                        active
                                            ? 'border-accent bg-accent text-white'
                                            : 'border-border bg-card text-foreground/75 hover:border-accent/60 hover:text-foreground'
                                    }`}
                                >
                                    {topic} <span className="ml-1 opacity-80">({count})</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Book grid */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16">
                    {filtered.length === 0 && (
                        <div className="text-center py-20">
                            <BookMarked size={40} className="mx-auto text-muted-foreground/60" />
                            <p className="mt-5 font-serif text-2xl text-primary">Nothing matches that yet. Try another topic.</p>
                            <button type="button" onClick={clearFilters} className="mt-5 text-[12px] tracking-[0.18em] uppercase text-accent hover:text-accent/80 transition-colors">
                                Clear filters
                            </button>
                        </div>
                    )}

                    {filtered.length > 0 && (
                        <>
                            <p className="mb-8 text-sm text-muted-foreground">
                                Showing {filtered.length} {filtered.length === 1 ? 'title' : 'titles'}
                                {activeTopics.length > 0 && ` in ${activeTopics.join(', ')}`}
                            </p>
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {filtered.map((book) => {
                                    const topics = book.topics || [];
                                    const href = bookHref(book);
                                    const isSearch = !book.link;
                                    const isAudio = book.format === 'audiobook';
                                    return (
                                        <article
                                            key={book.id}
                                            className="group flex flex-col rounded-xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-accent/50"
                                        >
                                            {/* Cover */}
                                            <div className="relative mx-auto w-full max-w-[10rem]">
                                                {book.topPick && (
                                                    <span className="absolute -top-2 -right-2 z-10 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary shadow">
                                                        <Star size={11} className="fill-white" /> Top pick
                                                    </span>
                                                )}
                                                <div className="aspect-[2/3] w-full overflow-hidden rounded-md bg-secondary/60 ring-1 ring-border/50">
                                                    <BookCover book={book} isAudio={isAudio} />
                                                </div>
                                            </div>

                                            {/* Title + author */}
                                            <h2 className="mt-5 font-serif text-xl leading-snug text-primary">{book.title}</h2>
                                            <p className="mt-1 text-[13px] text-muted-foreground">by {book.author}</p>
                                            {isAudio && (
                                                <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-accent">
                                                    <Headphones size={13} /> Audiobook
                                                </p>
                                            )}

                                            {/* Topic tags */}
                                            {topics.length > 0 && (
                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {topics.map((t) => (
                                                        <button
                                                            key={t}
                                                            type="button"
                                                            onClick={() => toggleTopic(t)}
                                                            aria-pressed={activeTopics.includes(t)}
                                                            className="rounded-full border border-border/70 bg-background px-2.5 py-0.5 text-[11px] text-foreground/70 transition-colors hover:border-accent/60 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                                                        >
                                                            {t}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Why I recommend: hidden until a real recommendation (not a [placeholder]) is written */}
                                            {book.why && !book.why.startsWith('[') ? (
                                                <p className="mt-4 text-[13px] leading-relaxed text-foreground/75">
                                                    <span className="font-medium text-primary">Why I recommend this: </span>
                                                    {book.why}
                                                </p>
                                            ) : null}

                                            {/* Best for */}
                                            {book.bestFor && (
                                                <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">
                                                    <span className="font-medium text-foreground/80">Best for: </span>
                                                    {book.bestFor}
                                                </p>
                                            )}

                                            {/* One button per card, pinned to the bottom so they line up along each row */}
                                            <div className="mt-auto pt-6">
                                                {/* Andrew's own book: its page on this site, in place of the shop button */}
                                                {hasOwnPage(book) && (
                                                    <Link
                                                        to={BOOK_PAGE_PATH}
                                                        aria-label={`Look inside ${book.title}`}
                                                        className="flex w-full items-center justify-center gap-2 border border-primary bg-primary px-4 py-3 text-[11px] tracking-[0.14em] uppercase text-primary-foreground transition-colors hover:bg-accent hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                                                    >
                                                        Look inside <BookOpen size={13} />
                                                    </Link>
                                                )}

                                                {/* Amazon button */}
                                                {hasShopLink(book) && (
                                                    <>
                                                        {/* eslint-disable-next-line react/jsx-no-target-blank -- affiliate external link requires sponsored nofollow noopener per spec */}
                                                        <a
                                                            href={href}
                                                            target="_blank"
                                                            rel="sponsored nofollow noopener"
                                                            className="flex w-full items-center justify-center gap-2 border border-primary bg-primary px-4 py-3 text-[11px] tracking-[0.14em] uppercase text-primary-foreground transition-colors hover:bg-accent hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                                                        >
                                                            {linkLabel(book)} <ExternalLink size={13} />
                                                        </a>
                                                        {isSearch && (
                                                            <p className="mt-2 text-center text-[10px] text-muted-foreground/70">
                                                                Opens an Amazon search for this title.
                                                            </p>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* Closing CTA */}
            <section className="bg-secondary border-t border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16 text-center">
                    <p className="font-serif text-3xl sm:text-4xl text-primary leading-tight max-w-3xl mx-auto">
                        Reading is a great start — therapy helps you put it into practice.
                    </p>
                    <p className="mt-4 text-foreground/65 max-w-xl mx-auto leading-relaxed">
                        If a book here resonates, that is often a good sign it is worth talking through together.
                        Book a confidential session in Leamington Spa or online.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium">
                            <BookOpen size={16} /> Book a free initial conversation
                        </Link>
                        <Link to="/services" className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-primary/80 hover:text-accent transition-colors">
                            Explore services
                        </Link>
                    </div>
                </div>
            </section>

            {/* Affiliate disclosure (page footer) */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-8">
                    <p className="text-[11px] leading-relaxed text-muted-foreground max-w-3xl">
                        {DISCLOSURE}
                    </p>
                </div>
            </section>
        </div>
    );
};

export default RecommendedBooksPage;
