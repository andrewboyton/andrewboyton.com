import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { IMAGES } from '@/data';

/**
 * Internal, noindex reference page cataloguing the images already in use across
 * the website, labelled by known purpose and page. Values are taken from the
 * live source files (apps/web/src/data.js and the individual page modules).
 */

const SECTIONS = [
    {
        title: 'Practitioner portrait',
        description:
            'Andrew Boyton’s portrait. The single most reused image on the site and the default social share image.',
        images: [
            {
                src: IMAGES.portrait,
                alt: 'Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors',
                used: 'Home, About, Individual Therapy, Group Therapy, From Dating to Relating, Mental Health MOT, homepage social share image',
            },
        ],
    },
    {
        title: 'Therapy rooms & settings',
        description: 'Calm room photography used for counselling and psychotherapy pages.',
        images: [
            {
                src: 'https://images.hostinger.com/b1f4a777-93e7-4780-bee5-89a245296933.png',
                alt: 'Homepage hero background (decorative)',
                used: 'Homepage hero — decorative background behind the hero copy',
                decorative: true,
            },
            {
                src: 'https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/3ab8f2028f5fe6ec06053fc16e7cdb10.jpg',
                alt: 'A calm, private therapy room in Leamington Spa',
                used: 'Leamington Spa Counselling, Online Therapy, Psychotherapy',
            },
            {
                src: 'https://images.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/3ffb8461-3cd5-41ee-87b0-6c1e3c3be447.png',
                alt: 'Individual therapy room',
                used: 'Individual Therapy hero (served with a responsive srcset)',
            },
            {
                src: IMAGES.groupTherapy,
                alt: 'Adults sitting together in a group therapy session in Leamington Spa',
                used: 'Group Therapy hero',
            },
        ],
    },
    {
        title: 'Counselling sessions',
        description: 'Imagery for individual and couples counselling.',
        images: [
            {
                src: IMAGES.individuals,
                alt: 'A therapist talking with a woman during an individual counselling session',
                used: 'Home and Services — Individuals sections',
            },
            {
                src: IMAGES.couples,
                alt: 'A couple walking and talking with a therapist on a wooded path',
                used: 'Home and Services — Counselling Couples sections',
            },
        ],
    },
    {
        title: 'Walk and talk therapy',
        description: 'Outdoor photographs supplied for the walk and talk therapy page.',
        images: [
            { src: '/walk-and-talk-therapy-woodland-conversation.jpg', alt: 'Two men talking together on a woodland path', used: 'Walk and Talk Therapy hero' },
            { src: '/walk-and-talk-therapy-park-conversation.jpg', alt: 'Two people talking as they walk through a park', used: 'Walk and Talk Therapy, a different setting' },
            { src: '/walk-and-talk-therapy-park-with-dog.jpg', alt: 'Two people walking and talking in a park with a dog', used: 'Walk and Talk Therapy gallery' },
            { src: '/walk-and-talk-therapy-outdoors-with-dog.jpg', alt: 'Two people in conversation while walking a dog along a tree-lined path', used: 'Walk and Talk Therapy gallery' },
            { src: '/walk-and-talk-therapy-walking-in-park.jpg', alt: 'Two people talking while walking along a leafy park path', used: 'Walk and Talk Therapy gallery and Services' },
            { src: '/walk-and-talk-therapy-woodland-group.jpg', alt: 'Three people walking together and talking on a woodland path', used: 'Walk and Talk Therapy gallery' },
        ],
    },
    {
        title: 'Couples & family',
        description: 'Imagery for the couples counselling and family therapy pages.',
        images: [
            {
                src: 'https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/8254145db41ef78b315058d07dbf3cf9.png',
                alt: 'Couples counselling hero',
                used: 'Couples Counselling hero',
            },
            {
                src: 'https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/de2c0668885955104840b289a9e89f24.png',
                alt: 'Couples counselling secondary image',
                used: 'Couples Counselling page secondary image',
            },
            {
                src: 'https://images.hostinger.com/42f8994b-635b-4c6f-86d1-7a10bb318dab.png',
                alt: 'Family therapy hero',
                used: 'Family Therapy hero',
            },
            {
                src: 'https://images.hostinger.com/a3b7fd3d-6150-4e83-b796-f5032075a593.png',
                alt: 'Family therapy secondary image',
                used: 'Family Therapy page secondary image',
            },
        ],
    },
    {
        title: 'Insights & MOT',
        description: 'Hero imagery for insight articles and the Mental Health MOT page.',
        images: [
            {
                src: 'https://images.hostinger.com/619c90ab-99f1-4260-8725-4a5a708c0e4c.png',
                alt: 'Is Therapy Working hero',
                used: 'Is Therapy Working? article hero',
            },
            {
                src: 'https://images.hostinger.com/6bdfd868-80db-4567-80cc-3608729a0be2.png',
                alt: 'Mental Health MOT hero',
                used: 'Mental Health MOT hero',
            },
        ],
    },
    {
        title: 'Brand & social',
        description: 'The site favicon and social share images.',
        images: [
            {
                src: 'https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/f6e5bc7610fb8d29a30b323eac984cbb.png',
                alt: 'Site favicon',
                used: 'Browser favicon (index.html)',
            },
            {
                src: 'https://images.hostinger.com/4d112401-bb83-478a-83fd-34a428df3657.png',
                alt: 'Recommended Reading social share image',
                used: 'Recommended Reading — social share image (og:image / twitter:image)',
            },
        ],
    },
    {
        title: 'Defined in site data (not currently displayed)',
        description:
            'Held in the shared site data file (apps/web/src/data.js) but not rendered on any live page. Retained here for reference only.',
        images: [
            {
                src: 'https://images.hostinger.com/98544949-0a58-41a0-a066-74c1d48f2243.png',
                alt: 'Legacy hero image (unused)',
                used: 'Defined in src/data.js as IMAGES.hero — not currently rendered on any page',
            },
        ],
    },
];

const ImageReferencePage = () => {
    const totalImages = SECTIONS.reduce((n, s) => n + s.images.length, 0);

    return (
        <div>
            <Seo
                title="Image Reference Library | Andrew Boyton"
                description="Internal reference library of the images used across Andrew Boyton's website, labelled by purpose and page."
                path="/image-library"
            />
            <Helmet>
                <title>Image Reference Library | Andrew Boyton</title>
                <meta
                    name="description"
                    content="Internal reference library of the images used across Andrew Boyton's website, labelled by purpose and page."
                />
                <meta name="robots" content="noindex, nofollow" />
                <link rel="canonical" href="https://andrewboyton.com/image-library" />
            </Helmet>

            {/* Hero */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 pt-24 pb-12">
                <div className="flex items-center gap-3 mb-5">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Image reference</p>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.08] max-w-3xl">
                    Image reference library
                </h1>
                <p className="mt-5 max-w-2xl text-foreground/70 leading-relaxed">
                    A catalogue of the photographs and graphics already in use across the website,
                    grouped by purpose and labelled with the page each one appears on. Use this page
                    alongside the brand guidelines to keep future imagery consistent.
                </p>
                <p className="mt-4 max-w-2xl text-sm text-foreground/55 leading-relaxed">
                    This is an internal reference page and is not indexed for search. {totalImages} images
                    are listed across {SECTIONS.length} categories. Book covers on the Recommended Reading
                    page are managed separately through the PocketBase dashboard and are not duplicated here.
                </p>
            </section>

            {/* Sections */}
            {SECTIONS.map((section) => (
                <section key={section.title} className="border-t border-border/60">
                    <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-14">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-8 h-px bg-accent" aria-hidden="true" />
                            <p className="text-[11px] uppercase tracking-[0.30em] text-accent">
                                {section.images.length} {section.images.length === 1 ? 'image' : 'images'}
                            </p>
                        </div>
                        <h2 className="font-serif text-3xl text-primary mb-3">{section.title}</h2>
                        {section.description && (
                            <p className="max-w-2xl text-foreground/70 leading-relaxed mb-8">{section.description}</p>
                        )}
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {section.images.map((img) => (
                                <figure
                                    key={img.src}
                                    className="flex flex-col rounded-2xl border border-border/70 bg-card overflow-hidden"
                                >
                                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                                        <img
                                            src={img.src}
                                            alt={img.alt}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <figcaption className="flex flex-1 flex-col gap-2 p-5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-[11px] uppercase tracking-[0.18em] text-foreground/55">
                                                {img.decorative ? 'Decorative' : 'Purpose'}
                                            </span>
                                            {img.decorative && (
                                                <span className="rounded-full border border-border/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-foreground/50">
                                                    alt = empty
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm font-medium text-primary leading-snug">{img.alt}</p>
                                        <p className="text-xs text-foreground/60 leading-relaxed">
                                            <span className="uppercase tracking-[0.14em] text-foreground/45">Used on: </span>
                                            {img.used}
                                        </p>
                                        <p className="mt-auto break-all font-mono text-[10px] text-foreground/40">{img.src}</p>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            {/* Footer note */}
            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pb-24">
                <div className="bg-primary text-primary-foreground p-10 sm:p-14 text-center">
                    <h2 className="font-serif text-3xl">Keep imagery consistent.</h2>
                    <p className="mt-4 text-primary-foreground/80 max-w-lg mx-auto">
                        Reuse the established images above before introducing new photography, and pair
                        any new imagery with the brand guidelines for colour, tone and composition.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/brand-guidelines"
                            className="inline-flex items-center gap-2 border border-primary-foreground/40 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:bg-white/10 transition-colors"
                        >
                            Brand guidelines
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors"
                        >
                            Contact Andrew
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ImageReferencePage;
