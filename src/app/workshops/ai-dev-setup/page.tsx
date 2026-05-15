import DevSetupSessionPage from '@/components/DevSetupSessionPage';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'AI-Driven Development Setup for Beginners — Session 1',
  description:
    'Free online session covering Node.js, Git, GitHub, VSCode, and Claude Code setup. Recording available on YouTube.',
  alternates: {
    canonical: '/workshops/ai-dev-setup',
  },
  openGraph: {
    title: 'AI-Driven Development Setup for Beginners',
    description: 'Free online session — recording now available on YouTube.',
    url: `${siteConfig.url}/workshops/ai-dev-setup`,
  },
};

export default function Page() {
  return <DevSetupSessionPage />;
}
