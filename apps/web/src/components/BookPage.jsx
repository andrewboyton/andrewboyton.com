import React from 'react';
import { Link } from 'react-router';
import { ExternalLink } from 'lucide-react';
import BookIntroBanner from '@/components/BookIntroBanner';

/**
 * The page for Andrew's own book. The title, subtitle, cover and buy link come
 * from the books Sheet; everything under the hero comes from a Google Doc,
 * already cleaned on the server (src/lib/blog-html.server.ts).
 */
const BookPage = ({ book, html }) => (
    <div>
        {book.page === 'preview' && (
            <p className="bg-accent/15 border-b border-accent/40 px-6 py-3 text-center text-sm text-primary">
                Preview: only people with this link can see this page. Set Page to Yes in the recommended books Sheet to publish it.
            </p>
        )}

        <section className="bg-primary text-primary-foreground">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:px-10 sm:py-24 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
                {book.cover && (
                    <img
                        src={book.cover}
                        alt={book.coverAlt || `Cover of ${book.title} by ${book.author}`}
                        width="480"
                        height="679"
                        fetchPriority="high"
                        className="mx-auto h-auto w-full max-w-[15rem] shadow-2xl md:max-w-none"
                    />
                )}
                <div>
                    <p className="mb-5 text-[12px] uppercase tracking-[0.28em] text-accent">The book</p>
                    <h1 className="font-serif text-5xl leading-[1.04] text-primary-foreground sm:text-6xl">{book.title}</h1>
                    {book.subtitle && (
                        <p className="mt-6 max-w-xl font-serif text-2xl leading-snug text-primary-foreground/85">{book.subtitle}</p>
                    )}
                    <p className="mt-6 text-primary-foreground/75">by {book.author}</p>
                    {book.link && (
                        <a
                            href={book.link}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            className="mt-9 inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-primary transition-colors hover:bg-accent/85 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                        >
                            Buy the book <ExternalLink size={15} />
                        </a>
                    )}
                </div>
            </div>
        </section>

        <section className="bg-white">
            <div className="mx-auto max-w-[44rem] px-6 py-16 sm:px-10 sm:py-20">
                {html && (
                    <div className="eggshells-body book-page-body">
                        <div className="blog-html" dangerouslySetInnerHTML={{ __html: html }} />
                    </div>
                )}
                <p className="mt-12 border-t border-accent/40 pt-12">
                    <Link to="/recommended-books" className="text-primary underline decoration-accent/70 underline-offset-4 hover:text-accent-text">
                        See all recommended books
                    </Link>
                </p>
            </div>
        </section>

        <BookIntroBanner />
    </div>
);

export default BookPage;
