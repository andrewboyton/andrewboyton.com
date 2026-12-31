import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { QUALIFICATIONS } from '@/data';
import { openCookiePreferences } from '@/lib/cookie-consent';
import { CONTACT, ADDRESS, AREAS_LINE } from '@/config/site';
import { SERVICES_MENU, FEES_LINK, BLOG_LINK, ABOUT_MENU, trackNav } from '@/config/navigation';
import Img from '@/components/Img';

const topLinkClass = ({ isActive }) => `flex items-center gap-1 text-[14px] tracking-wide transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/85 hover:text-primary-foreground'}`;
const mobileTopClass = ({ isActive }) => `block py-3.5 text-[15px] ${isActive ? 'text-accent' : 'text-primary-foreground/90'}`;
const mobileSubClass = ({ isActive }) => `block py-2 pl-3 text-sm ${isActive ? 'text-accent' : 'text-primary-foreground/75'}`;
const summaryClass = 'flex cursor-pointer list-none items-center justify-between py-3.5 text-[15px] text-primary-foreground/90 [&::-webkit-details-marker]:hidden';
const Layout = ({
  children
}) => {
  const [open, setOpen] = useState(false);
  const {
    pathname
  } = useLocation();
  const closeAndTrack = (menu, link) => {
    setOpen(false);
    trackNav(menu, link);
  };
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
                    <nav aria-label="Main" className="hidden lg:flex items-center gap-7 xl:gap-8">
                        {/* Services: full-width three-column panel */}
                        <div className="group">
                            <NavLink to={SERVICES_MENU.to} aria-haspopup="true" onClick={() => trackNav('header', SERVICES_MENU)} className={topLinkClass}>
                                {SERVICES_MENU.label} <ChevronDown size={12} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                            </NavLink>
                            <div className="absolute inset-x-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                                <div className="border-t border-white/10 bg-primary shadow-2xl">
                                    <div className="mx-auto max-w-[90rem] px-10 py-10 grid grid-cols-[1fr_1fr_1.25fr_minmax(0,17rem)] gap-10">
                                        {SERVICES_MENU.columns.map((column, ci) => <div key={ci} className="space-y-8">
                                                {column.groups.map(group => <div key={group.heading}>
                                                        <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">{group.heading}</p>
                                                        <ul className="space-y-3">
                                                            {group.links.map(link => <li key={link.to}>
                                                                    <NavLink to={link.to} onClick={() => trackNav('services', link)} className={({
                        isActive
                      }) => `text-[14px] leading-snug transition-colors ${isActive ? 'text-accent' : 'text-primary-foreground/90 hover:text-accent'}`}>
                                                                        {link.label}
                                                                    </NavLink>
                                                                </li>)}
                                                        </ul>
                                                    </div>)}
                                            </div>)}
                                        <Link to={SERVICES_MENU.feature.to} onClick={() => trackNav('services', { to: SERVICES_MENU.feature.to, label: SERVICES_MENU.feature.caption })} className="group/feature block">
                                            <Img src={SERVICES_MENU.feature.image} alt={SERVICES_MENU.feature.alt} width={544} height={680} sizes="272px" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                                            <span className="mt-3 block text-center font-serif text-[15px] tracking-wide text-primary-foreground group-hover/feature:text-accent transition-colors">
                                                {SERVICES_MENU.feature.caption}
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {[FEES_LINK, BLOG_LINK].map(link => <NavLink key={link.to} to={link.to} onClick={() => trackNav('header', link)} className={topLinkClass}>
                                {link.label}
                            </NavLink>)}

                        {[ABOUT_MENU].map(menu => <div key={menu.label} className="relative group">
                                <NavLink to={menu.to} aria-haspopup="true" onClick={() => trackNav('header', menu)} className={topLinkClass}>
                                    {menu.label} <ChevronDown size={12} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                                </NavLink>
                                <div className="absolute top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all right-0">
                                    <ul className="w-56 border border-white/10 bg-primary shadow-xl rounded-sm p-1.5">
                                        {menu.links.map(link => <li key={link.label}>
                                                <Link to={link.to} onClick={() => trackNav(menu.label.toLowerCase(), link)} className="block rounded-sm px-3 py-2 text-[14px] text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground transition-colors">
                                                    {link.label}
                                                </Link>
                                            </li>)}
                                    </ul>
                                </div>
                            </div>)}

                        <Link to="/contact" onClick={() => trackNav('header', { to: '/contact', label: 'Book a free initial conversation' })} className="rounded-none bg-accent px-4 xl:px-5 py-2.5 text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.18em] whitespace-nowrap uppercase text-white font-semibold hover:bg-accent/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50">
                            Book a free initial conversation
                        </Link>
                    </nav>

                    {/* Mobile toggle */}
                    <button type="button" className="lg:hidden text-primary-foreground" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu">
                        {open ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile nav: the first step and contact options first, then collapsible sections */}
                {open && <nav id="mobile-menu" aria-label="Main" className="lg:hidden border-t border-white/10 px-6 py-5 bg-primary max-h-[calc(100dvh-68px)] overflow-y-auto">
                        <Link to="/contact" onClick={() => closeAndTrack('mobile', { to: '/contact', label: 'Book a free initial conversation' })} className="w-full inline-flex items-center justify-center bg-accent px-5 py-3 text-[12px] tracking-[0.12em] uppercase text-white font-semibold text-center">
                            Book a free initial conversation
                        </Link>
                        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                            <a href={CONTACT.telHref} onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 border border-white/15 py-2.5 text-primary-foreground/85">
                                <Phone size={14} className="text-accent" /> Call
                            </a>
                            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 border border-white/15 py-2.5 text-primary-foreground/85">
                                <MessageCircle size={14} className="text-accent" /> WhatsApp
                            </a>
                        </div>

                        <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                            <NavLink to="/" end onClick={() => setOpen(false)} className={mobileTopClass}>Home</NavLink>
                            <details className="group/m">
                                <summary className={summaryClass}>
                                    {SERVICES_MENU.label} <ChevronDown size={16} className="transition-transform group-open/m:rotate-180" />
                                </summary>
                                <div className="pb-3">
                                    <NavLink to={SERVICES_MENU.to} end onClick={() => closeAndTrack('mobile', { to: SERVICES_MENU.to, label: 'All services' })} className={mobileSubClass}>All services</NavLink>
                                    {SERVICES_MENU.columns.flatMap(c => c.groups).map(group => <div key={group.heading}>
                                            <p className="pl-3 pt-3 pb-1 text-[10px] uppercase tracking-widest text-primary-foreground/70">{group.heading}</p>
                                            {group.links.map(link => <NavLink key={link.to} to={link.to} onClick={() => closeAndTrack('mobile', link)} className={mobileSubClass}>{link.label}</NavLink>)}
                                        </div>)}
                                </div>
                            </details>
                            {[FEES_LINK, BLOG_LINK].map(link => <NavLink key={link.to} to={link.to} onClick={() => closeAndTrack('mobile', link)} className={mobileTopClass}>{link.label}</NavLink>)}
                            {[ABOUT_MENU].map(menu => <details key={menu.label} className="group/m">
                                    <summary className={summaryClass}>
                                        {menu.label} <ChevronDown size={16} className="transition-transform group-open/m:rotate-180" />
                                    </summary>
                                    <div className="pb-3">
                                        {menu.links.map(link => <NavLink key={link.label} to={link.to} end onClick={() => closeAndTrack('mobile', link)} className={mobileSubClass}>{link.label}</NavLink>)}
                                    </div>
                                </details>)}
                            <NavLink to="/contact" onClick={() => closeAndTrack('mobile', { to: '/contact', label: 'Contact' })} className={mobileTopClass}>Contact</NavLink>
                        </div>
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
                        <p className="text-xs text-primary-foreground/70 mt-1">BACP membership no. 00618074</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/70 mb-4">Services</p>
                        <ul className="space-y-2.5 text-sm">
                            {[...SERVICES_MENU.columns[0].groups.flatMap(g => g.links), ...SERVICES_MENU.columns[1].groups.flatMap(g => g.links), FEES_LINK].map(link => <li key={link.to}>
                                    <Link to={link.to} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{link.label}</Link>
                                </li>)}
                        </ul>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/70 mb-4">Blog and about</p>
                        <ul className="space-y-2.5 text-sm">
                            {[BLOG_LINK, ...ABOUT_MENU.links, { to: '/contact', label: 'Contact' }].map(link => <li key={link.label}>
                                    <Link to={link.to} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{link.label}</Link>
                                </li>)}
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
                            <li className="pl-6 text-sm text-primary-foreground/60">{AREAS_LINE}</li>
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