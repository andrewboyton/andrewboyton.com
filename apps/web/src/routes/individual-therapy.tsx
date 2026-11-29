import type { Route } from './+types/individual-therapy';
import { seo } from '@/lib/seo';
import IndividualTherapyPage from '@/components/IndividualTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Individual Therapy | Andrew Boyton, Leamington Spa',
		description:
			'Confidential one-to-one counselling and psychotherapy in Leamington Spa and online. Individual Member of BACP. Anxiety, trauma, grief and life transitions.',
	});
}

export default function IndividualTherapy() {
	return <IndividualTherapyPage />;
}
