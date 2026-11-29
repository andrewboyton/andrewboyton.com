import type { Route } from './+types/is-therapy-working';
import { seo } from '@/lib/seo';
import IsTherapyWorkingPage from '@/components/IsTherapyWorkingPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Is Therapy Working? How to Tell | Andrew Boyton',
		description:
			'Wondering whether counselling is helping? A practical guide to recognising progress, with ten signposts to tell if you are on the right track.',
		type: 'article',
	});
}

export default function IsTherapyWorking() {
	return <IsTherapyWorkingPage />;
}
