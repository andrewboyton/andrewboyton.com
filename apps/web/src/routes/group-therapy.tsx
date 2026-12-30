import type { Route } from './+types/group-therapy';
import { seo } from '@/lib/seo';
import GroupTherapyPage from '@/components/GroupTherapyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Group Therapy in Leamington Spa | Andrew Boyton',
		description:
			'Group therapy in Leamington Spa and online. A small, facilitated space to understand relational patterns, ease loneliness and grow alongside others.',
		image: '/social/group-therapy.jpg',
	});
}

export default function GroupTherapy() {
	return <GroupTherapyPage />;
}
