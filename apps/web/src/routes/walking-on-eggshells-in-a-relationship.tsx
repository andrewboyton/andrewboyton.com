import type { Route } from './+types/walking-on-eggshells-in-a-relationship';
import { articleMeta } from '@/lib/article-meta';
import WalkingOnEggshellsPage, { EGGSHELLS } from '@/components/WalkingOnEggshellsPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, EGGSHELLS, 'Walking on Eggshells in a Relationship | Andrew Boyton');
}

export default function WalkingOnEggshellsInARelationship() {
	return <WalkingOnEggshellsPage />;
}
