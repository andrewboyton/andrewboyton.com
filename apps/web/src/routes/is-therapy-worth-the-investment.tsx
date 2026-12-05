import type { Route } from './+types/is-therapy-worth-the-investment';
import { articleMeta } from '@/lib/article-meta';
import IsTherapyWorthItPage, { ARTICLE } from '@/components/IsTherapyWorthItPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Is Therapy Worth the Investment? | Andrew Boyton');
}

export default function IsTherapyWorthTheInvestment() {
	return <IsTherapyWorthItPage />;
}
