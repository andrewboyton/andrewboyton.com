import React from 'react';
import { Link } from 'react-router';
import { Helmet } from '@/lib/helmet';
import { ArrowRight } from 'lucide-react';

const SUGGESTED = [
    { to: '/', label: 'Home' },
    { to: '/leamington-spa-counselling', label: 'Counselling in Leamington Spa' },
    { to: '/individual-therapy', label: 'Online Counselling' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
];

const NotFoundPage = () => {
    return (
        <div>
            <Helmet>
                <title>Page not found | Andrew Boyton</title>
                <meta name="description" content="Sorry, this page doesn't exist or has moved. Find your way back to counselling and psychotherapy with Andrew Boyton." />
                <meta name="robots" content="noindex" />
            </Helmet>

            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto max-w-[90rem] px-6 sm:px-10 py-24 sm:py-32">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6">404</p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-primary-foreground max-w-3xl">
                        Page not found
                    </h1>
                    <div className="w-12 h-px bg-accent my-7" />
                    <p className="text-primary-foreground/70 leading-relaxed max-w-xl">
                        Sorry, this page doesn't exist or has moved. You might be looking for one of these:
                    </p>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2 max-w-2xl">
                        {SUGGESTED.map((link) => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                                >
                                    <ArrowRight size={14} className="text-accent" />
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default NotFoundPage;
