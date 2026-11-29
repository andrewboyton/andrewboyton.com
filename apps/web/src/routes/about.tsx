import type { Route } from './+types/about';
import { seo } from '@/lib/seo';
import AboutPage from '@/components/AboutPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'About Andrew Boyton | BACP Psychotherapist, Leamington Spa',
		description:
			'About Andrew Boyton, Individual Member of BACP psychotherapist in Leamington Spa. Supporting people and relationships since 2005.',
	});
}

export default function About() {
	return <AboutPage />;
}
