import { motion } from 'motion/react';
import TechIcon from './TechIcon';

export default function Skills({ skillCategories = [] }) {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#080E1C]">
      {/* Ambient Tech-Nodes Background Image Layer */}
      <img
        src="/assets/bg-tech-nodes.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0 opacity-[0.08] sm:opacity-[0.14] mix-blend-screen"
      />

      {/* Soft Gradient & Vignette Mask for Crisp Foreground Contrast */}
      <div
        className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#080E1C]/95 via-transparent to-[#080E1C]/95"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 75% at 50% 50%, rgba(8,14,28,0.25) 0%, rgba(8,14,28,0.75) 85%, #080E1C 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 py-24 sm:py-32">
        <div className="mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62] mb-3">
            03 — Technical Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EA] tracking-[-0.02em]">
            Core Capabilities
          </h2>
        </div>

        {/* Borderless, Open 3-Column x 2-Row Grid: Gold Category Headers + White Skill Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="space-y-5"
            >
              {/* Gold Uppercase Category Heading */}
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF62]">
                {category.name}
              </h3>

              {/* Compact Borderless Inline Pills: White Text + Gold Brand Icons */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills?.map((skill) => (
                  <span
                    key={skill.id}
                    className="group inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-[13px] font-mono text-[#F5F2EA] hover:text-[#E8CD91] bg-[#101B35]/70 hover:bg-[#101B35] rounded-md border-b border-transparent hover:border-[#D4AF62] transition-all duration-200"
                  >
                    <TechIcon
                      name={skill.name}
                      className="w-3.5 h-3.5 text-[#D4AF62] group-hover:text-[#E8CD91] shrink-0 transition-colors duration-200"
                    />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
