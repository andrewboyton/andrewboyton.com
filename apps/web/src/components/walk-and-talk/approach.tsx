import { Link } from 'react-router';
import { walkAndTalkImages } from '@/data/walk-and-talk-images';
import Img from '@/components/Img';

export function WalkAndTalkApproach() {
  const image = walkAndTalkImages[1];
  return (
    <section className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16">
        <div className="overflow-hidden"><Img src={image.src} srcSet={`${image.file} ${image.width}w`} sizes="(min-width: 768px) 40vw, 100vw" width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" className="aspect-[5/4] w-full object-cover" /></div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">A different setting</p>
          <h2 className="max-w-xl font-serif text-4xl leading-[1.08] text-primary sm:text-5xl">Room to think, at your own pace.</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-foreground/75">Sometimes talking side by side, rather than sitting opposite one another, can make it easier to find the words. Being outdoors and moving at a comfortable pace may give your thoughts room to wander and offer a little breathing space when life feels stressful.</p>
          <p className="mt-4 max-w-xl leading-relaxed text-foreground/75">We can take time to understand what is on your mind, look at the options in front of you and consider how you might move towards the future. There is no pressure to have a plan, or to feel differently by the end of a walk.</p>
          <Link to="/approach" className="mt-6 inline-block text-sm text-primary underline decoration-accent/70 underline-offset-4 hover:text-accent">More about my approach</Link>
        </div>
      </div>
    </section>
  );
}
