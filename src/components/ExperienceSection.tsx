'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { internshipExperience } from '@/data/portfolioData';
import { Briefcase, ExternalLink, Calendar, Server, ShieldCheck, Cloud } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="journey" className="relative py-24 bg-[#0B0F17] overflow-hidden border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/50 border border-blue-500/30 text-xs font-mono text-blue-400 uppercase tracking-widest">
            Work Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white flex items-center justify-center gap-3">
            <Briefcase className="w-8 h-8 text-blue-400" /> Professional Journey
          </h2>
          <p className="text-sm font-mono text-slate-400">
            Industry exposure and real-world full-stack development
          </p>
        </div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-10 rounded-3xl glass-panel border border-blue-500/30 shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle top ambient accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-blue-600/20 text-blue-300 font-mono text-xs font-semibold border border-blue-500/40">
                  Internship Experience
                </span>
                <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  {internshipExperience.year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white group-hover:text-blue-400 transition-colors">
                {internshipExperience.role}
              </h3>
              <p className="text-base font-semibold text-cyan-300 mt-1">
                {internshipExperience.organization}
              </p>
            </div>

            {internshipExperience.liveUrl && (
              <a
                href={internshipExperience.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold text-xs shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 transition-all self-start lg:self-center shrink-0"
              >
                <ExternalLink className="w-4 h-4" />
                View SkillHive Live Application
              </a>
            )}
          </div>

          <div className="pt-6 space-y-6">
            <p className="text-base text-slate-300 leading-relaxed font-normal">
              "{internshipExperience.description}"
            </p>

            {/* Key Deliverables Bullet Points */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-blue-400 font-heading font-bold text-sm">
                  <Server className="w-4 h-4" /> REST APIs &amp; Backend
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Constructed structured RESTful endpoints using Node.js &amp; Express.js connected to MongoDB.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-violet-400 font-heading font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" /> Authentication &amp; State
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Implemented secure JWT authentication workflows and responsive React.js frontend views.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm">
                  <Cloud className="w-4 h-4" /> Cloud Deployment
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Supported AWS EC2 server configuration and AWS S3 media asset storage integrations.
                </p>
              </div>
            </div>

            {/* Skills Acquired Tags */}
            <div>
              <span className="text-xs font-mono text-slate-400 block mb-3 uppercase tracking-wider">
                Technologies &amp; Tools Used:
              </span>
              <div className="flex flex-wrap gap-2">
                {internshipExperience.skills.map(sk => (
                  <span
                    key={sk}
                    className="px-3 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-slate-300 hover:border-blue-500/40 transition-colors"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
