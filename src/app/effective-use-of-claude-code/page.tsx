import ClaudeCodeSessionPage from '@/components/ClaudeCodeSessionPage';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Effective Use of Claude Code — Session 2',
  description:
    'Free online session on commands, context engineering, CLAUDE.md, AGENTS.md, and token optimization with Claude Code. Tonight at 9:00 PM PKT.',
  alternates: {
    canonical: '/effective-use-of-claude-code',
  },
  openGraph: {
    title: 'Effective Use of Claude Code',
    description:
      'Free live session — /init, /clear, /compact, CLAUDE.md, AGENTS.md & token hacks. Friday May 15, 9 PM PKT.',
    url: `${siteConfig.url}/effective-use-of-claude-code`,
  },
};

export default function Page() {
  return <ClaudeCodeSessionPage />;
}
