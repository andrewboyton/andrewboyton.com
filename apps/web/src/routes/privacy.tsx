import type { Route } from './+types/privacy';
import { seo } from '@/lib/seo';
import PrivacyPage from '@/components/PrivacyPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Privacy Notice | Andrew Boyton',
		description:
			'How Andrew Boyton collects, uses and protects the personal information you share through the contact form. Your rights and how to complain to the ICO.',
	});
}

export default function Privacy() {
	return <PrivacyPage />;
}
