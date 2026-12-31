import type { Route } from './+types/is-therapy-working';
import { articleMeta } from '@/lib/article-meta';
import IsTherapyWorkingPage, { ARTICLE } from '@/components/IsTherapyWorkingPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Is Therapy Working? How to Tell | Andrew Boyton');
}

export default function IsTherapyWorking() {
	return <IsTherapyWorkingPage />;
}
