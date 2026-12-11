import { ArrowUpRight, Award, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import SectionBackdrop from './SectionBackdrop';

export default function EducationAndCertifications({
  education = [],
  certifications = [],
  projects = [],
  onSelectProject,
}) {
  const achievementsList = certifications.filter((c) =>
    /winner|hackathon|award|recognition/i.test(c.name)
  );
  const credentialsList = certifications.filter(
    (c) => !/winner|hackathon|award|recognition/i.test(c.name)
  );

  const farmerVerifyProject = projects.find(
    (p) => p.slug === 'farmerverify-ai' || /farmer\s*verify/i.test(p.title || '')
  );

  const renderWinnerTitle = (name) => {
    const match = name.match(/^(Winner)(\s*[—–-]\s*)(.*)$/i);
    if (!match) return <span>{name}</span>;
    return (
      <>
        <span className="text-[#D4AF62] font-semibold">{match[1]}</span>
        <span>{match[2]}</span>
        <span>{match[3]}</span>
      </>
    );
  };

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#080E1C]"
    >
      <SectionBackdrop variant="achievements" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 py-24 sm:py-32 space-y-24">
        {/* Unified Achievements & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62] mb-3">
              05 — Recognition &amp; Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em]">
              Achievements &amp; Certifications
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#273651]/70">
            {/* Achievements (Winner in Gold + Clickable Project Link) */}
            {achievementsList.map((item) => (
              <div key={item.id} className="pb-7 first:pt-0 pt-7 space-y-2.5">
                <div className="flex items-start gap-3">
                  <Trophy className="w-4 h-4 text-[#D4AF62] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-medium text-[#F5F2EA]">
                      {renderWinnerTitle(item.name)}
                    </h3>
                    <p className="text-sm text-[#AAB5C8]">
                      {item.issuing_organization}
                      {item.issue_date ? ` · ${item.issue_date}` : ''}
                    </p>

                    {farmerVerifyProject ? (
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent('project_click', farmerVerifyProject.title);
                          if (onSelectProject) onSelectProject(farmerVerifyProject);
                        }}
                        className="group inline-flex items-center gap-1.5 pt-1 text-xs font-mono font-semibold text-[#E8CD91] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
                      >
                        <span>View Project: {farmerVerifyProject.title}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#D4AF62] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <a
                        href="#projects"
                        className="group inline-flex items-center gap-1.5 pt-1 text-xs font-mono font-semibold text-[#E8CD91] hover:text-[#D4AF62] transition-colors duration-200"
                      >
                        <span>View Project: FarmerVerify AI</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#D4AF62] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Certifications */}
            {credentialsList.map((cert) => (
              <div
                key={cert.id}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-[#D4AF62] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <h3 className="text-base font-medium text-[#D4AF62]">{cert.name}</h3>
                      {cert.is_placeholder && (
                        <span className="px-2 py-0.5 text-[10px] font-mono bg-[#101B35] text-[#AAB5C8] border border-[#273651]">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#AAB5C8]">
                      {cert.issuing_organization}
                      {cert.issue_date ? ` · ${cert.issue_date}` : ''}
                    </p>
                  </div>
                </div>

                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E8CD91] hover:text-[#D4AF62] transition-colors duration-200 shrink-0"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62] mb-3">
              06 — Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em]">
              Academic Background
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#273651]/70">
            {education.map((edu) => (
              <div key={edu.id} className="pb-7 first:pt-0 pt-7">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-4 h-4 text-[#D4AF62] shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-medium text-[#F5F2EA]">
                      {edu.degree}
                      {edu.field_of_study &&
                      !edu.degree?.toLowerCase().includes(edu.field_of_study.toLowerCase())
                        ? ` in ${edu.field_of_study}`
                        : ''}
                    </h3>
                  </div>
                  {edu.is_placeholder && (
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-[#101B35] text-[#AAB5C8] border border-[#273651]">
                      Editable Placeholder
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#F5F2EA] mb-1">{edu.institution}</p>

                {(edu.start_date || edu.end_date) && (
                  <p className="text-xs font-mono text-[#AAB5C8] mb-3">
                    {edu.start_date || '—'} — {edu.end_date || '—'}
                  </p>
                )}

                {edu.description && (
                  <p className="text-sm text-[#AAB5C8] leading-relaxed">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
