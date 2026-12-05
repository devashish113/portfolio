import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, FileText, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden bg-transparent">
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-8 inline-flex items-center gap-2.5 badge"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{PORTFOLIO_DATA.role}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-bold text-white tracking-tight leading-[1.03] mb-7">
            <span className="block drop-shadow-[0_0_30px_rgba(255,255,255,0.18)]">From Design</span>
            <span className="block drop-shadow-[0_0_30px_rgba(255,255,255,0.18)]">
              to <span className="font-serif italic font-normal text-indigo-300">Production</span>
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: 'easeOut' }}
          className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mb-11 leading-relaxed font-light tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
        >
          Engineering full-stack applications and automated cloud infrastructure
          <br className="hidden md:block" /> built for scale, security, and reliability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a href="#projects" className="pill-button pill-button-primary w-full sm:w-auto h-13 px-8 text-sm sm:text-base">
            Explore Work <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="pill-button pill-button-secondary w-full sm:w-auto h-13 px-8 text-sm sm:text-base group">
            Talk to Me
            <FileText className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex items-center gap-4"
        >
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 0.9, duration: 0.6 }, y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' } }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gray-400 hover:text-white transition-colors"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.a>
    </section>
  );
}
