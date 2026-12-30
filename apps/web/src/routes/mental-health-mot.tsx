import type { Route } from './+types/mental-health-mot';
import { seo } from '@/lib/seo';
import MentalHealthMotPage from '@/components/MentalHealthMotPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Mental Health MOT | Leamington Spa | Andrew Boyton',
		description:
			'A two-hour, no-pass-no-fail check-in with counsellor Andrew Boyton, in Leamington Spa or online. Take stock of your life, head or therapy.',
		image: '/social/mental-health-mot.jpg',
	});
}

export default function MentalHealthMot() {
	return <MentalHealthMotPage />;
}
