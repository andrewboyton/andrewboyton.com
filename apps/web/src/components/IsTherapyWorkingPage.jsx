import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight, ArrowLeft, Compass, Target, Brain, Heart, Users, Activity, Hourglass, MessageSquare, RefreshCw, Sparkles, Clock } from 'lucide-react';
const HERO_IMG = '/is-therapy-working-hero.webp';
const SIGNPOSTS = [{
  icon: Compass,
  title: 'Reflect on your progress, even the small bits',
  body: 'Think back to where you were when you first began. Progress rarely looks like a neatly edited montage. Sometimes it is simply noticing you kept your cool on the morning commute when you might not have before. Little wins are still wins. You may be more aware of your thoughts and feelings now, or able to spot life\'s curveballs coming a little earlier than you used to. Progress is often a slow burn beneath the surface rather than fireworks.',
  prompts: ['What has been the most helpful part of therapy so far?', 'Are there any areas you have been side-stepping in sessions?', 'What is next on the list to work on?', 'What does moving forward look like for you?']
}, {
  icon: Target,
  title: 'Revisit your goals',
  body: 'When you first came to therapy, you likely had a few goals in mind: easing anxiety, working on a relationship, or simply trying to make sense of what is going on in your head. It is worth revisiting those goals. Are they still the same, or have they shifted? Goals can be a little like flat-pack furniture: we often start with an ideal in mind and end up with something that looks a bit different, and that is completely fine. The key is feeling that things are moving in a meaningful direction.'
}, {
  icon: Brain,
  title: 'Notice shifts in your thinking',
  body: 'Therapy is not only about feeling better; it is about thinking differently. Have you caught yourself noticing unhelpful thought patterns more quickly than before? Are you questioning beliefs that once felt solid and immovable? Even if life still feels like a bit of a circus at times, noticing those small shifts in how you think is a sign that therapy is starting to do its work.'
}, {
  icon: Heart,
  title: 'Pay attention to your emotions',
  body: 'Therapy can stir up some heavy feelings and bring old emotions to the surface that you may not have felt brave enough to face for a while. It is common to wonder in the early phases, am I actually getting worse? Those intense feelings are often part of the process. What matters is the overall emotional landscape. Are there more moments of calm or clarity creeping in? Are you starting to handle your feelings with a little more ease? If so, you can take some comfort that you are on the right track.'
}, {
  icon: Users,
  title: 'Check the relationship with your therapist',
  body: 'The relationship with your therapist matters a great deal. Do you feel understood, supported and safe during your sessions? Can you open up and say what is really on your mind without holding back or censoring yourself? A sound connection makes all the difference. If things feel a bit off, even if you are not sure why, it is worth talking about it together to get things back on track. Therapy is a partnership, not a one-way street.'
}, {
  icon: Activity,
  title: 'Notice changes in your behaviour',
  body: 'Changes in behaviour are where therapy gets real. Are you setting boundaries you would not have dared to before? Perhaps you have found healthier ways to cope with stressful situations. These small shifts are proof that what you are exploring in therapy is making its way into everyday life, and that is when you know it is working.'
}, {
  icon: Hourglass,
  title: 'Trust the process',
  body: 'Therapy is not a quick fix, and sometimes it can feel as though nothing much is happening at all. This is completely normal. There is no fast-forward button. It is a bit like learning to bake: you will not be producing something remarkable after one session, but with patience you will get there. The key is to trust the process. Big changes often come after a few false starts.'
}, {
  icon: MessageSquare,
  title: 'Talk to your therapist about it',
  body: 'Still feeling a bit unsure? That is what your therapist is there for. Have a conversation about how things are going. They are there to help steer the ship, especially when the waters feel a bit choppy. Perhaps it is time to reassess your goals or try a different way of working. Being open about how you feel can help make the small tweaks that keep you moving forward.'
}, {
  icon: RefreshCw,
  title: 'Understand that setbacks are part of the journey',
  body: 'Setbacks do not mean you are going backwards. They are actually part of moving forward. It is a bit like giving your house a spring clean: it usually gets messier before it gets better. Revisiting tough emotions or old wounds can feel rough, but these moments are often where the real breakthroughs happen.'
}, {
  icon: Sparkles,
  title: 'Celebrate the wins, no matter how small',
  body: 'Last but not least, celebrate the little victories. Therapy is hard graft, and recognising the small steps forward matters. Maybe you managed to broach that difficult conversation you had been avoiding, or you took a moment to pause when you were feeling overwhelmed. Whatever it is, those little wins are proof that you are on the right track.'
}];
const ARTICLE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Is Therapy Working? How to Know if You Are on the Right Track',
  description: 'A practical guide to recognising whether counselling or therapy is helping, with ten signposts to help you reflect on your progress.',
  author: {
    '@type': 'Person',
    name: 'Andrew Boyton'
  },
  publisher: {
    '@type': 'Organization',
    name: 'Andrew Boyton Counselling'
  },
  about: 'Counselling and therapy progress'
};
const IsTherapyWorkingPage = () => {
  return <div>
            <Seo title="Is Therapy Working? How to Tell | Andrew Boyton" description="Wondering whether counselling is helping? A practical guide to recognising progress, with ten signposts to tell if you are on the right track." path="/insights/is-therapy-working" type="article" />
            <Helmet>
                <title>Is Therapy Working? How to Tell | Andrew Boyton</title>
                <meta name="description" content="Wondering whether counselling is helping? A practical guide to recognising progress, with ten signposts to tell if you are on the right track." />
                <meta name="keywords" content="is therapy working, how to know if therapy is helping, counselling progress Leamington Spa, therapy results, am I on the right track in therapy" />
                <script type="application/ld+json">{JSON.stringify(ARTICLE_SCHEMA)}</script>
            </Helmet>

            {/* Article header */}
            <section className="border-b border-border/60 bg-secondary/40">
                <div className="mx-auto max-w-[50rem] px-5 sm:px-8 pt-16 pb-12">
                    <Link to="/faq" className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors mb-8">
                        <ArrowLeft size={14} /> Back to Insights
                    </Link>
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
                        Insights · Counselling
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-primary leading-[1.08]">Is my therapy working? How to know if you are on the right track</h1>
                    <p className="mt-6 text-lg text-foreground/75 leading-relaxed">
                        Therapy is rarely a straight line. It is more like a two-step, a shuffle and a
                        stumble forward. Here is how to reflect, reset and trust the process, because
                        even the smallest wins mean you are moving in the right direction.
                    </p>
                    <div className="mt-7 flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={13} /> 4 min read
                        </span>
                        <span className="h-3 w-px bg-border" />
                        <span>By Andrew Boyton</span>
                    </div>
                </div>
                <div className="mx-auto max-w-[50rem] px-5 sm:px-8 pb-0">
                    <div className="overflow-hidden border border-border/70">
                        <img src={HERO_IMG} width="1024" height="1024" alt="A calm, contemplative therapy room with a single armchair near a window" className="w-full aspect-[16/9] object-cover" />
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="mx-auto max-w-[50rem] px-5 sm:px-8 py-16">
                <p className="text-foreground/80 leading-relaxed text-lg">
                    Started therapy? That is a meaningful step, and it is worth acknowledging. But
                    after a few sessions, it is very normal to start wondering whether this is
                    actually doing anything for you. Therapy does not always move in a straight line.
                    Sometimes it is two steps forward, one step back, and a bit of an awkward shuffle
                    to the side. That is OK. So let us take a look at how to know whether therapy,
                    in person or online, is getting you where you want to go.
                </p>
            </section>

            {/* Signposts */}
            <section className="mx-auto max-w-[50rem] px-5 sm:px-8 pb-8">
                <div className="space-y-14">
                    {SIGNPOSTS.map((item, i) => {
          const Icon = item.icon;
          return <article key={item.title} className="grid gap-6 sm:grid-cols-[3rem_1fr]">
                                <div className="flex flex-col items-center sm:items-start gap-3">
                                    <span className="font-serif text-2xl text-accent leading-none">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className="flex h-10 w-10 items-center justify-center border border-accent/40 text-accent">
                                        <Icon size={18} strokeWidth={1.5} />
                                    </span>
                                </div>
                                <div>
                                    <h2 className="font-serif text-2xl sm:text-[1.7rem] text-primary leading-snug">
                                        {item.title}
                                    </h2>
                                    <p className="mt-4 text-foreground/75 leading-relaxed">
                                        {item.body}
                                    </p>
                                    {item.prompts && <ul className="mt-5 space-y-2.5 border-l-2 border-accent/40 pl-5">
                                            {item.prompts.map(p => <li key={p} className="text-sm text-foreground/70 italic leading-relaxed">
                                                    {p}
                                                </li>)}
                                        </ul>}
                                </div>
                            </article>;
        })}
                </div>
            </section>

            {/* Final thoughts */}
            <section className="bg-secondary/50 border-y border-border/60">
                <div className="mx-auto max-w-[50rem] px-5 sm:px-8 py-20">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">Final thoughts</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        Every little step counts.
                    </h2>
                    <p className="mt-6 text-foreground/75 leading-relaxed">
                        Therapy is a journey, and it is completely normal to wonder whether it is
                        working, especially when progress feels slower than you were hoping. By
                        reflecting on the journey, revisiting your goals and keeping the lines of
                        communication open with your therapist, it becomes easier to see the changes
                        happening, even when they are small. Whether online or in person, the work is
                        about the ups, the downs and everything in between. And every little step
                        counts.
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[50rem] px-5 sm:px-8 py-20 text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
                        Wondering whether therapy is right for you?
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl max-w-xl mx-auto leading-tight">
                        A first conversation is enough to begin.
                    </h2>
                    <p className="mt-5 text-primary-foreground/70 max-w-lg mx-auto leading-relaxed">
                        If you are thinking about starting counselling, or wondering whether the work
                        you are already doing is on track, get in touch. We can take it from there, at
                        a pace that feels right.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                            Book a free chat <ArrowRight size={16} />
                        </Link>
                        <a href="mailto:enquiries@andrewboyton.com" className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:border-accent hover:text-accent transition-colors">
                            Email Andrew
                        </a>
                    </div>
                </div>
            </section>
        </div>;
};
export default IsTherapyWorkingPage;