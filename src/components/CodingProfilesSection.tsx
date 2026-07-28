'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { codingProfiles } from '@/data/portfolioData';
import { Code, ExternalLink, Terminal, CheckCircle2 } from 'lucide-react';

export const CodingProfilesSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#F3F3EE] relative overflow-hidden border-t border-[#D9D9D2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">

        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D9D9D2] text-xs font-mono text-[#5F5F5F] uppercase tracking-widest">
            Problem-Solving Metrics
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#111111] flex items-center justify-center gap-3">
            <Terminal className="w-8 h-8 text-[#111111]" /> Logic Engine
          </h2>
          <p className="text-sm font-mono text-[#5F5F5F]">
            Algorithmic problem-solving metrics across competitive coding platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {codingProfiles.map((profile, idx) => (
            <motion.div
              key={profile.platform}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-8 rounded-3xl bg-white border border-[#D9D9D2] space-y-6 shadow-sm hover:shadow-md hover:border-[#FFD400] transition-all group"
            >
              <div className="flex items-center justify-between border-b border-[#D9D9D2] pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#F3F3EE] border border-[#D9D9D2] text-[#111111]">
                    <Code className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-[#111111] group-hover:text-[#111111] transition-colors">
                      {profile.platform}
                    </h3>
                    <span className="text-xs font-mono text-[#5F5F5F]">@{profile.username}</span>
                  </div>
                </div>
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-105 transition-all"
                  aria-label={`View ${profile.platform} Profile`}
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                {profile.stats.map((stat, sIdx) => (
                  <div
                    key={stat.label}
                    className={`p-4 rounded-2xl bg-[#F3F3EE] border border-[#D9D9D2] space-y-1 flex flex-col justify-center ${
                      sIdx === 2
                        ? 'col-span-2 sm:col-span-1 max-w-[calc(50%-8px)] sm:max-w-none mx-auto w-full'
                        : ''
                    }`}
                  >
                    <span className="text-base min-[340px]:text-lg min-[400px]:text-xl sm:text-2xl font-heading font-extrabold text-[#111111] block whitespace-nowrap overflow-visible">
                      {stat.value}
                    </span>
                    <span className="text-[11px] font-mono text-[#5F5F5F] block">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#5F5F5F]">
                <span className="flex items-center gap-1.5 text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Profile
                </span>
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-[#111111] flex items-center gap-1 font-semibold"
                >
                  Open Official Profile <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs font-mono text-[#5F5F5F]">
            * Note: Values reflect official résumé snapshot data and are maintained in centralized portfolio-data files.
          </p>
        </div>
      </div>
    </section>
  );
};
