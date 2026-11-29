import type { Route } from './+types/modalities';
import { seo } from '@/lib/seo';
import ModalitiesPage from '@/components/ModalitiesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Types of Therapy Explained | Andrew Boyton',
		description:
			'A clear guide to the therapy approaches Andrew Boyton draws on in Leamington Spa and online: existential, psychodynamic, CBT, gestalt, somatic and more.',
	});
}

export default function Modalities() {
	return <ModalitiesPage />;
}
