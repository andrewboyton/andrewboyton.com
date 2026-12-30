import type { Route } from './+types/faq';
import { seo } from '@/lib/seo';
import FaqPage from '@/components/FaqPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'FAQs About Counselling & Therapy | Andrew Boyton',
		description:
			'Common questions about counselling and psychotherapy with Andrew Boyton in Leamington Spa. Sessions, fees, confidentiality and getting started.',
		image: '/social/therapy-space.jpg',
	});
}

export default function Faq() {
	return <FaqPage />;
}
