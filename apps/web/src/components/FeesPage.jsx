import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
export const FEES = [{
  service: 'Free initial conversation: a 15-minute call, then a 30-minute session',
  fee: 'Free'
}, {
  service: 'Individual session',
  fee: '£75 / 60 Minutes'
}, {
  service: 'Couples session (weekday)',
  fee: '£120 / 60 Minutes'
}, {
  service: 'Couples session (weekend)',
  fee: '£150 / 60 Minutes'
}, {
  service: 'Autism, ADHD and Anxiety Group (Wednesdays, 7–9pm, in person)',
  fee: '£50 / 2 Hours'
}, {
  service: 'Urgent session',
  fee: '£150 / 60 Minutes'
}, {
  service: 'Mental Health MOT',
  fee: 'Price on request / 2 Hours'
}];
const FeesPage = () => {
  return <div>

            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Fees</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        Fees and practical information
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        A clear guide to session fees and the practical details of working together, in person at
                        19 Binswood Street, Leamington Spa, or online across the UK. The initial conversation is
                        always free, with no obligation to continue.
                    </p>
                </div>
            </section>

            {/* Fees table */}
            <section className="bg-background">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Session fees</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">A simple fee structure</h2>
                    <p className="mt-4 text-foreground/70 leading-relaxed max-w-xl">Fees are listed below.</p>

                    <div className="mt-10 overflow-x-auto border border-border/70">
                        <table className="w-full border-collapse text-left">
                            <caption className="sr-only">
                                Session fees for counselling and psychotherapy with Andrew Boyton
                            </caption>
                            <thead>
                                <tr className="bg-secondary/60">
                                    <th scope="col" className="px-5 sm:px-6 py-4 text-[11px] uppercase tracking-widest text-muted-foreground font-medium">
                                        Service
                                    </th>
                                    <th scope="col" className="px-5 sm:px-6 py-4 text-[11px] uppercase tracking-widest text-muted-foreground font-medium text-right">
                                        Fee
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/70">
                                {FEES.map(row => <tr key={row.service} className="bg-card">
                                        <th scope="row" className="px-5 sm:px-6 py-4 text-sm text-primary font-normal">
                                            {row.service}
                                        </th>
                                        <td className="px-5 sm:px-6 py-4 text-sm text-foreground/80 text-right">
                                            {row.fee}
                                        </td>
                                    </tr>)}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">Weekend and urgent session rates apply.</p>
                    <p className="mt-2 text-xs text-muted-foreground">An urgent session isn&rsquo;t a crisis service. If you or someone else is at risk, call 999, or Samaritans free on 116 123.</p>
                </div>
            </section>

            {/* Practical information */}
            <section className="bg-secondary/40 border-t border-border/60">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-16 sm:py-20">
                    <p className="text-[11px] uppercase tracking-[0.30em] text-accent mb-4">Practical information</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        What to expect
                    </h2>

                    <div className="mt-10 space-y-10">
                        <div>
                            <h3 className="font-serif text-xl text-primary">Session length and frequency</h3>
                            <p className="mt-3 text-foreground/75 leading-relaxed">
                                Sessions are usually weekly, at the same time each week, to give the work
                                consistency and momentum. All sessions are 60 minutes. We will agree a rhythm
                                that suits you during the initial conversation, and you are never locked into a
                                fixed number of sessions.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-serif text-xl text-primary">Cancellation policy</h3>
                            <div className="mt-3 space-y-4 text-foreground/75 leading-relaxed"><p>Life doesn’t always go according to plan, and I understand you may need to reschedule or cancel a session.</p>
<p>If you give me at least <strong>48 hours’ notice</strong> on working days (Monday to Friday), there’s no charge. For example, to cancel a Tuesday session, please let me know by the Friday before.</p>
<p>If you cancel with less notice, or don’t attend, I may charge the full session fee. If something serious or unexpected has happened, please tell me, and I’ll take that into account.</p>
<p>If you can’t come in person, I can usually offer an online or phone session instead.</p>
<p>If you repeatedly cancel or miss sessions, we’ll talk about it together. We’ll look at what’s getting in the way and whether our arrangement still works for you. If regular attendance isn’t possible, I may end our sessions. If I do, I’ll explain why and help you find other support where I can.</p></div>
                        </div>

                        <div>
                            <h3 className="font-serif text-xl text-primary">Concessions</h3>
                            <p className="mt-3 text-foreground/75 leading-relaxed">I offer a limited number of reduced-fee places for people on a low income, such as students, people who are unemployed, or those receiving benefits. If cost is a concern, please mention it when you get in touch. You won’t need to explain your circumstances in detail, and asking won’t affect whether I can work with you.</p>
                        </div>

                        <div>
                            <h3 className="font-serif text-xl text-primary">Confidentiality</h3>
                            <div className="mt-3 space-y-4 text-foreground/75 leading-relaxed"><p>What you share in our sessions stays between us, regardless of who pays for them. I only use your information to provide our sessions.</p>
<p><strong>When I may share information</strong></p>
<p>I would only consider this in serious situations, such as:</p>
<ul className="list-disc space-y-2 pl-5">
<li>if I believe you are at serious risk of ending your life or seriously harming yourself</li>
<li>if I believe someone else, especially a child or vulnerable adult, is at risk of serious harm</li>
<li>to help prevent or detect a serious crime</li>
</ul>
<p>With your agreement, I may also share information with other professionals involved in your care.</p>
<p><strong>When the law requires me to share information</strong></p>
<ul className="list-disc space-y-2 pl-5">
<li><strong>Terrorism:</strong> if I learn something that could help prevent terrorism or bring someone involved to justice (Terrorism Act 2000)</li>
<li><strong>Court orders:</strong> if a court or coroner orders me to release notes or give evidence</li>
<li><strong>Driving offences:</strong> if police formally ask me to identify the driver of a vehicle (Road Traffic Act 1988)</li>
</ul>
<p>I won’t otherwise answer police questions about you without your consent or a legal requirement.</p>
<p><strong>Telling you first</strong></p>
<p>Wherever it is safe and legal, I’ll talk to you before sharing anything. In a few situations, such as terrorism or where warning someone could put a person at risk, the law or safety may prevent me from doing this. I’ll only share what is necessary, and with the right person.</p>
<p><strong>Supervision</strong></p>
<p>Like all counsellors and psychotherapists, I have regular clinical supervision with an experienced colleague. I never use your name or details that could identify you, and my supervisor is bound by the same confidentiality standards.</p></div>

                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-16 flex flex-wrap items-center gap-6 justify-between">
                    <div>
                        <p className="font-serif text-2xl text-primary-foreground">Questions about fees?</p>
                        <p className="text-sm text-primary-foreground/60 mt-1">
                            The free initial conversation is the right place to talk it through.
                        </p>
                    </div>
                    <Link to="/contact" className="site-btn bg-accent text-white hover:bg-accent/85 transition-colors">
                        Book a free initial conversation <ArrowRight size={15} />
                    </Link>
                </div>
            </section>
        </div>;
};
export default FeesPage;