import type { Route } from './+types/fees';
import { seo } from '@/lib/seo';
import FeesPage from '@/components/FeesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Fees for Counselling & Psychotherapy | Andrew Boyton',
		description:
			'Counselling and psychotherapy fees with Andrew Boyton in Leamington Spa and online: session length, payment, cancellations and availability.',
	});
}

export default function Fees() {
	return <FeesPage />;
}
