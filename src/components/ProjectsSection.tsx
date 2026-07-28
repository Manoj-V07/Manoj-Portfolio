'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { projectsData } from '@/data/projectsData';
import { Github, ExternalLink, ArrowRight, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';

const PROJECT_IMAGES: Record<string, string> = {
  skillhive: '/images/proj_skillhive.jpeg',
  lunex: '/images/proj_lunex.jpeg',
  'urban-prism': '/images/proj_urban.jpeg',
  'safe-track': '/images/proj_safe.jpeg',
};

const STACK_CONFIG = [
  { scale: 1,    x: 0,  y: 0,  z: 40, opacity: 1,    blur: 0 },
  { scale: 0.93, x: 22, y: 10, z: 30, opacity: 0.75, blur: 0 },
  { scale: 0.86, x: 40, y: 18, z: 20, opacity: 0.50, blur: 1 },
  { scale: 0.79, x: 55, y: 24, z: 10, opacity: 0.30, blur: 2 },
];

const TOTAL = projectsData.length;

export const ProjectsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const dragStartX = useRef<number | null>(null);
  const autoplayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((dir: 1 | -1) => {
    if (isAnimating) return;
    setDirection(dir);
    setIsAnimating(true);
    setActiveIndex(prev => (prev + dir + TOTAL) % TOTAL);
  }, [isAnimating]);

  const goTo = useCallback((idx: number) => {
    if (isAnimating || idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setIsAnimating(true);
    setActiveIndex(idx);
  }, [isAnimating, activeIndex]);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    autoplayRef.current = setTimeout(() => go(1), 5000);
    return () => { if (autoplayRef.current) clearTimeout(autoplayRef.current); };
  }, [activeIndex, isPaused, reducedMotion, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!sectionRef.current?.contains(document.activeElement)) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const onDragStart = (clientX: number) => { dragStartX.current = clientX; setIsPaused(true); };
  const onDragEnd = (clientX: number) => {
    if (dragStartX.current === null) return;
    const delta = dragStartX.current - clientX;
    if (Math.abs(delta) > 50) go(delta > 0 ? 1 : -1);
    dragStartX.current = null;
    setIsPaused(false);
  };

  const stackOrder = Array.from({ length: TOTAL }, (_, i) => (activeIndex + i) % TOTAL);
  const activeProject = projectsData[activeIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 bg-[#FAFAF7] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">

        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D9D9D2] text-xs font-mono text-[#5F5F5F] uppercase tracking-widest">
            Act Two — Mission Archive
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-[#111111]">
            Featured Engineering Projects
          </h2>
          <p className="text-base sm:text-lg text-[#5F5F5F] font-light leading-relaxed">
            Real-world digital systems engineered with full-stack software, IoT hardware, and machine learning intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-center lg:items-start">

          {/* Stack stage */}
          <div
            className="relative w-full lg:col-span-7 lg:row-start-1 order-1 flex-shrink-0"
            style={{ perspective: '1200px' }}
            onMouseDown={e => onDragStart(e.clientX)}
            onMouseUp={e => onDragEnd(e.clientX)}
            onTouchStart={e => onDragStart(e.touches[0].clientX)}
            onTouchEnd={e => onDragEnd(e.changedTouches[0].clientX)}
          >
            <div className="relative h-[420px] sm:h-[460px] lg:h-[500px]">
              {[...stackOrder].reverse().map((projectIdx, reversedPos) => {
                const stackPos = TOTAL - 1 - reversedPos;
                const project = projectsData[projectIdx];
                const cfg = STACK_CONFIG[stackPos];
                const isActive = stackPos === 0;
                const imgSrc = PROJECT_IMAGES[project.slug];

                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={{
                      x: cfg.x, y: cfg.y, scale: cfg.scale,
                      opacity: cfg.opacity, zIndex: cfg.z,
                      filter: cfg.blur > 0 ? `blur(${cfg.blur}px)` : 'none',
                    }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    onAnimationComplete={() => { if (isActive) setIsAnimating(false); }}
                    className="absolute inset-0 origin-left"
                    style={{ transformStyle: 'preserve-3d' }}
                    onClick={() => !isActive && go(1)}
                  >
                    <div
                      className={`w-full h-full rounded-2xl overflow-hidden border bg-white ${
                        isActive
                          ? 'border-[#D9D9D2] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.12)]'
                          : 'border-[#D9D9D2] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.08)] cursor-pointer'
                      }`}
                    >
                      <div className="relative w-full h-[68%]">
                        {imgSrc ? (
                          <Image
                            src={imgSrc}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 52vw"
                            priority={isActive}
                          />
                        ) : (
                          <div className="w-full h-full bg-[#F3F3EE] flex items-center justify-center">
                            <span className="font-heading font-black text-4xl text-[#D9D9D2]">
                              {project.title.split('—')[0].trim().charAt(0)}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
                        {project.slug === 'skillhive' && (
                          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111111]/90 text-[10px] font-mono font-semibold text-white backdrop-blur-sm">
                            <Briefcase className="w-3.5 h-3.5" /> Internship Experience
                          </div>
                        )}
                      </div>

                      <div className="px-5 py-4 h-[32%] flex flex-col justify-center">
                        <h3 className="font-heading font-extrabold text-[#111111] text-lg leading-tight line-clamp-1">
                          {project.title.split('—')[0].trim()}
                        </h3>
                        <p className="text-[#5F5F5F] text-xs mt-1.5 line-clamp-2 leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Info panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
              className="w-full lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center space-y-6 order-2"
              aria-live="polite"
              aria-atomic="true"
            >
              {activeProject.slug === 'skillhive' && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-white text-[11px] font-mono font-semibold">
                  <Briefcase className="w-3.5 h-3.5" /> Internship Experience
                </div>
              )}

              <div>
                <p className="text-xs font-mono text-[#5F5F5F] uppercase tracking-widest mb-2">
                  {activeProject.date}
                </p>
                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111111] leading-tight">
                  {activeProject.title}
                </h3>
                <p className="text-sm font-mono text-[#5F5F5F] mt-1">
                  {activeProject.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#5F5F5F] leading-relaxed">
                {activeProject.shortDescription}
              </p>

              {/* Actions: Live Demo → GitHub → Detailed Note */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {activeProject.liveDemoUrl ? (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#D9D9D2] text-[#111111] hover:border-[#111111] text-sm font-semibold transition-all flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                ) : (
                  <button
                    disabled
                    className="px-4 py-2.5 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] text-[#D9D9D2] text-sm font-semibold cursor-not-allowed flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" /> Demo Unavailable
                  </button>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#D9D9D2] text-[#111111] hover:border-[#111111] text-sm font-semibold transition-all flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                )}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="px-5 py-2.5 rounded-xl bg-[#FFD400] text-[#111111] font-semibold text-sm hover:bg-[#EFC400] transition-colors flex items-center gap-2 shadow-sm"
                >
                  Detailed Note <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation controls */}
          <div className="w-full lg:col-span-7 lg:row-start-2 mt-6 lg:mt-6 px-1 order-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => go(-1)}
                  disabled={isAnimating}
                  aria-label="Previous project"
                  className="p-2.5 rounded-xl border border-[#D9D9D2] bg-white text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] transition-all disabled:opacity-40"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  disabled={isAnimating}
                  aria-label="Next project"
                  className="p-2.5 rounded-xl border border-[#D9D9D2] bg-white text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] transition-all disabled:opacity-40"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <span className="font-mono text-xs text-[#5F5F5F] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
              </span>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Project navigation">
                {projectsData.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={`Go to project ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'w-5 h-2 bg-[#FFD400]'
                        : 'w-2 h-2 bg-[#D9D9D2] hover:bg-[#5F5F5F]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
