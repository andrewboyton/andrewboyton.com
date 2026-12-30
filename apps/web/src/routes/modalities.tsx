import type { Route } from './+types/modalities';
import { seo } from '@/lib/seo';
import { breadcrumbs } from '@/lib/schema';
import { SITE } from '@/config/site';
import { MODALITIES } from '@/data';
import ModalitiesPage from '@/components/ModalitiesPage';

const JSON_LD = [
	{
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Types of therapy, explained in plain English',
		itemListElement: MODALITIES.map((m, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: m.title,
			url: `${SITE.url}/modalities#${m.slug}`,
		})),
	},
	breadcrumbs({ name: 'Types of therapy', path: '/modalities' }),
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Types of Therapy Explained | Andrew Boyton',
		description:
			'A clear guide to the therapy approaches Andrew Boyton draws on in Leamington Spa and online: existential, psychodynamic, CBT, gestalt, somatic and more.',
		image: '/social/therapy-space.jpg',
		jsonLd: JSON_LD,
	});
}

export default function Modalities() {
	return <ModalitiesPage />;
}
