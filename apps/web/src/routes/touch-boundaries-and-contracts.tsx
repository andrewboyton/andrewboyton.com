import type { Route } from './+types/touch-boundaries-and-contracts';
import { seo } from '@/lib/seo';
import TouchBoundariesPage from '@/components/TouchBoundariesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Touch, Boundaries and Contracts in Therapy | Andrew Boyton',
		description:
			'How touch and physical contact are agreed in counselling and psychotherapy: UK guidance, research, TA contracting, and how Andrew works.',
		type: 'article',
	});
}

export default function TouchBoundariesAndContracts() {
	return <TouchBoundariesPage />;
}
