import Link from 'next/link';
import { ArrowLeft, ArrowRight, PlayCircle, Calendar } from 'lucide-react';
import { type Workshop } from '@/data/workshopsData';

interface SessionBannerProps {
  direction: 'prev' | 'next';
  session: Workshop;
}

export default function SessionBanner({ direction, session }: SessionBannerProps) {
  const isPrev       = direction === 'prev';
  const hasRecording = session.status === 'past' && !!session.recordingUrl;

  return (
    <div
      className="rounded-xl mb-8"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Label + session info */}
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="flex-shrink-0 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
            style={{ background: 'rgba(255,255,255,0.05)', color: '#8892A4' }}
          >
            {isPrev ? '← Prev Session' : 'Next Session →'}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: '#F1F5FF' }}>
              {session.title}
            </p>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3 flex-shrink-0" style={{ color: '#8892A4' }} />
              <span className="text-[11px]" style={{ color: '#8892A4' }}>{session.date}</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {hasRecording && (
            <a
              href={session.recordingUrl!}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
              style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.2)',
                color: '#FCA5A5',
              }}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Watch Recording
            </a>
          )}
          <Link
            href={session.pageUrl}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={
              session.status === 'upcoming'
                ? {
                    background: 'rgba(239,126,46,0.12)',
                    border: '1px solid rgba(239,126,46,0.25)',
                    color: '#EF7E2E',
                  }
                : {
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#8892A4',
                  }
            }
          >
            {isPrev && <ArrowLeft className="w-3.5 h-3.5" />}
            {session.status === 'upcoming' ? 'Register' : 'View'}
            {!isPrev && <ArrowRight className="w-3.5 h-3.5" />}
          </Link>
        </div>
      </div>
    </div>
  );
}
