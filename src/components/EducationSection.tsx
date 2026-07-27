'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { educationEntries } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const LINE_START = 8;
const LINE_END = 92;

type EducationCardProps = {
  institution: string;
  degree: string;
  period: string;
  score: string;
  details?: string;
} & Pick<HTMLMotionProps<'article'>, 'initial' | 'animate' | 'exit' | 'transition'>;

const EducationCard = ({
  institution, degree, period, score, details,
  initial, animate, exit, transition,
}: EducationCardProps) => (
  <motion.article
    initial={initial}
    animate={animate}
    exit={exit}
    transition={transition}
    className="w-full max-w-[24rem] max-h-[calc(100dvh-14rem)] overflow-y-auto md:max-h-none md:overflow-visible rounded-2xl sm:rounded-3xl bg-white border border-[#D9D9D2] p-5 sm:p-6 lg:p-7 space-y-3 shadow-lg pointer-events-auto"
  >
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D9D2] pb-3">
      <h3 className="text-lg sm:text-xl font-heading font-bold text-[#111111] leading-tight">
        {institution}
      </h3>
      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F3EE] border border-[#D9D9D2] text-xs font-mono text-[#5F5F5F] shrink-0">
        <Calendar className="w-3.5 h-3.5 text-[#5F5F5F]" />
        {period}
      </span>
    </div>

    <div className="flex flex-col gap-3">
      <span className="text-sm sm:text-base font-medium text-[#111111] leading-snug">{degree}</span>
      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold text-[#111111] bg-[#FFD400]/20 px-3 py-1.5 rounded-lg border border-[#FFD400]/50 self-start">
        <Award className="w-4 h-4 text-[#111111]" />
        {score}
      </span>
    </div>

    {details && (
      <p className="text-xs sm:text-sm text-[#5F5F5F] font-normal leading-relaxed">{details}</p>
    )}
  </motion.article>
);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const totalStages = educationEntries.length;

  useEffect(() => {
    if (!sectionRef.current || !stageRef.current || totalStages === 0) return;

    const trigger = ScrollTrigger.create({
      trigger: stageRef.current,
      start: 'center center',
      end: () => `+=${window.innerHeight * totalStages}`,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: self => {
        const progress = gsap.utils.clamp(0, 1, self.progress);
        const nextIndex = Math.min(Math.floor(progress * totalStages), totalStages - 1);
        setScrollProgress(progress);
        setActiveIndex(cur => (cur === nextIndex ? cur : nextIndex));
      },
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);
    requestAnimationFrame(refresh);
    document.fonts?.ready?.then(refresh).catch(() => undefined);

    return () => {
      window.removeEventListener('resize', refresh);
      window.removeEventListener('load', refresh);
      trigger.kill();
    };
  }, [totalStages]);

  if (totalStages === 0) return null;

  const activeEducation = educationEntries[activeIndex];
  const activeCardIsLeft = activeIndex % 2 === 0;
  const dotTop = LINE_START + (LINE_END - LINE_START) * scrollProgress;

  const cardInitial = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, x: activeCardIsLeft ? -28 : 28, scale: 0.98 };
  const cardExit = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, x: activeCardIsLeft ? -20 : 20, scale: 0.98 };
  const cardTransition = prefersReducedMotion
    ? { duration: 0.16, ease: 'easeOut' as const }
    : { duration: 0.35, ease: 'easeOut' as const };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-hidden bg-[#FAFAF7]"
      style={{ minHeight: `${(totalStages + 1) * 100}dvh` }}
    >
      <div ref={stageRef} className="relative h-[100dvh] w-full overflow-hidden">
        <div className="relative z-10 flex h-full w-full flex-col px-4 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-8 sm:pb-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-8 sm:mb-12 shrink-0">
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#111111] flex items-center justify-center gap-3">
              <GraduationCap className="w-8 h-8 text-[#111111]" /> Education Journey
            </h2>
            <p className="text-sm font-mono text-[#5F5F5F]">
              Academic milestones and foundational training
            </p>
          </div>

          <div className="relative flex-1 min-h-0">
            {/* Timeline line */}
            <div className="absolute inset-y-[8%] left-6 sm:left-8 md:left-1/2 w-px -translate-x-1/2 bg-[#D9D9D2]" />

            {/* Moving dot */}
            <motion.div
              className="absolute left-6 sm:left-8 md:left-1/2 z-20 -translate-x-1/2"
              style={{ top: `${dotTop}%` }}
              aria-hidden="true"
            >
              <div className="relative -translate-y-1/2">
                <div className="absolute inset-0 -m-3 rounded-full bg-[#FFD400]/30 blur-md" />
                <div className="relative w-4 h-4 rounded-full bg-[#FFD400] border-2 border-[#111111] shadow-md" />
              </div>
            </motion.div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                <div
                  className={`absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none ${
                    activeCardIsLeft
                      ? 'md:right-1/2 md:justify-end md:pr-8 lg:pr-12'
                      : 'md:left-1/2 md:justify-start md:pl-8 lg:pl-12'
                  } pl-14 sm:pl-16`}
                >
                  {/* Connector line */}
                  <div
                    className={`absolute top-1/2 hidden h-px -translate-y-1/2 md:block ${
                      activeCardIsLeft
                        ? 'right-0 w-8 sm:w-10 bg-[#D9D9D2]'
                        : 'left-0 w-8 sm:w-10 bg-[#D9D9D2]'
                    }`}
                    aria-hidden="true"
                  />
                  <div
                    className="absolute top-1/2 left-6 sm:left-8 h-px w-8 sm:w-10 -translate-y-1/2 md:hidden bg-[#D9D9D2]"
                    aria-hidden="true"
                  />
                  <EducationCard
                    institution={activeEducation.institution}
                    degree={activeEducation.degree}
                    period={activeEducation.period}
                    score={activeEducation.score}
                    details={activeEducation.details}
                    initial={cardInitial}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={cardExit}
                    transition={cardTransition}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
