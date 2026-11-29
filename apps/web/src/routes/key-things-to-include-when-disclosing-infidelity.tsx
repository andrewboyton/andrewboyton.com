import type { Route } from './+types/key-things-to-include-when-disclosing-infidelity';
import { seo } from '@/lib/seo';
import DisclosingInfidelityPage from '@/components/DisclosingInfidelityPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Disclosing an Affair: What to Include | Andrew Boyton',
		description:
			'Thinking of telling your partner about an affair? A counsellor\'s guide to preparing an honest, complete disclosure, and what tends to help afterwards.',
		type: 'article',
	});
}

export default function KeyThingsToIncludeWhenDisclosingInfidelity() {
	return <DisclosingInfidelityPage />;
}
