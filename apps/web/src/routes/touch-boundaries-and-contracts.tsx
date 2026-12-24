import type { Route } from './+types/touch-boundaries-and-contracts';
import { articleMeta } from '@/lib/article-meta';
import TouchBoundariesPage, { ARTICLE } from '@/components/TouchBoundariesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Are Therapists Allowed to Hug You? Touch in UK Therapy');
}

export default function TouchBoundariesAndContracts() {
	return <TouchBoundariesPage />;
}
