'use client';

import React from 'react';
import Link from 'next/link';
import { personalInfo, educationEntries, skillCategories, internshipExperience, achievementsList, codingProfiles, certificationsList } from '@/data/portfolioData';
import { projectsData } from '@/data/projectsData';
import { ArrowLeft, Download, Printer, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';

export const ResumeView: React.FC = () => {
  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#111111] pt-28 pb-20 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Controls */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#D9D9D2]">
          <Link href="/" className="text-xs font-mono text-[#5F5F5F] hover:text-[#111111] flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" /> Return to Portfolio
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-[#F3F3EE] text-[#111111] font-semibold text-xs border border-[#D9D9D2] hover:border-[#111111] transition-all flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> Print Résumé
            </button>
            <a
              href="/resume.pdf"
              download="Manoj_V_Resume.pdf"
              className="px-5 py-2 rounded-xl bg-[#FFD400] text-[#111111] font-semibold text-xs hover:bg-[#EFC400] transition-colors flex items-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4" /> Download PDF
            </a>
          </div>
        </div>

        {/* Document */}
        <main className="p-8 sm:p-14 rounded-3xl bg-white border border-[#D9D9D2] shadow-sm space-y-10 font-body text-[#111111]">

          <header className="border-b border-[#D9D9D2] pb-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-heading font-extrabold text-[#111111]">{personalInfo.name}</h1>
                <p className="text-lg font-mono text-[#5F5F5F] font-semibold mt-1">{personalInfo.role}</p>
              </div>
              <div className="text-xs font-mono text-[#5F5F5F] space-y-1 sm:text-right">
                <p className="flex items-center sm:justify-end gap-1.5"><Mail className="w-3.5 h-3.5" /> {personalInfo.email}</p>
                <p className="flex items-center sm:justify-end gap-1.5"><Phone className="w-3.5 h-3.5" /> {personalInfo.phone}</p>
                <p className="flex items-center sm:justify-end gap-1.5"><MapPin className="w-3.5 h-3.5" /> {personalInfo.location}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono pt-2 border-t border-[#D9D9D2]">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-[#5F5F5F] hover:text-[#111111] flex items-center gap-1">
                <Github className="w-3.5 h-3.5" /> GitHub: github.com/Manoj-V07
              </a>
              <span className="text-[#D9D9D2]">•</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#5F5F5F] hover:text-[#111111] flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn: linkedin.com/in/manoj-v-646218333
              </a>
            </div>
          </header>

          {/* Education */}
          <section className="space-y-4">
            <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Education</h2>
            <div className="space-y-4">
              {educationEntries.map(e => (
                <div key={e.id} className="flex flex-col md:flex-row md:justify-between md:items-start text-xs gap-2 md:gap-4 w-full">
                  <div className="space-y-1 w-full md:w-auto">
                    <h3 className="font-heading font-bold text-sm text-[#111111] break-words">{e.institution}</h3>
                    <p className="text-[#5F5F5F] break-words">{e.degree}</p>
                    {e.details && <p className="text-[#5F5F5F] text-[11px] mt-1 break-words leading-relaxed">{e.details}</p>}
                  </div>
                  <div className="text-left md:text-right md:shrink-0 w-full md:w-auto font-mono text-xs space-y-0.5 md:space-y-0">
                    <span className="text-[#111111] font-bold block">{e.score}</span>
                    <span className="text-[#5F5F5F] font-mono block">{e.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-3">
            <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Technical Skillsets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {skillCategories.map(cat => (
                <div key={cat.title} className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] space-y-1">
                  <span className="font-heading font-bold text-[#111111] block">{cat.title}</span>
                  <p className="text-[#5F5F5F]">{cat.skills.map(s => s.name).join(', ')}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section className="space-y-3">
            <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Work Experience</h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-heading font-bold text-sm text-[#111111]">{internshipExperience.role}</h3>
                  <p className="text-[#5F5F5F] font-mono">{internshipExperience.organization}</p>
                </div>
                <span className="font-mono text-[#5F5F5F]">{internshipExperience.year}</span>
              </div>
              <p className="text-[#5F5F5F] leading-relaxed">{internshipExperience.description}</p>
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-4">
            <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Featured Projects</h2>
            <div className="space-y-6 text-xs">
              {projectsData.map(p => (
                <div key={p.id} className="space-y-2 pb-2 border-b border-[#D9D9D2]/30 last:border-b-0 last:pb-0">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1 md:gap-4">
                    <h3 className="font-heading font-bold text-sm text-[#111111] break-words">{p.title}</h3>
                    <span className="font-mono text-[#5F5F5F] text-xs shrink-0">{p.date}</span>
                  </div>
                  <p className="text-[#5F5F5F] break-words leading-relaxed">{p.shortDescription}</p>
                  <p className="text-[#5F5F5F] text-[11px] font-mono break-words leading-normal">Technologies: {p.technologies.join(', ')}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-3">
              <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Achievements</h2>
              <ul className="space-y-2 text-xs text-[#5F5F5F]">
                {achievementsList.map(a => (
                  <li key={a.id}><strong className="text-[#111111]">{a.title}</strong> — {a.organization} ({a.year})</li>
                ))}
              </ul>
            </section>
            <section className="space-y-3">
              <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Certifications</h2>
              <ul className="space-y-1.5 text-xs text-[#5F5F5F]">
                {certificationsList.map(c => (
                  <li key={c.id}>{c.title} — {c.provider} <span className="hidden sm:inline">({c.year})</span></li>
                ))}
              </ul>
            </section>
          </div>

          {/* Coding Profiles */}
          <section className="space-y-3">
            <h2 className="text-base font-mono font-bold text-[#111111] uppercase tracking-widest border-b-2 border-[#FFD400] pb-1">Coding Profiles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {codingProfiles.map(cp => (
                <div key={cp.platform} className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] space-y-1">
                  <span className="font-bold text-[#111111] block">{cp.platform} — @{cp.username}</span>
                  <div className="flex flex-wrap gap-3 text-[#5F5F5F] font-mono">
                    {cp.stats.map(s => <span key={s.label}>{s.label}: <strong className="text-[#111111]">{s.value}</strong></span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};
