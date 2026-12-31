import type { Route } from './+types/media';
import { seo } from '@/lib/seo';
import { breadcrumbs } from '@/lib/schema';
import { SITE } from '@/config/site';
import MediaPage from '@/components/MediaPage';

const JSON_LD = [
	{
		'@context': 'https://schema.org',
		'@type': 'ContactPage',
		name: 'Media enquiries',
		url: `${SITE.url}/media`,
		inLanguage: 'en-GB',
		about: {
			'@type': 'Person',
			'@id': `${SITE.url}/#andrew-boyton`,
			name: 'Andrew Boyton',
			jobTitle: 'Counsellor and Psychotherapist',
			url: `${SITE.url}/about`,
		},
	},
	breadcrumbs({ name: 'Media enquiries', path: '/media' }),
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Media Enquiries | Andrew Boyton, Psychotherapist',
		description:
			'Journalists and producers are welcome to contact Andrew Boyton, counsellor and psychotherapist in Leamington Spa, for expert comment and interviews.',
		jsonLd: JSON_LD,
	});
}

export default function Media() {
	return <MediaPage />;
}
