import type { Route } from './+types/is-therapy-worth-the-investment';
import { seo } from '@/lib/seo';
import IsTherapyWorthItPage from '@/components/IsTherapyWorthItPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Is Therapy Worth the Investment? | Andrew Boyton',
		description:
			'Is counselling or psychotherapy worth the cost? Explore the evidence, benefits and value of therapy with Andrew Boyton in Leamington Spa.',
		type: 'article',
	});
}

export default function IsTherapyWorthTheInvestment() {
	return <IsTherapyWorthItPage />;
}
