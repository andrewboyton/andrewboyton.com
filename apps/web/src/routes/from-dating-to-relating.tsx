import type { Route } from './+types/from-dating-to-relating';
import { seo } from '@/lib/seo';
import FromDatingToRelatingPage from '@/components/FromDatingToRelatingPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'From Dating to Relating | Andrew Boyton',
		description:
			'A relationship readiness masterclass for adults in their 40s and 50s. Build resilience, self-awareness and relational intelligence. Leamington Spa and online.',
	});
}

export default function FromDatingToRelating() {
	return <FromDatingToRelatingPage />;
}
