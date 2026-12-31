import React from 'react';
import { Link } from 'react-router';
import { MapPin } from 'lucide-react';
import { ADDRESS } from '@/config/site';

const MAPS_URL = 'https://www.google.com/maps?cid=2287656094746966563';

/**
 * "Where sessions take place": the practice address, the towns it is easy to
 * reach from, online sessions, and links to the Leamington Spa page and Maps.
 * Shown on service and specialism pages that don't already have their own
 * address section.
 */
export default function LocalArea({ online = false }) {
	return (
		<section className="border-t border-border/60 bg-card" aria-labelledby="local-area-heading">
			<div className="mx-auto max-w-[56rem] px-5 sm:px-8 py-14">
				<div className="flex items-center gap-3 mb-5">
					<span className="w-8 h-px bg-accent" />
					<p className="text-[11px] uppercase tracking-[0.30em] text-accent">Where sessions take place</p>
				</div>
				<h2 id="local-area-heading" className="font-serif text-3xl sm:text-4xl text-primary leading-tight mb-5">
					{online ? 'Online across the UK, or face to face in Leamington Spa' : 'Leamington Spa, nearby towns and online'}
				</h2>
				<p className="flex items-start gap-2.5 text-foreground/75 leading-relaxed">
					<MapPin size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
					<span>{ADDRESS.lineWithRoom}</span>
				</p>
				<p className="mt-4 text-foreground/75 leading-relaxed">
					The practice is easy to reach from Warwick, Kenilworth, Coventry, Stratford-upon-Avon, Rugby
					and Solihull, and clients come from towns up to about 20 miles away. If you live further away,
					or would rather meet from home, sessions are also available online anywhere in the UK.
				</p>
				<div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
					<Link to="/leamington-spa-counselling" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80">
						Counselling in Leamington Spa
					</Link>
					<Link to="/online-therapy" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80">
						Online therapy
					</Link>
					<a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/60 underline-offset-4 hover:text-accent/80">
						Get directions
					</a>
				</div>
			</div>
		</section>
	);
}
