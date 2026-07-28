'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { certificationsList } from '@/data/portfolioData';
import { Award, ExternalLink, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const certImages = [
    '/images/cer_1.png', '/images/cer_2.png', '/images/cer_3.png',
    '/images/cer_4.png', '/images/cer_5.png',
  ];

  const total = certificationsList.length;
  const handleNext = () => setActiveIndex(prev => (prev + 1) % total);
  const handlePrev = () => setActiveIndex(prev => (prev - 1 + total) % total);

  const getSlidePosition = (index: number) => {
    const diff = (index - activeIndex + total) % total;
    if (diff === 0) return 'center';
    if (diff === 1 || diff === -(total - 1)) return 'next';
    if (diff === total - 1 || diff === -1) return 'prev';
    return 'hidden';
  };

  return (
    <section id="certifications" className="py-24 bg-[#FAFAF7] relative overflow-hidden border-t border-[#D9D9D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">

        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D9D9D2] text-xs font-mono text-[#5F5F5F] uppercase tracking-widest">
            Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#111111] flex items-center justify-center gap-3">
            <Award className="w-8 h-8 text-[#111111]" /> Certifications Showcase
          </h2>
          <p className="text-sm font-mono text-[#5F5F5F]">
            Slide, drag, or select a tab to explore verified certifications
          </p>
        </div>

        {/* Carousel */}
        <div className="relative w-full max-w-4xl mx-auto h-[520px] sm:h-[580px] flex items-center justify-center select-none my-8">
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 z-30 p-3 rounded-full bg-white border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-110 transition-all shadow-sm"
            aria-label="Previous Certificate"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-4 z-30 p-3 rounded-full bg-white border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-110 transition-all shadow-sm"
            aria-label="Next Certificate"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            {certificationsList.map((cert, index) => {
              const position = getSlidePosition(index);
              if (position === 'hidden') return null;
              const isCenter = position === 'center';
              const isPrev = position === 'prev';

              return (
                <motion.div
                  key={cert.id}
                  initial={false}
                  animate={{
                    x: isCenter ? '0%' : isPrev ? '-70%' : '70%',
                    scale: isCenter ? 1 : 0.85,
                    opacity: isCenter ? 1 : 0.45,
                  }}
                  style={{ zIndex: isCenter ? 20 : 10 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveIndex(index)}
                  className={`absolute w-[90%] sm:w-[580px] p-6 sm:p-8 rounded-3xl bg-white border flex flex-col justify-between cursor-pointer shadow-md ${
                    isCenter ? 'border-[#D9D9D2] shadow-lg' : 'border-[#D9D9D2] pointer-events-auto'
                  }`}
                >
                  {/* Yellow top bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FFD400] rounded-t-3xl" />

                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#D9D9D2] mb-4">
                    <Image
                      src={certImages[index]}
                      alt={`${cert.title} certificate`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 90vw, 580px"
                    />
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
                      <span className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/90 border border-[#D9D9D2] text-[10px] sm:text-xs font-mono text-[#111111] font-semibold flex items-center gap-1 sm:gap-1.5">
                        <ShieldCheck className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-emerald-600" />
                        {cert.provider} Verified
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 z-10 hidden sm:block">
                      <span className="text-xs font-mono text-[#5F5F5F] bg-white/90 px-2 py-1 rounded-full border border-[#D9D9D2]">
                        Issued {cert.year}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-[#D9D9D2] pb-2">
                      <div>
                        <h3 className="text-xl font-heading font-extrabold text-[#111111]">{cert.title}</h3>
                        <span className="text-xs font-mono text-[#5F5F5F] font-semibold block mt-0.5">
                          Issued by: {cert.provider} <span className="hidden sm:inline">({cert.year})</span>
                        </span>
                      </div>
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="px-3.5 py-1.5 rounded-xl bg-[#FFD400] text-[#111111] hover:bg-[#EFC400] font-mono text-xs flex items-center gap-1.5 shrink-0 transition-colors font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Verify
                      </a>
                    </div>
                    <p className="text-xs text-[#5F5F5F] leading-relaxed">{cert.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto pt-4">
          {certificationsList.map((cert, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={cert.id}
                onClick={() => setActiveIndex(index)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono transition-all ${
                  isActive
                    ? 'text-[#111111] font-bold'
                    : 'text-[#5F5F5F] hover:text-[#111111] bg-white border border-[#D9D9D2]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="certTabPill"
                    className="absolute inset-0 rounded-full bg-[#FFD400] -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {cert.title}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
