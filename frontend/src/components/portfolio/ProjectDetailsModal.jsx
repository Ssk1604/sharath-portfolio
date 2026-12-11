import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Award, ExternalLink, Github, Trophy, X } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import TechIcon from './TechIcon';

const FARMERVERIFY_STAGES = [
  {
    num: '01.',
    title: 'Document Intake & Quality Check',
    desc: 'OpenCV-based checks validate image quality (blur, glare, cropping) before a document enters the pipeline.',
  },
  {
    num: '02.',
    title: 'LLM-Based OCR',
    desc: 'GPT-4.1 Vision extracts structured fields from farmer identity and land documents.',
  },
  {
    num: '03.',
    title: 'Fuzzy Matching',
    desc: 'RapidFuzz cross-checks extracted data against NGO records to handle spelling and formatting variance.',
  },
  {
    num: '04.',
    title: 'Deduplication',
    desc: 'Detects duplicate or previously onboarded applicants across the NGO database.',
  },
  {
    num: '05.',
    title: 'Fraud Detection',
    desc: 'Flags suspicious or tampered submissions for manual review.',
  },
  {
    num: '06.',
    title: 'Secure Data Handling',
    desc: 'JWT authentication, input validation, and audit-compliant data governance protect applicant data end-to-end.',
  },
  {
    num: '07.',
    title: 'Trilingual Voice Chatbot',
    desc: 'Guides farmers through submission in English, Hindi, or Marathi.',
  },
  {
    num: '08.',
    title: 'AI-Powered Admin Dashboard',
    desc: 'Gives NGO staff a visual document cross-check view and one-click export to the NGO database.',
  },
];

const FARMERVERIFY_CONTRIBUTIONS = [
  'Designed the end-to-end 8-stage verification pipeline architecture.',
  'Implemented OpenCV quality checks, LLM-based OCR, and RapidFuzz fuzzy matching.',
  'Applied secure coding practices: JWT authentication, input validation, and audit-compliant data governance.',
  'Built the trilingual (English/Hindi/Marathi) voice-guided chatbot.',
  'Built the AI-powered admin dashboard with visual document cross-check and one-click NGO database export.',
];

export default function ProjectDetailsModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const isFarmerVerify =
    project &&
    (project.slug === 'farmerverify-ai' || /farmer\s*verify/i.test(project.title || ''));
  const isShipment =
    project &&
    (project.slug === 'shipment-delay-prediction-system' ||
      /shipment/i.test(project.title || ''));

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#080E1C] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 bg-[#080E1C]/95 border-b border-[#273651]">
            <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4AF62]" aria-hidden="true" />
                <span>Back to Projects</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="p-2 text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Case Study Body */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28 }}
            className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-14"
          >
            {isFarmerVerify ? (
              /* ================= FARMERVERIFY AI FLAGSHIP CASE STUDY ================= */
              <>
                <header className="space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#D4AF62]">
                    <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Cisco Tech for Social Good Hackathon 2026 — Winner</span>
                  </div>

                  <h1
                    id="case-study-title"
                    className="font-display text-4xl sm:text-5xl font-bold text-[#F5F2EA] tracking-[-0.025em]"
                  >
                    {project.title}
                  </h1>

                  <p className="text-lg sm:text-xl text-[#AAB5C8] leading-relaxed max-w-3xl">
                    {project.short_description}
                  </p>
                </header>

                {/* 01 — Problem */}
                <section className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    01 — Problem
                  </h2>
                  <p className="text-base sm:text-lg text-[#C8D0DF] leading-[1.8] whitespace-pre-line">
                    {project.problem_statement}
                  </p>
                </section>

                {/* 02 — Solution */}
                <section className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    02 — Solution
                  </h2>
                  <div className="space-y-4">
                    {(project.technical_approach || '')
                      .split(/\n{2,}/)
                      .filter(Boolean)
                      .map((para, idx) => (
                        <p key={idx} className="text-base sm:text-lg text-[#C8D0DF] leading-[1.8]">
                          {para}
                        </p>
                      ))}
                  </div>
                </section>

                {/* 03 — Architecture (8-stage numbered editorial timeline) */}
                <section className="space-y-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    03 — Architecture
                  </h2>
                  <div className="relative pl-6 sm:pl-8 border-l border-[#273651] space-y-7">
                    {FARMERVERIFY_STAGES.map((stage) => (
                      <div key={stage.num} className="relative">
                        <span
                          className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2 h-2 rounded-full bg-[#D4AF62]"
                          aria-hidden="true"
                        />
                        <h3 className="text-base sm:text-lg font-semibold text-[#F5F2EA] mb-1">
                          <span className="font-mono text-xs text-[#D4AF62] mr-2.5">
                            {stage.num}
                          </span>
                          {stage.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                          {stage.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 04 — My Contribution */}
                <section className="space-y-4">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    04 — My Contribution
                  </h2>
                  <ul className="space-y-3">
                    {(project.contribution
                      ? project.contribution.split('\n').map((s) => s.trim()).filter(Boolean)
                      : FARMERVERIFY_CONTRIBUTIONS
                    ).map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm sm:text-base text-[#C8D0DF] leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-[#D4AF62] font-mono shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 05 — Results & Impact */}
                <section className="space-y-5 p-6 sm:p-8 bg-[#101B35]/60 border border-[#273651] rounded-lg">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    05 — Results &amp; Impact
                  </h2>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#D4AF62] tracking-tight">
                    14 days → under 2 hours
                  </div>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#F5F2EA]">
                    <li className="flex items-start gap-3">
                      <span className="text-[#D4AF62] font-mono">—</span>
                      <span>
                        Reduced farmer onboarding time from 14 days to under 2 hours across rural
                        Maharashtra.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#D4AF62] font-mono">—</span>
                      <span>Winner of Cisco Tech for Social Good Hackathon 2026.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#D4AF62] font-mono">—</span>
                      <span>
                        Recognized by Cisco Executive Leadership (SVP) for social impact and
                        technical sophistication.
                      </span>
                    </li>
                  </ul>
                </section>

                {/* 06 — Technology Stack */}
                <section className="space-y-4">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    06 — Technology Stack
                  </h2>
                  <div className="flex flex-wrap gap-2.5">
                    {(
                      project.technologies?.length
                        ? project.technologies
                        : ['Python', 'FastAPI', 'OpenCV', 'GPT-4.1 Vision', 'RapidFuzz', 'JavaScript', 'JWT']
                    ).map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-[#E8CD91] bg-[#101B35] border border-[#273651] rounded-full"
                      >
                        <TechIcon name={tech} className="w-3.5 h-3.5 text-[#D4AF62]" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </section>

                {/* 07 — Recognition */}
                <section className="space-y-3 pt-2 border-t border-[#273651]">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    07 — Recognition
                  </h2>
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-[#D4AF62] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-2 text-sm sm:text-base text-[#C8D0DF] leading-relaxed">
                      <p className="text-[#F5F2EA] font-medium">
                        Cisco Certificate of Achievement — Awarded April 15, 2026.
                      </p>
                      <p className="text-[#AAB5C8]">Signed by:</p>
                      <ul className="space-y-1 text-sm text-[#AAB5C8]">
                        <li>
                          <span className="text-[#E8CD91]">Brian Tippens</span> — SVP &amp; Chief
                          Social Impact and Inclusion Officer
                        </li>
                        <li>
                          <span className="text-[#E8CD91]">Bhaskar Jayakrishnan</span> — SVP, CX
                          Engineering &amp; CX Product Management
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Links */}
                {(project.github_url || project.live_demo_url) && (
                  <div className="pt-4 flex flex-wrap gap-3">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('project_click', `${project.title} (GitHub)`)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-full transition-colors duration-200"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.live_demo_url && (
                      <a
                        href={project.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('project_click', `${project.title} (Live Demo)`)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold text-[#F5F2EA] hover:text-[#D4AF62] bg-[#101B35] border border-[#273651] hover:border-[#D4AF62] rounded-full transition-colors duration-200"
                      >
                        <ExternalLink className="w-4 h-4 text-[#D4AF62]" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </>
            ) : (
              /* ================= CLIQ & SHIPMENT DELAY CASE STUDIES ================= */
              <>
                <header className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    Engineering Case Study
                  </p>
                  <h1
                    id="case-study-title"
                    className="font-display text-3xl sm:text-5xl font-bold text-[#F5F2EA] tracking-[-0.025em]"
                  >
                    {project.title}
                  </h1>
                </header>

                {/* Problem */}
                {project.problem_statement && (
                  <section className="space-y-3">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                      01 — Problem
                    </h2>
                    <p className="text-base sm:text-lg text-[#C8D0DF] leading-[1.8]">
                      {project.problem_statement}
                    </p>
                  </section>
                )}

                {/* Solution */}
                <section className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                    02 — Solution
                  </h2>
                  <p className="text-base sm:text-lg text-[#C8D0DF] leading-[1.8]">
                    {project.short_description}
                  </p>
                </section>

                {/* Architecture or Machine Learning Approach */}
                {project.technical_approach && (
                  <section className="space-y-3">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                      {isShipment ? '03 — Machine Learning Approach' : '03 — Architecture'}
                    </h2>
                    <p className="text-base sm:text-lg text-[#C8D0DF] leading-[1.8]">
                      {project.technical_approach}
                    </p>
                  </section>
                )}

                {/* Model Evaluation (for Shipment) or Implementation Concepts */}
                {project.implementation_concepts?.length > 0 && (
                  <section className="space-y-4">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                      {isShipment ? '04 — Model Evaluation & Simulation' : '04 — Core Capabilities'}
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.implementation_concepts.map((concept, idx) => (
                        <li
                          key={idx}
                          className="text-sm sm:text-base text-[#C8D0DF] flex items-start gap-2.5"
                        >
                          <span className="text-[#D4AF62] font-mono">—</span>
                          <span>{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* My Contribution */}
                {project.contribution && (
                  <section className="space-y-3">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                      05 — My Contribution
                    </h2>
                    <p className="text-base sm:text-lg text-[#C8D0DF] leading-[1.8]">
                      {project.contribution}
                    </p>
                  </section>
                )}

                {/* Technologies */}
                {project.technologies?.length > 0 && (
                  <section className="space-y-4">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62]">
                      06 — Technologies
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-[#E8CD91] bg-[#101B35] border border-[#273651] rounded-full"
                        >
                          <TechIcon name={tech} className="w-3.5 h-3.5 text-[#D4AF62]" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Project Links (only shown if configured in CMS) */}
                {(project.live_demo_url || project.github_url) && (
                  <section className="pt-4 border-t border-[#273651] flex flex-wrap gap-3">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('project_click', `${project.title} (GitHub)`)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-full transition-colors duration-200"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.live_demo_url && (
                      <a
                        href={project.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('project_click', `${project.title} (Live Demo)`)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold text-[#F5F2EA] hover:text-[#D4AF62] bg-[#101B35] border border-[#273651] hover:border-[#D4AF62] rounded-full transition-colors duration-200"
                      >
                        <ExternalLink className="w-4 h-4 text-[#D4AF62]" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </section>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
