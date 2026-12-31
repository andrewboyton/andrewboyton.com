import type { Route } from './+types/fees';
import { seo } from '@/lib/seo';
import { breadcrumbs, PRACTICE } from '@/lib/schema';
import { SITE } from '@/config/site';
import FeesPage, { FEES } from '@/components/FeesPage';

/** Built from the fees table on the page, so the two can't disagree. Rows without a £ price are left out. */
const JSON_LD = [
	{
		'@context': 'https://schema.org',
		'@type': 'OfferCatalog',
		name: 'Fees for counselling and psychotherapy',
		url: `${SITE.url}/fees`,
		itemListElement: FEES.flatMap(({ service, fee }) => {
			const price = /^£(\d+)/.exec(fee)?.[1];

			return price
				? [{
					'@type': 'Offer',
					price,
					priceCurrency: 'GBP',
					description: fee,
					itemOffered: { '@type': 'Service', name: service, provider: PRACTICE },
				}]
				: [];
		}),
	},
	breadcrumbs({ name: 'Fees', path: '/fees' }),
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Fees for Counselling & Psychotherapy | Andrew Boyton',
		description:
			'Counselling and psychotherapy fees with Andrew Boyton in Leamington Spa and online: session length, payment, cancellations and availability.',
		image: '/social/therapy-space.jpg',
		jsonLd: JSON_LD,
	});
}

export default function Fees() {
	return <FeesPage />;
}
