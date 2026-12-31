import type { Route } from './+types/associates';
import { seo } from '@/lib/seo';
import { breadcrumbs } from '@/lib/schema';
import { ASSOCIATES } from '@/config/associates';
import AssociatesPage from '@/components/AssociatesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Associates | Andrew Boyton, Leamington Spa',
		description:
			'Independent practitioners Andrew Boyton works alongside, including an online intimacy coach. Each runs their own practice.',
		jsonLd: breadcrumbs({ name: 'Associates', path: '/associates' }),
	});
}

export default function Associates() {
	return <AssociatesPage associates={ASSOCIATES} />;
}
