'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { achievementsList } from '@/data/portfolioData';

const smashPanels = achievementsList.map((achievement, index) => {
  const palette = [
    { panel: 'from-slate-900 via-zinc-700 to-slate-950', accent: 'rgba(148,163,184,0.9)', image: '/images/ach_1.jpeg' },
    { panel: 'from-red-700 via-orange-600 to-rose-950', accent: 'rgba(251,146,60,0.9)', image: '/images/ach_2.jpeg' },
    { panel: 'from-violet-700 via-fuchsia-600 to-slate-950', accent: 'rgba(192,132,252,0.9)', image: '/images/ach_3.jpeg' },
    { panel: 'from-blue-700 via-cyan-700 to-slate-950', accent: 'rgba(56,189,248,0.9)', image: '/images/ach_4.jpeg' },
    { panel: 'from-emerald-700 via-lime-600 to-slate-950', accent: 'rgba(74,222,128,0.9)', image: '/images/ach_5.jpeg' },
  ][index];

  return {
    ...achievement,
    letter: ['A', 'W', 'A', 'R', 'D'][index],
    panel: palette.panel,
    accent: palette.accent,
    image: palette.image,
  };
});

export const AchievementsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (switchTimerRef.current !== null) window.clearTimeout(switchTimerRef.current); };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (switchTimerRef.current !== null) { window.clearTimeout(switchTimerRef.current); switchTimerRef.current = null; }
        setActiveIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const clearTimer = () => { if (switchTimerRef.current !== null) { window.clearTimeout(switchTimerRef.current); switchTimerRef.current = null; } };
  const activatePanel = (index: number) => { clearTimer(); setActiveIndex(index); };
  const collapsePanels = () => { clearTimer(); setActiveIndex(null); };

  return (
    <section
      className="relative overflow-hidden bg-[#F3F3EE] py-24"
      onMouseLeave={collapsePanels}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9D9D2] bg-white px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.35em] text-[#5F5F5F]">
            <Award className="h-3.5 w-3.5" /> SMASH Achievements
          </div>
          <h2 className="text-3xl font-heading font-extrabold text-[#111111] sm:text-5xl">
            A cinematic accordion of recognitions
          </h2>
          <p className="text-sm leading-relaxed text-[#5F5F5F] sm:text-base">
            Hover or focus a letter on desktop, tap on touch devices, and expand one achievement at a time.
          </p>
        </div>

        {/* Desktop accordion */}
        <div className="hidden md:block">
          <div className="flex h-[34rem] items-stretch gap-3 overflow-hidden rounded-[2rem]" role="list">
            {smashPanels.map((achievement, index) => {
              const isActive = activeIndex === index;
              const isCompact = activeIndex !== null && !isActive;
              const desktopWidth = activeIndex === null ? '19%' : isActive ? '40%' : '14%';

              return (
                <div
                  key={achievement.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-label={`${achievement.letter} - ${achievement.title}`}
                  onMouseEnter={() => activatePanel(index)}
                  onFocus={() => activatePanel(index)}
                  onClick={() => activatePanel(index)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activatePanel(index); } }}
                  style={{ width: desktopWidth, transition: 'width 500ms ease-in-out, opacity 500ms ease-in-out', cursor: 'pointer' }}
                  className={`group relative h-full flex-none overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70 text-left shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400] ${isCompact ? 'opacity-90' : 'opacity-100'}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${achievement.panel}`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_38%),linear-gradient(180deg,rgba(2,6,23,0.16),rgba(2,6,23,0.65))]" />
                  <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: `linear-gradient(90deg, ${achievement.accent}, rgba(255,255,255,0.95), ${achievement.accent})` }} />

                  {/* Letter view */}
                  <div className={`absolute inset-0 z-10 flex items-center justify-center px-4 transition-[opacity,transform] duration-500 ease-in-out ${isActive ? 'pointer-events-none opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
                    <span className="select-none text-center font-heading text-[clamp(3.75rem,8vw,7rem)] font-black leading-none tracking-[-0.08em] text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.15)]">
                      {achievement.letter}
                    </span>
                  </div>

                  {/* Expanded view */}
                  <div className={`absolute inset-0 z-10 flex h-full flex-col p-3 transition-[opacity,transform] duration-500 ease-in-out ${isActive ? 'opacity-100 translate-x-0' : 'pointer-events-none opacity-0 -translate-x-4'}`}>
                    <div className="relative flex-[1.08] min-h-0 overflow-hidden rounded-[1.35rem] border border-white/10 bg-black/20">
                      <Image
                        src={achievement.image}
                        alt={`${achievement.title} achievement image`}
                        fill
                        priority={index === 0}
                        className="object-cover"
                        sizes="(max-width: 1024px) 40vw, 30vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    </div>

                    <div className="relative mt-2.5 flex min-h-0 flex-[1] flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-slate-950/82 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-slate-400">Achievement {index + 1}</p>
                          <h3 className="mt-1 text-xl font-heading font-extrabold text-white">{achievement.title}</h3>
                          <p className="mt-1 text-xs font-mono uppercase tracking-[0.24em] text-[#FFD400]">{achievement.organization}</p>
                        </div>
                        <button
                          type="button"
                          onClick={e => { e.stopPropagation(); collapsePanels(); }}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400]"
                          aria-label="Collapse achievements"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" /> Back
                        </button>
                      </div>

                      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-3 overflow-hidden pr-1 text-sm leading-relaxed text-slate-300">
                        <div className="flex flex-wrap gap-2 text-[11px] font-mono uppercase tracking-[0.22em]">
                          <span className="rounded-full border border-[#FFD400]/40 bg-[#FFD400]/10 px-3 py-1 text-[#FFD400]">{achievement.rank}</span>
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">{achievement.projectLinked}</span>
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">{achievement.year}</span>
                        </div>
                        <p className="text-sm text-slate-200">{achievement.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-8 items-center justify-center md:flex" aria-hidden="true">
                    <ChevronRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile accordion */}
        <div className="md:hidden w-full px-4 sm:px-5 box-border">
          <div className="flex flex-col gap-3" role="list">
            {smashPanels.map((achievement, index) => {
              const isActive = activeIndex === index;
              return (
                <div key={achievement.id} className="w-full">
                  <button
                    type="button"
                    className="group relative flex h-[4.8rem] w-full items-stretch overflow-hidden rounded-[1.35rem] border border-white/10 bg-slate-950/70 text-left shadow-md outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400]"
                    aria-expanded={isActive}
                    aria-label={`${achievement.letter} - ${achievement.title}`}
                    onClick={() => activatePanel(index)}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${achievement.panel}`} />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_38%),linear-gradient(180deg,rgba(2,6,23,0.16),rgba(2,6,23,0.65))]" />
                    <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: `linear-gradient(90deg, ${achievement.accent}, rgba(255,255,255,0.95), ${achievement.accent})` }} />
                    <div className="relative z-10 flex flex-1 items-center justify-center px-4">
                      <span className="select-none font-heading text-[2.8rem] font-black leading-none tracking-[-0.08em] text-white">{achievement.letter}</span>
                    </div>
                  </button>

                  {isActive && (
                    <div className="mt-3 w-full rounded-[1rem] border border-[#D9D9D2] bg-white p-3 sm:p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1rem] border border-[#D9D9D2] bg-[#F3F3EE]">
                            <Image
                              src={achievement.image}
                              alt={`${achievement.title} achievement image`}
                              fill
                              className="object-cover"
                              sizes="100vw"
                            />
                          </div>
                          <div className="mt-3">
                            <h3 className="text-lg font-heading font-extrabold leading-tight text-[#111111] sm:text-xl">{achievement.title}</h3>
                            <p className="mt-1 text-xs font-mono uppercase tracking-[0.24em] text-[#5F5F5F]">{achievement.organization}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={e => { e.stopPropagation(); collapsePanels(); }}
                          className="shrink-0 rounded-full border border-[#D9D9D2] bg-[#F3F3EE] px-3 py-2 text-[11px] font-semibold text-[#111111]"
                          aria-label="Close expanded achievement"
                        >
                          <ChevronLeft className="inline-block h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-mono uppercase tracking-[0.22em]">
                        <span className="rounded-full border border-[#FFD400]/50 bg-[#FFD400]/15 px-3 py-1 text-[#111111]">{achievement.rank}</span>
                        <span className="rounded-full border border-[#D9D9D2] bg-[#F3F3EE] px-3 py-1 text-[#5F5F5F]">{achievement.year}</span>
                        <span className="rounded-full border border-[#D9D9D2] bg-[#F3F3EE] px-3 py-1 text-[#5F5F5F]">{achievement.projectLinked}</span>
                      </div>
                      <div className="mt-3 text-sm leading-relaxed text-[#5F5F5F]">{achievement.description}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
