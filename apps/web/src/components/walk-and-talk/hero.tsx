import { Link } from 'react-router';
import { walkAndTalkImages } from '@/data/walk-and-talk-images';
import { CONTACT } from '@/config/site';
import Img from '@/components/Img';

export function WalkAndTalkHero() {
  const image = walkAndTalkImages[0];
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[80rem] items-center gap-7 px-6 pb-8 pt-7 sm:px-10 sm:pb-12 sm:pt-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted-foreground"><Link to="/" className="hover:text-accent">Home</Link><span aria-hidden="true"> / </span><Link to="/services" className="hover:text-accent">Counselling</Link><span aria-hidden="true"> / </span><span>Walk and Talk Therapy</span></nav>
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-accent">Walk and talk · Leamington Spa</p>
          <h1 className="max-w-xl font-serif text-4xl leading-[1.04] text-primary sm:text-5xl lg:text-6xl">Walk and talk therapy in Leamington Spa</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-foreground/75">A chance to talk outdoors, make space for freer thinking and explore what comes next, one step at a time.</p>
          <p className="mt-3 inline-flex border border-border px-3 py-1.5 text-xs text-foreground/75">In person, Leamington Spa</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[44px] items-center justify-center bg-accent px-6 py-3 text-sm uppercase tracking-[0.1em] text-accent-foreground transition-colors hover:bg-accent/85">Book a free initial conversation</Link>
            <a href={CONTACT.telHref} className="inline-flex min-h-[44px] items-center border border-primary/40 px-5 py-3 text-sm text-primary transition-colors hover:border-accent">{CONTACT.phoneDisplay}</a>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Your free initial conversation: a 15-minute call, then a 30-minute session. No obligation to continue.</p>
        </div>
        <div className="overflow-hidden">
          <Img src={image.src} srcSet={`${image.file} ${image.width}w`} sizes="(min-width: 768px) 45vw, 100vw" width={image.width} height={image.height} alt={image.alt} fetchPriority="high" decoding="async" className="h-36 w-full object-cover sm:h-64 md:h-auto md:aspect-[4/3]" />
        </div>
      </div>
    </section>
  );
}
