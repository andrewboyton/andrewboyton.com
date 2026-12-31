import type { Route } from './+types/testimonials';
import { seo } from '@/lib/seo';
import { breadcrumbs } from '@/lib/schema';
import { getReviews } from '@/lib/reviews.server';
import TestimonialsPage from '@/components/TestimonialsPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Therapy Reviews in Leamington Spa | Andrew Boyton',
		description:
			'Read what people have said on Google about counselling and psychotherapy with Andrew Boyton, in Leamington Spa and online, in their own words.',
		// No Review or AggregateRating data: Google ignores stars a business publishes about itself.
		jsonLd: breadcrumbs({ name: 'Testimonials', path: '/testimonials' }),
	});
}

/** Approved reviews from Andrew's Google Sheet, rendered on the server. */
export async function loader() {
	return { reviews: await getReviews() };
}

export default function Testimonials({ loaderData }: Route.ComponentProps) {
	return <TestimonialsPage reviews={loaderData.reviews} />;
}
