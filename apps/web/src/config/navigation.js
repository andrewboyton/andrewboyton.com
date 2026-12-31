/**
 * Site navigation, defined once and used by the desktop header, the mobile
 * menu and the footer in Layout.jsx.
 *
 * Structure (agreed with Andrew, 31 Dec 2026):
 *   Services ▾ · Fees · Blog · About ▾ · [Book a free initial conversation]
 *
 * Labels are sentence case. URLs never change here; only labels and grouping.
 */
import { IMAGES, SPECIALISMS } from '@/data';

const specialism = (slug, label) => {
	const found = SPECIALISMS.find(s => s.slug === slug);
	if (!found) throw new Error(`Unknown specialism: ${slug}`);
	return { to: `/specialisms/${slug}`, label: label ?? found.title };
};

/** The full-width Services panel: three columns plus a feature card. */
export const SERVICES_MENU = {
	to: '/services',
	label: 'Services',
	columns: [
		{
			groups: [
				{
					heading: "Who it's for",
					links: [
						{ to: '/individual-therapy', label: 'Individual therapy' },
						{ to: '/couples-counselling', label: 'Couples counselling' },
						{ to: '/group-therapy', label: 'Group therapy' },
					],
				},
				{
					heading: 'Counselling or psychotherapy?',
					links: [
						{ to: '/counselling', label: 'Counselling' },
						{ to: '/psychotherapy', label: 'Psychotherapy' },
					],
				},
			],
		},
		{
			groups: [
				{
					heading: 'How we meet',
					links: [
						{ to: '/leamington-spa-counselling', label: 'In person in Leamington Spa' },
						{ to: '/online-therapy', label: 'Online counselling' },
						{ to: '/walk-and-talk-therapy', label: 'Walk and talk therapy' },
					],
				},
				{
					heading: 'Programmes',
					links: [
						{ to: '/mental-health-mot', label: 'Mental Health MOT' },
						{ to: '/packages', label: 'Couples in Chaos' },
						{ to: '/from-dating-to-relating', label: 'From Dating to Relating' },
					],
				},
			],
		},
		{
			groups: [
				{
					heading: 'What brings you here',
					links: [
						specialism('anxiety'),
						specialism('identity-and-self-worth'),
						specialism('grief-and-loss'),
						specialism('trauma-and-post-traumatic-growth'),
						specialism('addiction-and-recovery'),
						specialism('abuse-and-coercive-dynamics', 'Overcoming abuse and coercion'),
						specialism('neurodivergence-autism-adhd'),
						specialism('personal-and-professional-transitions'),
					],
				},
				{
					heading: 'At work',
					links: [
						specialism('leadership-and-organisational-culture'),
						specialism('psychological-safety'),
					],
				},
			],
		},
	],
	feature: {
		to: '/contact',
		image: IMAGES.counselling,
		alt: 'Andrew Boyton in his therapy space in Leamington Spa',
		caption: 'Start with a free initial conversation',
	},
};

export const FEES_LINK = { to: '/fees', label: 'Fees' };

/** The menu says Blog; the page itself keeps its title, Insights. */
export const BLOG_LINK = { to: '/insights', label: 'Blog' };

export const ABOUT_MENU = {
	to: '/about',
	label: 'About',
	links: [
		{ to: '/about', label: 'About Andrew' },
		{ to: '/approach', label: 'My approach' },
		{ to: '/testimonials', label: 'Testimonials' },
		{ to: '/associates', label: 'Associates' },
		{ to: '/modalities', label: 'Types of therapy' },
		{ to: '/faq', label: 'FAQs' },
		{ to: '/recommended-books', label: 'Recommended books' },
		{ to: '/media', label: 'Media' },
	],
};

/** Every link in the Services panel, in order, for the footer and checks. */
export const allServiceLinks = () =>
	SERVICES_MENU.columns.flatMap(c => c.groups.flatMap(g => g.links));

/**
 * Records a menu click in Analytics (only after the visitor has consented;
 * gtag respects Consent Mode).
 */
export const trackNav = (menu, link) => {
	if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
		window.gtag('event', 'nav_click', { menu, link_text: link.label, link_url: link.to });
	}
};
