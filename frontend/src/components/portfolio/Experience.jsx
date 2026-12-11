import { motion } from 'motion/react';
import { Building2 } from 'lucide-react';
import SectionBackdrop from './SectionBackdrop';

function CompanyLogo({ company }) {
  const isCisco = /cisco/i.test(company || '');
  if (isCisco) {
    return (
      <div
        className="w-7 h-7 shrink-0 bg-[#101B35] border border-[#273651] rounded-sm flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 20" className="w-5 h-3" fill="none">
          <rect x="2" y="10" width="2.5" height="6" rx="1.2" fill="#4779C5" />
          <rect x="7" y="6" width="2.5" height="10" rx="1.2" fill="#4779C5" />
          <rect x="12" y="2" width="2.5" height="14" rx="1.2" fill="#D4AF62" />
          <rect x="17" y="6" width="2.5" height="10" rx="1.2" fill="#4779C5" />
          <rect x="22" y="2" width="2.5" height="14" rx="1.2" fill="#D4AF62" />
          <rect x="27" y="6" width="2.5" height="10" rx="1.2" fill="#4779C5" />
          <rect x="32" y="10" width="2.5" height="6" rx="1.2" fill="#4779C5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="w-7 h-7 shrink-0 bg-[#101B35] border border-[#273651] rounded-sm flex items-center justify-center text-[#D4AF62]"
      aria-hidden="true"
    >
      <Building2 className="w-3.5 h-3.5" />
    </div>
  );
}

export default function Experience({ experiences = [] }) {
  return (
    <section id="experience" className="relative overflow-hidden bg-[#080E1C]">
      <SectionBackdrop variant="experience" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Editorial Heading */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62]">
              02 — Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em]">
              Experience
            </h2>
          </div>

          {/* Vertical Timeline matching Reference Layout */}
          <div className="lg:col-span-8">
            {experiences.length === 0 ? (
              <p className="text-sm font-mono text-[#AAB5C8]">No experience entries published yet.</p>
            ) : (
              <div className="relative pl-6 sm:pl-8 border-l border-[#273651] space-y-14">
                {experiences.map((exp, idx) => (
                  <motion.article
                    key={exp.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    <span
                      className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#D4AF62]"
                      aria-hidden="true"
                    />

                    {/* Date & Location */}
                    <p className="font-mono text-xs text-[#AAB5C8] mb-1.5">
                      {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date || 'N/A'}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </p>

                    {/* Role Title */}
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F2EA] tracking-tight mb-2">
                      {exp.position}
                    </h3>

                    {/* Company Logo + Name + Employment Type */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-5">
                      <CompanyLogo company={exp.company} />
                      <span className="text-sm font-medium text-[#D4AF62]">
                        {exp.company}
                      </span>
                      {exp.employment_type && (
                        <>
                          <span className="text-[#273651]" aria-hidden="true">·</span>
                          <span className="font-mono text-xs text-[#AAB5C8]">
                            {exp.employment_type}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Description */}
                    {exp.description && (
                      <p className="text-sm sm:text-base text-[#C8D0DF] leading-relaxed mb-4">
                        {exp.description}
                      </p>
                    )}

                    {/* Dash-prefixed Responsibilities */}
                    {exp.responsibilities?.length > 0 && (
                      <ul className="space-y-2.5 mb-5">
                        {exp.responsibilities.map((item, rIdx) => (
                          <li
                            key={rIdx}
                            className="text-sm text-[#AAB5C8] leading-relaxed flex items-start gap-2.5"
                          >
                            <span className="text-[#AAB5C8]/70 font-mono shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Pill Badges */}
                    {exp.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-mono text-[#D4AF62] bg-[#101B35]/70 border border-[#273651] rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
