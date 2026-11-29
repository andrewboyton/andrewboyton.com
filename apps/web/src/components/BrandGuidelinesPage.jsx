import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { IMAGES } from '@/data';

const COLOURS = [
    {
        name: 'Navy',
        role: 'Primary',
        hex: '#101928',
        swatch: 'bg-primary',
        text: 'text-primary-foreground',
        use: 'Headings, primary text, footers, dark sections and primary buttons. The dominant brand colour.',
    },
    {
        name: 'Gold',
        role: 'Accent',
        hex: '#BE892D',
        swatch: 'bg-accent',
        text: 'text-accent-foreground',
        use: 'Gold button backgrounds, decorative lines and rules, icons, and gold text on navy. For gold text on cream, white, card or light banded backgrounds, use Bronze-gold text (#7D5A1C) instead so it passes WCAG AA contrast.'
    },
    {
        name: 'Bronze-gold text',
        role: 'Accent text',
        hex: '#7D5A1C',
        swatch: 'bg-accent-text',
        text: 'text-accent-foreground',
        use: 'A deeper bronze-gold for gold-coloured text on light surfaces (eyebrow labels, inline links, small highlights and icon labels). It keeps at least 4.5:1 contrast on the cream background and banded sections. Never use the brighter #BE892D for body text on light backgrounds.'
    },
    {
        name: 'Warm cream',
        role: 'Background',
        hex: '#F8F6F2',
        swatch: 'bg-background border border-border/70',
        text: 'text-foreground',
        use: 'Page backgrounds and card surfaces. A soft, warm neutral that keeps the site calm and readable.',
    },
];

const PALETTE = [
    { token: '--primary', hex: '#101928', role: 'Navy: headings, dark sections, buttons' },
    { token: '--primary-foreground', hex: '#F8F6F2', role: 'Light text on navy' },
    { token: '--accent', hex: '#BE892D', role: 'Gold: button backgrounds, decorative lines/rules, icons, gold text on navy' },
    { token: '--accent-foreground', hex: '#101928', role: 'Navy text on gold' },
    { token: '--accent-text', hex: '#7D5A1C', role: 'Deeper bronze-gold: gold text on light/cream surfaces (WCAG AA)' },
    { token: '--background', hex: '#F8F6F2', role: 'Warm cream: page background' },
    { token: '--card', hex: '#FBFAF9', role: 'Card surfaces' },
    { token: '--secondary', hex: '#EEEAE2', role: 'Banded section backgrounds' },
    { token: '--muted', hex: '#E7E2DA', role: 'Muted surfaces' },
    { token: '--muted-foreground', hex: '#56627A', role: 'Secondary text' },
    { token: '--border', hex: '#CFD4DE', role: 'Borders and dividers' },
    { token: '--input', hex: '#808A9C', role: 'Form input borders' },
    { token: '--destructive', hex: '#CA2121', role: 'Errors and destructive actions' },
];

const TYPE = [
    {
        role: 'Headings',
        family: 'Cormorant Garamond',
        className: 'font-serif',
        sizes: 'Display 51–72px · Section 30–48px · Subsection 22–24px',
        note: 'Used for all page headings and display text, set at weight 500 minimum. Confident, editorial and human.',
    },
    {
        role: 'Body',
        family: 'Inter',
        className: 'font-sans',
        sizes: 'Body 16px · Secondary 14px · Labels 12px',
        note: 'Used for paragraphs, labels and interface text. Clear, neutral and highly readable.',
    },
];

const TYPE_SCALE = [
    { label: 'Display (hero H1)', family: 'font-serif', size: '51px · 64px · 72px', className: 'text-5xl', sample: 'Change Made Possible', note: 'Homepage hero.' },
    { label: 'Section heading (H2)', family: 'font-serif', size: '30px → 36px', className: 'text-3xl', sample: 'A consistent voice', note: 'Most section titles.' },
    { label: 'Large section heading', family: 'font-serif', size: '36px → 48px', className: 'text-4xl', sample: 'How Andrew speaks', note: 'Featured section titles.' },
    { label: 'Subsection (H3)', family: 'font-serif', size: '24px', className: 'text-2xl', sample: 'Look and feel', note: 'Card and subsection titles.' },
    { label: 'Small heading', family: 'font-serif', size: '22px', className: 'text-xl', sample: 'Contrast rule', note: 'Compact card headings.' },
    { label: 'Body', family: 'font-sans', size: '16px', className: 'text-base', sample: 'Calm, professional and welcoming.', note: 'Paragraphs and default body copy.' },
    { label: 'Secondary body', family: 'font-sans', size: '14px', className: 'text-sm', sample: 'A soft, warm neutral that keeps the site calm.', note: 'Supporting copy and captions.' },
    { label: 'Eyebrow / label', family: 'font-sans', size: '12px', className: 'text-[12px]', sample: 'BRAND GUIDELINES', note: 'Section markers.' },
];

const SAMPLE_IMAGES = [
    {
        src: IMAGES.portrait,
        alt: 'Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors',
        label: 'Practitioner portrait',
        used: 'About, Individual Therapy, Group Therapy, From Dating to Relating, Mental Health MOT',
    },
    {
        src: 'https://horizons-cdn.hostinger.com/13c8f953-b0a4-4938-b72c-3984f39f6554/3ab8f2028f5fe6ec06053fc16e7cdb10.jpg',
        alt: 'A calm, private therapy room in Leamington Spa',
        label: 'Therapy room',
        used: 'Leamington Spa Counselling, Online Therapy, Psychotherapy',
    },
    {
        src: 'https://images.hostinger.com/b1f4a777-93e7-4780-bee5-89a245296933.png',
        alt: 'Homepage hero background',
        label: 'Homepage hero',
        used: 'Homepage hero (decorative background)',
    },
];

const VOICE_DO = [
    'Calm, professional and welcoming.',
    'Mature and respectful, treating readers as capable adults.',
    'Psychologically informed without jargon or clinical distance.',
    'Warm and human, with room for gentle humour where appropriate.',
    'Honest about difficulty, while pointing toward possibility and growth.',
    'Plain British English, written for a general adult audience.',
];

const VOICE_DONT = [
    'Frame people as broken, defective or in need of fixing.',
    'Assume readers want marriage, cohabitation or any particular relationship structure.',
    'Promise guaranteed outcomes, cures or quick fixes.',
    'Open with “Are you suffering from…” or similar diagnostic framing.',
    'Use clinical diagnoses as labels for people.',
    'Use American spellings or informal text-speak.',
];

const PUNCTUATION = [
    { rule: 'Em dashes', guidance: 'Do not use em dashes. Use a comma, colon, full stop or separate sentence instead.' },
    { rule: 'Quotation marks', guidance: 'Use double quotes for speech, single quotes for quotes within quotes.' },
    { rule: 'Numbers', guidance: 'Spell out one to nine; use figures for 10 and above. Use figures for fees, times and dates.' },
    { rule: 'Dates', guidance: 'British format: 26 October 2026.' },
    { rule: 'Times', guidance: 'Use the 12-hour clock with am and pm, for example 10:00am.' },
    { rule: 'Currency', guidance: 'Use the pound symbol, for example £75.' },
];

const ACCESSIBILITY = [
    'Maintain readable contrast on all text, especially navy text on gold backgrounds.',
    'Use navy text on gold backgrounds, and light text on navy backgrounds; never place white or cream text on gold.',
    'Keep touch targets at least 44px on mobile primary actions.',
    'Provide visible keyboard focus states on all interactive elements.',
    'Include descriptive alt text on meaningful images.',
    'Honour reduced-motion preferences; avoid motion that cannot be paused or suppressed.',
    'Use semantic headings in order, with one H1 per page.',
];

const LAYOUT = [
    'Generous white space and a calm reading rhythm.',
    'Section rails of roughly 72rem for standard content, narrower for editorial copy.',
    'Asymmetric desktop layouts that collapse to a single column on mobile.',
    'Full-bleed sections constrain only their text overlay, not the section itself.',
    'One primary call to action per section, clearly distinguishable from secondary links.',
];

const HERO_GLOBAL_RULES = [
    'The hero must never fill the whole screen. The start of the next section must be visible without scrolling at 1440×900 desktop and 375×667 mobile. This shared rule applies to all three hero standards and supersedes any per-standard maximum-height wording below.',
    'One H1 per page, inside the hero.',
    'One primary CTA: \u201CBook a free chat\u201D (navy text on gold). Optional secondary CTA: \u201CAsk a question\u201D or the tap-to-call phone number.',
    'At 375px mobile width, the H1, one line of supporting text and the primary CTA must all be visible without scrolling.',
    'No autoplay video, carousels or animated text. Any fade-in must respect prefers-reduced-motion.',
    'Hero images: WebP, under 200KB, explicit width and height, not lazy-loaded, preloaded on that page.',
    'Headlines are specific and plain. No vague statements about change or wellbeing, and no questions that assume the reader\u2019s condition (never \u201CAre you struggling with...\u201D).',
];

const HERO_PAGE_MAP = [
    { type: 'Homepage', standard: 'Standard A: Brand Hero' },
    { type: 'Service, location, online and Google Ads landing pages', standard: 'Standard B: Service Hero' },
    { type: 'About, FAQs, fees, resources, articles and contact', standard: 'Standard C: Content Hero' },
];

const Pill = ({ children }) => (
    <span className="inline-flex items-center rounded-full border border-border/70 bg-card px-3 py-1 text-[12px] uppercase tracking-[0.18em] text-foreground/60">
        {children}
    </span>
);

const BrandGuidelinesPage = () => {
    return (
        <div>
            <Seo
                title="Brand Guidelines | Andrew Boyton"
                description="Brand guidelines for Andrew Boyton's counselling and psychotherapy practice: colours, typography, visual style, layout, accessibility, writing conventions and tone of voice."
                path="/brand-guidelines"
            />
            <Helmet>
                <title>Brand Guidelines | Andrew Boyton</title>
                <meta
                    name="description"
                    content="Brand guidelines for Andrew Boyton's counselling and psychotherapy practice: colours, typography, visual style, layout, accessibility, writing conventions and tone of voice."
                />
                <meta name="robots" content="noindex, nofollow" />
                <link rel="canonical" href="https://andrewboyton.com/brand-guidelines" />
            </Helmet>

            {/* Hero */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 pt-24 pb-16">
                <div className="flex items-center gap-3 mb-5">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Brand guidelines</p>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.08] max-w-3xl">
                    A consistent voice for Andrew Boyton
                </h1>
                <p className="mt-5 max-w-2xl text-foreground/70 leading-relaxed">
                    These guidelines are a practical reference for keeping the site, copy and future
                    content consistent. They describe the established identity and the way Andrew
                    communicates, so that every page feels calm, professional and welcoming.
                </p>
                <p className="mt-4 max-w-2xl text-sm text-foreground/55 leading-relaxed">
                    This is an internal reference page and is not indexed for search. Where a detail is
                    not yet defined, it is labelled as such rather than guessed. Consult this page for
                    consistency before any future site edit.
                </p>
                <p className="mt-4 max-w-2xl text-sm text-foreground/55 leading-relaxed">
                    This page is also the source of truth for the practice's Canva Brand Kit. Every
                    asset should be entered into Canva exactly as documented here: the same brand name,
                    colour names and hex codes, font families and pairings, logo variations and tone of
                    voice. The <Link to="#canva-brand-kit" className="text-accent-text underline">Using this brand in Canva</Link> section maps each part of this page to its Canva Brand Kit category.
                </p>
            </section>

            {/* Brand essence */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                <div className="grid gap-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
                    <div>
                        <Pill>Essence</Pill>
                        <h2 className="mt-4 font-serif text-3xl text-primary">Who the brand is</h2>
                    </div>
                    <div className="max-w-3xl space-y-4 text-foreground/75 leading-relaxed">
                        <p>
                            Andrew Boyton offers counselling and psychotherapy for adults and couples, in person in Leamington Spa and online across the UK. His work is relational: it focuses on how people connect, with others and with themselves, and turns understanding into practical change.
                        </p>
                        <p>
                            The visual and written identity should always feel calm, mature and
                            respectful. It treats people as capable adults who are often stronger than
                            they realise, and it speaks to relationships, growth and change without
                            framing anyone as broken.
                        </p>
                        <p>
                            Andrew is an Individual Member of the BACP. This wording is used exactly as
                            established in visible content and as plain text in metadata.
                        </p>
                    </div>
                </div>
            </section>

            {/* Wordmark */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Wordmark</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">The Andrew Boyton wordmark</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-4">
                        The wordmark is the primary brand sign-off. It pairs the name
                        <span className="font-medium text-foreground/90"> Andrew Boyton</span> in Cormorant
                        Garamond, set in uppercase with wide tracking, with a thin gold rule and the
                        <span className="font-medium text-foreground/90"> Change Made Possible</span> tagline
                        beneath. Both background treatments below are approved wordmark presentations: use the
                        navy treatment on dark surfaces and the cream treatment on light surfaces. The tagline
                        is part of the documented wordmark and appears in the live site header and footer, both on the navy background.
                    </p>
                    <p className="max-w-2xl text-sm text-foreground/55 leading-relaxed mb-10">
                        Keep the name, rule and tagline vertically centred as a single block. The gold rule
                        sits between them at roughly three-quarters of the name width. Never recolour the rule,
                        swap the typeface, or set the tagline larger than the name.
                    </p>

                    <div className="rounded-2xl border border-border/70 bg-card p-6">
                        <h3 className="font-serif text-xl text-primary">In Canva</h3>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                            Upload the navy and cream wordmark as <span className="font-medium text-foreground/90">brand logos</span> in the Brand Kit, adding both treatments as logo variations so the
                            correct one is available on dark and light backgrounds. Canva accepts PNG for
                            flexible use and SVG for scalable, print-ready artwork. Only a visual reference is
                            held here, so exportable logo files in both formats are needed before uploading
                            (see outstanding items below).
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Navy treatment */}
                        <figure className="rounded-2xl border border-border/70 overflow-hidden">
                            <div className="bg-primary px-8 py-14 flex flex-col items-center justify-center text-center">
                                <span className="font-serif text-[18px] tracking-[0.22em] uppercase text-primary-foreground font-medium">Andrew Boyton</span>
                                <span className="block h-px bg-accent my-[6px] w-3/4 opacity-90" aria-hidden="true" />
                                <span className="text-[9px] tracking-[0.30em] uppercase text-primary-foreground/55">Change Made Possible</span>
                            </div>
                            <figcaption className="p-5 bg-card">
                                <p className="font-serif text-base text-primary">On navy</p>
                                <p className="mt-1 text-xs text-foreground/60 leading-relaxed">
                                    Cream name and tagline on the navy (<code className="font-mono text-foreground/80">--primary</code>) background. Use on dark sections, the header and the footer.
                                </p>
                            </figcaption>
                        </figure>

                        {/* Cream treatment */}
                        <figure className="rounded-2xl border border-border/70 overflow-hidden">
                            <div className="bg-background px-8 py-14 flex flex-col items-center justify-center text-center">
                                <span className="font-serif text-[18px] tracking-[0.22em] uppercase text-primary font-medium">Andrew Boyton</span>
                                <span className="block h-px bg-accent my-[6px] w-3/4 opacity-90" aria-hidden="true" />
                                <span className="text-[9px] tracking-[0.30em] uppercase text-foreground/55">Change Made Possible</span>
                            </div>
                            <figcaption className="p-5 bg-card">
                                <p className="font-serif text-base text-primary">On cream</p>
                                <p className="mt-1 text-xs text-foreground/60 leading-relaxed">
                                    Navy name on the warm cream (<code className="font-mono text-foreground/80">--background</code>) background, with a muted tagline. Use on light surfaces and printed materials.
                                </p>
                            </figcaption>
                        </figure>
                    </div>

                    <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
                        <h3 className="font-serif text-xl text-primary">Construction notes</h3>
                        <ul className="mt-4 space-y-3">
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed">
                                    <span className="font-medium text-foreground/90">Name:</span> Cormorant Garamond, uppercase, weight 500, tracking 0.22em.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed">
                                    <span className="font-medium text-foreground/90">Rule:</span> 1px gold (<code className="font-mono text-foreground/80">--accent</code>), roughly 75% of the name width, with a small vertical margin above and below.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed">
                                    <span className="font-medium text-foreground/90">Tagline:</span> Inter, uppercase, tracking 0.30em, noticeably smaller than the name, at reduced emphasis.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed">
                                    <span className="font-medium text-foreground/90">Clear space:</span> keep at least the cap height of the name as padding on every side.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Proposition */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Proposition</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Why people choose Andrew</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-8">
                        Every page should make these genuine differences clear. Do not add claims that are not listed here.
                    </p>
                    <ul className="max-w-3xl space-y-4">
                        <li className="flex gap-3">
                            <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                            <span className="text-foreground/75 leading-relaxed">
                                <span className="font-medium text-foreground/90">Relational expertise:</span> Andrew created the R-Model, a framework for understanding how people connect. His work focuses on relationships with others and with yourself.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                            <span className="text-foreground/75 leading-relaxed">
                                <span className="font-medium text-foreground/90">Real-world experience:</span> around 20 years working in high-pressure sectors including critical national infrastructure, financial services, automotive and defence, which informs his understanding of work stress.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                            <span className="text-foreground/75 leading-relaxed">
                                <span className="font-medium text-foreground/90">A gentle, free start:</span> a 15-minute phone call, then a free 30-minute session, with no obligation to continue.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                            <span className="text-foreground/75 leading-relaxed">
                                <span className="font-medium text-foreground/90">In person or online:</span> a counselling room at 19 Binswood Street, Leamington Spa, or online sessions across the UK.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                            <span className="text-foreground/75 leading-relaxed">
                                <span className="font-medium text-foreground/90">Professional standards:</span> Individual Member of BACP.
                            </span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* Colours */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Colour</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Palette</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-10">
                        Three colours carry the brand: navy, gold and warm cream. The hex codes below are
                        the exact values used by the site theme tokens in the codebase. Use these values
                        for any new artwork, imagery or document so the brand stays consistent.
                    </p>
                    <div className="grid gap-6 md:grid-cols-3">
                        {COLOURS.map((c) => (
                            <div key={c.name} className="rounded-2xl border border-border/70 bg-card overflow-hidden">
                                <div className={`${c.swatch} ${c.text} h-36 flex flex-col justify-between p-5`}>
                                    <span className="font-serif text-xl">{c.name}</span>
                                    <span className="font-mono text-sm tracking-wide opacity-90">{c.hex}</span>
                                </div>
                                <div className="p-5">
                                    <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">{c.role}</p>
                                    <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{c.use}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
                        <h3 className="font-serif text-xl text-primary">Contrast rule</h3>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                            Use navy text on gold backgrounds, and light text on navy backgrounds.
                            Never place white or cream text on gold. For gold-coloured text on cream,
                            white, card or light banded backgrounds, use the deeper bronze-gold
                            (<code className="font-mono text-foreground/80">--accent-text</code>, #7D5A1C)
                            rather than the brighter gold (<code className="font-mono text-foreground/80">--accent</code>,
                            #BE892D), so the text passes WCAG AA contrast. The brighter gold is reserved for
                            gold button backgrounds, decorative lines and rules, icons, and gold text on navy.
                            Body-text links are underlined (or underline on hover and focus) so they are never
                            identified by colour alone.
                        </p>
                    </div>

                    {/* Full token palette with hex */}
                    <div className="mt-8">
                        <h3 className="font-serif text-xl text-primary mb-4">Full theme palette</h3>
                        <div className="overflow-hidden rounded-2xl border border-border/70">
                            <table className="w-full text-left">
                                <thead className="bg-primary text-primary-foreground">
                                    <tr>
                                        <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Swatch</th>
                                        <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Token</th>
                                        <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Hex</th>
                                        <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Role</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/70 bg-card">
                                    {PALETTE.map((p) => (
                                        <tr key={p.token}>
                                            <td className="px-5 py-3">
                                                <span className="block h-7 w-7 rounded-md border border-border/70" style={{ backgroundColor: p.hex }} aria-hidden="true" />
                                            </td>
                                            <td className="px-5 py-3 align-middle font-mono text-xs text-foreground/70">{p.token}</td>
                                            <td className="px-5 py-3 align-middle font-mono text-sm text-primary">{p.hex}</td>
                                            <td className="px-5 py-3 align-middle text-sm text-foreground/75 leading-relaxed">{p.role}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-3 text-xs text-foreground/55 leading-relaxed">
                            Values are converted from the HSL theme tokens. Always prefer the theme tokens
                            in code; use these hex values only for external artwork and documents.
                        </p>
                    </div>

                    <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
                        <h3 className="font-serif text-xl text-primary">In Canva</h3>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                            Add these as <span className="font-medium text-foreground/90">brand colors</span> in the Brand Kit, entering each hex code and label exactly as listed above.
                            Group them as primary, accent and neutral palettes, and create a <span className="font-medium text-foreground/90">color theme</span> so the set is applied consistently
                            across backgrounds, elements and text. Keep the contrast rule above when pairing
                            text and background colours.
                        </p>
                    </div>
                </div>
            </section>

            {/* Typography */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Typography</p>
                </div>
                <h2 className="font-serif text-3xl text-primary mb-3">Type system</h2>
                <p className="max-w-2xl text-foreground/70 leading-relaxed mb-10">
                    Editorial serif headings paired with a clean sans-serif body. The pairing is
                    deliberate: serif headings give the brand an editorial, human warmth, while the
                    sans-serif body keeps reading effortless.
                </p>
                <div className="grid gap-6 md:grid-cols-2">
                    {TYPE.map((t) => (
                        <div key={t.role} className="rounded-2xl border border-border/70 bg-card p-7">
                            <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">{t.role}</p>
                            <p className={`${t.className} mt-3 text-3xl text-primary`}>
                                {t.role === 'Headings' ? 'Understanding first' : 'Change follows'}
                            </p>
                            <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                                <span className="font-medium text-foreground/80">{t.family}.</span> {t.note}
                            </p>
                            <p className="mt-3 text-[12px] uppercase tracking-[0.18em] text-foreground/55">Sizes</p>
                            <p className="mt-1 font-mono text-xs text-foreground/70 leading-relaxed">{t.sizes}</p>
                        </div>
                    ))}
                </div>

                {/* Type scale */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-border/70">
                    <table className="w-full text-left">
                        <thead className="bg-primary text-primary-foreground">
                            <tr>
                                <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Role</th>
                                <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Sample</th>
                                <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Family · Size</th>
                                <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Usage</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/70 bg-card">
                            {TYPE_SCALE.map((t) => (
                                <tr key={t.label}>
                                    <td className="px-5 py-4 align-top">
                                        <p className="text-xs uppercase tracking-[0.14em] text-foreground/55">{t.label}</p>
                                        <p className="mt-1 font-mono text-[12px] text-foreground/50">{t.size}</p>
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <span className={`${t.family} ${t.className} text-primary leading-tight block`}>{t.sample}</span>
                                    </td>
                                    <td className="px-5 py-4 align-middle text-sm text-foreground/75">
                                        <span className="font-medium text-foreground/80">{t.family === 'font-serif' ? 'Cormorant Garamond' : 'Inter'}</span>
                                    </td>
                                    <td className="px-5 py-4 align-middle text-sm text-foreground/70 leading-relaxed">{t.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    <div className="rounded-2xl border border-border/70 bg-card p-6">
                        <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Display</p>
                        <p className="font-serif text-4xl text-primary mt-2">Aa</p>
                        <p className="mt-2 text-sm text-foreground/60">Cormorant Garamond · 51–72px · hero copy.</p>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-card p-6">
                        <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Heading</p>
                        <p className="font-serif text-2xl text-primary mt-2">Aa</p>
                        <p className="mt-2 text-sm text-foreground/60">Cormorant Garamond · 22–48px · section titles.</p>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-card p-6">
                        <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Body</p>
                        <p className="font-sans text-base text-foreground/80 mt-2">Aa</p>
                        <p className="mt-2 text-sm text-foreground/60">Inter · 14–16px · paragraphs and labels.</p>
                    </div>
                </div>

                <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
                    <h3 className="font-serif text-xl text-primary">In Canva</h3>
                    <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                        Add Cormorant Garamond and Inter as <span className="font-medium text-foreground/90">brand fonts</span> in the Brand Kit and set them as a heading and body pairing,
                        defining sizes and weights for key uses. Both are Google Fonts available within
                        Canva; confirm whether to use Canva's built-in versions or upload licensed font
                        files. Canva's Brand Kit cannot yet set letter-spacing or line-height, so apply
                        the tracking values above (0.22em for the name, 0.30em for labels) manually in
                        each design.
                    </p>
                </div>
            </section>

            {/* Sample imagery */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Imagery</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Sample imagery</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-10">
                        A representative selection of the photographs already in use across the site.
                        Imagery should feel calm, human and grounded, with warm tones that sit
                        comfortably against the cream and navy palette. The full set of site images,
                        labelled by purpose and page, is held on the image reference page.
                    </p>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {SAMPLE_IMAGES.map((img) => (
                            <figure key={img.src} className="rounded-2xl border border-border/70 bg-card overflow-hidden">
                                <div className="aspect-[4/3] overflow-hidden bg-muted">
                                    <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                                </div>
                                <figcaption className="p-4">
                                    <p className="font-serif text-base text-primary">{img.label}</p>
                                    <p className="mt-1 text-xs text-foreground/60 leading-relaxed">{img.used}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                    <div className="mt-8">
                        <Link
                            to="/image-library"
                            className="inline-flex items-center gap-2 border border-primary px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                            View the full image reference page
                        </Link>
                    </div>

                    <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
                        <h3 className="font-serif text-xl text-primary">In Canva</h3>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                            Upload approved brand photos to the <span className="font-medium text-foreground/90">Photos</span> category of the Brand Kit, and any illustrations or icons as
                            <span className="font-medium text-foreground/90"> Graphics</span> in SVG format for print-ready scaling. Only upload imagery you have the rights to use.
                            For larger sets, link an existing folder to the category rather than uploading
                            each file individually.
                        </p>
                    </div>
                </div>
            </section>

            {/* Visual style & layout */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="grid gap-12 md:grid-cols-2">
                        <div>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="w-8 h-px bg-accent" aria-hidden="true" />
                                <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Visual style</p>
                            </div>
                            <h2 className="font-serif text-3xl text-primary mb-4">Look and feel</h2>
                            <ul className="space-y-3">
                                {[
                                    'Calm, editorial and unhurried, with generous white space.',
                                    'Soft warm-cream surfaces and quiet card borders.',
                                    'Gold used sparingly as an accent, never as a wash.',
                                    'Photography and imagery that feel human and grounded.',
                                    'Small uppercase labels with wide tracking for section markers.',
                                ].map((item) => (
                                    <li key={item} className="flex gap-3">
                                        <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                        <span className="text-foreground/75 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="w-8 h-px bg-accent" aria-hidden="true" />
                                <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Layout</p>
                            </div>
                            <h2 className="font-serif text-3xl text-primary mb-4">Structure</h2>
                            <ul className="space-y-3">
                                {LAYOUT.map((item) => (
                                    <li key={item} className="flex gap-3">
                                        <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                        <span className="text-foreground/75 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Heroes */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Heroes</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Three hero standards</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-10">
                        Every page opens with one of three hero standards. Choose the standard by page
                        type, then follow its layout, content order and accessibility rules exactly so
                        heroes stay consistent across the site.
                    </p>

                    {/* Global rules */}
                    <div className="rounded-2xl border border-border/70 bg-card p-7 mb-10">
                        <h3 className="font-serif text-xl text-primary">Rules for all three heroes</h3>
                        <ul className="mt-4 space-y-3">
                            {HERO_GLOBAL_RULES.map((item) => (
                                <li key={item} className="flex gap-3">
                                    <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                    <span className="text-sm text-foreground/75 leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Visual examples */}
                    <div className="grid gap-6 md:grid-cols-3 mb-10">
                        {/* Standard A: Brand Hero example */}
                        <figure className="rounded-2xl border border-border/70 overflow-hidden">
                            <div className="bg-primary p-5 h-56 flex flex-col justify-between">
                                <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Counselling · Psychotherapy</p>
                                <div>
                                    <p className="font-serif text-2xl leading-tight text-primary-foreground">Counselling and psychotherapy in Leamington Spa and online</p>
                                    <p className="mt-2 text-xs text-primary-foreground/80 leading-relaxed">Relational therapy for adults and couples.</p>
                                </div>
                                <span className="inline-flex self-start items-center bg-accent px-4 py-2 text-[12px] tracking-[0.12em] uppercase text-primary">Book a free chat</span>
                            </div>
                            <figcaption className="p-4 bg-card">
                                <p className="font-serif text-base text-primary">Standard A: Brand Hero</p>
                                <p className="mt-1 text-xs text-foreground/60 leading-relaxed">Homepage only. Full-width navy, cream text, primary CTA.</p>
                            </figcaption>
                        </figure>

                        {/* Standard B: Service Hero example */}
                        <figure className="rounded-2xl border border-border/70 overflow-hidden">
                            <div className="grid grid-cols-5 h-56">
                                <div className="col-span-3 bg-background p-4 flex flex-col justify-between">
                                    <p className="text-[10px] uppercase tracking-[0.18em] text-foreground/55">Home / Counselling</p>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-[0.22em] text-accent">Counselling · Leamington Spa</p>
                                        <p className="font-serif text-xl leading-tight text-primary mt-1">Counselling in Leamington Spa</p>
                                    </div>
                                    <span className="inline-flex self-start items-center border border-border px-3 py-1 text-[9px] uppercase tracking-[0.12em] text-foreground/70">In person, Leamington Spa</span>
                                </div>
                                <div className="col-span-2 bg-muted" aria-hidden="true" />
                            </div>
                            <figcaption className="p-4 bg-card">
                                <p className="font-serif text-base text-primary">Standard B: Service Hero</p>
                                <p className="mt-1 text-xs text-foreground/60 leading-relaxed">Service, location, online and Ads pages. Cream split, text left.</p>
                            </figcaption>
                        </figure>

                        {/* Standard C: Content Hero example */}
                        <figure className="rounded-2xl border border-border/70 overflow-hidden">
                            <div className="bg-secondary p-5 h-56 flex flex-col justify-center">
                                <p className="text-[10px] uppercase tracking-[0.18em] text-foreground/55">Home / Fees</p>
                                <p className="text-[10px] uppercase tracking-[0.22em] text-accent mt-2">Fees</p>
                                <p className="font-serif text-xl leading-tight text-primary mt-1">Fees and session information</p>
                                <p className="mt-2 text-xs text-foreground/70 leading-relaxed">Clear rates and practical details for every session type.</p>
                            </div>
                            <figcaption className="p-4 bg-card">
                                <p className="font-serif text-base text-primary">Standard C: Content Hero</p>
                                <p className="mt-1 text-xs text-foreground/60 leading-relaxed">About, FAQs, fees, resources, articles, contact. Compact, text only.</p>
                            </figcaption>
                        </figure>
                    </div>

                    {/* Standard A */}
                    <div className="rounded-2xl border border-border/70 bg-card p-7 mb-6">
                        <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Standard A</p>
                        <h3 className="font-serif text-2xl text-primary mt-1">Brand Hero (homepage only)</h3>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Layout:</span> full-width section, navy background, optional calm photograph with a navy overlay of at least 75% opacity so cream text measures at least 4.5:1 contrast. Height is capped so the next section is visible without scrolling at 1440×900 desktop and 375×667 mobile (see the shared rule above); on mobile the image is cropped or removed so the text sits on solid navy.
                        </p>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Content order:</span>
                        </p>
                        <ol className="mt-2 space-y-2 text-sm text-foreground/75 leading-relaxed list-decimal pl-5">
                            <li>Eyebrow (12px, gold on navy): &ldquo;COUNSELLING · PSYCHOTHERAPY&rdquo;</li>
                            <li>H1 (Cormorant Garamond, cream): &ldquo;Counselling and psychotherapy in Leamington Spa and online&rdquo;</li>
                            <li>Supporting line (Inter 18px, cream): &ldquo;Relational therapy for adults and couples. In person at Binswood Street, Leamington Spa, or online across the UK.&rdquo;</li>
                            <li>Primary and secondary CTA.</li>
                            <li>Reassurance line (Inter 14px, cream at reduced emphasis but still at least 4.5:1): &ldquo;Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.&rdquo;</li>
                            <li>Trust strip below the hero on cream, a single row that wraps on mobile: &ldquo;Individual Member of BACP · In person in Leamington Spa · Online across the UK · Free chat&rdquo;</li>
                        </ol>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Background image alt text:</span> empty (<code className="font-mono text-foreground/80">alt=&quot;&quot;</code>).
                        </p>
                    </div>

                    {/* Standard B */}
                    <div className="rounded-2xl border border-border/70 bg-card p-7 mb-6">
                        <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Standard B</p>
                        <h3 className="font-serif text-2xl text-primary mt-1">Service Hero (service, location and online pages, and Google Ads landing pages)</h3>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Layout:</span> cream background, split two columns on desktop (text left about 55%, photograph right about 45%). On mobile, text first, then the photograph below the CTA at reduced height.
                        </p>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Content order:</span>
                        </p>
                        <ol className="mt-2 space-y-2 text-sm text-foreground/75 leading-relaxed list-decimal pl-5">
                            <li>Breadcrumb (12px), for example &ldquo;Home / Counselling&rdquo;</li>
                            <li>Eyebrow naming the service and format, for example &ldquo;COUNSELLING · LEAMINGTON SPA &amp; ONLINE&rdquo;</li>
                            <li>H1 that matches the main search phrase for the page, for example &ldquo;Counselling in Leamington Spa&rdquo; or &ldquo;Online counselling across the UK&rdquo;</li>
                            <li>Two or three sentences in plain English saying who it is for and what happens, without promising outcomes.</li>
                            <li>Format badges (small outlined pills): &ldquo;In person, Leamington Spa&rdquo; and/or &ldquo;Online via Google Meet&rdquo;, showing only what the page offers.</li>
                            <li>Primary and secondary CTA, then the reassurance line.</li>
                        </ol>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Photograph:</span> a real image of Andrew or the counselling room, with accurate descriptive alt text.
                        </p>
                    </div>

                    {/* Standard C */}
                    <div className="rounded-2xl border border-border/70 bg-card p-7 mb-10">
                        <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Standard C</p>
                        <h3 className="font-serif text-2xl text-primary mt-1">Content Hero (about, FAQs, fees, resources, articles, contact)</h3>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Layout:</span> compact, cream or #EEEAE2 background, text only, single column at the narrower editorial width. Height set by content, kept compact so the next section is visible without scrolling at 1440×900 desktop and 375×667 mobile (see the shared rule above).
                        </p>
                        <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                            <span className="font-medium text-foreground/90">Content order:</span>
                        </p>
                        <ol className="mt-2 space-y-2 text-sm text-foreground/75 leading-relaxed list-decimal pl-5">
                            <li>Breadcrumb</li>
                            <li>Eyebrow (12px, accent text colour)</li>
                            <li>H1 stating exactly what the page contains, for example &ldquo;Fees and session information&rdquo; or &ldquo;What happens in a first counselling session&rdquo;</li>
                            <li>One or two sentence summary.</li>
                            <li>For articles only: author line &ldquo;By Andrew Boyton, Individual Member of BACP&rdquo; and the last-updated date in British format (for example 26 October 2026).</li>
                            <li>CTA is optional here; if used, it is the secondary style (text link &ldquo;Ask a question&rdquo;). The primary CTA appears at the end of the page instead.</li>
                        </ol>
                    </div>

                    {/* Page type mapping table */}
                    <div>
                        <h3 className="font-serif text-xl text-primary mb-4">Which standard each page type uses</h3>
                        <div className="overflow-hidden rounded-2xl border border-border/70">
                            <table className="w-full text-left">
                                <thead className="bg-primary text-primary-foreground">
                                    <tr>
                                        <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Page type</th>
                                        <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Hero standard</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/70 bg-card">
                                    {HERO_PAGE_MAP.map((row) => (
                                        <tr key={row.type}>
                                            <th scope="row" className="px-5 py-4 align-top font-medium text-primary">{row.type}</th>
                                            <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">{row.standard}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Accessibility */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Accessibility</p>
                </div>
                <h2 className="font-serif text-3xl text-primary mb-3">Accessibility standards</h2>
                <p className="max-w-2xl text-foreground/70 leading-relaxed mb-8">
                    Accessibility is part of the brand, not an add-on. These points keep the site usable
                    for everyone.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                    {ACCESSIBILITY.map((item) => (
                        <div key={item} className="rounded-xl border border-border/70 bg-card p-5">
                            <p className="text-sm text-foreground/75 leading-relaxed">{item}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Writing conventions */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Writing</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Writing conventions</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-8">
                        All copy is written in British English. These conventions keep punctuation,
                        numbers and dates consistent across the site.
                    </p>
                    <div className="overflow-hidden rounded-2xl border border-border/70">
                        <table className="w-full text-left">
                            <thead className="bg-primary text-primary-foreground">
                                <tr>
                                    <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Element</th>
                                    <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Guidance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/70 bg-card">
                                {PUNCTUATION.map((p) => (
                                    <tr key={p.rule}>
                                        <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">{p.rule}</th>
                                        <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">{p.guidance}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Tone of voice */}
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Tone of voice</p>
                </div>
                <h2 className="font-serif text-3xl text-primary mb-3">How Andrew speaks</h2>
                <p className="max-w-2xl text-foreground/70 leading-relaxed mb-10">
                    The voice is calm, professional, welcoming, mature, respectful and psychologically
                    informed. It meets people where they are, without judgement, and points gently
                    toward what is possible.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-border/70 bg-card p-7">
                        <h3 className="font-serif text-xl text-primary">Do</h3>
                        <ul className="mt-4 space-y-3">
                            {VOICE_DO.map((item) => (
                                <li key={item} className="flex gap-3">
                                    <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                    <span className="text-sm text-foreground/75 leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-card p-7">
                        <h3 className="font-serif text-xl text-primary">Avoid</h3>
                        <ul className="mt-4 space-y-3">
                            {VOICE_DONT.map((item) => (
                                <li key={item} className="flex gap-3">
                                    <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                    <span className="text-sm text-foreground/75 leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 rounded-2xl border border-border/70 bg-card p-7">
                    <h3 className="font-serif text-xl text-primary">Example phrasing</h3>
                    <div className="mt-4 space-y-4">
                        <div>
                            <p className="text-[12px] uppercase tracking-[0.18em] text-foreground/55">Instead of</p>
                            <p className="mt-1 text-sm text-foreground/60 leading-relaxed line-through decoration-foreground/30">
                                Are you suffering from anxiety? Book now and we will fix it.
                            </p>
                        </div>
                        <div>
                            <p className="text-[12px] uppercase tracking-[0.18em] text-accent">Write</p>
                            <p className="mt-1 text-sm text-foreground/80 leading-relaxed">
                                If anxiety has been shaping your days, a first conversation is a gentle
                                way to explore what might help.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
                    <h3 className="font-serif text-xl text-primary">In Canva</h3>
                    <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                        Add this tone guidance to the <span className="font-medium text-foreground/90">Brand Voice</span> category of the Brand Kit, including the sample phrasing above, so Canva AI
                        and teammates write on-brand. Keep the Do and Avoid lists alongside it as
                        contextual guidelines.
                    </p>
                </div>
            </section>

            {/* Calls to action */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Calls to action</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Standardised calls to action</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-8">
                        Calls to action are consistent across the site so visitors always know what the next step is and what to expect from it.
                    </p>
                    <div className="space-y-6 max-w-3xl">
                        <div>
                            <h3 className="font-serif text-xl text-primary">1. Primary CTA</h3>
                            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                                The primary call to action everywhere is <strong>&ldquo;Book a free chat&rdquo;</strong>, linking to the contact/booking page. Use it on the header button, hero sections and the main CTA at the end of each page. Only one primary CTA appears per section.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-serif text-xl text-primary">2. Secondary CTA</h3>
                            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                                The secondary call to action is <strong>&ldquo;Ask a question&rdquo;</strong> (linking to the contact form), or the phone number presented as a tap-to-call link. Secondary CTAs sit alongside the primary CTA where a lighter option is helpful.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-serif text-xl text-primary">3. Replace variants</h3>
                            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                                Replace any other wording, for example &ldquo;Book free introductory session&rdquo;, &ldquo;Get in touch&rdquo;, &ldquo;Book now&rdquo;, &ldquo;Book a session&rdquo; or &ldquo;Enquire about &hellip;&rdquo;, with the primary or secondary wording as appropriate. Do not introduce new CTA labels.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-serif text-xl text-primary">4. The process line</h3>
                            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                                Directly beneath or beside the primary CTA on the homepage, the contact page and each service page, include this line in secondary text: <em>&ldquo;Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.&rdquo;</em> The first call is by phone; the 30-minute first session can be face to face in Leamington Spa or online via Google Meet; and there is no obligation to continue.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Using this brand in Canva */}
            <section id="canva-brand-kit" className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-16">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-px bg-accent" aria-hidden="true" />
                        <p className="text-[12px] uppercase tracking-[0.30em] text-accent">Canva Brand Kit</p>
                    </div>
                    <h2 className="font-serif text-3xl text-primary mb-3">Using this brand in Canva</h2>
                    <p className="max-w-2xl text-foreground/70 leading-relaxed mb-8">
                        These guidelines are the source of truth for the practice's Canva Brand Kit. Enter
                        every asset into Canva exactly as documented here: the same brand name, colour names
                        and hex codes, font families and pairings, logo variations and tone of voice. Canva
                        uses specific terms for its brand features; the table below maps each section of this
                        page to its Canva Brand Kit category so the two stay aligned.
                    </p>

                    <div className="overflow-hidden rounded-2xl border border-border/70 mb-10">
                        <table className="w-full text-left">
                            <thead className="bg-primary text-primary-foreground">
                                <tr>
                                    <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Section on this page</th>
                                    <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">Canva Brand Kit category</th>
                                    <th scope="col" className="px-5 py-3 text-[12px] uppercase tracking-[0.18em] font-medium">How to use it in Canva</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/70 bg-card">
                                <tr>
                                    <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">Wordmark</th>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Brand logos</td>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Upload the navy and cream wordmark as logo variations for dark and light backgrounds.</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">Palette</th>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Brand colors</td>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Add each colour with its hex code and label; group as primary, accent and neutral palettes and create a color theme.</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">Type system</th>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Brand fonts</td>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Upload Cormorant Garamond and Inter as a heading and body pairing; set sizes and weights for key uses.</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">Sample imagery</th>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Photos · Graphics</td>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Upload approved brand photos and SVG graphics; link folders for larger sets.</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">Tone of voice</th>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Brand Voice</td>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Add the tone guidance and sample phrasing so Canva AI and teammates write on-brand.</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="px-5 py-4 align-top font-medium text-primary whitespace-nowrap">Calls to action</th>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Guidelines</td>
                                    <td className="px-5 py-4 text-sm text-foreground/75 leading-relaxed">Add the primary and secondary CTA labels and process line as contextual guidelines.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 mb-10">
                        <div className="rounded-2xl border border-border/70 bg-card p-7">
                            <h3 className="font-serif text-xl text-primary">Brand Templates</h3>
                            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                                Once the Brand Kit is set up, publish recurring design types as <span className="font-medium text-foreground/90">Brand Templates</span> so any teammate can start from a
                                pre-designed layout that already carries the approved logos, colours and fonts.
                                No design types are defined yet; confirm which (if any) should be published.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-border/70 bg-card p-7">
                            <h3 className="font-serif text-xl text-primary">Brand Controls</h3>
                            <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                                <span className="font-medium text-foreground/90">Brand Controls</span> can restrict designs to Brand Kit colours and fonts only, keeping everyone on-brand.
                                This is optional; confirm whether to enable it for the team.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-border/70 bg-card p-7">
                        <h3 className="font-serif text-xl text-primary">Outstanding items for approval</h3>
                        <p className="mt-2 text-sm text-foreground/70 leading-relaxed max-w-3xl">
                            These items are flagged for review rather than assumed. They do not block setting up
                            the Brand Kit, but should be confirmed so the kit matches this guide exactly.
                        </p>
                        <ul className="mt-4 space-y-3">
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed"><span className="font-medium text-foreground/90">Logo files:</span> only a visual wordmark reference is held here. Supply exportable PNG and SVG files before uploading to Brand logos.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed"><span className="font-medium text-foreground/90">Font source:</span> confirm whether to use Canva's built-in Cormorant Garamond and Inter or upload licensed font files.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed"><span className="font-medium text-foreground/90">Spacing:</span> letter-spacing and line-height cannot be set in the Brand Kit; apply the tracking values above manually per design.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed"><span className="font-medium text-foreground/90">Brand Templates:</span> no recurring design types are defined yet; confirm which (if any) should be published.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed"><span className="font-medium text-foreground/90">Brand Controls:</span> confirm whether to restrict designs to Brand Kit colours and fonts only.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span className="text-sm text-foreground/75 leading-relaxed"><span className="font-medium text-foreground/90">Colour label:</span> the bronze-gold text colour is labelled &ldquo;Bronze-gold text&rdquo; here; confirm the label to use in Canva (for example &ldquo;Accent text&rdquo;) for consistency.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Footer note */}
            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pb-24">
                <div className="bg-primary text-primary-foreground p-10 sm:p-14 text-center">
                    <h2 className="font-serif text-3xl">A living reference.</h2>
                    <p className="mt-4 text-primary-foreground/80 max-w-lg mx-auto">
                        These guidelines reflect the established brand. Where a detail is not yet
                        defined, it should be confirmed before use rather than assumed. Always consult
                        this page for consistency before any future site edit.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/image-library"
                            className="inline-flex items-center gap-2 border border-primary-foreground/40 px-6 py-3 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:bg-white/10 transition-colors"
                        >
                            Image reference page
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

export default BrandGuidelinesPage;
