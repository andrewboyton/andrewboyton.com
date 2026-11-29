import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { IMAGES, SPECIALISMS } from '@/data';
import HomePage from '@/components/HomePage';

const LOCAL_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': ['LocalBusiness', 'MedicalBusiness', 'ProfessionalService'],
	'@id': 'https://andrewboyton.com/#business',
	name: 'Andrew Boyton',
	description:
		'Professional counselling and psychotherapy for individuals, couples and families. Individual Member of BACP psychotherapist based in Leamington Spa, with sessions available in person and online.',
	url: 'https://andrewboyton.com/',
	telephone: '+447343055940',
	email: 'enquiries@andrewboyton.com',
	image: `https://andrewboyton.com${IMAGES.portrait}`,
	priceRange: '££',
	currenciesAccepted: 'GBP',
	openingHours: 'By appointment',
	address: {
		'@type': 'PostalAddress',
		streetAddress: '19 Binswood Street',
		addressLocality: 'Leamington Spa',
		addressRegion: 'Warwickshire',
		postalCode: 'CV32 5RW',
		addressCountry: 'GB',
	},
	areaServed: [
		{ '@type': 'City', name: 'Leamington Spa' },
		{ '@type': 'City', name: 'Warwick' },
		{ '@type': 'City', name: 'Kenilworth' },
		{ '@type': 'AdministrativeArea', name: 'Warwickshire' },
		{ '@type': 'Country', name: 'United Kingdom (online sessions)' },
	],
	founder: {
		'@type': 'Person',
		'@id': 'https://andrewboyton.com/#andrew-boyton',
		name: 'Andrew Boyton',
		jobTitle: 'Counsellor and Psychotherapist',
		qualificationCategory: 'Individual Member of BACP, PGCD, MSc',
	},
	employee: {
		'@type': 'Person',
		'@id': 'https://andrewboyton.com/#andrew-boyton',
		name: 'Andrew Boyton',
		jobTitle: 'Counsellor and Psychotherapist',
		qualificationCategory: 'Individual Member of BACP, PGCD, MSc',
	},
	hasOfferCatalog: {
		'@type': 'OfferCatalog',
		name: 'Counselling and Psychotherapy Services',
		itemListElement: [
			{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Counselling', description: 'Depth-oriented therapy for individuals navigating anxiety, depression, trauma, grief, addiction, abuse, relationships and life transitions.' } },
			{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Couples Counselling', description: 'Counselling for couples seeking to repair, reconnect or end well.' } },
			{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Family Therapy', description: 'Therapy for families working through conflict, change and communication.' } },
			{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MOT Check-in', description: 'Focused 50- or 90-minute review sessions for a mental and emotional check-up.' } },
		],
	},
	knowsAbout: SPECIALISMS.map((s) => s.title),
};

const WEBSITE_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: 'Andrew Boyton Counselling & Psychotherapy',
	url: 'https://andrewboyton.com',
	description: 'Counselling and psychotherapy in Leamington Spa and online.',
	inLanguage: 'en-GB',
};

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Counsellor & Psychotherapist | Andrew Boyton',
		description:
			'Counselling and psychotherapy in Leamington Spa and online with Andrew Boyton, Individual Member of BACP. Book a free initial consultation.',
		path: '/',
		image: IMAGES.portrait,
		jsonLd: [LOCAL_SCHEMA, WEBSITE_SCHEMA],
	});
}

export default function Home() {
	return <HomePage />;
}
