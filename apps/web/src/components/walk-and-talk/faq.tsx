import { Link } from 'react-router';
import JsonLd from '@/components/JsonLd';
import { faqSchema } from '@/lib/faq';

const FAQS = [
  {
    q: 'What is walk and talk therapy?',
    a: 'Walk and talk therapy is counselling that takes place outdoors, walking side by side rather than sitting opposite one another. The conversation is the same kind of work you would do in the therapy room; only the setting changes.',
  },
  {
    q: 'Do I need to be fit to take part?',
    a: 'No. This is not exercise. We walk at a comfortable pace, with regular stops, and we can talk about accessibility, terrain and any practical needs before we meet so the route suits you.',
  },
  {
    q: 'Is it confidential if we are outdoors?',
    a: 'Confidentiality still matters. Outdoor spaces are shared, so we will talk together about privacy, the possibility of meeting other people, and what feels comfortable for you before we begin.',
  },
  {
    q: 'What happens if the weather is bad?',
    a: 'We can agree in advance what to do when the weather turns. That might mean rescheduling, moving to an indoor session in the therapy room, or meeting online instead.',
  },
  {
    q: 'Can I switch between walk and talk and room-based sessions?',
    a: 'Yes. Some people move between outdoor sessions and the therapy room at 19 Binswood Street, or online, depending on what feels right and what the weather allows.',
  },
  {
    q: 'How do I get started?',
    a: 'Send a confidential message or call. We begin with a free initial conversation to talk through what is bringing you and whether walking outdoors feels like the right fit, with no obligation to continue.',
  },
];

export function WalkAndTalkFaq() {
  return (
    <section className="bg-secondary/40 border-t border-border/60">
      <JsonLd>
        <script type="application/ld+json">{JSON.stringify(faqSchema(FAQS, 'https://andrewboyton.com/walk-and-talk-therapy'))}</script>
      </JsonLd>
      <div className="mx-auto max-w-[80rem] px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">Questions</p>
          <h2 className="font-serif text-4xl leading-tight text-primary sm:text-5xl">Questions about walk and talk therapy</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((item) => (
            <div key={item.q} className="border border-border/60 bg-card p-7">
              <h3 className="font-serif text-xl leading-snug text-primary mb-3">{item.q}</h3>
              <p className="text-sm leading-relaxed text-foreground/70">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          More answers on the <Link to="/faq" className="underline underline-offset-4 hover:text-accent">frequently asked questions</Link> page.
        </p>
      </div>
    </section>
  );
}
