import type { Route } from './+types/online-therapy';
import { seo } from '@/lib/seo';
import OnlineTherapyPage from '@/components/OnlineTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Online Counselling & Psychotherapy (UK) | Andrew Boyton',
		description:
			'Online counselling and psychotherapy by video with Andrew Boyton, Individual Member of BACP. Available across the UK. Book a free initial conversation.',
		image: '/social/counselling.jpg',
	});
}

export default function OnlineTherapy() {
	return <OnlineTherapyPage />;
}
