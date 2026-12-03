import type { Route } from './+types/touch-boundaries-and-contracts';
import { articleMeta } from '@/lib/article-meta';
import TouchBoundariesPage, { ARTICLE } from '@/components/TouchBoundariesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Touch, Boundaries and Contracts in Therapy | Andrew Boyton');
}

export default function TouchBoundariesAndContracts() {
	return <TouchBoundariesPage />;
}
