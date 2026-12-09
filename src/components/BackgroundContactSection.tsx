import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS_AND_TOOLS,
  WORK_PREFERENCES,
} from '../data/portfolioData';

interface BackgroundContactSectionProps {
  onOpenCvPreview: () => void;
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function BackgroundContactSection({
  onOpenCvPreview,
}: BackgroundContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'brief' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [projectType, setProjectType] = useState('LLM Response Evaluation');
  const [message, setMessage] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone' | 'brief') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const buildBriefText = () => {
    const lines = [
      `Hello Md Asif Hasan Zahid,`,
      ``,
      `Name: ${senderName.trim() || 'Hiring Team'}`,
      `Organization: ${organization.trim() || 'Not specified'}`,
      `Project Focus: ${projectType}`,
      ``,
      message.trim() ||
        'We reviewed your AI Evaluation & Data Annotation portfolio and would like to discuss a remote project opportunity.',
    ];
    return lines.join('\n');
  };

  const handleMailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `${projectType} Inquiry${organization.trim() ? ` — ${organization.trim()}` : ''}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Background: Experience, Education, Tools & Languages */}
      <section id="background" className="border-b border-slate-200/80 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="max-w-2xl"
          >
            <p className="font-serif text-sm italic text-[#2563EB]">
              04. Experience, Education &amp; Technical Skills
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Verified digital background, tools, and academic record
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Digital Experience + Education */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: EASE_CURVE }}
              className="space-y-12 lg:col-span-6"
            >
              <div>
                <h3 className="text-xs font-semibold text-slate-500">
                  {EXPERIENCE.context}
                </h3>
                <div className="mt-4 border-t border-slate-200 pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold tracking-tight text-slate-900">
                      {EXPERIENCE.title}
                    </h4>
                    <span className="text-xs font-medium text-[#2563EB]">
                      {EXPERIENCE.location}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {EXPERIENCE.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700"
                      >
                        <span className="text-[#2563EB]" aria-hidden="true">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-500">Education</h3>
                <div className="mt-4 divide-y divide-slate-200/80 border-y border-slate-200/80">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">{edu.degree}</h4>
                        <p className="mt-0.5 text-xs text-slate-600">{edu.institution}</p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Tools, Technical Skills & Languages */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
              className="lg:col-span-6"
            >
              <h3 className="text-xs font-semibold text-slate-500">
                Tools, Proficiency &amp; Languages
              </h3>
              <div className="mt-4 divide-y divide-slate-200/80 border-y border-slate-200/80">
                {SKILLS_AND_TOOLS.map((skill) => (
                  <div
                    key={skill.group}
                    className="py-4 transition-colors duration-150 hover:bg-slate-50/80 px-2 -mx-2 rounded-lg"
                  >
                    <p className="text-sm font-semibold text-slate-900">{skill.group}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{skill.items}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Work Preferences Section */}
      <section id="contact" className="bg-[#F4F6FA] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Details & Availability */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: EASE_CURVE }}
              className="lg:col-span-5"
            >
              <p className="font-serif text-sm italic text-[#2563EB]">
                05. Availability &amp; Direct Contact
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Available for remote AI evaluation &amp; annotation projects
              </h2>

              <div className="mt-6 border-y border-slate-200/90 py-5">
                <p className="text-xs font-semibold text-slate-500">Work Preferences</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-800">
                  {WORK_PREFERENCES.map((pref, index) => (
                    <span key={pref} className="inline-flex items-center gap-2">
                      <span>{pref}</span>
                      {index < WORK_PREFERENCES.length - 1 && (
                        <span className="text-slate-300" aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Channels */}
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Email</p>
                    <a
                      href={PROFILE.emailHref}
                      className="mt-0.5 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-[#2563EB] transition-colors truncate"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Phone / WhatsApp</p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-0.5 inline-flex items-center gap-2 font-mono text-sm font-medium tabular-nums text-slate-900 hover:text-[#2563EB] transition-colors"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{PROFILE.phone}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">LinkedIn</p>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline truncate"
                    >
                      <span className="truncate">{PROFILE.linkedinDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">GitHub</p>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline truncate"
                    >
                      <span className="truncate">{PROFILE.githubDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* CV Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.cvPdfPath}
                  download={PROFILE.cvDownloadName}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download PDF CV</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenCvPreview}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileText className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>Preview CV</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Static-Compatible Project Inquiry Composer */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-7 lg:p-8"
            >
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                Send a Project Inquiry
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Draft a quick brief to open directly in your email client, or copy the formatted
                message to send via LinkedIn.
              </p>

              <form onSubmit={handleMailSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFBFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Company / Platform
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="AI Data Operations Team"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFBFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-focus"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Project Scope
                  </label>
                  <select
                    id="contact-focus"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFBFC] px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  >
                    <option value="LLM Response Evaluation">LLM Response Evaluation &amp; Ranking</option>
                    <option value="Factuality & Source Verification">Factuality &amp; Source Verification</option>
                    <option value="Bengali–English Language Review">Bengali–English Language Review</option>
                    <option value="Multimodal Image & Video Annotation">Multimodal Image &amp; Video Annotation</option>
                    <option value="General Remote AI Evaluation Role">General Remote AI Evaluation Role</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, expected hours, timeline, or assessment instructions..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#FAFBFC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(buildBriefText(), 'brief')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {copiedField === 'brief' ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sleek Obsidian Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0A0D14] py-10 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs sm:flex-row sm:items-center lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-white">{PROFILE.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.role}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a href={PROFILE.emailHref} className="transition-colors hover:text-white">
              Email
            </a>
            <a
              href={PROFILE.cvPdfPath}
              download={PROFILE.cvDownloadName}
              className="transition-colors hover:text-white"
            >
              CV (PDF)
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
