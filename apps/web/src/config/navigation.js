/**
 * The Counselling menu, defined once and used by both the desktop
 * three-column panel and the mobile menu in Layout.jsx.
 */
import { IMAGES, SPECIALISMS } from '@/data';

export const COUNSELLING_MENU = {
	columns: [
		{
			heading: 'Ways of working',
			links: [
				{ to: '/counselling', label: 'Counselling' },
				{ to: '/psychotherapy', label: 'Psychotherapy' },
				{ to: '/individual-therapy', label: 'Individual therapy' },
				{ to: '/couples-counselling', label: 'Couples counselling' },
				{ to: '/family-therapy', label: 'Family therapy' },
				{ to: '/group-therapy', label: 'Group therapy' },
				{ to: '/walk-and-talk-therapy', label: 'Walk and talk therapy' },
			],
		},
		{
			heading: 'Getting started',
			links: [
				{ to: '/leamington-spa-counselling', label: 'Counselling in Leamington Spa' },
				{ to: '/online-therapy', label: 'Online counselling' },
				{ to: '/mental-health-mot', label: 'Mental Health MOT' },
				{ to: '/packages', label: 'Packages' },
				{ to: '/fees', label: 'Fees' },
				{ to: '/contact', label: 'Book a free initial conversation' },
			],
		},
		{
			heading: 'Areas of support',
			links: SPECIALISMS.map(s => ({ to: `/specialisms/${s.slug}`, label: s.title })),
		},
	],
	feature: {
		to: '/contact',
		image: IMAGES.counselling,
		alt: 'Andrew Boyton in his counselling room in Leamington Spa',
		caption: 'Start with a free initial conversation',
	},
};
