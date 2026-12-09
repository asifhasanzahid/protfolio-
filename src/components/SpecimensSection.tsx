import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EVALUATION_SPECIMENS,
  type EvaluationSpecimen,
} from '../data/portfolioData';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function SpecimensSection() {
  const [selectedSpecimen, setSelectedSpecimen] = useState<EvaluationSpecimen | null>(null);

  useEffect(() => {
    if (!selectedSpecimen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedSpecimen(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSpecimen]);

  return (
    <section id="samples" className="border-b border-slate-200/80 bg-[#F4F6FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-serif text-sm italic text-[#2563EB]">
              03. Work Samples &amp; Evaluation Specimens
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Demonstrating rubric discipline, claim verification, and written rationales
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-500 lg:text-right">
            Self-authored demonstration samples created to illustrate evaluation standards aligned
            with my CV. Select any specimen to inspect the full report.
          </p>
        </motion.div>

        {/* Dynamic High-Contrast Bento Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {EVALUATION_SPECIMENS.map((specimen, idx) => {
            const isWide = idx === 0 || idx === 3;
            const isDarkFeatured = idx === 0;
            return (
              <motion.button
                key={specimen.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_CURVE }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedSpecimen(specimen)}
                className={`group flex flex-col justify-between rounded-2xl border p-7 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                } ${
                  isDarkFeatured
                    ? 'border-[#1E293B] bg-[#0D1322] text-white hover:border-[#3B82F6]/60'
                    : 'border-slate-200/90 bg-white text-slate-900 hover:border-[#2563EB]/50 hover:shadow-lg hover:shadow-slate-900/5'
                }`}
              >
                <div>
                  <div
                    className={`flex flex-wrap items-center gap-2 text-xs ${
                      isDarkFeatured ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    <span
                      className={`font-mono tabular-nums font-medium ${
                        isDarkFeatured ? 'text-blue-400' : 'text-[#2563EB]'
                      }`}
                    >
                      {specimen.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{specimen.discipline}</span>
                    <span aria-hidden="true">·</span>
                    <span>{specimen.formatLabel}</span>
                  </div>

                  <h3
                    className={`mt-4 text-lg font-bold tracking-tight transition-colors duration-150 ${
                      isDarkFeatured
                        ? 'text-white group-hover:text-blue-300'
                        : 'text-slate-900 group-hover:text-[#1D4ED8]'
                    }`}
                  >
                    {specimen.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isDarkFeatured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {specimen.excerpt}
                  </p>
                </div>

                <div
                  className={`mt-7 flex items-end justify-between gap-4 border-t pt-5 ${
                    isDarkFeatured ? 'border-white/10' : 'border-slate-200/80'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-medium ${
                        isDarkFeatured ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Outcome summary
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold ${
                        isDarkFeatured ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {specimen.verdictHeadline}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      isDarkFeatured ? 'text-blue-300' : 'text-[#2563EB]'
                    }`}
                  >
                    <span>Read Report</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Animated Fullscreen Editorial Specimen Reader Modal */}
      <AnimatePresence>
        {selectedSpecimen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="specimen-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 sm:p-6 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedSpecimen(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_CURVE }}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-6 border-b border-slate-200 px-6 py-5 sm:px-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-medium text-[#2563EB]">
                      {selectedSpecimen.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedSpecimen.discipline}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedSpecimen.scopeNote}</span>
                  </div>
                  <h3
                    id="specimen-modal-title"
                    className="mt-1.5 text-xl font-bold tracking-tight text-slate-900"
                  >
                    {selectedSpecimen.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSpecimen(null)}
                  aria-label="Close evaluation specimen"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-7">
                {/* Task Prompt / Input */}
                <div className="rounded-xl bg-[#F8F9FB] p-5 border border-slate-200/80">
                  <p className="text-xs font-semibold text-slate-500">Task Prompt / Input Source</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">
                    {selectedSpecimen.promptOrSource}
                  </p>
                </div>

                {/* Type-specific structured evaluation artifact */}
                {selectedSpecimen.type === 'ranking' && selectedSpecimen.rankingData && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 p-5">
                        <p className="font-mono text-xs font-medium text-slate-500">
                          Response A · 108 words
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                          {selectedSpecimen.rankingData.responseA}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#2563EB]/40 bg-[#2563EB]/[0.04] p-5">
                        <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                          Response B · 64 words · Preferred
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-800">
                          {selectedSpecimen.rankingData.responseB}
                        </p>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs text-slate-500">
                            <th className="py-2.5 pr-4 font-semibold">Rubric Dimension</th>
                            <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                              Response A
                            </th>
                            <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                              Response B
                            </th>
                            <th className="py-2.5 pl-4 font-semibold">Evidence Note</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70">
                          {selectedSpecimen.rankingData.rubric.map((row) => (
                            <tr key={row.dimension}>
                              <td className="py-3 pr-4 font-medium text-slate-900">
                                {row.dimension}
                              </td>
                              <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                                {row.responseA}
                              </td>
                              <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#1D4ED8] whitespace-nowrap">
                                {row.responseB}
                              </td>
                              <td className="py-3 pl-4 text-xs leading-relaxed text-slate-600">
                                {row.note}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {selectedSpecimen.type === 'factcheck' && selectedSpecimen.factCheckData && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500">
                          <th className="py-2.5 pr-4 font-semibold">Extracted Claim</th>
                          <th className="px-4 py-2.5 font-semibold whitespace-nowrap">Verdict</th>
                          <th className="py-2.5 pl-4 font-semibold">
                            Primary Source &amp; Evidence
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70">
                        {selectedSpecimen.factCheckData.claims.map((row) => {
                          const isVerified = row.verdict === 'Verified';
                          return (
                            <tr key={row.claim} className="align-top">
                              <td className="py-3.5 pr-4 text-sm text-slate-800">{row.claim}</td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <span
                                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                                    isVerified ? 'text-emerald-700' : 'text-rose-700'
                                  }`}
                                >
                                  {isVerified ? (
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : (
                                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                  <span>{row.verdict}</span>
                                </span>
                              </td>
                              <td className="py-3.5 pl-4 text-xs leading-relaxed text-slate-600">
                                <p className="font-semibold text-slate-800">{row.source}</p>
                                <p className="mt-1">{row.evidenceNote}</p>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {selectedSpecimen.type === 'bilingual' && selectedSpecimen.bilingualData && (
                  <div className="space-y-6">
                    <div className="rounded-xl border border-slate-200 p-5">
                      <p className="text-xs font-semibold text-slate-500">Original Bengali Source</p>
                      <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
                        {selectedSpecimen.bilingualData.sourceBengali}
                      </p>
                      <p className="mt-2 text-xs italic text-slate-500">
                        Transliteration: {selectedSpecimen.bilingualData.transliteration}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 p-5">
                        <p className="text-xs font-semibold text-slate-500">Candidate A (Literal)</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {selectedSpecimen.bilingualData.candidateA}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#2563EB]/40 bg-[#2563EB]/[0.04] p-5">
                        <p className="text-xs font-semibold text-[#1D4ED8]">
                          Candidate B (Preferred · Natural &amp; Accurate)
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-900">
                          {selectedSpecimen.bilingualData.candidateB}
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                      {selectedSpecimen.bilingualData.analysis.map((item) => (
                        <div
                          key={item.dimension}
                          className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12"
                        >
                          <p className="text-xs font-semibold text-slate-900 sm:col-span-4">
                            {item.dimension}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-600 sm:col-span-8">
                            {item.finding}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSpecimen.type === 'multimodal' && selectedSpecimen.multimodalData && (
                  <div className="space-y-6">
                    <div className="rounded-xl border border-slate-200 p-5">
                      <p className="text-xs font-semibold text-slate-500">
                        Objective Scene Caption (Observable Details Only)
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-800">
                        {selectedSpecimen.multimodalData.sceneCaption}
                      </p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs text-slate-500">
                            <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">
                              Timestamp
                            </th>
                            <th className="px-4 py-2.5 font-semibold">Observable Action</th>
                            <th className="py-2.5 pl-4 font-semibold">Non-Assumption Check</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70">
                          {selectedSpecimen.multimodalData.events.map((ev) => (
                            <tr key={ev.window} className="align-top">
                              <td className="py-3.5 pr-4 font-mono text-xs font-medium tabular-nums text-[#1D4ED8] whitespace-nowrap">
                                {ev.window}
                              </td>
                              <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-800">
                                <p>{ev.observableAction}</p>
                                <p className="mt-1 text-slate-500">Objects: {ev.objectsInFrame}</p>
                              </td>
                              <td className="py-3.5 pl-4 text-xs leading-relaxed text-slate-600">
                                {ev.assumptionGuard}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Written Evaluation Rationale */}
                <div className="border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-500">
                    Evaluator Verdict &amp; Written Rationale
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900">
                    {selectedSpecimen.verdictHeadline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {selectedSpecimen.rationale}
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-[#F8F9FB] px-6 py-4 sm:px-8">
                <span className="text-xs text-slate-500">
                  Press Esc or click Close to return to portfolio
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSpecimen(null)}
                  className="min-h-[40px] rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Close Report
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
