import type { Route } from './+types/services';
import { seo } from '@/lib/seo';
import ServicesPage from '@/components/ServicesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Counselling & Psychotherapy Services | Andrew Boyton',
		description:
			'An overview of counselling and psychotherapy with Andrew Boyton, in Leamington Spa and online. Find the right way to work together.',
		image: '/social/services.jpg',
	});
}

export default function Services() {
	return <ServicesPage />;
}
