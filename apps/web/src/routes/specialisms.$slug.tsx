import type { Route } from './+types/specialisms.$slug';
import { seo } from '@/lib/seo';
import { SPECIALISMS } from '@/data';
import { SPECIALISM_META } from '@/components/SpecialismPage';
import SpecialismPage from '@/components/SpecialismPage';

export function meta({ matches, location, params }: Route.MetaArgs) {
	const slug = params.slug;
	const item = SPECIALISMS.find((s) => s.slug === slug);
	const fallback = item
		? { title: `${item.title} | Andrew Boyton, Leamington Spa`, description: item.tagline }
		: { title: 'Specialism | Andrew Boyton, Leamington Spa', description: '' };
	const m = (slug && (SPECIALISM_META as Record<string, { title: string; description: string }>)[slug]) || fallback;

	return seo({ matches, location }, {
		title: m.title,
		description: m.description,
		image: item ? `/social/specialism-${item.slug}.jpg` : undefined,
		path: item ? `/specialisms/${item.slug}` : undefined,
	});
}

export default function Specialism() {
	return <SpecialismPage />;
}
