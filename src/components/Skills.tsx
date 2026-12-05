import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-sans font-bold text-white tracking-tight">
            Technical <span className="font-serif italic text-gray-400 font-normal">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {Object.entries(PORTFOLIO_DATA.skills).map(([category, skills], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className="glass-card p-7 rounded-3xl relative group overflow-hidden"
            >
              <h3 className="font-semibold mb-6 text-white tracking-wider uppercase text-xs flex items-center gap-3">
                <span className="w-6 h-[1px] bg-indigo-400/70" />
                {category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.04, y: -2 }}
                    className="px-3.5 py-1.5 bg-white/[0.04] border border-white/10 rounded-xl text-xs sm:text-sm text-gray-200 font-normal tracking-wide hover:bg-white/10 hover:border-white/25 hover:text-white transition-all cursor-default relative overflow-hidden group/skill"
                  >
                    <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover/skill:animate-[shimmer_1.5s_infinite]" />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
