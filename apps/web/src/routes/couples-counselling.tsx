import type { Route } from './+types/couples-counselling';
import { seo } from '@/lib/seo';
import CouplesTherapyPage from '@/components/CouplesTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Couples Therapy & Counselling Leamington Spa | Andrew Boyton',
		description:
			'Couples and marriage counselling in Leamington Spa and online with Andrew Boyton, Individual Member of BACP. Starts with a free initial conversation.',
	});
}

export default function CouplesCounselling() {
	return <CouplesTherapyPage />;
}
