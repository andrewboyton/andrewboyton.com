import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import ClientReviews from '@/components/ClientReviews';
import { ArrowRight } from 'lucide-react';
import { IMAGES, QUALIFICATIONS, SPECIALISMS } from '@/data';

const VALUES = [
    { t: 'Relational', d: 'I believe our difficulties and our growth both live inside relationships. That belief shapes everything I do.' },
    { t: 'Reducing harm', d: 'Change should protect the people and systems around us, not just the individual in the room.' },
    { t: 'Depth with direction', d: 'I combine psychological depth with practical, honest movement forward.' },
];

const AboutPage = () => {
    return (
        <div>
            <Seo title="About Andrew Boyton | Individual Member of BACP Psychotherapist" description="About Andrew Boyton, Individual Member of BACP psychotherapist in Leamington Spa. Over 23 years supporting people and relationships." path="/about" />
            <Helmet>
                <title>About Andrew Boyton | Individual Member of BACP Psychotherapist</title>
                <meta name="description" content="About Andrew Boyton, Individual Member of BACP psychotherapist in Leamington Spa. Over 23 years supporting people and relationships." />
                <meta name="keywords" content="Andrew Boyton, counsellor Leamington Spa, Individual Member of BACP Leamington Spa, psychotherapist Leamington Spa" />
                <script type="application/ld+json">{JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Person',
                    '@id': 'https://andrewboyton.com/about#person',
                    name: 'Andrew Boyton',
                    jobTitle: 'Counsellor and Psychotherapist',
                    description: 'Individual Member of BACP psychotherapist based in Leamington Spa. Offers counselling and psychotherapy in person and online for individuals, couples and families.',
                    url: 'https://andrewboyton.com/about',
                    image: IMAGES.portrait,
                    telephone: '+447343055940',
                    email: 'enquiries@andrewboyton.com',
                    knowsAbout: ['Counselling', 'Psychotherapy', 'Couples Counselling', 'Family Therapy', 'Trauma', 'Post-traumatic growth', 'Addiction', 'Recovery', 'Abuse and coercive dynamics', 'Grief and loss', 'Anxiety', 'Identity and self-worth', 'Life transitions'],
                    address: {
                        '@type': 'PostalAddress',
                        streetAddress: 'Top Floor, Therapy Room, 19 Binswood St',
                        addressLocality: 'Leamington Spa',
                        addressRegion: 'Warwickshire',
                        postalCode: 'CV32 5RW',
                        addressCountry: 'GB'
                    },
                    areaServed: 'Leamington Spa, Warwickshire and online across the United Kingdom',
                    affiliation: { '@type': 'Organization', 'name': 'British Association for Counselling and Psychotherapy (BACP)' },
                    hasOccupation: {
                        '@type': 'Occupation',
                        'name': 'Counsellor and Psychotherapist',
                        'qualificationCategory': 'Individual Member of BACP, Post Graduate Clinical Diploma and MSc, Middlesex University'
                    }
                })}</script>
            </Helmet>
            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 pt-24 pb-20">
                <div className="grid gap-12 md:grid-cols-[minmax(15rem,0.7fr)_minmax(0,1.3fr)] md:items-start">
                    <div className="md:sticky md:top-24">
                        <div className="flex items-center gap-3 mb-5"><span className="w-8 h-px bg-accent" /><p className="text-[11px] uppercase tracking-[0.30em] text-accent">About</p></div>
                        <h1 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.08]">About Andrew Boyton</h1>
                        <p className="mt-3 text-foreground/65">Counsellor and Psychotherapist in Leamington Spa · <strong>Individual Member of BACP</strong> · Post Graduate Clinical Diploma and MSc, Middlesex University</p>
                        <a href="tel:+447343055940" className="mt-3 inline-flex text-sm text-foreground/70 hover:text-primary transition-colors">+44 7343 055940</a>
                        <div className="mt-8 rounded-2xl overflow-hidden">
                            {/* eslint-disable-next-line react/no-unknown-property */}
                            <img src={IMAGES.portrait} width="1200" height="1200" alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors" fetchPriority="high" decoding="async" className="w-full object-cover" />
                        </div>
                    </div>
                    <div className="max-w-3xl text-foreground/75 leading-relaxed">
                        <p className="font-serif text-2xl sm:text-3xl leading-tight text-primary">Life didn’t begin with a therapy room.</p>
                        <div className="mt-7 space-y-5">
                            <p>It began in a working class family, with ordinary people doing their best, making mistakes, loving imperfectly and figuring things out as they went along.</p>
                            <p>Which, when you think about it, is still what most of us are doing.</p>

                            <p>I’ve been supporting individuals, couples and families since 2005, helping people make sense of themselves, their relationships and their lives. But some of the most important things I’ve learned haven’t come from training courses or textbooks. They’ve come from being human.</p>
                            <p>I’ve known trauma. I’ve experienced childhood adversity. I’ve navigated neurodiversity. I’ve lived through loss, disappointment, change, uncertainty and the uncomfortable reality that life rarely follows the plan we had in mind.</p>
                            <p>What these experiences taught me is that people are often far stronger than they realise.</p>
                            <p>I’ve also learned that healing isn’t usually about becoming someone new. More often, it’s about emerging or finding your way back to yourself that was once lost.</p>
                            <p>Much of my work focuses on relationships because relationships shape everything. The relationship we have with ourselves. The relationship we have with partners, children, parents, friends and colleagues. The relationship we have with the world around us.</p>
                            <p>I work with people recovering from trauma and abuse, facing anxiety, grief, addiction, shame, relationship difficulties and major life transitions. I work with couples trying to find a way forward, whether that means beginning again or ending well.</p>
                            <p>My background includes working with startups, large corporates and critical national infrastructure, which has given me insight into the pressures people can face at work as well as at home.</p>
                            <p>I care deeply about ethics, integrity and creating relationships that are healthy, sustainable and honest. I believe trust matters. I believe kindness matters. I believe accountability matters too.</p>
                            <p>I also believe that laughter matters.</p>
                            <p>Not because life is always funny, but because sometimes a little humour helps us carry things that would otherwise feel too heavy.</p>
                            <p>When I’m not working, you’ll usually find me wandering around an art gallery, drinking coffee, walking up a hill somewhere, spending time with family or wondering whether buying another book will somehow create more shelf space.</p>
                            <p>If you’ve reached a point in life where something needs to change, or where you simply need somewhere to think, talk and be heard, I’d be honoured to help.</p>
                            <p>After all, none of us was meant to figure everything out alone.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                <div className="border-y border-border/70 divide-y divide-border/70">
                    <div className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 py-8 first:pt-0 last:pb-0">
                        <h2 className="font-serif text-2xl text-primary">Experience</h2>
                        <p className="text-foreground/75 leading-relaxed max-w-3xl">I have been supporting individuals, couples and families since 2005. My background also includes work with startups, large corporates and critical national infrastructure. In Adult Crisis Resolution and Home Treatment (CRHT) teams, I assessed people in acute mental health crises, developed personalised treatment plans and provided evidence-based interventions in their homes. Working with psychiatrists, clinical psychologists, psychiatric nurses and social workers, I built therapeutic relationships, supported families, and offered psychoeducation and coping strategies to help prevent future crises and promote recovery and resilience.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 py-8">
                        <h2 className="font-serif text-2xl text-primary">Private practice</h2>
                        <div className="max-w-3xl">
                            <p className="text-foreground/75 leading-relaxed">I established a flourishing clinical practice in Leamington Spa. Adhering to high ethical standards and ongoing supervision, I provided counselling and psychotherapy services to individuals and couples.</p>
                            <p className="text-foreground/75 leading-relaxed mt-4">The fundamental principles underpinning my practice included:</p>
                            <ul className="mt-4 space-y-3">
                                <li className="flex gap-3"><span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" /><span className="text-foreground/75 leading-relaxed">People have worth, value and dignity as human beings and deserve to be treated accordingly.</span></li>
                                <li className="flex gap-3"><span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" /><span className="text-foreground/75 leading-relaxed">People can think, feel and choose.</span></li>
                                <li className="flex gap-3"><span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" /><span className="text-foreground/75 leading-relaxed">People determine their destinies by making decisions which can be changed at any time.</span></li>
                                <li className="flex gap-3"><span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" /><span className="text-foreground/75 leading-relaxed">Use of contracts to facilitate mutual collaboration and shared responsibility in the therapeutic process.</span></li>
                                <li className="flex gap-3"><span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" /><span className="text-foreground/75 leading-relaxed">Open communication provides complete information about what is happening at each journey step when working together.</span></li>
                            </ul>
                        </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 py-8">
                        <h2 className="font-serif text-2xl text-primary">Memberships</h2>
                        <p className="text-foreground/75 leading-relaxed max-w-3xl">Individual Member of the British Association for Counselling and Psychotherapy (<strong>Individual Member of BACP</strong>).</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 py-8">
                        <h2 className="font-serif text-2xl text-primary">Training</h2>
                        <div className="max-w-3xl space-y-4">
                            <p className="text-foreground/75 leading-relaxed">Post Graduate Clinical Diploma and MSc, Middlesex University.</p>
                            <p className="text-foreground/75 leading-relaxed">I trained in Transactional Analysis at The Berne Institute, an internationally recognised training institute, under Ian Stewart, author of Eric Berne (Sage Publications) and co-author of TA Today (Lifespace Publishing). My private practice began in 2005, as a student under supervision.</p>
                            <p className="text-foreground/75 leading-relaxed">Further reading: <a href="https://ericberne.com/key-figures-in-counseling-and-psychotherapy-eric-berne/" target="_blank" rel="noopener noreferrer">Eric Berne by Ian Stewart</a>; <a href="https://winstonebooks.co.uk/products/9781870244022" target="_blank" rel="noopener noreferrer">TA Today by Ian Stewart and Vann Joines</a>; <Link to="/recommended-books">More recommended books</Link>.</p>
                        </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 py-8 last:pb-0">
                        <h2 className="font-serif text-2xl text-primary">Ethics</h2>
                        <p className="text-foreground/75 leading-relaxed max-w-3xl">As a member of the BACP, I am bound by its framework for ethical conduct and good practice in counselling and psychotherapy and am subject to its Professional Conduct Procedure.</p>
                    </div>
                </div>
            </section>

            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                    <h2 className="font-serif text-3xl text-primary mb-8">Areas of specialism</h2>
                    <p className="text-foreground/70 mb-8 max-w-2xl">Select an area to read more about it and how I can help.</p>
                    <div className="flex flex-wrap gap-3">
                        {SPECIALISMS.map((s) => (
                            <Link key={s.slug} to={`/specialisms/${s.slug}`} className="rounded-full bg-card border border-border/70 px-5 py-2.5 text-sm text-foreground/80 hover:border-accent hover:text-primary transition-colors">{s.title}</Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                <h2 className="font-serif text-3xl text-primary mb-10">How I work</h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {VALUES.map((v) => (
                        <div key={v.t} className="rounded-2xl border border-border/70 bg-card p-7">
                            <h3 className="font-serif text-xl text-primary">{v.t}</h3>
                            <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{v.d}</p>
                        </div>
                    ))}
                </div>
            </section>

            <ClientReviews showRating />

            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 pb-24">
                <div className="bg-primary text-primary-foreground p-10 sm:p-14 text-center">
                    <h2 className="font-serif text-3xl">Let's talk about what you need.</h2>
                    <p className="mt-4 text-primary-foreground/80 max-w-lg mx-auto">A first conversation is free and confidential: a chance to see whether we're the right fit.</p>
                    <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                        Book a free chat <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
