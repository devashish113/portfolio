import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-transparent relative border-t border-white/5 overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-sans font-bold text-white tracking-tight">
            Journey &amp; <span className="font-serif italic text-gray-400 font-normal">Impact</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {PORTFOLIO_DATA.experience.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative pl-6 md:pl-0 group"
            >
              <div className="md:grid md:grid-cols-4 gap-10 items-start">
                <div className="mb-3 md:mb-0 text-gray-400 text-sm font-medium pt-2 md:text-right font-serif italic tracking-wide">
                  {exp.label}
                </div>

                <div className="md:col-span-3 relative glass-card p-7 sm:p-8 rounded-3xl">
                  {/* Timeline connectors */}
                  <div className="hidden md:block absolute -left-[3.1rem] top-8 w-3.5 h-3.5 bg-[#050508] rounded-full border border-indigo-400/60 group-hover:shadow-[0_0_15px_rgba(129,140,248,0.6)] transition-all duration-300 z-10">
                    <div className="absolute inset-1 bg-indigo-400/70 rounded-full" />
                  </div>
                  {index !== PORTFOLIO_DATA.experience.length - 1 && (
                    <div className="hidden md:block absolute -left-[2.7rem] top-12 bottom-[-3.2rem] w-px bg-gradient-to-b from-white/20 to-transparent" />
                  )}

                  <h3 className="text-2xl font-semibold text-white mb-1.5 tracking-tight">{exp.role}</h3>
                  <p className="text-gray-300 font-medium mb-5 uppercase tracking-widest text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {exp.company}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i} className="flex gap-2.5 text-gray-300 text-sm sm:text-[15px] leading-relaxed font-light">
                        <span className="text-indigo-400 mt-[5px] shrink-0 text-[8px]">◆</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-white/[0.04] border border-white/10 rounded-lg text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
