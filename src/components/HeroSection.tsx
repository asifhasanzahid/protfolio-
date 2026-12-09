import { useState } from 'react';
import { ArrowDownRight, FileText, User } from 'lucide-react';
import { motion } from 'motion/react';
import { KEY_FACTS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCvPreview: () => void;
}

const MARQUEE_ITEMS = [
  'LLM response evaluation',
  'Response ranking & preference comparison',
  'Instruction-following assessment',
  'Factuality & hallucination review',
  'Bengali–English language evaluation',
  'Image captioning & visual annotation',
  'Timestamped video event description',
  'Rubric-based scoring',
];

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onOpenCvPreview }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#0A0D14] text-white"
    >
      {/* Architectural Grid & Focused Ambient Cobalt Illumination */}
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-[#2563EB]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 h-[340px] w-[340px] rounded-full bg-[#1D4ED8]/12 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_CURVE }}
                className="flex flex-wrap items-center gap-2 text-sm text-slate-400 tracking-[0.01em]"
              >
                <span className="font-medium text-blue-400">{PROFILE.role}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span>Remote International</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: EASE_CURVE }}
                className="mt-5 max-w-2xl text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-white"
              >
                Evidence-based evaluation for{' '}
                <span className="font-serif font-normal italic text-blue-300">reliable</span> AI
                systems.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_CURVE }}
                className="mt-6 max-w-[64ch] text-base leading-relaxed text-slate-300 tracking-[0.01em]"
              >
                {PROFILE.summary}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_CURVE }}
              className="mt-9 border-t border-white/10 pt-8"
            >
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#samples"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <span>Inspect Evaluation Samples</span>
                  <ArrowDownRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={onOpenCvPreview}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:border-white/30 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <FileText className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                  <span>View Original CV</span>
                </button>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-400">
                {PROFILE.integrityDisclosure}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Studio Portrait Frame with subtle depth animation */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_CURVE }}
            className="lg:col-span-5"
          >
            <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#111622] transition-transform duration-300 ease-out hover:-translate-y-1">
              <div className="relative flex-1 min-h-[340px] overflow-hidden bg-[#101624]">
                {!imgError ? (
                  <img
                    src={PROFILE.photoPath}
                    alt="Studio portrait photograph of Md Asif Hasan Zahid"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-800 to-slate-900 p-8 text-center">
                    <User className="h-12 w-12 text-slate-400" aria-hidden="true" />
                    <span className="text-sm font-semibold text-white">{PROFILE.fullName}</span>
                    <span className="text-xs text-slate-400">{PROFILE.role}</span>
                  </div>
                )}

                {/* Subtle bottom gradient scrim to integrate caption cleanly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D121E]/75 to-transparent"
                />
              </div>

              <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#111622] px-5 py-4 text-xs text-slate-300">
                <div className="truncate">
                  <span className="font-semibold text-white">{PROFILE.fullName}</span>
                  <span className="mx-1.5 text-slate-500" aria-hidden="true">/</span>
                  <span className="text-slate-400">{PROFILE.location}</span>
                </div>
                <span className="font-mono tabular-nums text-blue-300 whitespace-nowrap shrink-0">
                  UTC+6 · Remote
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Fact Strip below the split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28, ease: EASE_CURVE }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/12 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {KEY_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="bg-[#111623] px-6 py-5 transition-colors duration-200 hover:bg-[#161D2E]"
            >
              <p className="font-mono text-xl font-medium tracking-tight tabular-nums text-white">
                {fact.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-blue-300">{fact.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{fact.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-white/10 bg-[#0E131F] py-3.5"
      >
        <div className="marquee-track flex items-center gap-6 text-xs font-medium text-slate-400 tracking-[0.02em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-blue-500/70">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
