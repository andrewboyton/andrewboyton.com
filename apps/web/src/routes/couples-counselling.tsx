import type { Route } from './+types/couples-counselling';
import { seo } from '@/lib/seo';
import CouplesTherapyPage from '@/components/CouplesTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Couples Counselling in Leamington Spa | Andrew Boyton',
		description:
			'Couples and marriage counselling at 19 Binswood Street, Leamington Spa, or online. 60 minutes, £120 on weekdays. Start with a free initial conversation.',
		image: '/social/couples-counselling.jpg',
	});
}

export default function CouplesCounselling() {
	return <CouplesTherapyPage />;
}
