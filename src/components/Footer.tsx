'use client';

import React from 'react';
import Link from 'next/link';
import { personalInfo } from '@/data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAFAF7] border-t border-[#D9D9D2] py-12 text-[#5F5F5F] font-mono text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-[#111111] font-heading font-bold text-sm">
              Designed &amp; Developed by {personalInfo.name}
            </p>
            <p className="text-[#5F5F5F]">
              Built with Next.js, TypeScript, Tailwind CSS, and curiosity.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {[
              { href: personalInfo.github, icon: Github, label: 'GitHub Profile' },
              { href: personalInfo.linkedin, icon: Linkedin, label: 'LinkedIn Profile' },
              { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Send Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="p-2.5 rounded-xl border border-[#D9D9D2] bg-white text-[#5F5F5F] hover:bg-[#FFD400] hover:text-[#111111] hover:border-[#FFD400] transition-all"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
            <Link
              href="/resume"
              className="p-2.5 rounded-xl border border-[#D9D9D2] bg-white text-[#5F5F5F] hover:bg-[#FFD400] hover:text-[#111111] hover:border-[#FFD400] transition-all"
              aria-label="View Résumé"
            >
              <FileText className="w-4 h-4" />
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#D9D9D2] bg-white text-[#5F5F5F] hover:bg-[#FFD400] hover:text-[#111111] hover:border-[#FFD400] transition-all text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 border-t border-[#D9D9D2] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#5F5F5F]">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Accessibility Statement: Accessible keyboard navigation, high-contrast WCAG AA styling, and motion controls enabled.
          </p>
        </div>
      </div>
    </footer>
  );
};
