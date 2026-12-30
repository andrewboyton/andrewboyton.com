import type { Route } from './+types/packages';
import { seo } from '@/lib/seo';
import { breadcrumbs, PRACTICE } from '@/lib/schema';
import { SITE } from '@/config/site';
import { faqSchema } from '@/lib/faq';
import PackagesPage, { FAQS } from '@/components/PackagesPage';

const URL = `${SITE.url}/packages`;

const JSON_LD = [
	{
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Couples in Chaos',
		serviceType: 'Couples counselling',
		description:
			'An eight-session programme for couples facing significant difficulty, rupture, loss of trust or emotional disconnection.',
		url: URL,
		provider: PRACTICE,
		areaServed: { '@type': 'City', name: 'Leamington Spa' },
	},
	breadcrumbs({ name: 'Services', path: '/services' }, { name: 'Couples in Chaos', path: '/packages' }),
	faqSchema(FAQS),
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Couples in Chaos: 8-Session Programme | Andrew Boyton',
		description:
			'An eight-session structured programme for couples facing rupture, lost trust or disconnection, with Andrew Boyton, Individual Member of BACP, in Leamington Spa.',
		image: '/social/couples-counselling.jpg',
		jsonLd: JSON_LD,
	});
}

export default function Packages() {
	return <PackagesPage />;
}
