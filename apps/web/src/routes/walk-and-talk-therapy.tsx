import type { Route } from './+types/walk-and-talk-therapy';
import { seo } from '@/lib/seo';
import { WalkAndTalkHero } from '@/components/walk-and-talk/hero';
import { WalkAndTalkApproach } from '@/components/walk-and-talk/approach';
import { WalkAndTalkDetails } from '@/components/walk-and-talk/details';
import { WalkAndTalkGallery } from '@/components/walk-and-talk/gallery';
import { WalkAndTalkFaq } from '@/components/walk-and-talk/faq';
import { CONTACT } from '@/config/site';

export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, {
    title: 'Walk and Talk Therapy in Leamington Spa | Andrew Boyton',
    description: 'Explore walk and talk therapy with Andrew Boyton in Leamington Spa. A chance to talk outdoors, reflect and consider what comes next.',
    image: '/walk-and-talk-therapy-woodland-conversation.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Walk and Talk Therapy',
      description: 'Outdoor counselling and psychotherapy in Leamington Spa with Andrew Boyton.',
      provider: { '@type': 'Person', name: 'Andrew Boyton', jobTitle: 'Counsellor and Psychotherapist', telephone: CONTACT.phone, email: CONTACT.email },
      areaServed: { '@type': 'City', name: 'Leamington Spa' },
    },
  });
}

export default function WalkAndTalkTherapy() {
  return <><WalkAndTalkHero /><WalkAndTalkApproach /><WalkAndTalkGallery /><WalkAndTalkFaq /><WalkAndTalkDetails /></>;
}
