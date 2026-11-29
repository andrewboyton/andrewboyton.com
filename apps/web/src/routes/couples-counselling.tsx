import type { Route } from './+types/couples-counselling';
import { seo } from '@/lib/seo';
import CouplesTherapyPage from '@/components/CouplesTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Couples Therapy & Counselling, Leamington Spa | Andrew Boyton',
		description:
			'Couples counselling and marriage counselling in Leamington Spa and online with Andrew Boyton, Individual Member of BACP, in practice since 2005. Starts with a free 15-minute call.',
	});
}

export default function CouplesCounselling() {
	return <CouplesTherapyPage />;
}
