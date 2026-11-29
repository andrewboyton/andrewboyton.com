import type { Route } from './+types/media';
import { seo } from '@/lib/seo';
import MediaPage from '@/components/MediaPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Media Enquiries | Andrew Boyton, Psychotherapist',
		description:
			'Journalists and producers are welcome to contact Andrew Boyton, BACP counsellor and psychotherapist in Leamington Spa, for expert comment and interviews.',
	});
}

export default function Media() {
	return <MediaPage />;
}
