'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PortraitCanvas } from './PortraitCanvas';
import { personalInfo } from '@/data/portfolioData';
import { ArrowRight, FileText, Github, Linkedin } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-between items-center overflow-hidden bg-[#FAFAF7] bg-grid-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 my-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 flex flex-col items-start gap-6 text-left"
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D9D9D2] shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-mono text-[#5F5F5F]">{personalInfo.availability}</span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-base sm:text-lg font-mono text-[#5F5F5F] tracking-wide font-medium">
              Hello, I'm {personalInfo.name}.
            </h2>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-none text-[#111111]">
              <span className="block">{personalInfo.role.split('&')[0]}</span>
              <span className="block">&amp; {personalInfo.role.split('&')[1]}</span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-[#5F5F5F] max-w-2xl font-light leading-relaxed">
            {personalInfo.tagline}
          </p>

          <p className="text-xs sm:text-sm text-[#5F5F5F] max-w-xl font-mono leading-relaxed border-l-2 border-[#FFD400] pl-4 py-1 bg-white/60 rounded-r-lg">
            {personalInfo.bio}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-[#FFD400] text-[#111111] font-semibold text-sm shadow-md hover:bg-[#EFC400] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
            >
              Explore My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <Link
              href="/resume"
              className="px-6 py-3.5 rounded-xl bg-white border border-[#D9D9D2] text-[#111111] font-semibold text-sm hover:border-[#111111] hover:bg-[#F3F3EE] transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#5F5F5F]" />
              View Résumé
            </Link>

            <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-[#D9D9D2]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-110 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-110 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <PortraitCanvas />
        </motion.div>
      </div>
    </section>
  );
};
