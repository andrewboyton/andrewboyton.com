import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import JsonLd from '@/components/JsonLd';
import { ArrowRight, HelpCircle } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { CONTACT } from '@/config/site';
import { faqId, faqSchema } from '@/lib/faq';

const FAQ_GROUPS = [
    {
        heading: 'About therapy',
        items: [
            {
                q: 'What is counselling?',
                a: 'Counselling offers a non-judgemental, confidential and safe space to reflect on emotional difficulties with a trained therapist. It is a collaborative process where we explore what is going on for you at your own pace, helping you understand yourself better and find a way forward.',
            },
            {
                q: 'Who do you work with?',
                a: 'I work with individual adults, couples, families and groups, and with leaders and organisations. Sessions are available in person in Leamington Spa and online, so you can choose what feels most comfortable.',
            },
            {
                q: 'What can counselling help with?',
                a: "You don't need to be in crisis or have a diagnosis to come. People work with me on everything from anxiety, low mood and grief to relationships, identity, trauma, addiction, abuse dynamics, leadership and organisational culture. It can also help you understand yourself better and fulfil your potential.",
            },
            {
                q: 'What does therapy feel like?',
                a: "It's different for everyone. Therapy is a safe place to let your feelings out and share what's on your mind. Feeling heard, seen and understood can be very moving. You might find yourself crying, getting upset or angry in sessions or between them. This can feel intense, but I am trained to help you process and cope with the emotions that come up.",
            },
            {
                q: 'Does therapy work?',
                a: "Yes. Alongside the personal accounts of many people who have been helped by therapy, there is a large body of evidence showing it is effective for most common mental health difficulties, including depression, anxiety and the effects of trauma.",
            },
            {
                q: 'How does therapy work?',
                a: 'The idea is for you to have the opportunity to explore the issue or concern you want to work on. Some sessions involve talking generally about your feelings, behaviours and thoughts; at other times we may use specific exercises or reflections. You set the pace, and there is no agenda but yours.',
            },
            {
                q: 'Will you give me advice?',
                a: "I will listen and ask questions, but I won't tell you what to do. This can feel difficult at first, but my role is to support you to open up and guide the process. Often, simply talking through a problem helps you see it in a different light and brings up new ideas you may not have considered.",
            },
        ],
    },
    {
        heading: 'Practicalities',
        items: [
            {
                q: 'How much does a session cost?',
                a: 'An individual session is £75 for 60 minutes. A couples session is £120 on a weekday and £150 at the weekend. The Wednesday Autism, ADHD and Anxiety Group is £50 for a two-hour session. The free initial conversation costs nothing. Full details are on the fees page.',
            },
            {
                q: 'How long are sessions?',
                a: 'Individual and couples sessions last 60 minutes. Group sessions last two hours, and the Mental Health MOT is a single two-hour session.',
            },
            {
                q: 'How often will I see you?',
                a: 'Most people see me once a week, at the same time. It can be more or less frequent depending on what we agree together and what you need.',
            },
            {
                q: 'How many sessions will I need?',
                a: 'Therapy can be short or long term. The number of sessions depends on you, the type of work and the depth and complexity of what you want to explore. It is unusual for therapy to last fewer than six sessions, and some continue for two years or more.',
            },
            {
                q: 'Can we work online or over the phone?',
                a: 'Yes. I work online and by phone as well as in person in Leamington Spa. Whichever way we meet, the same confidentiality and professional standards apply.',
            },
            {
                q: 'When are you available?',
                a: 'I offer appointments on weekdays, including early mornings and evenings up to 9pm, and some Saturdays. We will find a time that works for you when we first arrange sessions.',
            },
        ],
    },
    {
        heading: 'Getting started',
        items: [
            {
                q: 'How do I choose a therapist to work with?',
                a: 'Start by getting in touch for a free initial conversation. This is a chance to get a sense of how I work and whether we feel like a good fit. Many people do not find the right therapist first time, and that is completely fine; it is important you feel comfortable.',
            },
            {
                q: 'What should I expect from the first session?',
                a: 'The first session is a chance to get a sense of how we might work together. I will probably ask you to talk more about what brings you to therapy and may ask about the history of the issue, your past and what helps you cope. You can ask questions too, to help you decide whether you would like to continue.',
            },
            {
                q: 'What happens if I want to stop?',
                a: 'Talk to me when you want to stop. We can think together about whether it is the right time to end and plan how and when to stop. It is best not to stop abruptly where possible. Sometimes therapy can feel unsettling, and you can speak to me about that as it happens so I can support you.',
            },
            {
                q: 'How do I know you are properly qualified?',
                a: 'I am an Individual Member of the BACP (British Association for Counselling and Psychotherapy) and work within its Ethical Framework, with regular clinical supervision. I hold a Post Graduate Clinical Diploma and an MSc from Middlesex University, trained in Transactional Analysis at The Berne Institute, and have been in practice since 2005.',
            },
            {
                q: 'Is what I share confidential?',
                a: 'Yes. Everything you share is kept confidential, and I will let you know about the legal and ethical limits to that confidentiality. Your information is never shared without your consent.',
            },
            {
                q: 'What is the free initial conversation?',
                a: 'It has two parts: a 15-minute call to say hello and find a time, then a 30-minute session, in person or online, to explore what is bringing you here and whether working together feels like the right fit. Both are free, and there is no pressure to continue afterwards.',
            },
            {
                q: 'What is the 15-minute call for?',
                a: 'The 15-minute call is the first part of your free initial conversation: a brief, no-pressure chat to arrange the 30-minute session and answer any practical questions you have before we meet. You can request it through the contact form or by phone.',
            },
            {
                q: 'Can my free initial conversation be in person or online?',
                a: 'Yes. Free initial conversations are available in person at 19 Binswood Street, Leamington Spa, or online across the UK — whichever feels most comfortable for you.',
            },
        ],
    },
    {
        heading: 'Other questions',
        items: [
            {
                q: "What's the difference between a counsellor, a psychotherapist, a psychologist and a psychiatrist?",
                a: 'The way counsellors and psychotherapists work can overlap; both use talking therapy to help with emotional difficulties, though their training differs. Psychologists have a degree in psychology and work to understand behaviour and address psychological distress. Psychiatrists are medical doctors who diagnose illness, prescribe medication and provide treatment for serious mental illness. A psychotherapist may also be a psychiatrist, psychologist or other mental health professional with additional training.',
            },
            {
                q: 'Can I access therapy through the NHS?',
                a: 'You can access some therapies through the NHS, usually via your GP or an NHS psychological therapies service. However, there can be long waiting lists and less choice, and the most common offering is Cognitive Behavioural Therapy (CBT), which is not a one-size-fits-all solution. Private therapy offers more flexibility over who you see and how you work.',
            },
            {
                q: 'Where can I get help urgently?',
                a: 'If someone\u2019s life is at risk, call 999 or go to your local accident and emergency department. You can also find your local NHS urgent mental health helpline online, or call 111 and ask for an urgent GP appointment. The Samaritans offer a free, confidential listening service 24 hours a day on 116 123 or by email at jo@samaritans.org.',
            },
        ],
    },
];

const FAQ_SCHEMA = faqSchema(
    FAQ_GROUPS.flatMap((g) => g.items),
    'https://andrewboyton.com/faq'
);

const FaqPage = () => {
    // Which question is open in each group. A link to /faq#<question-id>
    // opens that answer and scrolls to it.
    const [open, setOpen] = useState({});
    useEffect(() => {
        const openFromHash = () => {
            const id = decodeURIComponent(window.location.hash.slice(1));
            if (!id) return;
            const group = FAQ_GROUPS.find((g) => g.items.some((i) => faqId(i.q) === id));
            if (!group) return;
            setOpen((prev) => ({ ...prev, [group.heading]: id }));
            requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
        };
        openFromHash();
        window.addEventListener('hashchange', openFromHash);
        return () => window.removeEventListener('hashchange', openFromHash);
    }, []);

    return (
        <div>
            <JsonLd>
                <script type="application/ld+json">{JSON.stringify(FAQ_SCHEMA)}</script>
            </JsonLd>

            {/* Header */}
            <section className="border-b border-border/60 bg-secondary/40">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-20 text-center">
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-accent-text mb-5">
                        <HelpCircle size={15} /> Frequently asked questions
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl text-primary leading-[1.1]">
                        Questions about starting therapy
                    </h1>
                    <p className="mt-6 text-foreground/75 leading-relaxed max-w-xl mx-auto">
                        You are bound to have lots of questions if you are thinking about therapy for
                        the first time. Here are answers to some of the questions I am
                        asked most often. If anything is missing, just get in touch.
                    </p>
                </div>
            </section>

            {/* Accordion sections */}
            <section className="mx-auto max-w-[56rem] px-5 sm:px-8 py-20">
                <div className="space-y-16">
                    {FAQ_GROUPS.map((group) => (
                        <div key={group.heading}>
                            <h2 className="font-serif text-2xl sm:text-3xl text-primary mb-6">{group.heading}</h2>
                            <Accordion
                                type="single"
                                collapsible
                                className="w-full"
                                value={open[group.heading] ?? ''}
                                onValueChange={(v) => setOpen((prev) => ({ ...prev, [group.heading]: v }))}
                            >
                                {group.items.map((item) => {
                                    const value = faqId(item.q);
                                    return (
                                        <AccordionItem key={value} value={value} id={value} className="border-b border-border/70 scroll-mt-28">
                                            <AccordionTrigger className="text-left font-serif text-lg text-primary hover:no-underline py-5">
                                                {item.q}
                                            </AccordionTrigger>
                                            <AccordionContent className="text-foreground/75 leading-relaxed text-[0.95rem] pb-5">
                                                {item.a}
                                            </AccordionContent>
                                        </AccordionItem>
                                    );
                                })}
                            </Accordion>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="border-t border-border/60 bg-secondary/40">
                <div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-20 text-center">
                    <p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">Still have questions?</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        I'm happy to talk it through.
                    </h2>
                    <p className="mt-5 text-foreground/75 leading-relaxed max-w-md mx-auto">
                        If your question isn't answered here, send me a message. I'll get back to you
                        within one working day to arrange a free, confidential initial conversation.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors">
                            Book a free initial conversation <ArrowRight size={18} />
                        </Link>
                        <a href={CONTACT.mailtoHref} className="inline-flex items-center rounded-full border border-border px-7 py-3.5 text-primary hover:bg-background transition-colors">
                            Email me
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FaqPage;
