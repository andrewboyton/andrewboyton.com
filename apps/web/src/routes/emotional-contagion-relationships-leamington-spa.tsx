import type { Route } from './+types/emotional-contagion-relationships-leamington-spa';
import { articleMeta } from '@/lib/article-meta';
import EmotionalContagionPage, { ARTICLE } from '@/components/EmotionalContagionPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Emotional Contagion in Families | Leamington Spa Counselling');
}

export default function EmotionalContagionRelationshipsLeamingtonSpa() {
	return <EmotionalContagionPage />;
}
