import type { Route } from './+types/counselling';
import { seo } from '@/lib/seo';
import CounsellingPage from '@/components/CounsellingPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Counsellor in Leamington Spa & Warwickshire | Andrew Boyton',
		description:
			'Counselling in Leamington Spa with Andrew Boyton, BACP counsellor. Focused support face to face, close to Warwick and Kenilworth, or online.',
		path: '/counselling',
	});
}

export default function Counselling() {
	return <CounsellingPage />;
}
