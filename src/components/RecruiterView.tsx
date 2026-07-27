'use client';

import React from 'react';
import Link from 'next/link';
import { personalInfo, skillCategories, internshipExperience, achievementsList, codingProfiles } from '@/data/portfolioData';
import { projectsData } from '@/data/projectsData';
import { Briefcase, Download, ExternalLink, Github, Linkedin, Mail, Phone, MapPin, Award, Terminal, Code } from 'lucide-react';

export const RecruiterView: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#111111]">
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-28 space-y-12">

      {/* Header */}
      <div className="p-8 rounded-3xl bg-white border border-[#D9D9D2] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D9D2] pb-6">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#F3F3EE] border border-[#D9D9D2] text-[#5F5F5F] font-mono text-xs font-semibold mb-2">
              Recruiter Mode — Fast Executive Summary
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#111111]">{personalInfo.name}</h1>
            <p className="text-base font-semibold text-[#5F5F5F] mt-1">{personalInfo.role}</p>
          </div>
          <a
            href="/resume.pdf"
            download="Manoj_V_Resume.pdf"
            className="px-5 py-2.5 rounded-xl bg-[#FFD400] text-[#111111] font-semibold text-xs hover:bg-[#EFC400] transition-colors flex items-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" /> Download Résumé
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
          <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 text-[#5F5F5F] hover:text-[#111111]">
            <Mail className="w-4 h-4" /> {personalInfo.email}
          </a>
          <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 text-[#5F5F5F] hover:text-[#111111]">
            <Phone className="w-4 h-4" /> {personalInfo.phone}
          </a>
          <div className="flex items-center gap-2 text-[#5F5F5F]">
            <MapPin className="w-4 h-4" /> {personalInfo.location}
          </div>
          <div className="flex items-center gap-3">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-[#5F5F5F] hover:text-[#111111] flex items-center gap-1">
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#5F5F5F] hover:text-[#111111] flex items-center gap-1">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>

        <p className="text-sm text-[#5F5F5F] leading-relaxed pt-2">{personalInfo.tagline} {personalInfo.bio}</p>

        <div className="p-4 rounded-2xl bg-[#F3F3EE] border border-[#D9D9D2] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-[#5F5F5F]">Institution: <strong className="text-[#111111]">{personalInfo.college}</strong> ({personalInfo.graduationPeriod})</span>
          <span className="text-[#111111] font-bold">{personalInfo.cgpa}</span>
        </div>
      </div>

      {/* Skills */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-[#111111] flex items-center gap-2 border-b border-[#D9D9D2] pb-2">
          <Code className="w-5 h-5" /> Core Skillsets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillCategories.slice(0, 3).map(cat => (
            <div key={cat.title} className="p-5 rounded-2xl bg-white border border-[#D9D9D2] space-y-2 text-xs">
              <h3 className="font-heading font-bold text-[#111111] text-sm">{cat.title}</h3>
              <p className="text-[#5F5F5F]">{cat.skills.map(s => s.name).join(', ')}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Internship */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-[#111111] flex items-center gap-2 border-b border-[#D9D9D2] pb-2">
          <Briefcase className="w-5 h-5" /> Industry Internship
        </h2>
        <div className="p-6 rounded-2xl bg-white border border-[#D9D9D2] space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-heading font-bold text-lg text-[#111111]">{internshipExperience.role}</h3>
              <span className="text-xs font-mono text-[#5F5F5F]">{internshipExperience.organization} ({internshipExperience.year})</span>
            </div>
            {internshipExperience.liveUrl && (
              <a href={internshipExperience.liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-[#111111] hover:underline flex items-center gap-1">
                SkillHive App <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
          <p className="text-xs text-[#5F5F5F] leading-relaxed">{internshipExperience.description}</p>
        </div>
      </section>

      {/* Projects */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-[#111111] flex items-center gap-2 border-b border-[#D9D9D2] pb-2">
          <Code className="w-5 h-5" /> Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsData.map(proj => (
            <div key={proj.id} className="p-6 rounded-2xl bg-white border border-[#D9D9D2] space-y-3 flex flex-col justify-between hover:border-[#FFD400] transition-colors">
              <div>
                <h3 className="font-heading font-bold text-base text-[#111111]">{proj.title.split('—')[0]}</h3>
                <p className="text-[11px] font-mono text-[#5F5F5F] mt-1">{proj.subtitle}</p>
                <p className="text-xs text-[#5F5F5F] mt-3 line-clamp-3 leading-relaxed">{proj.shortDescription}</p>
              </div>
              <div className="pt-3 border-t border-[#D9D9D2] flex justify-between items-center text-xs">
                <Link href={`/projects/${proj.slug}`} className="text-[#111111] hover:underline font-mono font-semibold">
                  Case Study →
                </Link>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#5F5F5F] hover:text-[#111111]">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements & Coding */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-[#111111] flex items-center gap-2 border-b border-[#D9D9D2] pb-2">
            <Award className="w-5 h-5" /> Key Achievements
          </h2>
          <div className="space-y-3">
            {achievementsList.slice(0, 3).map(ach => (
              <div key={ach.id} className="p-4 rounded-xl bg-white border border-[#D9D9D2] text-xs space-y-1">
                <span className="font-bold text-[#111111] block">{ach.title} ({ach.year})</span>
                <span className="text-[#5F5F5F] block">{ach.organization} • {ach.rank}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-[#111111] flex items-center gap-2 border-b border-[#D9D9D2] pb-2">
            <Terminal className="w-5 h-5" /> Coding Metrics
          </h2>
          <div className="space-y-3">
            {codingProfiles.map(cp => (
              <div key={cp.platform} className="p-4 rounded-xl bg-white border border-[#D9D9D2] text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#111111]">{cp.platform}</span>
                  <a href={cp.profileUrl} target="_blank" rel="noopener noreferrer" className="text-[#111111] hover:underline font-semibold">
                    View Profile
                  </a>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-[#5F5F5F]">
                  {cp.stats.map(s => (
                    <span key={s.label}>{s.label}: <strong className="text-[#111111]">{s.value}</strong></span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
    </div>
  );
};
