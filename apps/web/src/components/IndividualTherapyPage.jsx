import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import JsonLd from '@/components/JsonLd';
import { ArrowRight, Phone, Mail, MapPin, CheckCircle2, Loader2, Send, AlertCircle, Clock, ShieldCheck, MessageCircle, CalendarCheck } from 'lucide-react';
import { submitForm } from '@/lib/submit-form';
import { goToThankYou } from '@/lib/lead-handoff';
import { IMAGES } from '@/data';
import { CONTACT, ADDRESS } from '@/config/site';
import Img from '@/components/Img';
const ROOM_IMG = '/individual-therapy-room-bw.webp';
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
  body: 'Drop me a message or ring. Half-formed is fine. Plenty of first emails say some version of “I’m not sure where to begin”.'
}, {
  n: '02',
  title: 'A first conversation',
  body: 'First, a free 15-minute call, then a free 30-minute session, with no obligation to continue. You get a feel for me, and I get a sense of what you’re carrying.'
}, {
  n: '03',
  title: 'Agree a rhythm',
  body: 'If it feels right, we agree a regular slot, in person at 19 Binswood Street or online. Weekly suits most people. Some prefer a slower rhythm. There’s no contract tying you in.'
}];
const FAQS = [{
  q: 'Who is individual therapy for?',
  a: 'Adults who want a private place to think out loud. People bring anxiety, low mood, grief, trauma, addiction, questions about identity, or a pattern in their relationships they’re tired of repeating. Some can’t name it at all yet. You don’t need a diagnosis, and you don’t have to be in crisis to come.'
}, {
  q: 'How is this different from couples or family work?',
  a: 'Here it’s just you and me, and the focus is your story: where you’ve come from, what goes on inside, and how that shows up at home and at work. If the trouble really lives between you and a partner, or within your family, couples counselling or family therapy might be the better route. We can work that out together.'
}, {
  q: 'Where do sessions take place?',
  a: 'Face-to-face sessions are held in the therapy room on the top floor of 19 Binswood Street, Leamington Spa, CV32 5RW. Online sessions are available across the UK, if meeting from home feels easier or you live further afield.'
}, {
  q: 'How long are sessions, and what do they cost?',
  a: 'One-to-one sessions are typically 60 minutes. Fees depend on the type of work. I share current fees when we first get in touch, and I keep some lower-fee spaces for people on limited incomes. The first 15-minute call and 30-minute session are free.'
}, {
  q: 'How many sessions will I need?',
  a: 'Honestly, it depends. Some people come for a few months, some for much longer. It’s unusual for the work to last fewer than six sessions. We check in on how it’s going along the way, and the pace is yours. There’s no package to sign up to.'
}, {
  q: 'Are sessions confidential?',
  a: 'Yes. What you say stays in the room, except where there is a serious risk of harm to you or someone else, or where the law requires otherwise. I’m an Individual Member of BACP and work to its Ethical Framework, which includes regular supervision.'
}];
const IndividualTherapyPage = () => {
  const navigate = useNavigate();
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
      await submitForm({
        kind: 'enquiry',
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        service: 'Counselling'
      });
      goToThankYou(navigate, { formName: 'Individual therapy enquiry', kind: 'enquiry', service: 'Counselling', audience: 'Individual' });
    } catch {
      setError(`Something went wrong sending your message. Please try again, or call ${CONTACT.phoneDisplay}.`);
      setStatus('idle');
    }
  };
  return <div>
            <JsonLd>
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
            telephone: CONTACT.phone,
            email: CONTACT.email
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
            </JsonLd>

            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 pt-16 pb-14 lg:pt-24 lg:pb-20 grid gap-12 lg:grid-cols-2 items-center">
                    <div className="fade-up">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-5">
                            Therapy, for you · Leamington Spa
                        </p>
                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] leading-[0.95] text-primary">Individual Therapy</h1>
                        <p className="mt-7 text-lg leading-relaxed text-foreground/75 max-w-md">There’s rarely one reason people get in touch. A marriage has gone quiet. Sleep has gone. Or nothing dramatic has happened at all, and that’s the trouble. Individual therapy gives you an hour that’s yours, to talk properly, in Leamington Spa or online.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#contact" className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors">
                                Book a free initial conversation
                            </a>
                            <Link to="/contact" className="inline-flex items-center gap-2 border border-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                                Ask a question
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-md">Your first step: a free 15-minute call, then a free 30-minute session, with no obligation to continue.</p>
                        <p className="mt-7 text-sm text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1"><span className="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check text-accent"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>Individual Member of BACP</span><span aria-hidden="true">·</span><span>In practice since 2005</span></p>
                    </div>
                    <div className="overflow-hidden">
                        {/* eslint-disable-next-line react/no-unknown-property */}
                        <Img src={ROOM_IMG} width="1200" height="825" alt="Black-and-white photograph of a quiet counselling room on a winter afternoon: a client seen from behind in an armchair by a tall sash window, with an empty chair facing them" className="w-full aspect-[16/11] object-cover" fetchPriority="high" decoding="async" />
                    </div>
                </div>
            </section>

            <section className="bg-accent text-accent-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="font-serif text-xl sm:text-2xl">
                        Not sure yet? Start with a free 15-minute call.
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
            body: 'You see me. Same chair, same person, every week. That matters more than most people expect, because so much of the work happens in the relationship itself.'
          }, {
            icon: ShieldCheck,
            title: 'Confidential by design',
            body: 'What’s said in the room stays there. I follow the BACP Ethical Framework, and I take my own work to supervision regularly.'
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
                            Nobody stays on an even keel for a whole life. I certainly haven’t. There are months
                            when we manage, and months when we really don’t. This is somewhere to look at what’s
                            going on now, and at whatever keeps coming back round, without the effort of seeming fine.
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
                            Try a session and see. No contract, and no bundle of sessions to pay for up front.
                            You start where you are, which is the only place anyone can start.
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
                            I trained in Transactional Analysis at the Berne Institute and have been in practice
                            since 2005. Along the way I’ve borrowed from psychodynamic, humanistic and existential
                            work, and built a relational framework of my own, the R-Model. In practice, that means
                            there’s no script. Some weeks we just talk. Now and then I’ll suggest an exercise if it
                            might help. You decide how fast we go.
                        </p>
                        <p className="mt-4 text-foreground/75 leading-relaxed">
                            The same practice also offers{' '}
                            <Link to="/couples-counselling" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">couples counselling</Link>
                            {' '}and{' '}
                            <Link to="/family-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">family therapy</Link>
                            {' '}when the difficulty is shared, and{' '}
                            <Link to="/leamington-spa-counselling" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">counselling in Leamington Spa</Link>
                            {' '}for people looking locally. If you’d prefer to meet outdoors, you can also explore{' '}
                            <Link to="/walk-and-talk-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">walk and talk therapy</Link>.
                        </p>
                        <Link to="/modalities" className="mt-7 inline-flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-primary hover:text-accent">
                            Read about modalities <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="overflow-hidden">
                        <Img src={IMAGES.portrait} width="1200" height="1200" alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors" className="w-full aspect-[4/5] object-cover object-top" loading="lazy" decoding="async" />
                    </div>
                </div>
            </section>

            <section className="bg-secondary/40 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[{
          icon: MapPin,
          label: 'In person',
          value: ADDRESS.lineWithRoom
        }, {
          icon: Clock,
          label: 'Sessions',
          value: 'Typically 60 minutes. Weekdays, including evenings, and some Saturdays.'
        }, {
          icon: Phone,
          label: 'Call',
          value: CONTACT.phoneDisplay,
          href: CONTACT.telHref
        }, {
          icon: Mail,
          label: 'Email',
          value: CONTACT.email,
          href: CONTACT.mailtoHref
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
                            A first conversation, when you’re ready.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed max-w-md">
                            Write a few lines and I’ll answer them myself, normally within one working day. Or pick
                            up the phone if that’s easier. Whatever you send stays private.
                        </p>
                        <a href={CONTACT.telHref} className="mt-8 inline-flex items-center gap-2 text-sm text-primary hover:text-accent">
                            <Phone size={15} className="text-accent" /> {CONTACT.phoneDisplay}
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
                                    Thank you. I will read what you have sent and reply personally, usually within one working day.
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