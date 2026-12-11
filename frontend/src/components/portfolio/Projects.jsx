import { motion } from 'motion/react';
import { ArrowUpRight, Trophy } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import SectionBackdrop from './SectionBackdrop';
import TechIcon from './TechIcon';

export default function Projects({ projects = [], onSelectProject }) {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#080E1C]">
      <SectionBackdrop variant="projects" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 py-24 sm:py-32">
        <div className="mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62] mb-3">
            04 — Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em]">
            Projects
          </h2>
        </div>

        {/* Three Side-by-Side Editorial Project Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
          {projects.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const isFarmerVerify =
              project.slug === 'farmerverify-ai' || /farmer\s*verify/i.test(project.title || '');

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex flex-col justify-between pt-6 border-t border-[#273651]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 min-h-[22px]">
                    <span className="font-mono text-xs text-[#AAB5C8]">
                      {indexLabel}
                    </span>
                    {isFarmerVerify && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#d4af37] bg-[#060d1a] border border-[#d4af37]/50 rounded-full">
                        <Trophy className="w-3 h-3 text-[#d4af37]" aria-hidden="true" />
                        <span>Hackathon Winner</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#D4AF62] tracking-tight">
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent('project_click', project.title);
                        if (onSelectProject) onSelectProject(project);
                      }}
                      className="text-left hover:text-[#E8CD91] transition-colors duration-200 cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-sm sm:text-base text-[#C8D0DF] leading-relaxed">
                    {project.short_description}
                  </p>

                  {project.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-[#E8CD91] bg-[#101B35]/70 border border-[#273651] rounded-full"
                        >
                          <TechIcon name={tech} className="w-3.5 h-3.5 text-[#D4AF62]" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('project_click', project.title);
                      if (onSelectProject) onSelectProject(project);
                    }}
                    className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#F5F2EA] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
                  >
                    <span>View Full Project</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#D4AF62] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
