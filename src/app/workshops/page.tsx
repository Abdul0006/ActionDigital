import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';
import { workshops } from '@/data/workshopsData';
import WorkshopCard from '@/components/WorkshopCard';
import { Bot } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Workshops — Action Digital Institute',
  description:
    'Free online workshops on AI-driven development, Claude Code, context engineering, and more. Live sessions every week.',
  alternates: {
    canonical: '/workshops',
  },
  openGraph: {
    title: 'Free Workshops — Action Digital Institute',
    description: 'Free live sessions on AI development tools, Claude Code, and more.',
    url: `${siteConfig.url}/workshops`,
  },
};

export default function WorkshopsPage() {
  const upcomingSessions = workshops.filter(w => w.status === 'upcoming');
  const pastSessions     = workshops.filter(w => w.status === 'past');

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#090D1A' }}>

      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-60 -left-40 w-[600px] h-[600px] rounded-full opacity-15 blur-[120px]" style={{ background: 'radial-gradient(circle, #EF7E2E 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px]" style={{ background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">

        {/* ── Header ── */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-bold uppercase tracking-widest" style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', color: '#A5B4FC' }}>
            <Bot className="w-3.5 h-3.5" />
            Free Online Workshops
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
            Learn AI Development{' '}
            <span style={{ background: 'linear-gradient(135deg, #EF7E2E, #F5A623)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              For Free
            </span>
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
            Hands-on live sessions every week — tools, context engineering, and AI-driven development workflows. No experience required.
          </p>
        </div>

        {/* ── Upcoming Sessions ── */}
        {upcomingSessions.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-lg font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
                Upcoming Sessions
              </h2>
              <span
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(239,126,46,0.1)', border: '1px solid rgba(239,126,46,0.25)', color: '#EF7E2E' }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#EF7E2E' }} />
                Live
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {upcomingSessions.map(workshop => (
                <WorkshopCard key={workshop.slug} workshop={workshop} />
              ))}
            </div>
          </section>
        )}

        {/* ── Past Sessions ── */}
        {pastSessions.length > 0 && (
          <section>
            <h2 className="text-lg font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
              Past Sessions
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {pastSessions.map(workshop => (
                <WorkshopCard key={workshop.slug} workshop={workshop} />
              ))}
            </div>
          </section>
        )}

        {/* ── More coming soon ── */}
        <div
          className="mt-10 rounded-2xl p-6 text-center"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-sm font-semibold mb-1" style={{ color: '#F1F5FF' }}>More sessions coming every week</p>
          <p className="text-xs" style={{ color: '#8892A4' }}>
            Follow the WhatsApp channel to get notified when new sessions are announced.
          </p>
        </div>

      </div>
    </div>
  );
}
