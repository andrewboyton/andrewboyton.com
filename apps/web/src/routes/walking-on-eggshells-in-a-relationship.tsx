import type { Route } from './+types/walking-on-eggshells-in-a-relationship';
import { seo } from '@/lib/seo';
import { SITE } from '@/config/site';
import WalkingOnEggshellsPage, { EGGSHELLS } from '@/components/WalkingOnEggshellsPage';

export function meta({ matches, location }: Route.MetaArgs) {
	const url = `${SITE.url}${EGGSHELLS.path}`;
	const image = `${SITE.url}${EGGSHELLS.hero}`;

	return seo({ matches, location }, {
		title: 'Walking on Eggshells in a Relationship | Andrew Boyton',
		description: EGGSHELLS.description,
		type: 'article',
		image: EGGSHELLS.hero,
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'BlogPosting',
				headline: EGGSHELLS.title,
				alternativeHeadline: EGGSHELLS.subtitle,
				description: EGGSHELLS.description,
				datePublished: EGGSHELLS.date,
				image,
				mainEntityOfPage: url,
				about: ['Relationship difficulties', 'Couples counselling', 'Individual therapy'],
				author: { '@type': 'Person', name: 'Andrew Boyton', url: `${SITE.url}/about`, jobTitle: 'Counsellor and Psychotherapist' },
				publisher: { '@type': 'Organization', name: 'Andrew Boyton', url: SITE.url },
			},
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
					{ '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/insights` },
					{ '@type': 'ListItem', position: 3, name: EGGSHELLS.title, item: url },
				],
			},
		],
	});
}

export default function WalkingOnEggshellsInARelationship() {
	return <WalkingOnEggshellsPage />;
}
