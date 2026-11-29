import type { Route } from './+types/brand-guidelines';
import { seo } from '@/lib/seo';
import BrandGuidelinesPage from '@/components/BrandGuidelinesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Brand Guidelines | Andrew Boyton',
		description:
			"Brand guidelines for Andrew Boyton's counselling and psychotherapy practice: colours, typography, visual style, layout, accessibility, writing conventions and tone of voice.",
		noindex: true,
	});
}

export default function BrandGuidelines() {
	return <BrandGuidelinesPage />;
}
