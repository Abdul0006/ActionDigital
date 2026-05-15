'use client';

import { useState, useEffect } from 'react';
import { motion } from '@/lib/motion-shim';
import RegistrationForm from '@/components/RegistrationForm';
import RegistrationSuccess from '@/components/RegistrationSuccess';
import SessionBanner from '@/components/SessionBanner';
import { workshops, WHATSAPP_CHANNEL, FACEBOOK_GROUP } from '@/data/workshopsData';
import {
  Users, Clock, Calendar, CheckCircle2, HelpCircle, MapPin,
  Code2, Award, FolderOpen, Minimize2, Layers, FileCode2, Network, Zap, Bot,
} from 'lucide-react';

const sessionTopics = [
  { icon: FolderOpen,  title: '/init Command',       desc: 'Auto-generate a CLAUDE.md tailored to your codebase in seconds' },
  { icon: Minimize2,   title: '/clear & /compact',   desc: 'Know when to wipe context vs. compress it — and why it matters' },
  { icon: Layers,      title: 'Context Engineering', desc: 'How Claude reads and uses context — and how to shape it intentionally' },
  { icon: FileCode2,   title: 'CLAUDE.md Mastery',   desc: 'Write persistent project instructions that survive every new session' },
  { icon: Network,     title: 'AGENTS.md File',      desc: 'Structure multi-agent context and guide sub-agent behavior precisely' },
  { icon: Zap,         title: 'Token Hacks',         desc: 'Reduce consumption without losing quality — flags, scoping & compaction' },
];

const prerequisites = [
  'Claude Code installed (or willing to install during the session)',
  'Basic familiarity with a terminal / command line',
  'Session 1 completed recommended — or Node.js, Git, VSCode already set up',
  'A project folder you can experiment with',
];

const faqs = [
  {
    q: 'Do I need to have attended Session 1?',
    a: 'Not required, but recommended. You should have Claude Code installed. If you haven\'t set it up yet, watch the Session 1 recording first — it\'s free on YouTube.',
  },
  {
    q: 'What exactly is a CLAUDE.md file?',
    a: 'It\'s a plain text file that Claude reads at the start of every session. Think of it as your project\'s permanent instructions — conventions, stack details, rules you don\'t want to repeat every time.',
  },
  {
    q: 'What\'s the difference between /clear and /compact?',
    a: '/clear wipes the entire context window — use it when switching tasks entirely. /compact summarises the conversation into a shorter form — use it when you want to continue but are running out of tokens.',
  },
  {
    q: 'Will the recording be available after?',
    a: 'Yes! The recording will be shared in the WhatsApp channel and on YouTube after the session.',
  },
  {
    q: 'Is this session free?',
    a: 'Yes, completely free — as always. We believe quality AI education should be accessible to everyone.',
  },
];

const statItems = [
  { icon: Calendar, label: 'Date',     value: 'Friday, May 15, 2026' },
  { icon: Clock,    label: 'Time',     value: '9:00 PM – 11:00 PM PKT' },
  { icon: Code2,    label: 'Duration', value: '2 Hours Live' },
];

const prevSession = workshops.find(w => w.slug === 'ai-dev-setup');

export default function ClaudeCodeSessionPage() {
  const [registrationCount, setRegistrationCount] = useState(0);
  const [isRegistered, setIsRegistered]           = useState(false);
  const [loading, setLoading]                     = useState(true);

  useEffect(() => {
    fetch('/api/session-registrations?session=effective-use-of-claude-code')
      .then(r => r.json())
      .then(d => setRegistrationCount(d.count || 0))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleRegistrationSuccess = () => {
    setIsRegistered(true);
    setRegistrationCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#090D1A' }}>

      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-60 -left-40 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]" style={{ background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)' }} />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px]" style={{ background: 'radial-gradient(circle, #EF7E2E 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">

        {/* ── Session Banner (Previous Session) ── */}
        {prevSession && <SessionBanner direction="prev" session={prevSession} />}

        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-bold uppercase tracking-widest" style={{ background: 'rgba(239,126,46,0.12)', border: '1px solid rgba(239,126,46,0.25)', color: '#EF7E2E' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#EF7E2E' }} />
            Live Tonight — Free Online Session
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
            Effective Use of{' '}
            <span style={{ background: 'linear-gradient(135deg, #6366F1, #818CF8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Claude Code
            </span>
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: '#8892A4' }}>
            Commands, context engineering & token optimization — the power-user way to work with Claude
          </p>
        </motion.div>

        {/* ── Session Details Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card rounded-2xl mb-8 overflow-hidden"
        >
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #6366F1, #EF7E2E)' }} />

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
              {statItems.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#818CF8' }} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-semibold mb-0.5" style={{ color: '#8892A4' }}>{label}</p>
                    <p className="text-sm font-semibold" style={{ color: '#F1F5FF' }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t mb-5" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <MapPin className="w-4 h-4" style={{ color: '#818CF8' }} />
                </div>
                <span className="text-sm" style={{ color: '#8892A4' }}>
                  Online via Google Meet — <span style={{ color: '#F1F5FF' }}>link shared in WhatsApp channel</span>
                </span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <Users className="w-4 h-4" style={{ color: '#34D399' }} />
                <span className="text-sm font-bold" style={{ color: '#34D399' }}>
                  {loading ? '—' : registrationCount} registered
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── What You'll Learn ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass-card rounded-2xl p-6 sm:p-8 mb-8"
        >
          <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
            What You&apos;ll Learn
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {sessionTopics.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                className="flex items-start gap-4 p-4 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <Icon className="w-4 h-4" style={{ color: '#818CF8' }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-0.5" style={{ color: '#F1F5FF' }}>{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: '#8892A4' }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Why This Session Matters ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl p-6 sm:p-8 mb-8 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(239,126,46,0.08) 100%)', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #6366F1, #EF7E2E)' }} />
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
            Why This Session Matters
          </h2>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#8892A4' }}>
            Most developers use Claude Code like a search engine — asking one question at a time and starting fresh every session. That&apos;s leaving most of its power untapped.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: '#8892A4' }}>
            Claude&apos;s real strength comes from persistent context, engineered prompts, and smart token management. In this session, we&apos;ll show you how to work with Claude the way power users do — so it already knows your project, follows your conventions, and gives sharper answers from the first message.
          </p>
        </motion.div>

        {/* ── Prerequisites ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass-card rounded-2xl p-6 sm:p-8 mb-8"
        >
          <h2 className="text-xl font-bold mb-5" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
            What You Need
          </h2>
          <div className="space-y-3">
            {prerequisites.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#10B981' }} />
                <span className="text-sm" style={{ color: '#8892A4' }}>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── About the Instructor ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl p-6 sm:p-8 mb-8"
        >
          <h2 className="text-xl font-bold mb-5" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
            About the Instructor
          </h2>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-20 h-20 rounded-2xl flex-shrink-0 flex items-center justify-center text-white text-2xl font-black" style={{ background: 'linear-gradient(135deg, #6366F1, #EF7E2E)', fontFamily: 'Space Grotesk, sans-serif' }}>
              AW
            </div>
            <div>
              <h3 className="text-lg font-bold mb-1" style={{ color: '#F1F5FF', fontFamily: 'Space Grotesk, sans-serif' }}>Abdul Wahab</h3>
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-3.5 h-3.5" style={{ color: '#818CF8' }} />
                <p className="text-xs font-medium" style={{ color: '#818CF8' }}>Academia Incharge, Action Digital Institute (ADI)</p>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#8892A4' }}>
                With years of experience in web development and AI integration, Abdul is passionate about making AI tools genuinely useful — not just impressive. He uses Claude Code daily and has developed a set of practices that dramatically improve output quality while keeping token costs low.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── FAQ ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="glass-card rounded-2xl p-6 sm:p-8 mb-8"
        >
          <div className="flex items-center gap-2 mb-5">
            <HelpCircle className="w-5 h-5" style={{ color: '#818CF8' }} />
            <h2 className="text-xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F1F5FF' }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + idx * 0.05 }}
                className="pl-4 py-1"
                style={{ borderLeft: '3px solid rgba(99,102,241,0.5)' }}
              >
                <h3 className="text-sm font-semibold mb-1" style={{ color: '#F1F5FF' }}>{faq.q}</h3>
                <p className="text-sm" style={{ color: '#8892A4' }}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Registration ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {!isRegistered ? (
            <RegistrationForm
              inline
              sessionSlug="effective-use-of-claude-code"
              onSuccess={handleRegistrationSuccess}
            />
          ) : (
            <RegistrationSuccess />
          )}
        </motion.div>

        {/* ── Footer CTA ── */}
        {isRegistered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-10"
          >
            <p className="text-sm" style={{ color: '#8892A4' }}>
              See you tonight — Friday, May 15 at 9:00 PM PKT!
            </p>
            <p className="text-xs mt-1" style={{ color: 'rgba(136,146,164,0.6)' }}>
              Questions? Follow our WhatsApp channel or join the Facebook community.
            </p>
          </motion.div>
        )}

      </div>
    </div>
  );
}
