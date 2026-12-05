import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data';
import { ExternalLink, Github, Layers, ChevronLeft, ChevronRight } from 'lucide-react';

interface Project {
  title: string;
  category?: string;
  description: string;
  details: string[];
  tags: string[];
  github?: string;
  link?: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number; key?: React.Key }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX(((y - centerY) / centerY) * -4);
    setRotateY(((x - centerX) / centerX) * 4);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      className="w-[88vw] md:w-[78vw] lg:w-[68vw] xl:w-[58vw] shrink-0 snap-center"
      style={{ transformStyle: 'preserve-3d' }}
      data-project-card
    >
      <div className="glass-card rounded-[2rem] p-6 sm:p-8 md:p-10 w-full h-full flex flex-col relative group">
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-500/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 relative z-10">
          <div className="px-3.5 py-1 rounded-full border border-indigo-400/25 text-indigo-300 text-[11px] tracking-widest uppercase font-medium bg-indigo-500/10">
            Project {String(index + 1).padStart(2, '0')}
            {project.category ? ` · ${project.category}` : ''}
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight leading-tight mb-2.5 relative z-10">
          {project.title}
        </h3>
        <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed mb-6 relative z-10">
          {project.description}
        </p>

        {/* Two Column Details + Tech Stack */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 flex-grow relative z-10">
          <div className="w-full lg:w-[60%] flex flex-col">
            <h4 className="flex items-center gap-2 text-[11px] font-semibold text-white/50 mb-3 tracking-[0.15em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              Key Implementations
            </h4>
            <ul className="space-y-2.5">
              {project.details.map((detail, i) => (
                <li
                  key={i}
                  className="flex gap-2.5 text-gray-300 text-xs sm:text-[13px] leading-relaxed font-light"
                >
                  <span className="text-indigo-400 mt-[4px] shrink-0 text-[8px]">◆</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-[40%] flex flex-col justify-between lg:pl-6 lg:border-l border-white/10">
            <div>
              <h4 className="flex items-center gap-2 text-[11px] font-semibold text-white/50 mb-3 tracking-[0.15em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-white/[0.04] border border-white/10 rounded-md text-[11px] text-gray-300 flex items-center gap-1 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <Layers className="w-3 h-3 text-indigo-300/80" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {(project.link || project.github) && (
              <div className="flex flex-wrap gap-2.5 mt-6 pt-4 border-t border-white/10">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-white text-black font-semibold text-xs hover:bg-gray-200 transition-all flex items-center gap-1.5 flex-1 justify-center whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-white/[0.06] text-white font-semibold text-xs border border-white/15 hover:bg-white/10 transition-all flex items-center gap-1.5 flex-1 justify-center whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const projectCount = PORTFOLIO_DATA.projects.length;

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll('[data-project-card]');
    const card = cards[index] as HTMLElement | undefined;
    if (!card) return;

    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const scrollOffset =
      card.offsetLeft - container.offsetLeft - containerRect.width / 2 + cardRect.width / 2;

    container.scrollTo({ left: scrollOffset, behavior: 'smooth' });
    setActiveIndex(index);
  }, []);

  const goLeft = useCallback(() => {
    if (activeIndex > 0) scrollToIndex(activeIndex - 1);
  }, [activeIndex, scrollToIndex]);

  const goRight = useCallback(() => {
    if (activeIndex < projectCount - 1) scrollToIndex(activeIndex + 1);
  }, [activeIndex, projectCount, scrollToIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goRight();
      if (e.key === 'ArrowLeft') goLeft();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goLeft, goRight]);

  return (
    <section id="projects" className="relative flex flex-col py-24 overflow-hidden bg-transparent border-t border-white/5">
      {/* Header + Quick Project Selector */}
      <div className="w-full relative z-20 px-6 md:px-12 lg:px-24 mb-8">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-sans font-bold text-white tracking-tight">
            Selected <span className="font-serif italic text-indigo-300 font-normal">Works</span>
          </h2>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={goLeft}
              disabled={activeIndex === 0}
              className={`w-11 h-11 rounded-full glass-card flex items-center justify-center transition-all text-white cursor-pointer ${
                activeIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/10'
              }`}
              aria-label="Previous project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goRight}
              disabled={activeIndex === projectCount - 1}
              className={`w-11 h-11 rounded-full glass-card flex items-center justify-center transition-all text-white cursor-pointer ${
                activeIndex === projectCount - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/10'
              }`}
              aria-label="Next project"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Jump Pills */}
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_DATA.projects.map((proj, idx) => (
            <button
              key={proj.title}
              type="button"
              onClick={() => scrollToIndex(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer border ${
                idx === activeIndex
                  ? 'bg-white text-black font-semibold border-white'
                  : 'bg-white/[0.04] text-gray-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              {String(idx + 1).padStart(2, '0')} · {proj.category ?? proj.title}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={scrollContainerRef}
        className="relative z-10 w-full overflow-x-auto overflow-y-hidden hide-scrollbar snap-x snap-mandatory flex items-stretch px-6 md:px-12 lg:px-24"
      >
        <div className="flex gap-6 md:gap-10 py-2 items-stretch w-max">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
          <div className="w-[4vw] shrink-0" />
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-7 relative z-20">
        {PORTFOLIO_DATA.projects.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollToIndex(i)}
            className={`rounded-full transition-all duration-300 cursor-pointer ${
              i === activeIndex ? 'w-8 h-2 bg-indigo-400' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Go to project ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
