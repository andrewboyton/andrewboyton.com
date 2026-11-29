import type { Route } from './+types/image-library';
import { seo } from '@/lib/seo';
import ImageReferencePage from '@/components/ImageReferencePage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Image Reference Library | Andrew Boyton',
		description:
			"Internal reference library of the images used across Andrew Boyton's website, labelled by purpose and page.",
		noindex: true,
	});
}

export default function ImageLibrary() {
	return <ImageReferencePage />;
}
