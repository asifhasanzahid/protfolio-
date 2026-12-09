import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CORE_CAPABILITIES,
  WORKFLOW_STAGES,
  type CapabilityCategory,
} from '../data/portfolioData';

const CATEGORY_TABS: { id: CapabilityCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities (12)' },
  { id: 'llm', label: 'LLM & Language' },
  { id: 'factuality', label: 'Factuality & QA' },
  { id: 'multimodal', label: 'Multimodal' },
];

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function CapabilitiesWorkflowSection() {
  const [activeCategory, setActiveCategory] = useState<CapabilityCategory>('all');
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const visibleCapabilities =
    activeCategory === 'all'
      ? CORE_CAPABILITIES
      : CORE_CAPABILITIES.filter((item) => item.category === activeCategory);

  const activeStage = WORKFLOW_STAGES[activeStageIdx];
  const progressRatio = (activeStageIdx + 1) / WORKFLOW_STAGES.length;

  return (
    <>
      {/* Core Capabilities Section — Crisp Architectural White */}
      <section id="capabilities" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <p className="font-serif text-sm italic text-[#2563EB]">01. Core Capabilities</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Structured evaluation across text, bilingual content, and visual media
              </h2>
            </div>

            {/* Interactive Segmented Filter Bar with animated layoutId indicator */}
            <div
              role="tablist"
              aria-label="Filter capabilities by domain"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
            >
              {CATEGORY_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isSelected ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="capability-filter-indicator"
                        transition={{ duration: 0.22, ease: EASE_CURVE }}
                        className="absolute inset-0 rounded-lg bg-[#0F172A]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-5 border-t border-slate-200/80 pt-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleCapabilities.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.03, 0.24),
                    ease: EASE_CURVE,
                  }}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#FAFBFC] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium tabular-nums text-[#2563EB]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.categoryLabel}</span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-[#1D4ED8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Evaluation & Annotation Workflow Section — Deep Midnight Ink Contrast Band */}
      <section
        id="workflow"
        className="relative overflow-hidden border-b border-white/10 bg-[#0B101B] py-20 text-white lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 h-[380px] w-[380px] rounded-full bg-[#2563EB]/12 blur-[110px]"
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="max-w-2xl"
          >
            <p className="font-serif text-sm italic text-blue-300">
              02. Evaluation &amp; Annotation Workflow
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Six-stage rubric discipline from prompt intake to verifiable rationale
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300 tracking-[0.01em]">
              Select any stage below to inspect the checks, evidence standards, and deliverables
              applied during evaluation tasks.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Stage Index Selector */}
            <div
              role="tablist"
              aria-label="Evaluation workflow stages"
              className="flex flex-col gap-1.5 lg:col-span-5"
            >
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`relative flex w-full items-baseline justify-between gap-4 rounded-xl px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="workflow-active-stage"
                        transition={{ duration: 0.22, ease: EASE_CURVE }}
                        className="absolute inset-0 rounded-xl border border-[#3B82F6]/50 bg-[#151E31]"
                      />
                    )}
                    <div className="relative z-10 flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'font-semibold text-blue-400' : 'text-slate-500'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <span className="text-sm font-semibold">{stage.title}</span>
                    </div>
                    <span
                      className={`relative z-10 text-xs whitespace-nowrap shrink-0 ${
                        isSelected ? 'font-medium text-blue-300' : 'text-slate-500'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Dossier */}
            <div
              role="tabpanel"
              className="overflow-hidden rounded-2xl border border-white/12 bg-[#121827] lg:col-span-7"
            >
              {/* Animated Stage Progress Hairline */}
              <div className="h-[2px] w-full bg-white/10">
                <motion.div
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={{ duration: 0.25, ease: EASE_CURVE }}
                  className="h-full w-full origin-left bg-[#3B82F6]"
                />
              </div>

              <div className="p-7 lg:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: EASE_CURVE }}
                  >
                    <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-5 text-xs">
                      <span className="font-mono font-medium tabular-nums text-blue-400">
                        Stage {activeStage.number} / 06
                      </span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span className="text-slate-300">
                        Deliverable: {activeStage.outputArtifact}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                      {activeStage.number}. {activeStage.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-slate-300 tracking-[0.01em]">
                      {activeStage.summary}
                    </p>

                    <div className="mt-7 border-t border-white/10 pt-6">
                      <p className="text-xs font-semibold text-slate-400">
                        Verification checks applied at this stage
                      </p>
                      <ul className="mt-4 space-y-3.5">
                        {activeStage.focusPoints.map((point, index) => (
                          <li
                            key={point}
                            className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-200"
                          >
                            <span className="font-mono text-xs tabular-nums text-blue-400 shrink-0">
                              {activeStage.number}.{index + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
