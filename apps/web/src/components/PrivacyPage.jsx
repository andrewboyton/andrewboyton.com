import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import Seo from '@/components/Seo';
import { ArrowRight } from 'lucide-react';

const PHONE = '+44 7343 055940';
const PHONE_TEL = '+447343055940';
const EMAIL = 'enquiries@andrewboyton.com';
const ADDRESS_LINE = '19 Binswood Street, Leamington Spa, CV32 5RW';

const SECTIONS = [
    {
        id: 'who-i-am',
        heading: 'Who I am and how to contact me',
        body: (
            <>
                <p>
                    My name is Andrew Boyton. I am a counsellor and psychotherapist working in private
                    practice at {ADDRESS_LINE} and online across the UK. I am the data controller responsible
                    for the personal information you share with me through this website.
                </p>
                <p className="mt-4">
                    You can contact me about your personal information or this privacy notice at any time:
                </p>
                <ul className="mt-3 space-y-1.5">
                    <li>
                        By phone:{' '}
                        <a href={`tel:${PHONE_TEL}`} className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">
                            {PHONE}
                        </a>
                    </li>
                    <li>
                        By email:{' '}
                        <a href={`mailto:${EMAIL}`} className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors">
                            {EMAIL}
                        </a>
                    </li>
                    <li>By post: {ADDRESS_LINE}</li>
                </ul>
            </>
        ),
    },
    {
        id: 'what-i-collect',
        heading: 'What information the contact form collects',
        body: (
            <>
                <p>When you use the contact or enquiry form on this website, I collect:</p>
                <ul className="mt-3 space-y-1.5 list-disc pl-5">
                    <li>your name;</li>
                    <li>your email address;</li>
                    <li>your phone number, if you choose to share it;</li>
                    <li>the type of service you are interested in (for example counselling or couples counselling);</li>
                    <li>whether you would prefer to meet in person or online; and</li>
                    <li>any short message you choose to include.</li>
                </ul>
                <p className="mt-4">
                    I do not use cookies to track you across this website beyond what is needed for the site to
                    function. The site does use optional cookies for analytics and advertising, but only after you
                    have given your consent through the cookie banner:
                </p>
                <ul className="mt-3 space-y-1.5 list-disc pl-5">
                    <li>
                        <span className="font-medium text-primary">Analytics cookies</span> (Google Analytics)
                        &mdash; these measure how visitors use the site so I can improve it. They are set only if
                        you accept analytics cookies.
                    </li>
                    <li>
                        <span className="font-medium text-primary">Advertising cookies</span> (Google Ads)
                        &mdash; these help measure the effectiveness of advertising and may be used to show you more
                        relevant ads. They are set only if you accept marketing cookies.
                    </li>
                </ul>
                <p className="mt-4">
                    Until you choose, no analytics or advertising cookies are set. You can change your choice at
                    any time using the &ldquo;Cookie settings&rdquo; link in the footer. The platform that hosts
                    this site (Hostinger) also uses its own analytics (Amplitude) to understand how the site and
                    checkout work, which you can allow or decline in the same banner.
                </p>
            </>
        ),
    },
    {
        id: 'why-i-collect',
        heading: 'Why I collect it',
        body: (
            <>
                <p>
                    I use the information you provide solely to respond to your enquiry, arrange a free initial
                    consultation, and, if we go on to work together, to begin taking the details needed to offer you
                    a service. I do not use your information for marketing unless you have separately given me
                    consent to do so.
                </p>
            </>
        ),
    },
    {
        id: 'lawful-basis',
        heading: 'The lawful basis',
        body: (
            <>
                <p>
                    Under the UK General Data Protection Regulation (UK GDPR), the lawful basis I rely on for
                    processing your enquiry information is:
                </p>
                <ul className="mt-3 space-y-1.5 list-disc pl-5">
                    <li>
                        <span className="font-medium text-primary">Consent</span> &mdash; you have freely chosen to
                        share your details by submitting the form; or
                    </li>
                    <li>
                        <span className="font-medium text-primary">Contract</span> &mdash; where we go on to agree
                        to work together, I process the information necessary to take steps before entering into
                        that agreement with you.
                    </li>
                </ul>
                <p className="mt-4">
                    [IF YOU RELY ON A DIFFERENT OR ADDITIONAL LAWFUL BASIS, SUCH AS LEGAL OBLIGATION OR VITAL
                    INTERESTS, INSERT IT HERE.]
                </p>
            </>
        ),
    },
    {
        id: 'how-long',
        heading: 'How long I keep it',
        body: (
            <>
                <p>
                    I keep enquiry information only for as long as is necessary to respond to your enquiry and, if we
                    begin working together, to support our work. If we do not go on to work together, I will delete
                    your enquiry details within 6 months of our last contact, in line with the record-keeping policy
                    below.
                </p>
                <p className="mt-4">
                    [IF WE WORK TOGETHER, INSERT THE RETENTION PERIOD FOR CLIENT RECORDS, e.g. records are kept for
                    6 years after our final session.]
                </p>
            </>
        ),
    },
    {
        id: 'who-can-see',
        heading: 'Who can see it',
        body: (
            <>
                <p>
                    Your information is kept confidential and is seen only by me, except where I am required to
                    share it by law, or where I engage a trusted third party to help me run my practice. These
                    include the service that hosts this website and its enquiry form (Hostinger, which also
                    provides the database where form submissions are stored), and Google, which provides the
                    analytics and advertising measurement tools used on this site. Any such third party acts on
                    my behalf and under appropriate data-protection terms, and processes data only to the extent
                    you have consented to through the cookie banner.
                </p>
                <p className="mt-4">
                    I do not sell your information, and I do not share it with any other organisation for their own
                    purposes. [IF YOU USE A SUPERVISOR, NOTE-TAKING SOFTWARE OR A PRACTICE MANAGEMENT SYSTEM, INSERT
                    DETAILS HERE.]
                </p>
            </>
        ),
    },
    {
        id: 'your-rights',
        heading: 'Your rights',
        body: (
            <>
                <p>Under the UK GDPR, you have the right to:</p>
                <ul className="mt-3 space-y-1.5 list-disc pl-5">
                    <li>be informed about how I use your information (this notice);</li>
                    <li>access the personal information I hold about you;</li>
                    <li>ask me to correct information that is inaccurate or incomplete;</li>
                    <li>ask me to erase your information, in certain circumstances;</li>
                    <li>object to or restrict the processing of your information;</li>
                    <li>ask for your information to be transferred to you or another service; and</li>
                    <li>withdraw your consent at any time, where I am relying on consent.</li>
                </ul>
                <p className="mt-4">
                    To exercise any of these rights, please contact me using the details above. You will not be
                    charged, and I will respond within one month.
                </p>
            </>
        ),
    },
    {
        id: 'complain-to-ico',
        heading: 'How to complain to the ICO',
        body: (
            <>
                <p>
                    If you are unhappy with how I have handled your personal information, please contact me first
                    using the details above and I will do my best to put things right. You also have the right to
                    complain to the Information Commissioner&rsquo;s Office (ICO), the UK&rsquo;s independent
                    authority on data protection:
                </p>
                <ul className="mt-3 space-y-1.5">
                    <li>
                        Website:{' '}
                        <a
                            href="https://ico.org.uk/make-a-complaint/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors"
                        >
                            ico.org.uk/make-a-complaint
                        </a>
                    </li>
                    <li>Phone: 0303 123 1113</li>
                    <li>Post: Information Commissioner&rsquo;s Office, Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF</li>
                </ul>
                <p className="mt-4">
                    [ICO REGISTRATION NUMBER IF APPLICABLE]
                </p>
            </>
        ),
    },
];

const PrivacyPage = () => {
    return (
        <div>
            <Seo
                title="Privacy Notice | Andrew Boyton"
                description="How Andrew Boyton collects, uses and protects the personal information you share through the contact form. Your rights and how to complain to the ICO."
                path="/privacy"
            />
            <Helmet>
                <title>Privacy Notice | Andrew Boyton</title>
                <meta
                    name="description"
                    content="How Andrew Boyton collects, uses and protects the personal information you share through the contact form. Your rights and how to complain to the ICO."
                />
                <link rel="canonical" href="https://andrewboyton.com/privacy" />
                <meta property="og:title" content="Privacy Notice | Andrew Boyton" />
                <meta
                    property="og:description"
                    content="How Andrew Boyton collects, uses and protects the personal information you share through the contact form. Your rights and how to complain to the ICO."
                />
                <meta property="og:url" content="https://andrewboyton.com/privacy" />
                <meta property="og:type" content="website" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'WebPage',
                        name: 'Privacy Notice',
                        description:
                            'How Andrew Boyton collects, uses and protects the personal information you share through the contact form. Your rights and how to complain to the ICO.',
                        url: 'https://andrewboyton.com/privacy',
                        inLanguage: 'en-GB',
                        isPartOf: { '@type': 'WebSite', name: 'Andrew Boyton Counselling & Psychotherapy', url: 'https://andrewboyton.com' },
                    })}
                </script>
            </Helmet>

            {/* Hero */}
            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-20 sm:py-28">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Privacy</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        Privacy notice
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/75 leading-relaxed max-w-xl">
                        This notice explains what personal information I collect when you contact me through this
                        website, why I collect it, and the rights you have over it. It is written in plain English.
                    </p>
                </div>
            </section>

            {/* Body */}
            <section className="bg-background">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-20">
                    <div className="space-y-12">
                        {SECTIONS.map((s) => (
                            <div key={s.id} id={s.id} className="scroll-mt-24">
                                <h2 className="font-serif text-2xl sm:text-3xl text-primary leading-tight">{s.heading}</h2>
                                <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-2">
                                    {s.body}
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-16 text-xs text-muted-foreground">
                        This privacy notice may be updated from time to time. [DATE OF LAST REVIEW TO BE INSERTED.]
                    </p>
                </div>
            </section>

            {/* Record keeping policy */}
            <section className="bg-background border-t border-border/60">
                <div className="mx-auto max-w-[56rem] px-6 sm:px-10 py-20">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">Policy</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-primary leading-tight">
                        Notes, Communication and Data Retention Policy
                    </h2>
                    <p className="mt-4 text-sm text-muted-foreground">
                        25 Oct 2026 · @Andrew Boyton
                    </p>
                    <div className="w-12 h-px bg-accent my-7" />

                    <div className="space-y-12">
                        <div id="policy-about" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">About this policy</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-4">
                                <p>
                                    I do not take or keep notes of our sessions. The only information I keep is your contact details and our WhatsApp and email messages, and I delete these 6 months after our work ends.
                                </p>
                                <p>
                                    This policy applies to counselling and psychotherapy with me, Andrew Boyton, whether we meet face-to-face in Leamington Spa or online. I am responsible for the information I hold about you (the &ldquo;data controller&rdquo;).
                                </p>
                            </div>
                        </div>

                        <div id="policy-session-notes" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">Session notes</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-4">
                                <p>I do not take or keep notes about what we talk about in our sessions.</p>
                                <p>
                                    I work in the here and now. My attention is on you and on what is happening between us as we talk, not on building a written record. What matters is what you bring each time we meet, not a file about you.
                                </p>
                                <p>
                                    There is no legal requirement in the UK for counsellors or psychotherapists to keep session notes. I am a member of the British Association for Counselling and Psychotherapy (BACP). Its Ethical Framework asks members to keep records that are accurate and appropriate to the service they offer, and to explain their approach to clients before work begins. This policy is that explanation: for the way I work, the appropriate records are the practical ones set out below.
                                </p>
                                <p>
                                    I discuss my work in regular clinical supervision, as BACP requires. I do this without using your name or details that could identify you.
                                </p>
                            </div>
                        </div>

                        <div id="policy-what-i-keep" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">What I do keep</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed">
                                <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
                                    <table className="w-full text-sm border-collapse">
                                        <caption className="sr-only">
                                            Information I keep, why I keep it, and how long for
                                        </caption>
                                        <thead>
                                            <tr className="bg-secondary">
                                                <th scope="col" className="text-left font-medium text-primary px-4 py-3 border border-border/60 align-top">Information</th>
                                                <th scope="col" className="text-left font-medium text-primary px-4 py-3 border border-border/60 align-top">Why I keep it</th>
                                                <th scope="col" className="text-left font-medium text-primary px-4 py-3 border border-border/60 align-top">How long</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    Contact details you give me (such as your name, phone number and email address)
                                                </td>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    To arrange sessions and keep in touch about our work
                                                </td>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    6 months from the end of our work
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    WhatsApp messages and emails between us
                                                </td>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    These are our communications, mostly about arranging sessions
                                                </td>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    6 months from the end of our work
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    Invoices and payment records
                                                </td>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    Tax law requires me to keep business financial records
                                                </td>
                                                <td className="px-4 py-3 border border-border/60 align-top text-foreground/80">
                                                    As long as HMRC requires (at least 5 years after the relevant tax return deadline)
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="mt-4">
                                    Financial records hold only what is needed for tax: your name, session dates and amounts paid. They never contain anything about what we discussed.
                                </p>
                            </div>
                        </div>

                        <div id="policy-how-we-communicate" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">How we communicate</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-4">
                                <p>
                                    I use WhatsApp and email to arrange and confirm sessions and for brief practical messages.
                                </p>
                                <ul className="space-y-2 list-disc pl-5">
                                    <li>WhatsApp messages are end-to-end encrypted. Email is less secure, so please avoid sending sensitive details by email.</li>
                                    <li>Please keep messages practical. If something personal comes up, bring it to our next session, where I can give it proper attention.</li>
                                    <li>Anything you send me by WhatsApp or email becomes part of the communications I keep under this policy.</li>
                                    <li>Messages are not monitored for emergencies. If you need urgent help, call 999, NHS 111 (choose the mental health option), or Samaritans free on 116 123.</li>
                                </ul>
                            </div>
                        </div>

                        <div id="policy-how-long" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">How long I keep it</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-4">
                                <p>
                                    I keep your contact details and our communications for 6 months from the end of our work together, then delete them permanently.
                                </p>
                                <p>
                                    The end of our work is the date of our final session or our last contact, whichever is later. When the 6 months are up, I delete our WhatsApp chat and its media, the email thread, and your details from my phone and email contacts.
                                </p>
                                <p>
                                    If you would like your information deleted sooner, you can ask me at any time (see Your rights).
                                </p>
                            </div>
                        </div>

                        <div id="policy-when-i-might-keep" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">When I might keep something</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-4">
                                <p>
                                    Very occasionally the law or my professional duties may require me to make or keep a record. Examples are a serious risk of harm to you or someone else, a safeguarding concern, or a court order.
                                </p>
                                <p>
                                    If that happens, I will record only the facts that are needed and keep them only as long as necessary. I will tell you, unless doing so would increase the risk or the law prevents it.
                                </p>
                                <p>
                                    If a complaint or legal claim is raised before your information has been deleted, I may keep the relevant communications until it is resolved.
                                </p>
                            </div>
                        </div>

                        <div id="policy-your-rights" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">Your rights</h3>
                            <div className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-4">
                                <p>
                                    Under UK data protection law (UK GDPR) you can ask to see the information I hold about you, ask me to correct it, or ask me to delete it. To do any of these, email me at{' '}
                                    <a
                                        href="mailto:drew@andrewboyton.com"
                                        className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80 transition-colors"
                                    >
                                        drew@andrewboyton.com
                                    </a>.
                                </p>
                                <p>
                                    If you are unhappy with how I handle your information, you can complain to the Information Commissioner&rsquo;s Office. If you have a concern about my professional practice, you can contact BACP.
                                </p>
                            </div>
                        </div>

                        <div id="policy-references" className="scroll-mt-24">
                            <h3 className="font-serif text-2xl text-primary leading-tight">References</h3>
                            <ul className="mt-4 text-sm text-foreground/75 leading-relaxed space-y-2 list-disc pl-5">
                                <li>BACP Ethical Framework for the Counselling Professions 2026 (in effect from 1 November 2026)</li>
                                <li>BACP: Notes and record keeping (March 2026)</li>
                                <li>BACP GPiA 065: Confidentiality and record keeping</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-secondary border-t border-border/60">
                <div className="mx-auto max-w-[80rem] px-6 sm:px-10 py-16 text-center">
                    <h2 className="font-serif text-3xl text-primary">Questions about your information?</h2>
                    <p className="mt-4 text-foreground/65 max-w-lg mx-auto leading-relaxed">
                        If anything in this notice is unclear, or you would like to exercise any of your rights,
                        please get in touch.
                    </p>
                    <Link
                        to="/contact"
                        className="mt-8 inline-flex items-center gap-2 bg-accent px-8 py-3.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
                    >
                        Contact Andrew <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPage;
