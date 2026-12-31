import { walkAndTalkImages } from '@/data/walk-and-talk-images';
import Img from '@/components/Img';

export function WalkAndTalkGallery() {
  return (
    <section className="bg-secondary/40">
      <div className="mx-auto max-w-[80rem] px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">Outside together</p><h2 className="font-serif text-4xl leading-tight text-primary">Space for a different perspective.</h2></div><p className="max-w-sm text-sm leading-relaxed text-foreground/70">Walking side by side can offer a different way to talk, reflect and find your own way forward.</p></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {walkAndTalkImages.slice(2).map(image => <Img key={image.file} src={image.src} srcSet={`${image.file} ${image.width}w`} sizes="(min-width: 768px) 25vw, 50vw" width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />)}
        </div>
      </div>
    </section>
  );
}
