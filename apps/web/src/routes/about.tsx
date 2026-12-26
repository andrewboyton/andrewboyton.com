import type { Route } from './+types/about';
import { seo } from '@/lib/seo';
import AboutPage from '@/components/AboutPage';
import { getReviews } from '@/lib/reviews.server';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'About Andrew Boyton | BACP Psychotherapist, Leamington Spa',
		description:
			'About Andrew Boyton, Individual Member of BACP psychotherapist in Leamington Spa. Supporting people and relationships since 2005.',
	});
}

/** Approved reviews from Andrew's Google Sheet, rendered on the server. */
export async function loader() {
	return { reviews: await getReviews() };
}

export default function About({ loaderData }: Route.ComponentProps) {
	return <AboutPage reviews={loaderData.reviews} />;
}
