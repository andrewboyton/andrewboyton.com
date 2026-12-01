import React from 'react';
import { Link } from 'react-router';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import { IMAGES } from '@/data';
import { CONTACT } from '@/config/site';
import Img from '@/components/Img';

const PHONE_DISPLAY = CONTACT.phoneDisplay;
const PHONE_TEL = CONTACT.phone;
const EMAIL = CONTACT.email;
const MAILTO = `${CONTACT.mailtoHref}?subject=Media%20enquiry`;

const TOPICS = [
    'Relationships, couples and communication',
    'Relationship breakdown, separation and rebuilding trust',
    'Anxiety and everyday stress',
    'Grief and loss',
    'Trauma and post-traumatic growth',
    'Identity and self-worth',
    'Neurodivergence, autism and ADHD',
    'Addiction and recovery',
    'Abuse and coercive dynamics',
    'Life transitions, work and psychological safety',
    'What therapy is really like: how it works, what it costs and how to choose a therapist',
];

const HELP = [
    'Expert comment and quotes for print and online articles',
    'Interviews for radio, television and podcasts',
    'Background briefings for features and research',
    'Articles and opinion pieces on relationships and emotional wellbeing',
];

const ENQUIRY_ITEMS = [
    'your name and publication, programme or organisation',
    'the topic or angle of your piece',
    'the format (written comment, live or recorded interview)',
    'your deadline.',
];

const ETHICS = [
    'I never discuss clients, or confirm whether someone is or has been a client.',
    'I do not provide client case studies or put journalists in touch with clients.',
    'I do not comment on the mental health of named individuals, including public figures, whom I have not assessed.',
    'I will not offer a diagnosis or treatment advice through the media.',
];

const MediaPage = () => {
    return (
        <div>
            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">About · Media</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        Media enquiries
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        Journalists, producers, researchers and podcast hosts are very welcome to get in touch.
                    </p>
                    <p className="mt-4 text-primary-foreground/75 leading-relaxed max-w-xl">
                        I am a counsellor and psychotherapist based in Leamington Spa, working with individuals, couples and families face to face and online. I am happy to offer considered, accessible comment on relationships, emotional wellbeing and the realities of therapy.
                    </p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a href={MAILTO} className="inline-flex items-center justify-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                            Email a media enquiry <ArrowRight size={15} />
                        </a>
                        <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center justify-center gap-2 border border-white/30 px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground font-semibold hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                            <Phone size={15} /> Call {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>

            {/* About Andrew */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                    <div className="grid gap-12 md:grid-cols-[minmax(15rem,0.7fr)_minmax(0,1.3fr)] md:items-start">
                        <div className="md:sticky md:top-24">
                            <div className="flex items-center gap-3 mb-5">
                                <span className="w-8 h-px bg-accent" />
                                <p className="text-[11px] uppercase tracking-[0.30em] text-accent">About Andrew</p>
                            </div>
                            <div className="rounded-2xl overflow-hidden">
                                {/* eslint-disable-next-line react/no-unknown-property */}
                                <Img src={IMAGES.portrait} width="1200" height="1200" alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa" fetchPriority="high" decoding="async" className="w-full object-cover" />
                            </div>
                        </div>
                        <div className="max-w-3xl text-foreground/75 leading-relaxed">
                            <p>Andrew Boyton has been supporting individuals, couples and families since 2005. He is an Individual Member of the British Association for Counselling and Psychotherapy (BACP) and holds a Post Graduate Clinical Diploma and an MSc from Middlesex University. He trained in Transactional Analysis at The Berne Institute.</p>
                            <p className="mt-5">His practice is relational and human, focusing on how people make sense of themselves, their relationships and the difficult experiences that shape them.</p>
                            <p className="mt-7">
                                <Link to="/about" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">Read more about Andrew</Link> · <Link to="/approach" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">His therapeutic approach</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Topics I can comment on */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Topics I can comment on</h2>
                    <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2 max-w-4xl">
                        {TOPICS.map((t) => (
                            <li key={t} className="flex gap-3 text-foreground/75 leading-relaxed">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span>{t}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-foreground/70 leading-relaxed max-w-2xl">
                        If your story sits near one of these areas, please ask. If it falls outside my experience, I will say so, and where I can I will suggest a more suitable source.
                    </p>
                </div>
            </section>

            {/* How I can help */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">How I can help</h2>
                    <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2 max-w-4xl">
                        {HELP.map((h) => (
                            <li key={h} className="flex gap-3 text-foreground/75 leading-relaxed">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span>{h}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-foreground/70 leading-relaxed max-w-2xl">
                        Interviews can be arranged in person in Leamington Spa, by phone or by video call.
                    </p>
                </div>
            </section>

            {/* Making an enquiry */}
            <section className="bg-secondary/40 border-y border-border/60">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-20">
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Making an enquiry</h2>
                    <p className="mt-5 text-foreground/70 leading-relaxed max-w-xl">To help me respond well, please include:</p>
                    <ul className="mt-5 space-y-3 max-w-xl">
                        {ENQUIRY_ITEMS.map((e) => (
                            <li key={e} className="flex gap-3 text-foreground/75 leading-relaxed">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span>{e}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-7 text-foreground/70 leading-relaxed max-w-xl">
                        I understand that media work often runs to tight deadlines and will reply as quickly as I can.
                    </p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 max-w-xl">
                        <a href={MAILTO} className="group flex items-center gap-4 border border-border/70 bg-card px-6 py-6 hover:border-accent/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                            <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-accent/10 text-accent">
                                <Mail size={20} />
                            </span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">Email</span>
                                <span className="block font-serif text-lg text-primary group-hover:text-accent transition-colors break-all">{EMAIL}</span>
                            </span>
                        </a>
                        <a href={`tel:${PHONE_TEL}`} className="group flex items-center gap-4 border border-border/70 bg-card px-6 py-6 hover:border-accent/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                            <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-accent/10 text-accent">
                                <Phone size={20} />
                            </span>
                            <span>
                                <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">Phone</span>
                                <span className="block font-serif text-lg text-primary group-hover:text-accent transition-colors">{PHONE_DISPLAY}</span>
                            </span>
                        </a>
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">Please use &ldquo;Media enquiry&rdquo; in the subject line.</p>
                </div>
            </section>

            {/* Ethical boundaries */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-5 sm:px-8 py-20">
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">Ethical boundaries</h2>
                    <p className="mt-5 text-foreground/70 leading-relaxed max-w-2xl">
                        As a BACP member, I work within the BACP Ethical Framework. This means:
                    </p>
                    <ul className="mt-6 space-y-3 max-w-2xl">
                        {ETHICS.map((e) => (
                            <li key={e} className="flex gap-3 text-foreground/75 leading-relaxed">
                                <span className="mt-2.5 w-5 h-px shrink-0 bg-accent" aria-hidden="true" />
                                <span>{e}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-7 text-foreground/70 leading-relaxed max-w-2xl">
                        Within those boundaries, I am glad to help explain how people experience relationships and emotional difficulties, and how therapy can help.
                    </p>
                </div>
            </section>

            {/* Looking for therapy? */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-16 text-center">
                    <h2 className="font-serif text-3xl">Looking for therapy rather than media comment?</h2>
                    <p className="mt-4 text-primary-foreground/80 leading-relaxed max-w-lg mx-auto">
                        If you are getting in touch about counselling or psychotherapy for yourself, your relationship or your family, please use the contact page instead. The first step is a free initial conversation (a 15-minute phone call, then a 30-minute session), with no obligation to continue.
                    </p>
                    <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white font-semibold hover:bg-accent/85 transition-colors">
                        Go to the contact page <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default MediaPage;
