import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';
import EffectiveUseOfAILanding from '@/components/EffectiveUseOfAILanding';

export const metadata: Metadata = {
  title: 'Effective Use of AI Training | Action Digital Institute',
  description:
    'Join the 1-month Effective Use of AI training program by Action Digital Institute in collaboration with Directorate of Youth Affairs KP. Open exclusively to Ex-FATA students aged 15–29.',
  alternates: {
    canonical: '/effective-use-of-ai',
  },
  openGraph: {
    title: 'Effective Use of AI Training | Action Digital Institute',
    description:
      'Join the 1-month Effective Use of AI training program by Action Digital Institute in collaboration with Directorate of Youth Affairs KP. Open exclusively to Ex-FATA students aged 15–29.',
    url: `${siteConfig.url}/effective-use-of-ai`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Effective Use of AI Training | Action Digital Institute',
    description:
      'Join the 1-month Effective Use of AI training program by Action Digital Institute. Open exclusively to Ex-FATA students aged 15–29.',
  },
};

export default function EffectiveUseOfAIPage() {
  return <EffectiveUseOfAILanding />;
}
