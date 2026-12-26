import type { Route } from './+types/thank-you';
import { seo } from '@/lib/seo';
import ThankYouPage from '@/components/ThankYouPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Thank you | Andrew Boyton',
		description:
			'Thank you for getting in touch with Andrew Boyton, counsellor and psychotherapist in Leamington Spa. What happens next with your enquiry.',
		noindex: true,
	});
}

export default function ThankYou() {
	return <ThankYouPage />;
}
