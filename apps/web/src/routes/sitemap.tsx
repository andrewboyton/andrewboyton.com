import type { Route } from './+types/sitemap';
import { seo } from '@/lib/seo';
import SitemapPage from '@/components/SitemapPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Sitemap | Andrew Boyton, Leamington Spa',
		description:
			'A complete index of every page on the Andrew Boyton counselling and psychotherapy website, including services, specialisms, modalities and insights.',
	});
}

export default function Sitemap() {
	return <SitemapPage />;
}
