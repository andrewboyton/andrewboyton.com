import type { Route } from './+types/the-most-complex-thing-two-people-ever-build';
import { articleMeta } from '@/lib/article-meta';
import MostComplexThingPage, { ARTICLE } from '@/components/MostComplexThingPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Why Relationships Are So Hard | Couples Counselling Leamington Spa');
}

export default function TheMostComplexThingTwoPeopleEverBuild() {
	return <MostComplexThingPage />;
}
