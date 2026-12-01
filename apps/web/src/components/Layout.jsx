import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { QUALIFICATIONS, SPECIALISMS } from '@/data';
import { openCookiePreferences } from '@/lib/cookie-consent';
import { CONTACT, ADDRESS } from '@/config/site';
import { COUNSELLING_MENU } from '@/config/navigation';
const NAV = [{
  to: '/about',
  label: 'About'
}, {
  to: '/services',
  label: 'Counselling'
}, {
  to: '/services',
  label: 'Approach'
}, {
  to: '/faq',
  label: 'Insights'
}, {
  to: '/contact',
  label: 'Contact'
}];
const Layout = ({
  children
}) => {
  const [open, setOpen] = useState(false);
  const {
    pathname
  } = useLocation();
  return <div className="min-h-screen flex flex-col bg-background">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-foreground">
                Skip to main content
            </a>
            {/* Sticky dark navy header */}
            <div className="sticky top-0 z-50">
            <header className="relative bg-primary">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 flex items-center justify-between h-[68px]">
                    {/* Logo */}
                    <Link to="/" className="flex flex-col leading-none shrink-0" style={{
          textAlign: "center"
        }}><span className="font-serif text-[15px] tracking-[0.22em] uppercase text-primary-foreground font-medium">Andrew Boyton</span><span className="block h-px bg-accent my-[5px] w-full opacity-80"></span><span className="text-[8px] tracking-[0.30em] uppercase text-primary-foreground/50">Change Made Possible</span></Link>

                    {/* Desktop nav */}
                    <nav className="hidden lg:flex items-center gap-7 lg:gap-8">
                        {/* Counselling: full-width three-column panel */}
                        <div className="group">
                            <NavLink to="/services" aria-haspopup="true" className={({
              isActive
            }) => `flex items-center gap-1 text-[13px] tracking-wide transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/75 hover:text-primary-foreground'}`}>
                                Counselling <ChevronDown size={12} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                            </NavLink>
                            <div className="absolute inset-x-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                                <div className="border-t border-white/10 bg-primary shadow-2xl">
                                    <div className="mx-auto max-w-[90rem] px-10 py-10 grid grid-cols-[1fr_1fr_1.25fr_minmax(0,17rem)] gap-10">
                                        {COUNSELLING_MENU.columns.map(column => <div key={column.heading}>
                                                <p className="mb-5 text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">{column.heading}</p>
                                                <ul className="space-y-3">
                                                    {column.links.map(link => <li key={link.to}>
                                                            <NavLink to={link.to} className={({
                      isActive
                    }) => `text-[12px] uppercase tracking-[0.16em] leading-snug transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/85 hover:text-accent'}`}>
                                                                {link.label}
                                                            </NavLink>
                                                        </li>)}
                                                </ul>
                                            </div>)}
                                        <Link to={COUNSELLING_MENU.feature.to} className="group/feature block">
                                            <img src={COUNSELLING_MENU.feature.image} alt={COUNSELLING_MENU.feature.alt} width={544} height={680} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                                            <span className="mt-3 block text-center font-serif text-[15px] tracking-wide text-primary-foreground group-hover/feature:text-accent transition-colors">
                                                {COUNSELLING_MENU.feature.caption}
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Insights dropdown */}
                        <div className="relative group">
                            <NavLink to="/insights" className={({
              isActive
            }) => `flex items-center gap-1 text-[13px] tracking-wide transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/75 hover:text-primary-foreground'}`}>
                                Resources <ChevronDown size={12} />
                            </NavLink>
                            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                                <div className="w-64 border border-white/10 bg-primary shadow-xl rounded-sm p-1.5">
                                    <Link to="/insights" className="block rounded-sm px-3 py-2 text-[13px] text-accent hover:bg-white/10 hover:text-accent transition-colors">
                                        Insights &amp; Resources
                                    </Link>
                                    <Link to="/from-dating-to-relating" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        From Dating to Relating
                                    </Link>
                                    <Link to="/faq" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Frequently Asked Questions
                                    </Link>
                                    <Link to="/insights/is-therapy-working" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Is Therapy Working?
                                    </Link>
                                    <Link to="/recommended-books" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Recommended Reading
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <NavLink to="/contact" className={({
            isActive
          }) => `text-[13px] tracking-wide transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/75 hover:text-primary-foreground'}`}>
                            Contact
                        </NavLink>

                        {/* About dropdown (final item, includes Approach & Projects) */}
                        <div className="relative group">
                            <NavLink to="/about" className={({
              isActive
            }) => `flex items-center gap-1 text-[13px] tracking-wide transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/75 hover:text-primary-foreground'}`}>
                                About <ChevronDown size={12} />
                            </NavLink>
                            <div className="absolute right-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                                <div className="w-56 border border-white/10 bg-primary shadow-xl rounded-sm p-1.5">
                                    <Link to="/about" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        About Andrew
                                    </Link>
                                    <Link to="/approach" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        My Approach
                                    </Link>
                                    <Link to="/modalities" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Modalities
                                    </Link>
                                    <Link to="/fees" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Fees
                                    </Link>
                                    <Link to="/media" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Media
                                    </Link>
                                    <Link to="/privacy" className="block rounded-sm px-3 py-2 text-[13px] text-primary-foreground/70 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                        Privacy Notice
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <Link to="/contact" className="rounded-none bg-accent px-4 xl:px-5 py-2.5 text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.18em] whitespace-nowrap uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50">
                            Book a free initial conversation
                        </Link>
                    </nav>

                    {/* Mobile toggle */}
                    <button className="lg:hidden text-primary-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
                        {open ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile nav */}
                {open && <nav className="lg:hidden border-t border-white/10 px-6 py-5 flex flex-col gap-1 bg-primary">
                        <NavLink to="/" end onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/70'}`}>Home</NavLink>
                        <NavLink to="/services" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/70'}`}>Counselling</NavLink>
                        {COUNSELLING_MENU.columns.map(column => <div key={column.heading} className="pl-3">
                                <p className="pt-3 pb-1 text-[10px] uppercase tracking-widest text-primary-foreground/70">{column.heading}</p>
                                {column.links.map(link => <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({
            isActive
          }) => `block py-2 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>{link.label}</NavLink>)}
                            </div>)}
                        <NavLink to="/insights" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/70'}`}>Resources</NavLink>
                        <NavLink to="/insights" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Insights &amp; Resources</NavLink>
                        <NavLink to="/from-dating-to-relating" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>From Dating to Relating</NavLink>
                        <NavLink to="/faq" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Frequently Asked Questions</NavLink>
                        <NavLink to="/insights/is-therapy-working" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Is Therapy Working?</NavLink>
                        <NavLink to="/recommended-books" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Recommended Reading</NavLink>
                        <NavLink to="/contact" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2.5 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/70'}`}>Contact</NavLink>
                        <a href={CONTACT.telHref} onClick={() => setOpen(false)} className="py-2.5 text-sm text-primary-foreground/70">{CONTACT.phoneDisplay}</a>
                        <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="py-2.5 text-sm text-primary-foreground/70">Message on WhatsApp</a>
                        <p className="pt-4 pb-1 text-[10px] uppercase tracking-widest text-primary-foreground/70">About</p>
                        <NavLink to="/about" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>About Andrew</NavLink>
                        <NavLink to="/approach" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>My Approach</NavLink>
                        <NavLink to="/modalities" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Modalities</NavLink>
                        <NavLink to="/fees" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Fees</NavLink>
                        <NavLink to="/media" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Media</NavLink>
                        <NavLink to="/privacy" onClick={() => setOpen(false)} className={({
          isActive
        }) => `py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/60'}`}>Privacy Notice</NavLink>
                        <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 w-full inline-flex items-center justify-center bg-accent px-5 py-3 text-[12px] tracking-[0.18em] uppercase text-white font-semibold">
                            Book a free initial conversation
                        </Link>
                    </nav>}
            </header>
            </div>

            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>

            {/* Dark navy footer */}
            <footer className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-14 grid gap-10 md:grid-cols-4">
                    <div>
                        <Link to="/" className="flex flex-col leading-none">
                            <span className="font-serif text-[14px] tracking-[0.22em] uppercase text-primary-foreground font-medium">Andrew Boyton</span>
                            <span className="block h-px bg-accent my-[5px] w-3/4 opacity-80" />
                            <span className="text-[8px] tracking-[0.30em] uppercase text-primary-foreground/50">Change Made Possible</span>
                        </Link>
                        <p className="text-sm text-primary-foreground/70 mt-4 leading-relaxed max-w-xs">
                            Counselling and psychotherapy in Leamington Spa and online.
                        </p>
                        <p className="text-xs text-primary-foreground/70 mt-3">{QUALIFICATIONS.join(' · ')}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/70 mb-4">About</p>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link to="/about" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">About</Link></li>
                            <li><Link to="/counselling" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Counselling</Link></li>
                            <li><Link to="/psychotherapy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Psychotherapy</Link></li>
                            <li><Link to="/family-therapy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Family Therapy</Link></li>
                            <li><Link to="/online-therapy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Online Counselling</Link></li>
                            <li><Link to="/individual-therapy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Individual Therapy</Link></li>
                            <li><Link to="/walk-and-talk-therapy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Walk and Talk Therapy</Link></li>
                            <li><Link to="/couples-counselling" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Couples Counselling</Link></li>
                            <li><Link to="/group-therapy" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Group Therapy</Link></li>
                            <li><Link to="/mental-health-mot" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Mental Health MOT</Link></li>
                            <li><Link to="/packages" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Packages</Link></li>
                            <li><Link to="/approach" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Approach</Link></li>
                            <li><Link to="/modalities" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Modalities</Link></li>
                            <li><Link to="/contact" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Contact</Link></li>
                            <li><Link to="/fees" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Fees</Link></li>
                            <li><Link to="/media" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Media</Link></li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/70 mb-4">Insights</p>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link to="/insights" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Insights &amp; Resources</Link></li>
                            <li><Link to="/from-dating-to-relating" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">From Dating to Relating</Link></li>
                            <li><Link to="/faq" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Frequently Asked Questions</Link></li>
                            <li><Link to="/insights/is-therapy-working" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Is Therapy Working?</Link></li>
                            <li><Link to="/recommended-books" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">Recommended Reading</Link></li>
                            {SPECIALISMS.slice(0, 4).map(s => <li key={s.slug}><Link to={`/specialisms/${s.slug}`} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">{s.title}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/70 mb-4">Contact</p>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2.5 text-primary-foreground/60">
                                <Phone size={14} className="mt-0.5 shrink-0 text-accent" /> <a href={CONTACT.telHref} className="hover:text-primary-foreground transition-colors">{CONTACT.phoneDisplay}</a>
                            </li>
                            <li className="flex items-start gap-2.5 text-primary-foreground/60">
                                <MessageCircle size={14} className="mt-0.5 shrink-0 text-accent" /> <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">Message on WhatsApp</a>
                            </li>
                            <li className="flex items-start gap-2.5 text-primary-foreground/60">
                                <span className="mt-0.5 text-accent">✉</span> <a href={CONTACT.mailtoHref} className="min-w-0 break-all hover:text-primary-foreground transition-colors">{CONTACT.email}</a>
                            </li>
                            <li className="flex items-start gap-2.5 text-primary-foreground/60">
                                <span className="mt-0.5 text-accent">✦</span> {ADDRESS.line}
                            </li>
                            <li className="pl-6">
                                <Link to="/leamington-spa-counselling" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">Counselling in Leamington Spa</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10">
                    <p className="mx-auto max-w-[90rem] px-6 sm:px-10 py-5 text-sm text-primary-foreground/80 leading-relaxed">
                        <strong className="font-medium text-primary-foreground">If you need help right now:</strong>{' '}
                        call 999 or go to A&amp;E if a life is at risk. For urgent mental health support, call NHS 111 and select the mental health option, or call Samaritans free on 116 123, any time.
                        I&rsquo;m not able to offer a crisis service.
                    </p>
                </div>
                <div className="border-t border-white/10 py-5 px-6 sm:px-10 flex flex-wrap items-center justify-between gap-4 max-w-[90rem] mx-auto">
                    <p className="text-xs text-primary-foreground/70">© {new Date().getFullYear()} Andrew Boyton. All rights reserved.</p>
                    <div className="flex gap-6 text-xs text-primary-foreground/70">
                        <span><Link to="/privacy" className="hover:text-primary-foreground/70 transition-colors">Privacy Notice</Link></span>
                        <Link to="/sitemap" className="hover:text-primary-foreground/70 transition-colors">Sitemap</Link>
                        <button type="button" onClick={openCookiePreferences} className="hover:text-primary-foreground/70 transition-colors text-left">Cookie settings</button>
                    </div>
                </div>
            </footer>
        </div>;
};
export default Layout;