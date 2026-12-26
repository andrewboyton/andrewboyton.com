import type { Route } from './+types/key-things-to-include-when-disclosing-infidelity';
import { articleMeta } from '@/lib/article-meta';
import DisclosingInfidelityPage, { ARTICLE } from '@/components/DisclosingInfidelityPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return articleMeta({ matches, location }, ARTICLE, 'Disclosing an Affair: What to Include | Andrew Boyton');
}

export default function KeyThingsToIncludeWhenDisclosingInfidelity() {
	return <DisclosingInfidelityPage />;
}
