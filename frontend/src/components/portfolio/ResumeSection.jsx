import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { resolveAssetUrl } from '../../services/api';
import { trackEvent } from '../../utils/analytics';
import ContactForm from './ContactForm';
import SectionBackdrop from './SectionBackdrop';

export default function ResumeSection({ profile, settings }) {
  const resumeUrl = resolveAssetUrl(profile?.resume_url);
  const resumeFilename = profile?.resume_filename || 'Sharath_Kumar_Samala_Resume.pdf';

  const [viewerOpen, setViewerOpen] = useState(false);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!viewerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setViewerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewerOpen]);

  const handleUnavailable = () => {
    setNotice(true);
    window.setTimeout(() => setNotice(false), 4500);
  };

  return (
    <section className="relative overflow-hidden bg-[#080E1C]">
      <SectionBackdrop variant="contact" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Resume (heading + text + actions) & Contact (heading + subtext) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-16">
            {/* Resume Block */}
            <div id="resume" className="scroll-mt-24 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62]">
                07 — Resume
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em]">
                Resume
              </h2>
              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Review my complete engineering background, experience, technical stack, and project outcomes inline or download a copy directly.
              </p>

              {/* View & Download actions directly underneath Resume description */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                {resumeUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent('resume_view', resumeFilename);
                        setViewerOpen(true);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#F5F2EA] hover:text-[#D4AF62] border-b border-[#273651] hover:border-[#D4AF62] pb-1 transition-colors duration-200 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#D4AF62]" aria-hidden="true" />
                      <span>View Resume</span>
                    </button>

                    <a
                      href={resumeUrl}
                      download={resumeFilename}
                      onClick={() => trackEvent('resume_download', resumeFilename)}
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#E8CD91] hover:text-[#D4AF62] border-b border-[#D4AF62]/60 hover:border-[#D4AF62] pb-1 transition-colors duration-200"
                    >
                      <Download className="w-3.5 h-3.5 text-[#D4AF62]" aria-hidden="true" />
                      <span>Download Resume</span>
                    </a>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleUnavailable}
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#F5F2EA] hover:text-[#D4AF62] border-b border-[#273651] hover:border-[#D4AF62] pb-1 transition-colors duration-200 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#D4AF62]" aria-hidden="true" />
                      <span>View Resume</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleUnavailable}
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#E8CD91] hover:text-[#D4AF62] border-b border-[#D4AF62]/60 hover:border-[#D4AF62] pb-1 transition-colors duration-200 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#D4AF62]" aria-hidden="true" />
                      <span>Download Resume</span>
                    </button>
                  </>
                )}
              </div>

              {notice && !resumeUrl && (
                <p className="text-xs font-mono text-[#E8CD91] flex items-center gap-2 pt-1">
                  <FileText className="w-3.5 h-3.5 text-[#D4AF62] shrink-0" aria-hidden="true" />
                  <span>Upload your Resume PDF in /admin → Profile &amp; Resume to enable viewing and download.</span>
                </p>
              )}
            </div>

            {/* Contact Heading & Subtext Block */}
            <div id="contact" className="scroll-mt-24 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62]">
                08 — Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em] leading-[1.12]">
                {settings?.contact_heading || "Let's Build Something Reliable"}
              </h2>
              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {settings?.contact_subheading ||
                  'Open to Python backend engineering, AI/ML application development, and intelligent automation opportunities.'}
              </p>
            </div>
          </div>

          {/* Right Column: Unboxed Contact Form directly on page background */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ContactForm />
          </div>
        </div>
      </div>

      {/* Inline Resume PDF Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && resumeUrl && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080E1C]/90"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-viewer-title"
            onClick={() => setViewerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl h-[85vh] bg-[#101B35] border border-[#273651] rounded-lg flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 bg-[#080E1C] border-b border-[#273651] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-[#D4AF62]" aria-hidden="true" />
                  <h3 id="resume-viewer-title" className="font-mono text-xs text-[#F5F2EA]">
                    {resumeFilename}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={resumeUrl}
                    download={resumeFilename}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#080E1C] rounded-full transition-colors duration-200"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="p-1.5 text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <iframe
                src={resumeUrl}
                title="Resume PDF Preview"
                className="w-full flex-1 bg-[#080E1C]"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
