import type { Route } from './+types/leamington-spa-counselling';
import { seo } from '@/lib/seo';
import { IMAGES, QUALIFICATIONS } from '@/data';
import LeamingtonCounsellingPage from '@/components/LeamingtonCounsellingPage';

const SITE_URL = 'https://andrewboyton.com';

const SERVICE_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'Service',
	name: 'Counselling and Psychotherapy in Leamington Spa',
	serviceType: 'Counselling and Psychotherapy',
	description:
		'Face-to-face counselling and psychotherapy for adults and couples in Leamington Spa, with Andrew Boyton, Individual Member of BACP. Sessions at 19 Binswood Street, Leamington Spa, with online sessions also available.',
	url: `${SITE_URL}/leamington-spa-counselling`,
	provider: {
		'@type': 'Person',
		'@id': `${SITE_URL}/#business`,
		name: 'Andrew Boyton',
		jobTitle: 'Counsellor and Psychotherapist',
		qualificationCategory: QUALIFICATIONS.join(', '),
		telephone: '+447343055940',
		email: 'enquiries@andrewboyton.com',
	},
	areaServed: [
		{ '@type': 'City', name: 'Leamington Spa' },
		{ '@type': 'City', name: 'Warwick' },
		{ '@type': 'City', name: 'Kenilworth' },
		{ '@type': 'AdministrativeArea', name: 'Warwickshire' },
		{ '@type': 'Country', name: 'United Kingdom (online sessions)' },
	],
	availableChannel: [
		{
			'@type': 'ServiceChannel',
			name: 'In-person sessions',
			serviceLocation: {
				'@type': 'Place',
				name: 'Andrew Boyton Counselling & Psychotherapy',
				address: {
					'@type': 'PostalAddress',
					streetAddress: '19 Binswood Street',
					addressLocality: 'Leamington Spa',
					addressRegion: 'Warwickshire',
					postalCode: 'CV32 5RW',
					addressCountry: 'GB',
				},
			},
		},
		{
			'@type': 'ServiceChannel',
			name: 'Online sessions',
			serviceUrl: `${SITE_URL}/online-therapy`,
		},
	],
};

const BREADCRUMB_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: [
		{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
		{ '@type': 'ListItem', position: 2, name: 'Counselling', item: `${SITE_URL}/services` },
		{
			'@type': 'ListItem',
			position: 3,
			name: 'Counselling and Psychotherapy in Leamington Spa',
			item: `${SITE_URL}/leamington-spa-counselling`,
		},
	],
};

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Counselling & Psychotherapy, Leamington Spa | Andrew Boyton',
		description:
			'Face-to-face counselling and psychotherapy in Leamington Spa with Andrew Boyton, Individual Member of BACP. Book a free 30-minute introductory session.',
		path: '/leamington-spa-counselling',
		image: IMAGES.counselling,
		jsonLd: [SERVICE_SCHEMA, BREADCRUMB_SCHEMA],
	});
}

export default function LeamingtonCounselling() {
	return <LeamingtonCounsellingPage />;
}
