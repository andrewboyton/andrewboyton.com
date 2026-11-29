import type { Route } from './+types/approach';
import { seo } from '@/lib/seo';
import ApproachPage from '@/components/ApproachPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'My Therapeutic Approach | Andrew Boyton',
		description:
			"Andrew Boyton's therapeutic approach: integrative, psychodynamic, relational work, grounded in the R-Model framework. Therapy in Leamington Spa and online.",
	});
}

export default function Approach() {
	return <ApproachPage />;
}
