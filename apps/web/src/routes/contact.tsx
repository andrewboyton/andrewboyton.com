import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';
import ContactPage from '@/components/ContactPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Book a Free Introductory Session | Andrew Boyton',
		description:
			'Book a free 30-minute introductory session with Andrew Boyton, Individual Member of BACP, in Leamington Spa or online. Reach out by phone, email or form.',
	});
}

export default function Contact() {
	return <ContactPage />;
}
