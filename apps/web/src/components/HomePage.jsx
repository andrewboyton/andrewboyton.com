import React, { useState } from 'react';
import { Link } from 'react-router';
import Seo from '@/components/Seo';
import { ArrowRight, Shield, MessageSquare, Leaf, Users, Mail, Phone, MapPin, Send, CheckCircle, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { IMAGES, SERVICES, QUALIFICATIONS, SPECIALISMS } from '@/data';
import pocketbaseClient from '@/lib/pocketbase-client';
import { trackLead } from '@/lib/trackLead';
import BookIntroBanner from '@/components/BookIntroBanner';
import ClientReviews from '@/components/ClientReviews';
const APPROACH_PILLARS = [{
  icon: Shield,
  title: 'Safe & Confidential',
  desc: 'A trusted space where you can be yourself.'
}, {
  icon: MessageSquare,
  title: 'Collaborative',
  desc: 'We work together at your pace on what matters.'
}, {
  icon: Leaf,
  title: 'Insight Led',
  desc: 'Understanding creates choice. Choice creates change.'
}, {
  icon: Users,
  title: 'Meaningful Change',
  desc: 'Real change that fits your life and your values.'
}];
const ContactSection = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleChange = e => setForm(f => ({
    ...f,
    [e.target.name]: e.target.value
  }));
  const handleSubmit = async e => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      await pocketbaseClient.collection('bookings').create({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        service: 'General Enquiry',
        status: 'new'
      });
      setSubmitted(true);
      trackLead('Homepage enquiry', 'General Enquiry');
    } catch (err) {
      setError('Something went wrong sending your message. Please try again, or email enquiries@andrewboyton.com directly.');
    } finally {
      setLoading(false);
    }
  };
  return <section className="bg-secondary border-t border-border/60">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-16 lg:grid-cols-2 items-start">
                <div>
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-5">Get in touch</p>
                    <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">Ready to take the next step?</h2>
                    <p className="mt-5 text-foreground/65 leading-relaxed max-w-md">
                        The hardest part is reaching out. Send me a message and I'll get back to you within 24 hours to arrange a free, confidential initial conversation.
                    </p>
                    <ul className="mt-10 space-y-5">
                        {[{
            icon: Phone,
            label: 'Phone',
            value: '+44 7343 055940',
            href: 'tel:+447343055940'
          }, {
            icon: Mail,
            label: 'Email',
            value: 'enquiries@andrewboyton.com',
            href: 'mailto:enquiries@andrewboyton.com'
          }, {
            icon: MapPin,
            label: 'Location',
            value: 'Top Floor, Therapy Room, 19 Binswood St, Leamington Spa CV32 5RW',
            sub: 'In-person & online sessions available'
          }].map(({
            icon: Icon,
            label,
            value,
            href,
            sub
          }) => <li key={label} className="flex items-start gap-4">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/40 text-accent">
                                    <Icon size={17} />
                                </span>
                                <div>
                                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">{label}</p>
                                    {href ? <a href={href} className="text-sm text-foreground/75 hover:text-primary transition-colors">{value}</a> : <p className="text-sm text-foreground/75">{value}</p>}
                                    {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
                                </div>
                            </li>)}
                    </ul>
                </div>

                <div className="border border-border/70 bg-card p-8 shadow-sm">
                    {submitted ? <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                            <CheckCircle size={48} className="text-accent" />
                            <h3 className="font-serif text-2xl text-primary">Message received</h3>
                            <p className="text-foreground/65 max-w-xs">Thank you for getting in touch. I'll respond within 24 hours.</p>
                        </div> : <form onSubmit={handleSubmit} className="space-y-5">
                            {[{
            id: 'name',
            label: 'Name',
            type: 'text',
            required: true,
            placeholder: 'Jane Smith'
          }, {
            id: 'email',
            label: 'Email address',
            type: 'email',
            required: true,
            placeholder: 'jane@example.com'
          }, {
            id: 'phone',
            label: 'Phone (optional)',
            type: 'text',
            required: false,
            placeholder: 'Your phone number'
          }].map(f => <div key={f.id}>
                                    <label className="block text-[12px] uppercase tracking-widest text-muted-foreground mb-1.5" htmlFor={f.id}>{f.label}</label>
                                    <input id={f.id} name={f.id} type={f.type} value={form[f.id]} onChange={handleChange} required={f.required} placeholder={f.placeholder} className="w-full border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent/50 transition" />
                                </div>)}
                            <div>
                                <label className="block text-[12px] uppercase tracking-widest text-muted-foreground mb-1.5" htmlFor="message">How can I help?</label>
                                <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows={4} placeholder="Tell me a little about what's bringing you here..." className="w-full border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent/50 transition resize-none" />
                            </div>
                            <p className="text-xs text-muted-foreground">All messages are confidential. I aim to respond within 24 hours.</p>
                            {error && <p className="text-sm text-destructive flex items-start gap-2"><AlertCircle size={15} className="mt-0.5 shrink-0" /> {error}</p>}
                            <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                                {loading ? <><Loader2 size={14} className="animate-spin" /> Sending…</> : <><Send size={14} /> Send Message</>}
                            </button>
                        </form>}
                </div>
            </div>
        </section>;
};
const LOCAL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://andrewboyton.com/#business",
  "name": "Andrew Boyton",
  "description": "Professional counselling and psychotherapy for individuals, couples and families. Individual Member of BACP psychotherapist based in Leamington Spa, with sessions available in person and online.",
  "url": "https://andrewboyton.com/",
  "telephone": "+447343055940",
  "email": "enquiries@andrewboyton.com",
  "image": IMAGES.portrait,
  "priceRange": "££",
  "currenciesAccepted": "GBP",
  "openingHours": "By appointment",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "19 Binswood Street",
    "addressLocality": "Leamington Spa",
    "addressRegion": "Warwickshire",
    "postalCode": "CV32 5RW",
    "addressCountry": "GB"
  },
  "areaServed": [{
    "@type": "City",
    "name": "Leamington Spa"
  }, {
    "@type": "City",
    "name": "Warwick"
  }, {
    "@type": "City",
    "name": "Kenilworth"
  }, {
    "@type": "AdministrativeArea",
    "name": "Warwickshire"
  }, {
    "@type": "Country",
    "name": "United Kingdom (online sessions)"
  }],
  "founder": {
    "@type": "Person",
    "@id": "https://andrewboyton.com/#andrew-boyton",
    "name": "Andrew Boyton",
    "jobTitle": "Counsellor and Psychotherapist",
    "qualificationCategory": "Individual Member of BACP, PGCD, MSc"
  },
  "employee": {
    "@type": "Person",
    "@id": "https://andrewboyton.com/#andrew-boyton",
    "name": "Andrew Boyton",
    "jobTitle": "Counsellor and Psychotherapist",
    "qualificationCategory": "Individual Member of BACP, PGCD, MSc"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Counselling and Psychotherapy Services",
    "itemListElement": [{
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Counselling",
        "description": "Depth-oriented therapy for individuals navigating anxiety, depression, trauma, grief, addiction, abuse, relationships and life transitions."
      }
    }, {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Couples Counselling",
        "description": "Counselling for couples seeking to repair, reconnect or end well."
      }
    }, {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Family Therapy",
        "description": "Therapy for families working through conflict, change and communication."
      }
    }, {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "MOT Check-in",
        "description": "Focused 50- or 90-minute review sessions for a mental and emotional check-up."
      }
    }]
  },
  "knowsAbout": SPECIALISMS.map(s => s.title)
};
const HomePage = () => {
  return <div>
            <Seo title="Counsellor & Psychotherapist | Andrew Boyton" description="Individual Member of BACP psychotherapist offering counselling and psychotherapy at 19 Binswood Street, Leamington Spa and online. Book a free initial consultation." path="/" />

            {/* HERO — dark navy left + chair image right */}
            <section className="relative min-h-[100dvh] flex items-center bg-primary overflow-hidden">
                {/* Chair image on right half */}
                <div className="absolute inset-y-0 right-0 w-full md:w-[52%]">
                    {/* eslint-disable-next-line react/no-unknown-property */}
                    <img src="/hero-therapy-room.webp" width="1280" height="832" alt="A calm therapy room with a comfortable armchair in warm light, in Leamington Spa" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent md:from-primary/80 md:via-primary/20 md:to-transparent" />
                </div>

                {/* Left text content */}
                <div className="relative mx-auto max-w-[90rem] px-6 sm:px-10 py-20 w-full">
                    <div className="max-w-2xl fade-up">
                        <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">COUNSELLING · PSYCHOTHERAPY · LEAMINGTON SPA</p>
                        <h1 className="font-serif text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] text-primary-foreground">
                            Counselling and psychotherapy in Leamington Spa
                        </h1>
                        <div className="w-12 h-px bg-accent my-7" />
                        <p className="text-primary-foreground/70 leading-relaxed max-w-md">For adults and couples seeking a safe, confidential space to navigate anxiety, trauma, relationship patterns or life transitions with an experienced <strong>Individual Member of BACP</strong>. Face-to-face sessions are available in Leamington Spa, with online options also available.</p>
                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                                Book a free chat
                            </Link>
                        </div>
                        <p className="mt-5 text-sm text-primary-foreground/60 leading-relaxed max-w-md">Starts with a free 15-minute call, then a free 30-minute session. No obligation to continue.</p>
                        <div className="mt-8">
                            <p className="text-[11px] uppercase tracking-[0.22em] text-primary-foreground/45 mb-3">Or explore what's bringing you here</p>
                            <div className="flex flex-wrap gap-x-6 gap-y-2">
                                <Link to="/specialisms/anxiety" className="inline-flex items-center gap-1.5 text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors">
                                    Anxiety <ArrowRight size={13} />
                                </Link>
                                <Link to="/couples-counselling" className="inline-flex items-center gap-1.5 text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors">
                                    Relationships <ArrowRight size={13} />
                                </Link>
                                <Link to="/specialisms/personal-and-professional-transitions" className="inline-flex items-center gap-1.5 text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors">
                                    Life transitions <ArrowRight size={13} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT ANDREW */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 md:grid-cols-2 items-center">
                    <div className="overflow-hidden">
                        <img src={IMAGES.portrait} width="1200" height="1200" alt="Andrew Boyton, counsellor and psychotherapist in Leamington Spa, sitting outdoors" loading="lazy" decoding="async" className="w-full object-cover" style={{
            maxHeight: '600px',
            objectPosition: 'top'
          }} />
                    </div>
                    <div className="md:pl-8">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-8 h-px bg-accent" />
                            <p className="text-[11px] uppercase tracking-[0.30em] text-accent">About Andrew</p>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">
                            Experience. Insight. Humanity.
                        </h2>
                        <p className="mt-6 text-foreground/65 leading-relaxed">
                            I am a qualified counsellor and psychotherapist with over two decades of experience helping people navigate life's challenges, relationships and personal growth.
                        </p>
                        <p className="mt-4 text-foreground/65 leading-relaxed">
                            My approach is warm, collaborative and grounded in deep psychological understanding. Together we explore what's really going on, and create the conditions for meaningful change.
                        </p>
                        <p className="mt-6 font-serif text-2xl italic text-primary/70">Andrew Boyton</p>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mt-1"><strong>Individual Member of BACP</strong>, PGCD, MSc</p>
                        <Link to="/about" className="mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground hover:bg-primary/85 transition-colors font-medium">
                            More About Andrew
                        </Link>
                    </div>
                </div>
            </section>

            {/* WAYS WE CAN WORK TOGETHER — service cards with images */}
            <section className="bg-background border-y border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                    <div className="mb-16">
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-4">Ways we can work together</h2>
                        <p className="text-foreground/65 leading-relaxed max-w-2xl">Choose the path that fits where you are, or get in touch if you're not sure.</p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link to="/leamington-spa-counselling" className="inline-flex items-center gap-2 border border-accent/50 bg-accent/5 px-5 py-3 text-sm text-accent hover:bg-accent/10 transition-colors font-medium">
                                Counselling in Leamington Spa <ArrowRight size={15} />
                            </Link>
                            <Link to="/online-therapy" className="inline-flex items-center gap-2 border border-accent/50 bg-accent/5 px-5 py-3 text-sm text-accent hover:bg-accent/10 transition-colors font-medium">
                                Online counselling <ArrowRight size={15} />
                            </Link>
                            <Link to="/walk-and-talk-therapy" className="inline-flex items-center gap-2 border border-accent/50 bg-accent/5 px-5 py-3 text-sm text-accent hover:bg-accent/10 transition-colors font-medium">
                                Walk and talk therapy <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        {SERVICES.map(s => <div key={s.slug} className="bg-card border border-border/60 overflow-hidden">
                                <div className="h-64 overflow-hidden">
                                    <img src={s.image} width="1200" height="670" alt={s.imageAlt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                </div>
                                <div className="p-8">
                                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-3">{s.who}</p>
                                    <h3 className="font-serif text-2xl text-primary mb-3">{s.title}</h3>
                                    <p className="text-sm text-foreground/65 leading-relaxed">{s.intro}</p>
                                    <Link to={s.href} className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-accent hover:gap-2.5 transition-all">
                                        {s.linkText} <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </div>)}
                    </div>
                    <p className="mt-8 text-sm text-foreground/65 leading-relaxed">
                        Looking for something else? Explore{' '}
                        <Link to="/counselling" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Counselling</Link>{' '}
                        or{' '}
                        <Link to="/psychotherapy" className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors">Psychotherapy</Link>.
                    </p>
                </div>
            </section>

            {/* AREAS OF SUPPORT — contextual links to specialism pages */}
            <section className="bg-background">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-8 h-px bg-accent" />
                            <p className="text-[11px] uppercase tracking-[0.30em] text-accent">Areas of support</p>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1] mb-6">Support for what brings you here</h2>
                        <p className="text-foreground/65 leading-relaxed">
                            You don't need to name exactly what's wrong before reaching out. Many people come to therapy while navigating <Link to="/specialisms/anxiety" className="text-primary font-medium transition-colors">anxiety</Link> that quietly narrows their choices, or making sense of <Link to="/specialisms/addiction-and-recovery" className="text-primary font-medium transition-colors">addiction and recovery</Link> by understanding the need beneath the habit. Others are seeking clarity during <Link to="/specialisms/personal-and-professional-transitions" className="text-primary font-medium transition-colors">personal and professional transitions</Link> such as a new role, a relationship ending or a season of change.
                        </p>
                        <p className="mt-4 text-foreground/65 leading-relaxed">
                            Whatever fits your situation, we can explore it together at a pace that feels safe — in person in Leamington Spa or online.
                        </p>
                    </div>
                </div>
            </section>

            {/* MY APPROACH — dark navy section */}
            <section className="bg-primary">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 grid gap-14 lg:grid-cols-[1fr_2fr] items-start">
                    <div>
                        <h2 className="font-serif text-4xl text-primary-foreground leading-tight">My Approach</h2>
                        <div className="w-10 h-px bg-accent my-6" />
                        <p className="text-primary-foreground/60 leading-relaxed text-sm">
                            My counselling is integrative, drawing from psychodynamic, humanistic and relational approaches. I also use the R-Model framework to understand how trust, safety and connection shape our experiences and relationships.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
                        {APPROACH_PILLARS.map(({
            icon: Icon,
            title,
            desc
          }) => <div key={title} className="text-center">
                                <div className="mx-auto mb-5 w-16 h-16 border border-accent/60 flex items-center justify-center">
                                    <Icon size={28} strokeWidth={1} className="text-accent" />
                                </div>
                                <h3 className="font-serif text-lg text-primary-foreground mb-2">{title}</h3>
                                <p className="text-xs text-primary-foreground/55 leading-relaxed">{desc}</p>
                            </div>)}
                    </div>
                </div>
            </section>

            {/* WHAT CLIENTS SAY — Google review */}
            <ClientReviews showRating />

            {/* CTA STRIP */}
            <section className="bg-secondary border-b border-border/60">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-10 flex flex-wrap items-center gap-6 justify-between">
                    <div className="flex items-center gap-5">
                        <Calendar size={32} strokeWidth={1} className="text-accent shrink-0" />
                        <div>
                            <p className="font-serif text-xl text-primary">Ready to take the next step?</p>
                            <p className="text-sm text-foreground/60">Book a confidential counselling session.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        <Link to="/contact" className="bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                            Book a free chat
                        </Link>
                        <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm text-primary hover:gap-2.5 transition-all">
                            Ask a question <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </section>

            <ContactSection />
            <BookIntroBanner />
        </div>;
};
export default HomePage;