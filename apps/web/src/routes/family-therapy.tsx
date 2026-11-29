import type { Route } from './+types/family-therapy';
import { seo } from '@/lib/seo';
import FamilyTherapyPage from '@/components/FamilyTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Family Therapy in Leamington Spa | Andrew Boyton',
		description:
			'Family therapy in Leamington Spa and online with Andrew Boyton, Individual Member of BACP. A calm space for families to listen, speak and rebuild connection.',
	});
}

export default function FamilyTherapy() {
	return <FamilyTherapyPage />;
}
