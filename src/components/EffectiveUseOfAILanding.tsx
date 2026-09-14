'use client';

import RevealSection from '@/components/RevealSection';
import {
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  GraduationCap,
  Wrench,
  Rocket,
  Users,
  Award,
  ArrowRight,
  Zap,
  FileText,
  Cpu,
  TrendingUp,
} from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/923189532843';

const NAVY = '#0B1730';
const NAVY_DEEP = '#081123';
const ORANGE = '#EF7E2E';
const ORANGE_LIGHT = '#F5A623';

function scrollToRegister(e: React.MouseEvent) {
  e.preventDefault();
  document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const highlights = [
  {
    icon: Cpu,
    title: 'AI Tools & Applications',
    desc: 'Learn how to use modern AI tools effectively.',
  },
  {
    icon: Rocket,
    title: 'Practical AI Projects',
    desc: 'Apply your knowledge through practical, real-world projects.',
  },
  {
    icon: Wrench,
    title: 'Hands-on Training',
    desc: 'Learn by doing with guided practical sessions.',
  },
  {
    icon: TrendingUp,
    title: 'Career & Skill Development',
    desc: 'Build skills that can support your future career.',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    desc: 'Learn from experienced trainers and get practical guidance.',
  },
];

const benefits = [
  'Save time and increase productivity',
  'Use AI effectively for education and learning',
  'Create content with AI',
  'Research and analyze information',
  'Understand modern AI tools',
  'Develop practical AI skills',
  'Become future-ready',
];

const details = [
  { icon: Calendar, label: 'Duration', value: '1 Month' },
  { icon: Clock, label: 'Time', value: '3:00 PM – 5:00 PM' },
  { icon: GraduationCap, label: 'Venue', value: 'Action Digital Institute' },
  { icon: MapPin, label: 'Location', value: 'House 98-F, Zaryab Colony, FaqirAbad, Peshawar' },
];

export default function EffectiveUseOfAILanding() {
  return (
    <div
      className="min-h-screen w-full overflow-x-hidden"
      style={{ background: '#FBFAF8', color: NAVY }}
    >
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* Ambient AI pattern / glow backdrop */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div
            className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full blur-[110px] opacity-30"
            style={{ background: `radial-gradient(circle, ${ORANGE} 0%, transparent 70%)` }}
          />
          <div
            className="absolute top-10 -right-24 w-[380px] h-[380px] rounded-full blur-[110px] opacity-20"
            style={{ background: `radial-gradient(circle, ${NAVY} 0%, transparent 70%)` }}
          />
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.05]"
            aria-hidden
          >
            <defs>
              <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse">
                <path d="M 42 0 L 0 0 0 42" fill="none" stroke={NAVY} strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-16 sm:pt-24 pb-20 sm:pb-28 text-center">
          <RevealSection>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs sm:text-sm font-bold uppercase tracking-widest"
              style={{ background: 'rgba(239,126,46,0.10)', border: `1px solid rgba(239,126,46,0.35)`, color: '#B85A16' }}
            >
              <Sparkles className="w-4 h-4" style={{ color: ORANGE }} />
              1-Month AI Training Program
            </div>
          </RevealSection>

          <RevealSection delay={80}>
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-black leading-[1.05] mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: NAVY_DEEP }}
            >
              Effective Use of{' '}
              <span
                style={{
                  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_LIGHT})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                AI
              </span>
            </h1>
          </RevealSection>

          <RevealSection delay={140}>
            <p className="text-lg sm:text-2xl font-semibold mb-5" style={{ color: NAVY }}>
              Learn. Build. Grow with Artificial Intelligence.
            </p>
          </RevealSection>

          <RevealSection delay={180}>
            <p className="max-w-2xl mx-auto text-base sm:text-lg mb-8" style={{ color: '#4B5670' }}>
              Develop practical AI skills and learn how to use modern AI tools effectively for
              education, career development, productivity and real-world projects.
            </p>
          </RevealSection>

          <RevealSection delay={220}>
            <div
              className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-3 rounded-2xl mb-10 font-bold text-sm sm:text-base"
              style={{
                background: NAVY_DEEP,
                color: '#FFFFFF',
                boxShadow: '0 12px 30px rgba(11,23,48,0.25)',
              }}
            >
              <span style={{ color: ORANGE_LIGHT }}>ONLY FOR EX-FATA STUDENTS</span>
              <span className="opacity-40">|</span>
              <span>AGE 15–29</span>
            </div>
          </RevealSection>

          <RevealSection delay={260}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#register"
                onClick={scrollToRegister}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_LIGHT})`,
                  color: '#fff',
                  boxShadow: '0 14px 32px rgba(239,126,46,0.35)',
                }}
              >
                Register Now
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base border-2 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                style={{ borderColor: NAVY_DEEP, color: NAVY_DEEP, background: 'transparent' }}
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ================= WHAT YOU'LL LEARN ================= */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6" style={{ background: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-black mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: NAVY_DEEP }}
            >
              What You&rsquo;ll Learn
            </h2>
            <p className="text-base sm:text-lg" style={{ color: '#5B667E' }}>
              A practical curriculum built for real-world AI skills.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, i) => (
              <RevealSection key={item.title} delay={i * 70}>
                <div
                  className="h-full p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: '#FBFAF8',
                    borderColor: 'rgba(11,23,48,0.08)',
                    boxShadow: '0 4px 16px rgba(11,23,48,0.04)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(239,126,46,0.12)' }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: ORANGE }} />
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: NAVY_DEEP }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: '#5B667E' }}>
                    {item.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY JOIN ================= */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6" style={{ background: '#FBFAF8' }}>
        <div className="max-w-5xl mx-auto">
          <RevealSection className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-black mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: NAVY_DEEP }}
            >
              Why Learn Effective Use of AI?
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b, i) => (
              <RevealSection key={b} delay={i * 50}>
                <div
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: '#FFFFFF', border: '1px solid rgba(11,23,48,0.08)' }}
                >
                  <div
                    className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(16,185,129,0.12)' }}
                  >
                    <CheckCircle2 className="w-5 h-5" style={{ color: '#10B981' }} />
                  </div>
                  <span className="font-medium text-sm sm:text-base" style={{ color: NAVY }}>
                    {b}
                  </span>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ELIGIBILITY ================= */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6" style={{ background: NAVY_DEEP }}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-25"
            style={{ background: ORANGE }}
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <RevealSection>
            <h2
              className="text-3xl sm:text-4xl font-black mb-8"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#fff' }}
            >
              Who Can Apply?
            </h2>
          </RevealSection>

          <RevealSection delay={100}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <div
                className="flex items-center gap-3 px-6 py-4 rounded-2xl w-full sm:w-auto justify-center"
                style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid rgba(239,126,46,0.4)` }}
              >
                <CheckCircle2 className="w-6 h-6" style={{ color: ORANGE_LIGHT }} />
                <span className="text-lg sm:text-xl font-bold text-white">Ex-FATA Students</span>
              </div>
              <div
                className="flex items-center gap-3 px-6 py-4 rounded-2xl w-full sm:w-auto justify-center"
                style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid rgba(239,126,46,0.4)` }}
              >
                <CheckCircle2 className="w-6 h-6" style={{ color: ORANGE_LIGHT }} />
                <span className="text-lg sm:text-xl font-bold text-white">Age 15 to 29 Years</span>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ================= PROGRAM DETAILS ================= */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6" style={{ background: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-black mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: NAVY_DEEP }}
            >
              Program Details
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {details.map((d, i) => (
              <RevealSection key={d.label} delay={i * 70}>
                <div
                  className="h-full p-6 rounded-2xl text-center border"
                  style={{ background: '#FBFAF8', borderColor: 'rgba(11,23,48,0.08)' }}
                >
                  <div
                    className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(11,23,48,0.06)' }}
                  >
                    <d.icon className="w-6 h-6" style={{ color: NAVY_DEEP }} />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: ORANGE }}>
                    {d.label}
                  </p>
                  <p className="text-sm sm:text-base font-semibold" style={{ color: NAVY_DEEP }}>
                    {d.value}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REGISTRATION ================= */}
      <section id="register" className="relative py-16 sm:py-24 px-5 sm:px-6 scroll-mt-20" style={{ background: '#FBFAF8' }}>
        <div className="max-w-4xl mx-auto text-center">
          <RevealSection>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-xs font-bold uppercase tracking-widest"
              style={{ background: 'rgba(239,126,46,0.10)', color: '#B85A16', border: '1px solid rgba(239,126,46,0.3)' }}
            >
              <FileText className="w-3.5 h-3.5" />
              Registration
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: NAVY_DEEP }}
            >
              Ready to Become AI Ready?
            </h2>
            <p className="text-base sm:text-lg max-w-xl mx-auto mb-10" style={{ color: '#5B667E' }}>
              Complete the registration form below to apply for the Effective Use of AI training
              program.
            </p>
          </RevealSection>

          <RevealSection delay={100}>
            <div
              className="w-full rounded-3xl p-3 sm:p-6 border overflow-hidden"
              style={{ background: '#FFFFFF', borderColor: 'rgba(11,23,48,0.08)', boxShadow: '0 20px 50px rgba(11,23,48,0.06)' }}
            >
              <div className="w-full">
                {/* GOOGLE FORM EMBED CODE START */}
                <iframe
                  src="https://docs.google.com/forms/d/e/1FAIpQLSdS8Asf8WTUjetErpoNRdU153qQS5swCrjM5Z9PRH1jGw0fzg/viewform?embedded=true"
                  width="100%"
                  height="1640"
                  className="w-full block rounded-2xl"
                  style={{ border: 0 }}
                >
                  Loading…
                </iframe>
                {/* GOOGLE FORM EMBED CODE END */}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6 overflow-hidden" style={{ background: NAVY_DEEP }}>
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div
            className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
            style={{ background: ORANGE }}
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <RevealSection>
            <div className="inline-flex items-center gap-2 mb-5" style={{ color: ORANGE_LIGHT }}>
              <Zap className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Limited Seats</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black mb-4 text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Start Your AI Journey Today
            </h2>
            <p className="text-base sm:text-lg mb-9" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Limited to eligible Ex-FATA students aged 15–29.
            </p>
          </RevealSection>
          <RevealSection delay={100}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#register"
                onClick={scrollToRegister}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_LIGHT})`,
                  color: '#fff',
                  boxShadow: '0 14px 32px rgba(239,126,46,0.35)',
                }}
              >
                Register Now
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base border-2 transition-transform duration-200 hover:-translate-y-0.5"
                style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff', background: 'transparent' }}
              >
                <MessageCircle className="w-5 h-5" />
                Contact on WhatsApp
              </a>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="px-5 sm:px-6 py-12" style={{ background: '#050810', color: 'rgba(255,255,255,0.6)' }}>
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Award className="w-5 h-5" style={{ color: ORANGE }} />
            <span className="font-bold text-lg text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Action Digital Institute
            </span>
          </div>
          <p className="text-sm mb-4">
            In collaboration with Directorate of Youth Affairs, Khyber Pakhtunkhwa
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 text-sm mb-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" style={{ color: ORANGE_LIGHT }} />
              House 98-F, Zaryab Colony, FaqirAbad, Peshawar
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" style={{ color: ORANGE_LIGHT }} />
              +92 318 9532 843
            </a>
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            © 2026 Action Digital Institute. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
