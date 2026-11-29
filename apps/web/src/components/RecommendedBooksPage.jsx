import React, { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { BookOpen, Search, X, Star, ExternalLink, BookMarked } from 'lucide-react';

const OG_IMAGE = 'https://images.hostinger.com/4d112401-bb83-478a-83fd-34a428df3657.png';

// Master topic list (defines chip order). Counts are computed from the books.
const TOPICS = [
    'Therapy',
    'Marriage & Couples',
    'Relationships',
    'Personal Growth',
    'Transactional Analysis',
    'Attachment',
    'Anxiety',
    'Trauma',
    'Divorce & Co-parenting',
    'Neurodiversity',
    'Leadership',
];

const DISCLOSURE =
    'Some links on this page are Amazon affiliate links. If you buy through them I may earn a small commission at no extra cost to you. I only recommend books I genuinely use with clients.';

// Andrew's Amazon Associates tracking tag. Applied to every Amazon link on
// this page so affiliate credit is captured consistently.
const ASSOCIATE_TAG = 'andrewboyton-21';
const GAMES_PEOPLE_PLAY_URL = 'https://www.amazon.co.uk/Games-People-Play-Psychology-Relationships/dp/0241257476?&linkCode=ll2&tag=andrewboyton-21&linkId=6b9efc9a10d19d6081a93bf4ca3ee744&gaOptInStatus=true&ref_=as_li_ss_tl';
const TA_TODAY_URL = 'https://www.amazon.co.uk/Today-New-Introduction-Transactional-Analysis/dp/1870244028?crid=PT7ABWJ17Y0N&dib=eyJ2IjoiMSJ9.0hvag4rBSKm2ft-ouTWlUy43nZzppsVvIjIfL99iXuz7rPmkbCb5A39-YPKjaPRU2h8PX4jX7pkIw9GNsaRUjT7lodio7KgJUjP_0e_Uz4E.ZcwbegI-8tlVBiAwOtoQ1I6MqIit2cZgu1sZ2Cju3Ww&dib_tag=se&keywords=TA+Today&qid=1792233841&s=books&sprefix=ta+today%2Cstripbooks%2C317&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=5d72638e3abd45a60635a048a71a025d&gaOptInStatus=true&ref_=as_li_ss_tl';
const MANS_SEARCH_FOR_MEANING_URL = 'https://www.amazon.co.uk/Mans-Search-Meaning-classic-Holocaust/dp/1844132390?crid=ACQJ4FEM8H9X&dib=eyJ2IjoiMSJ9.Xt_3slIS75bpBVedUVlNXK4civURqHqRhVChcVlcdmEjPJE3XV4XAeKR2E0m7djnT_ChwaB48WjxRB89duFjtCGwRG_g6qrD84WJTYMvixdpFeJ5w4VgYRzxUiSB4woPtSFoARbymEHmzxkRL_H7tRjdQ7lm_Vhcr6il2Wd1GL6ISCmUxBV4E2diHZqzHw0teat9Nq0AySu1_6yUHnjoX4Y-2zMaUdcBxX3TKne9bQs.Pu4vzpeOG6g8e34JUA4IEqRsNQxJ8QpXg3N2W2J9wWo&dib_tag=se&keywords=man%27s+search+for+meaning+by+viktor+frankl+book&qid=1792234224&sprefix=man%27s+search+for+meaning+by+viktor+frankl+book%2Caps%2C230&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=52f64c40c4cf6dbadda48b6b3240dad8&gaOptInStatus=true&ref_=as_li_ss_tl';
const BODY_KEEPS_THE_SCORE_URL = 'https://www.amazon.co.uk/Body-Keeps-Score-Transformation-Trauma/dp/0141978619?crid=6YJ5ZTQSICKD&dib=eyJ2IjoiMSJ9.YulqD7Hk3-gU9XIdYyQ_wNYrLzzEbyGQ1hF1EhgMXtOmFrj4Nr0Ck-3xfh7Wqh6U3gRI4S97xvGKrSVdbnq_f3ovV_01s3HoOThkE5RBuvb3uun_uGDq6yX0SuGmd2BrHTu2NwGrBUMufJU1NrE6c5M7N4lN-TFQ9l2u3DO6bTpfNglk1P10MHger1_aHgqPGJl6ZApgLI7EVqJTMglW2-gE4I1On1uJql1s3cpbGVA.5JxwEWaIWIbMMmBbZ6S_aSDQzRRJHjbKv8Nxi-ihPSs&dib_tag=se&keywords=The+Body+Keeps+the+Score&qid=1792234449&sprefix=the+body+keeps+the+score%2Caps%2C257&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=3b2f21ee860770ac4a085fa5ded9a37a&gaOptInStatus=true&ref_=as_li_ss_tl';
const COUNSELLING_FOR_TOADS_URL = 'https://www.amazon.co.uk/Counselling-Toads-Psychological-Robert-Board/dp/0415174295?crid=3W2EGRLB62GFH&dib=eyJ2IjoiMSJ9.5t5H7RYkffi3s6L4tLFuRH9u12otNaKeADxTgLwYSRVjaEO8s45m7Rs3xZVecHl4nyYKuUYwpqhF6BYrLV37q6Q6MQZn_R8UQve4Ui0ku9nfZrN3b8nHZ1qw_-U9H8bOg6BIPUoG7Dxyw-barvhKwE6dNVSun2sWm7QcK7n0uGCstGdWbIdG1lwL-Jh5dulqgnHhj9cQUeO5UmjwXXEfgnGZpUk-0uL2A5qcZtnG84w.JjRR60LG_2k6WnWncgZ4bbcZr1E27BYuV7igU4DkxA4&dib_tag=se&keywords=counselling+for+toads&qid=1792299965&sprefix=counselling+for+%2Caps%2C208&sr=8-1&linkCode=ll2&tag=andrewboyton-21&linkId=c7571fea9c4320d2eac9c464c9d63349&gaOptInStatus=true&ref_=as_li_ss_tl';
const GENERAL_THEORY_OF_LOVE_URL = 'https://www.amazon.co.uk/General-Theory-Love-Vintage/dp/0375709223?crid=1AGQ1EC65I8O7&dib=eyJ2IjoiMSJ9.OKMFehL3H2XGf7JMD3L_DEJtD-QX0hvVDzbMi5mMmKPGjHj071QN20LucGBJIEps.8oxQjSzD5KWUt0_kpoDZ3_GM9vON3hRUaUqHqkhGmvo&dib_tag=se&keywords=general+theory+of+love&qid=1792307776&s=books&sprefix=general+theory+of+love%2Cstripbooks%2C306&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=010ab53145c224fb3e6bda9ed92e7ce0&gaOptInStatus=true&ref_=as_li_ss_tl';
const GIFT_OF_THERAPY_URL = 'https://www.amazon.co.uk/Gift-Therapy-generation-therapists-Reflections/dp/0749923733?crid=30Q2YTPAGA74F&dib=eyJ2IjoiMSJ9.vUi5qUnoG9g5VKnLjR5dOKI78weRRX7fBmIW0x2GxoocMlb_e7uEC63nAGgh5axMym-FByHdcI8TXWqred4RMDsMeaHhAHRCYH7HHXjPjNvsJ83jVZhXnWAtNf9fdtNBGcQSk_Vf2H_KBdWKmfKfmqJwisz-mhEYJnOgcbbSJXetz2tMaPX7JyKHEQqVAco3JveWUfoSKZ_RW1ApP_Qihmct6IoJSI4e6XZSEJZbqT4.jTfWUQveAFIoC8onNyMvSB6UxpWH8_FvtyYXQRTXbGs&dib_tag=se&keywords=gift+of+therapy&qid=1792308044&s=books&sprefix=gift+of+therapy%2Cstripbooks%2C443&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=aab2d74391778a0664eba52313775c22&gaOptInStatus=true&ref_=as_li_ss_tl';
const LOVES_EXECUTIONER_URL = 'https://www.amazon.co.uk/Loves-Executioner-Irvin-D-Yalom/dp/014197544X?pd_rd_i=014197544X&pd_rd_w=2nGyX&content-id=amzn1.sym.38d3f6fc-85e7-410c-b401-86449a3fbc4c%3Aamzn1.symc.70414431-cb84-4353-b3a2-572da1d4b405&pf_rd_p=38d3f6fc-85e7-410c-b401-86449a3fbc4c&pf_rd_r=6ZZ93Q6716MXP7VSWYMT&pd_rd_wg=LGOCG&pd_rd_r=1fc8da0c-c001-4d93-82b0-7653f3819d04&linkCode=ll2&tag=andrewboyton-21&linkId=b424233c2747f4ac2560bb5a75876c04&gaOptInStatus=true&ref_=as_li_ss_tl';
const EXAMINED_LIFE_URL = 'https://www.amazon.co.uk/Examined-Life-Lose-Find-Ourselves/dp/0099549034?crid=3RDQQARGMV19Y&dib=eyJ2IjoiMSJ9.QZRwim0uMe9plUrmFnyY_eU9KUaDgb5DcSH132_Dk3Evcj12R0Ly2yUTgJO4z6sN.MjrEeeyrgTF4t_zvyf6nx_UC7zuoqt6bxemhDwfdaD8&dib_tag=se&keywords=The+Examined+Life%3A+How+We+Lose+and+Find+Ourselves&qid=1792446263&s=books&sprefix=the+examined+life+how+we+lose+and+find+ourselves%2Cstripbooks%2C137&sr=1-1&linkCode=ll2&tag=andrewboyton-21&linkId=e37852a7dc99b9dc81b99c11cd0e4104&gaOptInStatus=true&ref_=as_li_ss_tl';
const isExactAffiliateUrl = (url) => url === GAMES_PEOPLE_PLAY_URL || url === TA_TODAY_URL || url === MANS_SEARCH_FOR_MEANING_URL || url === BODY_KEEPS_THE_SCORE_URL || url === COUNSELLING_FOR_TOADS_URL || url === GENERAL_THEORY_OF_LOVE_URL || url === GIFT_OF_THERAPY_URL || url === LOVES_EXECUTIONER_URL || url === EXAMINED_LIFE_URL; 

// Build an Amazon UK search URL when no exact product link is set yet. This is
// a search link, not a guessed product URL, so visitors can still find the book.
const amazonSearchUrl = (title, author) =>
    `https://www.amazon.co.uk/s?k=${encodeURIComponent(`${title} ${author}`)}`;

// Append (or replace) the Amazon Associates tag on any Amazon URL without
// duplicating it or overwriting other query parameters. Non-Amazon URLs are
// returned unchanged.
const withAffiliateTag = (url) => {
    if (!url) return url;
    if (isExactAffiliateUrl(url)) return url;
    try {
        const parsed = new URL(url);
        if (!/amazon\.co\.uk$/i.test(parsed.hostname.replace(/^www\./, ''))) return url;
        parsed.searchParams.set('tag', ASSOCIATE_TAG);
        return parsed.toString();
    } catch {
        return url;
    }
};

const RecommendedBooksPage = ({ books, fetchError }) => {
    const [activeTopics, setActiveTopics] = useState([]);
    const [query, setQuery] = useState('');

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
    };

    const hasFilters = activeTopics.length > 0 || query.trim().length > 0;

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
            return topicMatch && textMatch;
        });
    }, [books, activeTopics, query]);

    // JSON-LD: Person (Andrew) + ItemList of books. Injected once books load so
    // crawlers that render JavaScript see the full curated list.
    const itemListLd = useMemo(() => {
        if (!books.length) return null;
        return {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Recommended Reading by Andrew Boyton',
            description:
                'Books recommended by relational psychologist Andrew Boyton on therapy, marriage, relationships, personal growth and Transactional Analysis.',
            itemListElement: books.map((b, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                    '@type': 'Book',
                    name: b.title,
                    author: { '@type': 'Person', name: b.author },
                    url: withAffiliateTag(b.amazon_url || amazonSearchUrl(b.title, b.author)),
                    ...(b.cover_url ? { image: b.cover_url } : {}),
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
            <Seo
                title="Recommended Books on Relationships & Therapy | Andrew Boyton"
                description="Recommended books on therapy, marriage, relationships and personal growth, curated by Andrew Boyton for clients in Leamington Spa and online."
                path="/recommended-books"
                image={OG_IMAGE}
            />
            <Helmet>
                <title>Recommended Books on Relationships & Therapy | Andrew Boyton</title>
                <meta name="description" content="Recommended books on therapy, marriage, relationships and personal growth, curated by Andrew Boyton for clients in Leamington Spa and online." />
                <meta property="og:image" content={OG_IMAGE} />
                <meta name="twitter:image" content={OG_IMAGE} />
                <script type="application/ld+json">{JSON.stringify(personLd)}</script>
                {itemListLd && <script type="application/ld+json">{JSON.stringify(itemListLd)}</script>}
            </Helmet>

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
                            className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
                        >
                            <BookOpen size={16} /> Book a free chat
                        </Link>
                        <Link
                            to="/services"
                            className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                            Explore my services
                        </Link>
                    </div>
                    {/* Affiliate disclosure (near the top) */}
                    <p className="mt-10 max-w-2xl text-[11px] leading-relaxed text-primary-foreground/45 border-l-2 border-accent/40 pl-3">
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

                    {/* Topic chips */}
                    <div className="mt-3 -mx-1 flex flex-wrap gap-2 overflow-x-auto pb-1">
                        <button
                            type="button"
                            onClick={clearFilters}
                            aria-pressed={activeTopics.length === 0}
                            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                                activeTopics.length === 0
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border bg-card text-foreground/75 hover:border-accent/60 hover:text-foreground'
                            }`}
                        >
                            All <span className="ml-1 opacity-60">({books.length})</span>
                        </button>
                        {TOPICS.map((topic) => {
                            const count = topicCounts[topic] || 0;
                            const active = activeTopics.includes(topic);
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
                                    {topic} <span className="ml-1 opacity-60">({count})</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Book grid */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16">
                    {fetchError && (
                        <div className="text-center py-20">
                            <p className="font-serif text-2xl text-primary">The library could not be loaded.</p>
                            <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
                                Please try again shortly, or get in touch and I will be happy to recommend a book directly.
                            </p>
                            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 bg-accent px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                                Ask a question
                            </Link>
                        </div>
                    )}

                    {!fetchError && filtered.length === 0 && (
                        <div className="text-center py-20">
                            <BookMarked size={40} className="mx-auto text-muted-foreground/60" />
                            <p className="mt-5 font-serif text-2xl text-primary">No books match that yet — try another topic.</p>
                            <button type="button" onClick={clearFilters} className="mt-5 text-[12px] tracking-[0.18em] uppercase text-accent hover:text-accent/80 transition-colors">
                                Clear filters
                            </button>
                        </div>
                    )}

                    {!fetchError && filtered.length > 0 && (
                        <>
                            <p className="mb-8 text-sm text-muted-foreground">
                                Showing {filtered.length} {filtered.length === 1 ? 'book' : 'books'}
                                {activeTopics.length > 0 && ` in ${activeTopics.join(', ')}`}
                            </p>
                            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {filtered.map((book) => {
                                    const topics = book.topics || [];
                                    const href = withAffiliateTag(book.amazon_url || amazonSearchUrl(book.title, book.author));
                                    const isSearch = !book.amazon_url;
                                    return (
                                        <article
                                            key={book.id}
                                            className="group flex flex-col rounded-xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-accent/50"
                                        >
                                            {/* Cover */}
                                            <div className="relative mx-auto w-full max-w-[10rem]">
                                                {book.featured && (
                                                    <span className="absolute -top-2 -right-2 z-10 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white shadow">
                                                        <Star size={11} className="fill-white" /> Top pick
                                                    </span>
                                                )}
                                                <div className="aspect-[2/3] w-full overflow-hidden rounded-md bg-secondary/60 ring-1 ring-border/50">
                                                    {book.cover_url ? (
                                                        <img
                                                            src={book.cover_url}
                                                            alt={book.title === 'Games People Play' && book.author === 'Eric Berne' ? 'Cover of Games People Play by Eric Berne, featuring two stylised theatre masks' : book.title === 'TA Today' && book.author === 'Ian Stewart & Vann Joines' ? 'Cover of TA Today: A New Introduction to Transactional Analysis by Ian Stewart and Vann Joines' : book.title === "Man's Search for Meaning" && book.author === 'Viktor Frankl' ? "Cover of Man's Search for Meaning by Viktor Frankl, with a bird above an offshore platform and a 75 years in print emblem" : book.title === 'The Body Keeps the Score' && book.author === 'Bessel van der Kolk' ? 'Cover of The Body Keeps the Score by Bessel van der Kolk, with a blue illustrated figure on a light background' : book.title === 'Hold Me Tight' && book.author === 'Sue Johnson' ? 'Cover of Hold Me Tight by Sue Johnson, featuring two couples in vibrant colours above the title' : book.title === 'The Seven Principles for Making Marriage Work' && book.author === 'John Gottman' ? 'Cover of The Seven Principles for Making Marriage Work by John Gottman, with bold white title lettering on a red background' : book.title === 'Counselling for Toads' && book.author === 'Robert de Board' ? 'Cover of Counselling for Toads by Robert de Board, with red title lettering over a grey illustration of Toad and a red badge noting over 3 million copies sold' : book.title === 'A General Theory of Love' && book.author === 'Thomas Lewis, Fari Amini and Richard Lannon' ? 'Cover of A General Theory of Love by Thomas Lewis, Fari Amini and Richard Lannon, showing two red chairs in an empty pale room, one leaning toward the other' : book.title === 'The Gift of Therapy' && book.author === 'Irvin D. Yalom' ? 'Cover of The Gift of Therapy by Irvin D. Yalom, with cream title lettering on a teal background and stippled clouds' : book.title === "Love's Executioner" && book.author === 'Irvin D. Yalom' ? "Cover of Love's Executioner and Other Tales of Psychotherapy by Irvin D. Yalom, with a cream collage of a profile, a classical bust and a teal blindfold" : book.title === 'The Examined Life: How We Lose and Find Ourselves' && book.author === 'Stephen Grosz' ? 'Cover of The Examined Life by Stephen Grosz, showing pale pillows on a bed in front of sheer curtains, with gold title lettering' : `${book.title} by ${book.author} book cover`}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary to-primary/80 p-4 text-center">
                                                            <BookOpen size={26} className="text-accent/80" />
                                                            <span className="mt-3 font-serif text-[13px] leading-snug text-primary-foreground/90">{book.title}</span>
                                                            <span className="mt-2 text-[9px] uppercase tracking-widest text-primary-foreground/40">Cover to add</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Title + author */}
                                            <h2 className="mt-5 font-serif text-xl leading-snug text-primary">{book.title}</h2>
                                            <p className="mt-1 text-[13px] text-muted-foreground">by {book.author}</p>

                                            {/* Topic tags */}
                                            {topics.length > 0 && (
                                                <div className="mt-3 flex flex-wrap gap-1.5">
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

                                            {/* Why I recommend — omitted when no recommendation has been written */}
                                            {book.why ? (
                                                <p className="mt-4 text-[13px] leading-relaxed text-foreground/75">
                                                    <span className="font-medium text-primary">Why I recommend this: </span>
                                                    {book.why}
                                                </p>
                                            ) : null}

                                            {/* Best for */}
                                            {book.best_for && (
                                                <p className="mt-3 text-[12px] text-muted-foreground">
                                                    <span className="font-medium text-foreground/80">Best for: </span>
                                                    {book.best_for}
                                                </p>
                                            )}

                                            {/* Amazon button */}
                                            {/* eslint-disable-next-line react/jsx-no-target-blank -- affiliate external link requires sponsored nofollow noopener per spec */}
                                            <a
                                                href={href}
                                                target="_blank"
                                                rel="sponsored nofollow noopener"
                                                className="mt-5 inline-flex items-center justify-center gap-2 border border-primary bg-primary px-4 py-2.5 text-[11px] tracking-[0.14em] uppercase text-primary-foreground transition-colors hover:bg-accent hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                                            >
                                                View on Amazon <ExternalLink size={13} />
                                            </a>
                                            {isSearch && (
                                                <p className="mt-2 text-center text-[10px] text-muted-foreground/70">
                                                    Link goes to Amazon search — exact product link to be added.
                                                </p>
                                            )}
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
                            <BookOpen size={16} /> Book a free chat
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
