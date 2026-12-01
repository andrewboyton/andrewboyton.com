import { Link } from 'react-router';
import { ArrowRight, MapPin, ShieldCheck, Footprints } from 'lucide-react';

export function WalkAndTalkDetails() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[80rem] gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">What to expect</p>
          <h2 className="font-serif text-4xl leading-[1.08] text-primary sm:text-5xl">A conversation that moves with you.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-foreground/75">Walk and talk is counselling in an outdoor setting. You can bring whatever feels important, whether that is stress, relationships, a change in your life or simply a sense of feeling stuck.</p>
          <p className="mt-4 max-w-md leading-relaxed text-foreground/75">We can discuss whether working outdoors feels right for you, alongside other ways to meet, including <Link to="/individual-therapy" className="underline decoration-accent/70 underline-offset-4 hover:text-accent">individual therapy</Link> in the counselling room.</p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          <div className="flex gap-5 py-6"><Footprints size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-accent" /><div><h3 className="font-serif text-2xl text-primary">Your pace matters</h3><p className="mt-2 text-sm leading-relaxed text-foreground/75">This is not about exercise or distance. We can talk about a comfortable pace, accessibility and any practical needs before meeting.</p></div></div>
          <div className="flex gap-5 py-6"><ShieldCheck size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-accent" /><div><h3 className="font-serif text-2xl text-primary">Privacy outdoors</h3><p className="mt-2 text-sm leading-relaxed text-foreground/75">Confidentiality remains important. Outdoor spaces are shared, so we will discuss privacy, the possibility of meeting other people and what feels comfortable for you.</p></div></div>
          <div className="flex gap-5 py-6"><MapPin size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-accent" /><div><h3 className="font-serif text-2xl text-primary">Planning our walk</h3><p className="mt-2 text-sm leading-relaxed text-foreground/75">My practice is based at 19 Binswood Street, Leamington Spa, CV32 5RW. We can discuss a suitable meeting place, weather arrangements, session length and fees when you enquire.</p></div></div>
        </div>
      </div>
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[80rem] gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">A gentle first step</p><h2 className="font-serif text-3xl leading-tight sm:text-4xl">Let’s talk about what you need.</h2><p className="mt-3 max-w-2xl leading-relaxed text-primary-foreground/75">Get in touch for a free initial conversation about walk and talk therapy, or ask any questions before deciding whether it feels right for you.</p></div>
          <Link to="/contact" className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-accent px-7 py-3 text-sm uppercase tracking-[0.1em] text-accent-foreground transition-colors hover:bg-accent/85">Book a free initial conversation <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
