import React, { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, Phone, Mail, MapPin, CheckCircle2, Loader2, Send, AlertCircle, ShieldCheck, Users, HeartHandshake, Eye, MessageSquare, Sparkles } from 'lucide-react';
import pocketbaseClient from '@/lib/pocketbase-client';
import { trackLead } from '@/lib/trackLead';
import { IMAGES } from '@/data';
const IDEAL_FOR = [{
  icon: MessageSquare,
  title: 'Repeating relational patterns',
  body: 'You notice the same dynamics showing up in relationships and want to understand them from the inside, with others doing the same.'
}, {
  icon: HeartHandshake,
  title: 'Loneliness or disconnection',
  body: 'You feel alone with what you carry and would value being met by people working through similar things.'
}, {
  icon: Eye,
  title: 'Wanting to be seen',
  body: 'You are ready to be witnessed, gently, in a small group where reflection and honest feedback are part of the work.'
}, {
  icon: Sparkles,
  title: 'Growth alongside others',
  body: 'You learn from other people\'s experiences and want your therapy to include more than one perspective.'
}];
const EXPECTATIONS = [{
  n: '01',
  title: 'A contained, confidential space',
  body: 'The group is small and facilitated. What is shared stays within it. We agree ground rules together at the outset so everyone knows what to expect.'
}, {
  n: '02',
  title: 'Your pace, your contribution',
  body: 'No one is asked to speak before they are ready. Listening is participation too. Over time, most people find themselves saying more than they thought they would.'
}, {
  n: '03',
  title: 'Patterns that surface in real time',
  body: 'Group therapy is where relational habits become visible. The way we relate in the room often mirrors the way we relate outside it, and that is where the work begins.'
}, {
  n: '04',
  title: 'Facilitated, not left to manage alone',
  body: 'I hold the frame and support the process, so the group stays safe and constructive, even when the material is tender.'
}];
const FAQS = [{
  q: 'What is group therapy?',
  a: 'Group therapy is a form of counselling or psychotherapy that takes place with a small number of people, led by a facilitator. Rather than working one-to-one, you explore what is bringing you in the company of others who are doing the same. The group itself becomes part of the therapy.'
}, {
  q: 'Who is group therapy for?',
  a: 'Group therapy suits adults who want to understand themselves in relation to others. It can help if you notice repeating patterns in relationships, feel isolated, struggle with closeness or conflict, or simply want the experience of being met by people working through similar things. You do not need a diagnosis, and you do not need to be in crisis.'
}, {
  q: 'How is it different from individual therapy?',
  a: 'Individual therapy is just you and the therapist. Group therapy adds other people, which means your relational patterns can be noticed and worked with as they happen, rather than only described afterwards. Many people find the two complement each other. If you are already in individual therapy, we can talk about whether a group would add something.'
}, {
  q: 'Will I have to speak in front of everyone?',
  a: 'No. You are never forced to speak, and listening is a valued form of participation. Most people find that, over time, they choose to share more than they expected to. The pace is yours, and the facilitator helps keep the space safe enough for that to happen naturally.'
}, {
  q: 'How many people are in a group?',
  a: 'Groups are kept small, typically between five and eight members, so there is room for everyone and the work stays personal. The exact size depends on the group that is forming.'
}, {
  q: 'Is what I share confidential?',
  a: 'Yes. Confidentiality is essential to a safe group. Every member agrees to keep what is shared within the room, and I work to BACP ethical standards, including regular clinical supervision. The limits to confidentiality are the same as in individual therapy: where there is a serious risk of harm, or where the law requires it.'
}, {
  q: 'Where do groups meet?',
  a: 'Groups can meet in person in Leamington Spa, CV32 5RW.'
}, {
  q: 'How do I find out more or join a group?',
  a: 'Send a confidential message using the form below, or call. We will have a private conversation about what you are looking for, whether a group is the right fit, and what is currently forming. There is no charge for that first conversation, and no obligation.'
}];
const GroupTherapyPage = () => {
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
        audience: 'Group',
        status: 'new'
      });
      setStatus('done');
      trackLead('Group therapy enquiry', 'Counselling', 'Group');
    } catch {
      setError('Something went wrong sending your message. Please try again, or call +44 7343 055940.');
      setStatus('idle');
    }
  };
  return <div>
            <Seo title="Group Therapy in Leamington Spa | Andrew Boyton" description="Group therapy in Leamington Spa and online. A small, facilitated space to understand relational patterns, ease loneliness and grow alongside others." path="/group-therapy" />
            <Helmet>
                <title>Group Therapy in Leamington Spa | Andrew Boyton</title>
                <meta name="description" content="Group therapy in Leamington Spa and online. A small, facilitated space to understand relational patterns, ease loneliness and grow alongside others." />
                <meta name="keywords" content="group therapy Leamington Spa, group counselling Warwickshire, relational group therapy online UK, attachment group therapy, therapist Leamington Spa" />
                <meta property="og:title" content="Group Therapy in Leamington Spa | Andrew Boyton" />
                <meta property="og:description" content="Group therapy in Leamington Spa and online. A small, facilitated space to understand relational patterns, ease loneliness and grow alongside others." />
                <meta property="og:url" content="https://andrewboyton.com/group-therapy" />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Group Therapy in Leamington Spa | Andrew Boyton" />
                <meta name="twitter:description" content="Group therapy in Leamington Spa and online. A small, facilitated space to understand relational patterns, ease loneliness and grow alongside others." />
                <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Group Therapy',
          serviceType: 'Group Counselling and Psychotherapy',
          description: 'A small, facilitated group therapy space for adults to understand relational patterns, ease loneliness and grow alongside others, in person in Leamington Spa and online.',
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
          url: 'https://andrewboyton.com/group-therapy'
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
            name: 'Group Therapy',
            item: 'https://andrewboyton.com/group-therapy'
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

            {/* Hero */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 pt-16 pb-14 lg:pt-24 lg:pb-20 grid gap-12 lg:grid-cols-2 items-center">
                    <div className="fade-up">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-5">Group therapy, together · Leamington Spa</p>
                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] leading-[0.95] text-primary">Group therapy in Leamington Spa</h1>
                        <p className="mt-7 text-lg leading-relaxed text-foreground/75 max-w-md">A small, facilitated group to understand how you relate and why. A space to notice your relational dynamics in real time and to meet others doing the same.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#enquire" className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary-foreground hover:bg-primary/90 transition-colors">
                                Book a free chat
                            </a>
                            <Link to="/contact" className="inline-flex items-center gap-2 border border-primary px-6 py-3.5 text-[12px] tracking-[0.16em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                                Ask a question
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-md">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
                        <p className="mt-7 text-sm text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1"><span className="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check text-accent"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>Experienced Therapist Specialising in Group Therapy and Relational Patterns.</span><span className="inline-flex items-center gap-1.5"><span style={{
                fontSize: "0.875rem",
                color: "rgb(108, 122, 147)"
              }}>&nbsp;</span></span></p>
                    </div>
                    <div className="overflow-hidden">
                        {/* eslint-disable-next-line react/no-unknown-property */}
                        <img src={IMAGES.groupTherapy} width="1024" height="572" alt="Adults sitting together in a group therapy session in Leamington Spa" className="w-full aspect-[16/11] object-cover" fetchPriority="high" decoding="async" />
                    </div>
                </div>
            </section>

            {/* Intro band */}
            <section className="bg-accent text-accent-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="font-serif text-xl sm:text-2xl">
                        Curious whether a group is right for you? Start with a private conversation.
                    </p>
                    <a href="#enquire" className="inline-flex items-center justify-center bg-primary px-5 py-3 text-[12px] tracking-[0.16em] uppercase text-primary-foreground shrink-0">
                        Ask a question
                    </a>
                </div>
            </section>

            {/* Why group therapy */}
            <section className="bg-secondary/50 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <div className="max-w-2xl">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">Why group therapy</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            Some patterns only become visible in company.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed">
                            The way we relate to others is hard to see from the inside. In individual therapy we describe it.
                            In a group, we live it. The closeness, the distance, the moments we reach for or pull away, all of it
                            shows up in the room, where it can be noticed, named and gently worked with.
                        </p>
                        <p className="mt-4 text-foreground/75 leading-relaxed">
                            Group therapy offers something individual work cannot: the experience of being met by several people
                            at once, each carrying their own story. That shared attention is quietly powerful. It eases the
                            feeling of being alone with what you carry, and it lets you learn from other people\'s reflections
                            on your experience, and yours on theirs.
                        </p>
                    </div>
                </div>
            </section>

            {/* Who it suits */}
            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 lg:py-24">
                    <div className="max-w-2xl">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">Who it may suit</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            Group therapy may be a good fit if you...
                        </h2>
                    </div>
                    <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 border border-border">
                        {IDEAL_FOR.map(item => {
            const Icon = item.icon;
            return <div key={item.title} className="bg-background p-8">
                                    <Icon size={26} strokeWidth={1.4} className="text-accent" />
                                    <h3 className="font-serif text-2xl text-primary mt-4">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">{item.body}</p>
                                </div>;
          })}
                    </div>
                    <p className="mt-8 text-sm text-muted-foreground max-w-2xl leading-relaxed">
                        Group therapy is not always the right starting point, particularly if you are in acute crisis or need
                        intensive one-to-one support. If that is the case,{' '}
                        <Link to="/individual-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">individual therapy</Link>
                        {' '}may be a better first step, and we can talk that through.
                    </p>
                </div>
            </section>

            {/* What to expect */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <div className="max-w-xl">
                        <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05]">What to expect</h2>
                        <p className="mt-4 text-primary-foreground/70 leading-relaxed">
                            Group therapy is structured and held, not a free-for-all. Here is how the experience tends to unfold.
                        </p>
                    </div>
                    <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-2 border border-white/10">
                        {EXPECTATIONS.map(step => <li key={step.n} className="bg-primary p-8">
                                <p className="text-[11px] tracking-[0.22em] uppercase text-accent">Step {step.n}</p>
                                <h3 className="font-serif text-2xl mt-3">{step.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{step.body}</p>
                            </li>)}
                    </ol>
                </div>
            </section>

            {/* How I work */}
            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">How I facilitate</p>
                        <h2 className="font-serif text-4xl text-primary leading-[1.08]">
                            Held by an integrative, relational approach.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed">
                            I draw on psychodynamic, humanistic, existential and relational thinking, including the R-Model,
                            rather than fitting the group to a single method. My role is to hold the frame, keep the space
                            safe, and help the group notice what is happening between people as it happens.
                        </p>
                        <p className="mt-4 text-foreground/75 leading-relaxed">
                            Groups sit alongside the other ways we can work. If the difficulty is shared with a partner,
                            <Link to="/couples-counselling" className="underline decoration-accent/70 underline-offset-4 hover:text-accent"> couples counselling</Link>
                            {' '}may fit better; with a family,{' '}
                            <Link to="/family-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">family therapy</Link>.
                            For a private one-to-one space,{' '}
                            <Link to="/individual-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">individual therapy</Link>
                            {' '}is the starting point.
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

            {/* Practical details */}
            <section className="bg-secondary/40 border-y border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[{
          icon: MapPin,
          label: 'In person',
          value: 'Top Floor, Therapy Room, 19 Binswood Street, Leamington Spa, CV32 5RW'
        }, {
          icon: Users,
          label: 'Group size',
          value: 'Small groups, typically five to eight members, so the work stays personal.'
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

            {/* FAQ */}
            <section>
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20">
                    <h2 className="font-serif text-4xl text-primary">Questions about group therapy</h2>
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

            {/* Enquiry form */}
            <section id="enquire" className="scroll-mt-24 bg-secondary/60 border-t border-border">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-20 grid gap-14 lg:grid-cols-2">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-accent mb-4">A next step</p>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                            Enquire about joining a group.
                        </h2>
                        <p className="mt-5 text-foreground/75 leading-relaxed max-w-md">
                            Send a message and I will reply personally, usually within 24 hours, to arrange a private
                            conversation about what you are looking for and what is currently forming. Nothing you write
                            here is shared.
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
                                    Thank you. I will read what you have sent and reply personally, usually within 24 hours, to arrange a conversation.
                                </p>
                            </div> : <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label htmlFor="gt-name" className="block text-[11px] uppercase tracking-widest text-muted-foreground">Name</label>
                                    <input id="gt-name" name="name" required value={form.name} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="gt-email" className="block text-[11px] uppercase tracking-widest text-muted-foreground">Email</label>
                                    <input id="gt-email" name="email" type="email" required value={form.email} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="gt-phone" className="block text-[11px] uppercase tracking-widest text-muted-foreground">Phone <span className="normal-case tracking-normal">(optional)</span></label>
                                    <input id="gt-phone" name="phone" value={form.phone} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="gt-message" className="block text-[11px] uppercase tracking-widest text-muted-foreground">What brings you to group therapy?</label>
                                    <textarea id="gt-message" name="message" required rows={4} value={form.message} onChange={handleChange} className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none" />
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
export default GroupTherapyPage;