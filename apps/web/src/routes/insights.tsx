import type { Route } from './+types/insights';
import { seo } from '@/lib/seo';
import InsightsPage from '@/components/InsightsPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Insights on Therapy & Relationships | Andrew Boyton',
		description:
			'Explore insights and resources from Andrew Boyton: how to tell if therapy is working, recommended reading, therapy modalities and frequently asked questions.',
	});
}

export default function Insights() {
	return <InsightsPage />;
}
