import type { Route } from './+types/counselling';
import { seo } from '@/lib/seo';
import CounsellingPage from '@/components/CounsellingPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Counselling with Andrew Boyton | In Person & Online',
		description:
			'Focused, short- to medium-term counselling with Andrew Boyton, Individual Member of BACP, for adults going through a difficult time. In person or online.',
		image: '/social/counselling.jpg',
		path: '/counselling',
	});
}

export default function Counselling() {
	return <CounsellingPage />;
}
