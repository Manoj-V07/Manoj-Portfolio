'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useMode } from '@/context/ModeContext';
import { Sparkles, Briefcase, FileText, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { mode, toggleMode } = useMode();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (winHeight > 0) setScrollProgress((scrollY / winHeight) * 100);

      const sections = ['home', 'skills', 'projects', 'contact'].map(id => document.getElementById(id));
      const scrollPos = scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(['home', 'skills', 'projects', 'contact'][i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-[#D9D9D2] z-50">
        <div
          className="h-full bg-[#FFD400] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-2 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-8 max-w-7xl mx-auto">
        <div
          className={`flex items-center justify-between py-3 px-4 sm:px-6 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'bg-[#FAFAF7]/95 backdrop-blur-md shadow-[0_4px_24px_-4px_rgba(0,0,0,0.10)] border border-[#D9D9D2]'
              : 'bg-[#FAFAF7]/80 backdrop-blur-md border border-[#D9D9D2]/60'
          }`}
        >
          {/* Logo */}
          <Link
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#FFD400] rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-xl bg-[#111111] flex items-center justify-center font-heading font-bold text-white text-base shadow-md group-hover:bg-[#FFD400] group-hover:text-[#111111] transition-colors">
              MV
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-heading font-bold text-sm tracking-wide text-[#111111]">Manoj V</span>
              <span className="font-mono text-[10px] text-[#5F5F5F]">Beyond the Screen</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F3F3EE] p-1.5 rounded-full border border-[#D9D9D2]">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive ? 'text-[#111111] font-semibold' : 'text-[#5F5F5F] hover:text-[#111111]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-full bg-[#FFD400] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleMode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border border-[#D9D9D2] bg-[#F3F3EE] text-[#5F5F5F] hover:border-[#111111] hover:text-[#111111]"
              title={`Switch to ${mode === 'cinematic' ? 'Recruiter' : 'Cinematic'} mode`}
              aria-label={`Switch to ${mode === 'cinematic' ? 'Recruiter' : 'Cinematic'} mode`}
            >
              {mode === 'cinematic' ? (
                <><Sparkles className="w-3.5 h-3.5" /><span className="hidden sm:inline">Cinematic Mode</span></>
              ) : (
                <><Briefcase className="w-3.5 h-3.5" /><span className="hidden sm:inline">Recruiter Mode</span></>
              )}
            </button>

            <Link
              href="/resume"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#FFD400] text-[#111111] hover:bg-[#EFC400] transition-colors shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              Résumé
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#111111] bg-[#F3F3EE] border border-[#D9D9D2]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 p-4 rounded-2xl bg-[#FAFAF7] border border-[#D9D9D2] shadow-lg flex flex-col gap-2"
          >
            {navLinks.map(link => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#FFD400] text-[#111111] font-semibold'
                    : 'text-[#5F5F5F] hover:bg-[#F3F3EE] hover:text-[#111111]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#D9D9D2]">
              <Link
                href="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl text-center text-xs font-semibold bg-[#FFD400] text-[#111111] flex items-center justify-center gap-2 hover:bg-[#EFC400] transition-colors"
              >
                <FileText className="w-4 h-4" /> View Full Résumé
              </Link>
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
};
