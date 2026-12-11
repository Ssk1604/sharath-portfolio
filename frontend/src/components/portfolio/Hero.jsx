import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Download,
  FolderGit2,
  Github,
  Hash,
  Linkedin,
  Mail,
  MapPin,
  Trophy,
  X,
} from 'lucide-react';
import { resolveAssetUrl } from '../../services/api';
import { trackEvent } from '../../utils/analytics';
import TechBackdrop from './TechBackdrop';

const DEFAULT_HEADLINE = 'Python Backend Developer | AI/ML Engineer';
const DEFAULT_CREDIBILITY = 'Ex-Cisco | Cisco Tech for Social Good Hackathon Winner 2026';

export default function Hero({ profile, socialLinks }) {
  const fullName = profile?.full_name || 'Sharath Kumar Samala';
  const combinedRoles = profile?.headline || DEFAULT_HEADLINE;
  const pipeIndex = combinedRoles.indexOf('|');
  const roleLeft = pipeIndex !== -1 ? combinedRoles.slice(0, pipeIndex).trim() : combinedRoles;
  const roleRight = pipeIndex !== -1 ? combinedRoles.slice(pipeIndex + 1).trim() : '';

  const rawCredibility = profile?.hero_subtitle;
  const credibilityText =
    rawCredibility && rawCredibility !== 'PYTHON BACKEND DEVELOPER · AI/ML ENGINEER'
      ? rawCredibility
      : DEFAULT_CREDIBILITY;
  const credibilityParts = credibilityText
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);

  const resumeUrl = resolveAssetUrl(profile?.resume_url);
  const resumeFilename = profile?.resume_filename || 'Sharath_Kumar_Samala_Resume.pdf';
  const githubLink = socialLinks?.find((s) => s.platform.toLowerCase() === 'github');
  const linkedinLink = socialLinks?.find((s) => s.platform.toLowerCase() === 'linkedin');

  const [typedName, setTypedName] = useState(fullName);
  const [typedRoles, setTypedRoles] = useState(combinedRoles);
  const [phase, setPhase] = useState('done'); // 'name' | 'roles' | 'done'
  const [snapshotOpen, setSnapshotOpen] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedName(fullName);
      setTypedRoles(combinedRoles);
      setPhase('done');
      return;
    }

    let cancelled = false;
    let nameIdx = 0;
    let roleIdx = 0;
    let timerId = null;

    setTypedName('');
    setTypedRoles('');
    setPhase('name');

    const typeNextName = () => {
      if (cancelled) return;
      nameIdx += 1;
      setTypedName(fullName.slice(0, nameIdx));
      if (nameIdx < fullName.length) {
        timerId = window.setTimeout(typeNextName, 34);
      } else {
        setPhase('roles');
        timerId = window.setTimeout(typeNextRole, 100);
      }
    };

    const typeNextRole = () => {
      if (cancelled) return;
      roleIdx += 1;
      setTypedRoles(combinedRoles.slice(0, roleIdx));
      if (roleIdx < combinedRoles.length) {
        timerId = window.setTimeout(typeNextRole, 22);
      } else {
        setPhase('done');
      }
    };

    timerId = window.setTimeout(typeNextName, 120);

    return () => {
      cancelled = true;
      if (timerId) window.clearTimeout(timerId);
    };
  }, [fullName, combinedRoles]);

  useEffect(() => {
    if (!snapshotOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSnapshotOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [snapshotOpen]);

  const splitIdx = roleLeft.length;
  const leftPart = typedRoles.slice(0, splitIdx);
  const hasSep = Boolean(roleRight) && typedRoles.length > splitIdx;
  const rightPart =
    roleRight && typedRoles.length > splitIdx + 3
      ? typedRoles.slice(combinedRoles.indexOf('|') + 1).trimStart()
      : '';

  const handleResumeFallback = () => {
    setResumeNotice(true);
    window.setTimeout(() => setResumeNotice(false), 4000);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#080E1C]"
    >
      <TechBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 py-20 sm:py-28 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl"
        >
          {/* Dominant Identity */}
          <h1
            className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.025em] text-[#F5F2EA] leading-[1.08] mb-4 min-h-[1.1em]"
            aria-label={fullName}
          >
            <span>{typedName}</span>
            {phase === 'name' && (
              <span
                className="inline-block w-[3px] h-[0.82em] bg-[#D4AF62] ml-1.5 align-baseline animate-caret"
                aria-hidden="true"
              />
            )}
          </h1>

          {/* Both Professional Roles on ONE Horizontal Line */}
          <div
            className="font-mono text-sm sm:text-base lg:text-lg tracking-wide mb-5 min-h-[1.75rem] flex flex-wrap items-center gap-x-3 gap-y-1"
            aria-label={combinedRoles}
          >
            <span className="text-[#D4AF62] font-medium">{leftPart}</span>
            {hasSep && (
              <span className="text-[#273651] select-none" aria-hidden="true">
                |
              </span>
            )}
            {rightPart && <span className="text-[#F5F2EA]">{rightPart}</span>}
            {(phase === 'roles' || phase === 'done') && (
              <span
                className="inline-block w-[2px] h-[0.95em] bg-[#D4AF62] align-middle animate-caret"
                aria-hidden="true"
              />
            )}
          </div>

          {/* Location, Credibility, Intro & Actions smoothly reveal as typing completes */}
          <motion.div
            initial={false}
            animate={{
              opacity: phase === 'done' ? 1 : 0,
              y: phase === 'done' ? 0 : 10,
            }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {/* Location & Optional Availability Indicator */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#AAB5C8] mb-3">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF62] shrink-0" aria-hidden="true" />
                <span>{profile?.location || 'Hyderabad, India'}</span>
              </span>

              {profile?.availability_status && (
                <>
                  <span className="text-[#273651]" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#E8CD91]">
                    <span
                      className="w-2 h-2 rounded-full bg-[#D4AF62] motion-safe:animate-pulse"
                      aria-hidden="true"
                    />
                    <span>{profile?.availability_message || 'Available for opportunities'}</span>
                  </span>
                </>
              )}
            </div>

            {/* Professional Credibility */}
            <p className="text-sm font-mono text-[#AAB5C8] mb-7">
              {credibilityParts.map((part, idx) => (
                <span key={idx}>
                  {idx > 0 && (
                    <span className="mx-2.5 text-[#273651]" aria-hidden="true">
                      |
                    </span>
                  )}
                  <span className={idx === 0 ? 'text-[#E8CD91]' : 'text-[#AAB5C8]'}>{part}</span>
                </span>
              ))}
            </p>

            {/* Concise Editorial Introduction */}
            <p className="text-base sm:text-lg text-[#AAB5C8] leading-relaxed max-w-2xl mb-10 whitespace-pre-line">
              {profile?.short_intro ||
                'Building intelligent applications and reliable Backend Systems with Python, AI, and Automation.\nTurning complex ideas into practical solutions.'}
            </p>

            {/* Aesthetic Luxury Action Row */}
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download={resumeFilename}
                  onClick={() => trackEvent('resume_download', resumeFilename)}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#080E1C] bg-[#D4AF62] hover:bg-[#E8CD91] rounded-full transition-colors duration-200"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleResumeFallback}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#080E1C] bg-[#D4AF62] hover:bg-[#E8CD91] rounded-full transition-colors duration-200 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              )}

              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F2EA] hover:text-[#D4AF62] transition-colors duration-200"
              >
                <span>Projects</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#D4AF62] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => setSnapshotOpen((prev) => !prev)}
                aria-expanded={snapshotOpen}
                aria-controls="recruiter-snapshot-card"
                className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider border-b pb-0.5 transition-colors duration-200 cursor-pointer ${
                  snapshotOpen
                    ? 'text-[#D4AF62] border-[#D4AF62]'
                    : 'text-[#F5F2EA] hover:text-[#D4AF62] border-transparent hover:border-[#D4AF62]/60'
                }`}
              >
                <span>Recruiter Snapshot</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#D4AF62] transition-transform duration-200 ${
                    snapshotOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <span className="hidden sm:inline text-[#273651]" aria-hidden="true">·</span>

              {githubLink && (
                <a
                  href={githubLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('social_click', 'GitHub')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{githubLink.label}</span>
                </a>
              )}

              {linkedinLink && (
                <a
                  href={linkedinLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('social_click', 'LinkedIn')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{linkedinLink.label}</span>
                </a>
              )}

              <a
                href="#contact"
                onClick={() => trackEvent('social_click', 'Contact')}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>

            {resumeNotice && !resumeUrl && (
              <p className="mt-4 text-xs font-mono text-[#E8CD91]">
                Resume PDF not uploaded yet — upload it in /admin under Profile &amp; Resume to enable direct download.
              </p>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Click-to-Reveal Recruiter Snapshot Card Modal (Deep Navy) */}
      <AnimatePresence>
        {snapshotOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080E1C]/85"
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-snapshot-title"
            onClick={() => setSnapshotOpen(false)}
          >
            <motion.div
              id="recruiter-snapshot-card"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#080E1C] border border-[#273651] rounded-xl p-6 sm:p-7 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSnapshotOpen(false)}
                aria-label="Close recruiter snapshot"
                className="absolute top-5 right-5 p-1.5 text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-6 pr-8">
                <p className="font-mono text-xs font-medium text-[#D4AF62] mb-1.5">
                  Recruiter Snapshot
                </p>
                <h2
                  id="recruiter-snapshot-title"
                  className="font-display text-2xl font-bold text-[#F5F2EA] tracking-tight"
                >
                  {fullName}
                </h2>
                <p className="text-sm text-[#AAB5C8] mt-0.5">
                  Python Backend Developer | AI/ML Engineer
                </p>
              </div>

              {/* Icon + Label + Value Rows */}
              <div className="space-y-4 mb-7">
                <div className="flex items-start gap-3.5">
                  <Hash className="w-4 h-4 text-[#D4AF62] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-xs text-[#AAB5C8]">Focus</div>
                    <div className="text-sm font-medium text-[#F5F2EA] mt-0.5 leading-snug">
                      Python Backend Engineering · AI/ML · Generative AI · RAG · Workflow Automation
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Briefcase className="w-4 h-4 text-[#D4AF62] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-xs text-[#AAB5C8]">Experience</div>
                    <div className="text-sm font-medium text-[#F5F2EA] mt-0.5 leading-snug">
                      Cisco — Technical Apprentice (Aug 2025 – Aug 2026)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Trophy className="w-4 h-4 text-[#D4AF62] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-xs text-[#AAB5C8]">Recognition</div>
                    <div className="text-sm font-medium text-[#E8CD91] mt-0.5 leading-snug">
                      Cisco Tech for Social Good Hackathon 2026 — Winner
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Full Gold Blocked Buttons) */}
              <div className="space-y-3 pt-4 border-t border-[#273651]">
                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    download={resumeFilename}
                    onClick={() => trackEvent('resume_download', resumeFilename)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-lg transition-colors duration-200"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={handleResumeFallback}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-lg transition-colors duration-200 cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Resume</span>
                    </button>
                    {resumeNotice && (
                      <p className="mt-2 text-xs font-mono text-[#E8CD91]">
                        Upload your Resume PDF in /admin → Profile &amp; Resume to enable direct download.
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="#projects"
                    onClick={() => setSnapshotOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-lg transition-colors duration-200"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Projects</span>
                  </a>

                  <a
                    href="#contact"
                    onClick={() => setSnapshotOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-lg transition-colors duration-200"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Contact</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
