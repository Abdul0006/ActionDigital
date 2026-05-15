export type SessionTopic = {
  title: string
  desc: string
}

export type Workshop = {
  slug: string
  sessionNumber: number
  title: string
  subtitle: string
  date: string
  time: string
  status: 'upcoming' | 'past'
  recordingUrl: string | null
  pageUrl: string
  topics: SessionTopic[]
}

export const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029VaCUtI5FMqrU9qZ4so13'
export const FACEBOOK_GROUP   = 'https://www.facebook.com/groups/899448225084834'

export const workshops: Workshop[] = [
  {
    slug: 'ai-dev-setup',
    sessionNumber: 1,
    title: 'AI-Driven Development Setup for Beginners',
    subtitle: 'Get your full dev environment running with Node.js, Git, GitHub, VSCode & Claude Code — in one session.',
    date: 'Saturday, May 9, 2026',
    time: '9:00 PM – 11:00 PM PKT',
    status: 'past',
    recordingUrl: 'https://www.youtube.com/watch?v=dwzgX2dT338',
    pageUrl: '/workshops/ai-dev-setup',
    topics: [
      { title: 'Node.js Installation', desc: 'Set up Node.js and npm on your machine' },
      { title: 'Git Setup',            desc: 'Install and configure Git for version control' },
      { title: 'GitHub Account',       desc: 'Create your GitHub account and understand basics' },
      { title: 'VSCode Setup',         desc: 'Install and configure Visual Studio Code' },
      { title: 'Claude Code Setup',    desc: 'Get Claude Code running for AI-assisted development' },
      { title: 'First Steps with AI',  desc: 'Write your first code with AI assistance' },
    ],
  },
  {
    slug: 'effective-use-of-claude-code',
    sessionNumber: 2,
    title: 'Effective Use of Claude Code',
    subtitle: 'Commands, context engineering & token optimization — the power-user way to work with Claude.',
    date: 'Friday, May 15, 2026',
    time: '9:00 PM – 11:00 PM PKT',
    status: 'upcoming',
    recordingUrl: null,
    pageUrl: '/effective-use-of-claude-code',
    topics: [
      { title: '/init Command',        desc: 'Auto-generate a CLAUDE.md from your codebase' },
      { title: '/clear & /compact',    desc: 'Manage context — when to clear vs. compress' },
      { title: 'Context Engineering',  desc: 'How Claude reads and uses context in a session' },
      { title: 'CLAUDE.md Mastery',    desc: 'Write persistent instructions that actually stick' },
      { title: 'AGENTS.md File',       desc: 'Structure multi-agent context and sub-agent behavior' },
      { title: 'Token Hacks',          desc: 'Reduce consumption without losing quality' },
    ],
  },
]
