import React, { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, Phone, Mail, MapPin, CheckCircle2, Loader2, Send, AlertCircle, Clock, ShieldCheck, MessageCircle, CalendarCheck } from 'lucide-react';
import pocketbaseClient from '@/lib/pocketbase-client';
import { trackLead } from '@/lib/trackLead';
import { IMAGES } from '@/data';
const ROOM_IMG = '/individual-therapy-room.webp';
const CHALLENGES = [{
  label: 'Anxiety',
  to: '/specialisms/anxiety'
}, {
  label: 'Identity and self-worth',
  to: '/specialisms/identity-and-self-worth'
}, {
  label: 'Addiction and recovery',
  to: '/specialisms/addiction-and-recovery'
}, {
  label: 'Abuse and coercion',
  to: '/specialisms/abuse-and-coercive-dynamics'
}, {
  label: 'Grief and loss',
  to: '/specialisms/grief-and-loss'
}, {
  label: 'Trauma',
  to: '/specialisms/trauma-and-post-traumatic-growth'
}, {
  label: 'Life transitions',
  to: '/specialisms/personal-and-professional-transitions'
}, {
  label: 'Relationships',
  to: '/couples-counselling'
}];
const STEPS = [{
  n: '01',
  title: 'Get in touch',
  body: 'Send a confidential message or call. You do not need to have the right words ready. A short note about what is bringing you is enough.'
}, {
  n: '02',
  title: 'A first conversation',
  body: 'We start with a free initial conversation so you can get a sense of how I work, and whether it feels like a good fit, before any commitment.'
}, {
  n: '03',
  title: 'Agree a rhythm',
  body: 'If we decide to work together, we agree a regular time, in person at 19 Binswood Street or online. You can come weekly, or at a pace that suits you. There is no lock-in contract.'
}];
const FAQS = [{
  q: 'Who is individual therapy for?',
  a: 'Individual therapy is for adults who want a private, one-to-one space. People come with anxiety, low mood, grief, trauma, relationship patterns, addiction, questions of identity, or a sense that something in life is not working. You do not need a diagnosis, and you do not need to be in crisis.'
}, {
  q: 'How is this different from couples or family work?',
  a: 'Individual therapy is just you and me. The focus is your inner life, your history and the patterns that show up in relationships and work. If the difficulty sits mainly between you and a partner or family, couples counselling or family therapy may be a better fit, and we can talk that through.'
}, {
  q: 'Where do sessions take place?',
  a: 'Face-to-face sessions are held in the therapy room on the top floor of 19 Binswood Street, Leamington Spa, CV32 5RW. Online sessions are available across the UK if meeting from home feels easier, or if you live further afield.'
}, {
  q: 'How long are sessions, and what do they cost?',
  a: 'One-to-one sessions are typically 60 minutes. Fees depend on the type of work. I share current fees when we first get in touch, and I keep some lower-fee spaces for people on limited incomes. There is no charge for the initial conversation.'
}, {
  q: 'How many sessions will I need?',
  a: 'Therapy can be short or longer term. It is unusual for the work to last fewer than six sessions, and some people continue for much longer. We review as we go, and you decide the pace. You are not locked into a package.'
}, {
  q: 'Are sessions confidential?',
  a: 'Yes. What you say stays in the room, except where there is a serious risk of harm to you or someone else, or where the law requires otherwise. I am an Individual Member of the BACP and work to its ethical framework, including regular supervision.'
}];
const IndividualTherapyPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const handleChange = e => setForm(f => ({
    ...f,
    [e.target.name]: e.target.value
  }));
  const handleSubmit = async e => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setError('');
    try {
      await pocketbaseClient.collection('bookings').create({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        service: 'Counselling',
        audience: 'Individual',
        status: 'new'
      });
      setStatus('done');
      trackLead('Individual therapy enquiry', 'Counselling', 'Individual');
    } catch {
      setError('Something went wrong sending your message. Please try again, or call +44 7343 055940.');
      setStatus('idle');
    }
  };
  return <div>
            <Seo title="Individual Therapy | Andrew Boyton, Leamington Spa" description="Confidential one-to-one counselling and psychotherapy in Leamington Spa and online. Individual Member of BACP. Anxiety, trauma, grief and life transitions." path="/individual-therapy" />
            <Helmet>
                <title>Individual Therapy | Andrew Boyton, Leamington Spa</title>
                <meta name="description" content="Confidential one-to-one counselling and psychotherapy in Leamington Spa and online. Individual Member of BACP. Anxiety, trauma, grief and life transitions." />
                <meta name="keywords" content="individual therapy Leamington Spa, one to one counselling Warwickshire, private psychotherapy Leamington Spa, individual counselling online UK, therapist Leamington Spa" />
                <meta property="og:title" content="Individual Therapy | Andrew Boyton, Leamington Spa" />
                <meta property="og:description" content="A confidential one-to-one space for adults, in person at 19 Binswood Street, Leamington Spa, and online across the UK." />
                <meta property="og:url" content="https://andrewboyton.com/individual-therapy" />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Individual Therapy | Andrew Boyton, Leamington Spa" />
                <meta name="twitter:description" content="Confidential individual counselling and psychotherapy in Leamington Spa and online with Andrew Boyton, Individual Member of BACP." />
                <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Individual Therapy',
          serviceType: 'Individual Counselling and Psychotherapy',
          description: 'Confidential one-to-one counselling and psychotherapy for adults, in person in Leamington Spa and online across the UK.',
          provider: {
            '@type': 'Person',
            name: 'Andrew Boyton',
            jobTitle: 'Counsellor and Psychotherapist',
            telephone: '+447343055940',
            email: 'enquiries@andrewboyton.com'
          },
          areaServed: [{
            '@type': 'City',
            name: 'Leamington Spa'
          }, {
            '@type': 'AdministrativeArea',
            name: 'Warwickshire'
          }, {
            '@type': 'Country',
            name: 'United Kingdom'
          }],
          url: 'https://andrewboyton.com/individual-therapy'
        })}</script>
                <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [{
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://andrewboyton.com/'
          }, {
            '@type': 'ListItem',
            position: 2,
            name: 'Counselling',
            item: 'https://andrewboyton.com/services'
          }, {
            '@type': 'ListItem',
            position: 3,
            name: 'Individual Therapy',
            item: 'https://andrewboyton.com/individual-therapy'
          }]
        })}</script>
                <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map(item => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a
            }
          }))
        })}</script>
            </Helmet>

            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 pt-16 pb-14 lg:pt-24 lg:pb-20 grid gap-12 lg:grid-cols-2 items-center">
                    <div className="fade-up">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-5">
                            Therapy, for you · Leamington Spa
                        </p>
                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] leading-[0.95] text-primary">Individual Therapy</h1>
                        <p className="mt-7 text-lg leading-relaxed text-foreground/75 max-w-md">Confidential counselling and psychotherapy, in person in Leamington Spa or online. A safe place to start from wherever you are.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#contact" className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors">
                                Book a free chat
                            </a>
                            <Link to="/contact" className="inline-flex items-center gap-2 border border-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                                Ask a question
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-md">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
                        <p className="mt-7 text-sm text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1"><span className="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check text-accent"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>Registered</span><span className="text-border">/</span><span>Individual Member of BACP</span></p>
                    </div>
                    <div className="overflow-hidden">
                        {/* eslint-disable-next-line react/no-unknown-property */}
                        <img src={ROOM_IMG} width="1200" height="686" alt="A quiet therapy armchair in warm afternoon light, the kind of room used for individual therapy in Leamington Spa" className="w-full aspect-[16/11] object-cover" fetchPriority="high" decoding="async" />
                    </div>
                </div>
            </section>

            <section className="bg-accent text-accent-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="font-serif text-xl sm:text-2xl">
                        Not sure yet? Start with a free initial conversation.
                    </p>
                    <a href="#contact" className="inline-flex items-center justify-center bg-primary px-5 py-3 text-[12px] tracking-[0.16em] uppercase text-primary-foreground shrink-0">
                        Ask a question
                    </a>
                </div>
            </section>

            <section className="bg-secondary/50 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary text-center leading-[1.05] max-w-xl mx-auto">
                        A private practice, not a waiting list.
                    </h2>
                    <div className="mt-14 grid gap-10 md:grid-cols-3">
                        {[{
            icon: MessageCircle,
            title: 'One practitioner',
            body: 'You work with me throughout, not a rota of therapists. The relationship is the work, and it has time to deepen.'
          }, {
            icon: ShieldCheck,
            title: 'Confidential by design',
            body: 'Sessions are private, held to BACP ethical standards, and supported by regular clinical supervision.'
          }, {
            icon: CalendarCheck,
            title: 'In the room, or at home',
            body: 'Weekday appointments, including early mornings and evenings, and some Saturdays. Face to face in Leamington Spa, or online.'
          }].map(item => {
            const Icon = item.icon;
            return <div key={item.title} className="text-center px-4">
                                    <Icon size={28} strokeWidth={1.4} className="mx-auto text-primary" />
                                    <h3 className="font-serif text-2xl text-primary mt-4">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">{item.body}</p>
                                </div>;
          })}
                    </div>
                </div>
            </section>

            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 lg:py-24">
                    <div className="max-w-2xl">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">What people bring</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            Here for the ordinary and the overwhelming.
                        </h2>
                        <p className="mt-5 text-foreground/70 leading-relaxed">
                            Mental health is not a fixed state. Most of us move up and down it across a lifetime.
                            Individual therapy is a place to think about what is happening now, and what keeps
                            repeating, without having to perform being fine.
                        </p>
                    </div>
                    <div className="mt-10 flex flex-wrap gap-3">
                        {CHALLENGES.map(c => <Link key={c.label} to={c.to} className="rounded-full border border-border bg-card px-4 py-2.5 text-sm text-foreground/80 hover:border-accent hover:text-accent transition-colors">
                                {c.label}
                            </Link>)}
                    </div>
                    <Link to="/services" className="mt-8 inline-flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-primary hover:text-accent">
                        All counselling services <ArrowRight size={14} />
                    </Link>
                </div>
            </section>

            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <div className="max-w-xl">
                        <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05]">How it works</h2>
                        <p className="mt-4 text-primary-foreground/70 leading-relaxed">
                            Come once to see if it fits, or come every week. There is no contract locking you in.
                            Wherever you are starting from, we begin there.
                        </p>
                    </div>
                    <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-3 border border-white/10">
                        {STEPS.map(step => <li key={step.n} className="bg-primary p-8">
                                <p className="text-[11px] tracking-[0.22em] uppercase text-accent">Step {step.n}</p>
                                <h3 className="font-serif text-2xl mt-3">{step.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{step.body}</p>
                            </li>)}
                    </ol>
                </div>
            </section>

            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">How I work</p>
                        <h2 className="font-serif text-4xl text-primary leading-[1.08]">
                            An integrative approach, shaped around you.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed">
                            I draw on psychodynamic, humanistic, existential and relational thinking, including
                            the R-Model, rather than fitting you to a single method. Some sessions are mostly
                            conversation. Others use a specific reflection when it would help. You set the pace.
                        </p>
                        <p className="mt-4 text-foreground/75 leading-relaxed">
                            The same practice also offers{' '}
                            <Link to="/couples-counselling" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">couples counselling</Link>
                            {' '}and{' '}
                            <Link to="/family-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">family therapy</Link>
                            {' '}when the difficulty is shared, and{' '}
                            <Link to="/leamington-spa-counselling" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">counselling in Leamington Spa</Link>
                            {' '}for people looking locally. If you would prefer to meet outdoors, you can also explore{' '}
                            <Link to="/walk-and-talk-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">walk and talk therapy</Link>.
                        </p>
                        <Link to="/modalities" className="mt-7 inline-flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-primary hover:text-accent">
                            Read about modalities <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="overflow-hidden">
                        <img src={IMAGES.portrait} width="1200" height="1200" alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors" className="w-full aspect-[4/5] object-cover object-top" loading="lazy" decoding="async" />
                    </div>
                </div>
            </section>

            <section className="bg-secondary/40 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[{
          icon: MapPin,
          label: 'In person',
          value: 'Top Floor, Therapy Room, 19 Binswood Street, Leamington Spa, CV32 5RW'
        }, {
          icon: Clock,
          label: 'Sessions',
          value: 'Typically 60 minutes. Weekdays, including evenings, and some Saturdays.'
        }, {
          icon: Phone,
          label: 'Call',
          value: '+44 7343 055940',
          href: 'tel:+447343055940'
        }, {
          icon: Mail,
          label: 'Email',
          value: 'enquiries@andrewboyton.com',
          href: 'mailto:enquiries@andrewboyton.com'
        }].map(item => {
          const Icon = item.icon;
          return <div key={item.label}>
                                <Icon size={16} className="text-accent" />
                                <p className="mt-3 text-[10px] uppercase tracking-widest text-muted-foreground">{item.label}</p>
                                {item.href ? <a href={item.href} className="mt-1 block text-sm text-primary hover:text-accent">{item.value}</a> : <p className="mt-1 text-sm text-foreground/80 leading-relaxed">{item.value}</p>}
                            </div>;
        })}
                </div>
            </section>

            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <h2 className="font-serif text-4xl text-primary">Questions about individual therapy</h2>
                    <div className="mt-10 divide-y divide-border border-y border-border">
                        {FAQS.map(item => <div key={item.q} className="py-6 grid gap-2 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
                                <h3 className="font-serif text-xl text-primary leading-snug">{item.q}</h3>
                                <p className="text-sm leading-relaxed text-foreground/75">{item.a}</p>
                            </div>)}
                    </div>
                    <p className="mt-6 text-sm text-muted-foreground">
                        More answers on the <Link to="/faq" className="underline underline-offset-4 hover:text-accent">frequently asked questions</Link> page.
                    </p>
                </div>
            </section>

            <section id="contact" className="scroll-mt-24 bg-secondary/60 border-t border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-14 lg:grid-cols-2">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">Let&apos;s begin</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            A first conversation, when you are ready.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed max-w-md">
                            Send a message and I will reply personally, usually within 24 hours. Or call if that
                            feels simpler. Nothing you write here is shared.
                        </p>
                        <a href="tel:+447343055940" className="mt-8 inline-flex items-center gap-2 text-sm text-primary hover:text-accent">
                            <Phone size={15} className="text-accent" /> +44 7343 055940
                        </a>
                        <p className="mt-5 text-sm text-muted-foreground">
                            See current <Link to="/fees" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">fees and practical information</Link>.
                        </p>
                    </div>
                    <div className="bg-card border border-border p-7 sm:p-9">
                        {status === 'done' ? <div className="flex flex-col items-center text-center py-12">
                                <CheckCircle2 size={44} className="text-accent" />
                                <h3 className="font-serif text-2xl text-primary mt-5">Message received</h3>
                                <p className="mt-3 text-sm text-foreground/70 max-w-sm">
                                    Thank you. I will read what you have sent and reply personally, usually within 24 hours.
                                </p>
                            </div> : <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label htmlFor="it-name" className="block text-[11px] uppercase tracking-widest text-muted-foreground">Name</label>
                                    <input id="it-name" name="name" required value={form.name} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="it-email" className="block text-[11px] uppercase tracking-widest text-muted-foreground">Email</label>
                                    <input id="it-email" name="email" type="email" required value={form.email} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="it-phone" className="block text-[11px] uppercase tracking-widest text-muted-foreground">Phone <span className="normal-case tracking-normal">(optional)</span></label>
                                    <input id="it-phone" name="phone" value={form.phone} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="it-message" className="block text-[11px] uppercase tracking-widest text-muted-foreground">What would you like support with?</label>
                                    <textarea id="it-message" name="message" required rows={4} value={form.message} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none" />
                                </div>
                                {error && <p className="text-sm text-destructive flex items-start gap-2">
                                        <AlertCircle size={15} className="mt-0.5 shrink-0" /> {error}
                                    </p>}
                                <button type="submit" disabled={status === 'loading'} className="w-full inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-accent-foreground disabled:opacity-60">
                                    {status === 'loading' ? <><Loader2 size={15} className="animate-spin" /> Sending</> : <><Send size={14} /> Send a confidential message</>}
                                </button>
                            </form>}
                    </div>
                </div>
            </section>
        </div>;
};
export default IndividualTherapyPage;