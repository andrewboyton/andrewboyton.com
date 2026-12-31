import type { Route } from './+types/associates.kasia-hayward';
import { seo } from '@/lib/seo';
import { breadcrumbs } from '@/lib/schema';
import KasiaHaywardPage from '@/components/KasiaHaywardPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Kasia Hayward, Intimacy Coach | Associate',
		description:
			'Kasia Hayward offers private online intimacy coaching for individuals and couples. An independent associate of Andrew Boyton.',
		image: '/kasia-hayward-intimacy-coach-associate-hero-seated.webp',
		jsonLd: breadcrumbs(
			{ name: 'Associates', path: '/associates' },
			{ name: 'Kasia Hayward', path: '/associates/kasia-hayward' },
		),
	});
}

export default function KasiaHayward() {
	return <KasiaHaywardPage />;
}
