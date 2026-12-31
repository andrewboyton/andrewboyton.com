import type { Route } from './+types/psychotherapy';
import { seo } from '@/lib/seo';
import PsychotherapyPage from '@/components/PsychotherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Psychotherapy in Leamington Spa & Warwick | Andrew Boyton',
		description:
			'Psychotherapy in Leamington Spa with Andrew Boyton, Individual Member of BACP. Weekly, longer-term therapy face to face near Warwick and Kenilworth, or online.',
		image: '/social/counselling.jpg',
	});
}

export default function Psychotherapy() {
	return <PsychotherapyPage />;
}
