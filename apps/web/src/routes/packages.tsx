import type { Route } from './+types/packages';
import { seo } from '@/lib/seo';
import PackagesPage from '@/components/PackagesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Couples in Chaos: 8-Session Programme | Andrew Boyton',
		description:
			'An eight-session structured programme for couples facing rupture, lost trust or disconnection, with Andrew Boyton, Individual Member of BACP, in Leamington Spa.',
	});
}

export default function Packages() {
	return <PackagesPage />;
}
