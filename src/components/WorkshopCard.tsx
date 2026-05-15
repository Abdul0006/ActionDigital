'use client';

import Link from 'next/link';
import { Calendar, Clock, PlayCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { type Workshop } from '@/data/workshopsData';

export default function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const isPast        = workshop.status === 'past';
  const hasRecording  = isPast && !!workshop.recordingUrl;

  return (
    <div
      className="relative overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: 'linear-gradient(145deg, rgba(14,20,38,0.95) 0%, rgba(9,13,26,0.95) 100%)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
      }}
    >
      {/* Top accent line */}
      <div
        className="h-0.5 w-full"
        style={{
          background: isPast
            ? 'linear-gradient(90deg, #10B981, #059669)'
            : 'linear-gradient(90deg, #EF7E2E, #6366F1)',
        }}
      />

      <div className="p-6">
        {/* Session number + status badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#8892A4',
            }}
          >
            Session {workshop.sessionNumber}
          </span>

          {isPast ? (
            <span
              className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.25)',
                color: '#34D399',
              }}
            >
              <CheckCircle2 className="w-3 h-3" />
              Past
            </span>
          ) : (
            <span
              className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(239,126,46,0.1)',
                border: '1px solid rgba(239,126,46,0.25)',
                color: '#EF7E2E',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#EF7E2E' }} />
              Upcoming
            </span>
          )}
        </div>

        {/* Title + subtitle */}
        <h3
          className="text-lg font-black leading-snug mb-2"
          style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}
        >
          {workshop.title}
        </h3>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: '#8892A4' }}>
          {workshop.subtitle}
        </p>

        {/* Date + time */}
        <div className="flex flex-col gap-1.5 mb-5">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#EF7E2E' }} />
            <span className="text-xs" style={{ color: '#8892A4' }}>{workshop.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#EF7E2E' }} />
            <span className="text-xs" style={{ color: '#8892A4' }}>{workshop.time}</span>
          </div>
        </div>

        {/* Topics preview chips */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {workshop.topics.slice(0, 3).map(t => (
            <span
              key={t.title}
              className="px-2 py-0.5 text-[11px] rounded-md"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                color: 'rgba(241,245,255,0.5)',
              }}
            >
              {t.title}
            </span>
          ))}
          {workshop.topics.length > 3 && (
            <span
              className="px-2 py-0.5 text-[11px] rounded-md"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                color: 'rgba(241,245,255,0.3)',
              }}
            >
              +{workshop.topics.length - 3} more
            </span>
          )}
        </div>

        {/* CTAs */}
        <div className="flex flex-col gap-2">
          {hasRecording && (
            <a
              href={workshop.recordingUrl!}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.25)',
                color: '#FCA5A5',
              }}
            >
              <PlayCircle className="w-4 h-4" />
              Watch Recording
            </a>
          )}
          <Link
            href={workshop.pageUrl}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
            style={
              !isPast
                ? { background: 'linear-gradient(135deg, #EF7E2E 0%, #F5A623 100%)', color: '#05070F' }
                : {
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#8892A4',
                  }
            }
          >
            {isPast ? 'View Session' : 'Register Now'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
