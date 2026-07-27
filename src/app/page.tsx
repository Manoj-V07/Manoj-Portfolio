'use client';

import React from 'react';
import { useMode } from '@/context/ModeContext';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { EducationSection } from '@/components/EducationSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { CodingProfilesSection } from '@/components/CodingProfilesSection';
import { CertificationsSection } from '@/components/CertificationsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { RecruiterView } from '@/components/RecruiterView';
import { AchievementsSection } from '@/components/AchievementsSection';

export default function Home() {
  const { mode } = useMode();

  return (
    <main className="min-h-screen bg-[#FAFAF7] text-[#111111] relative">
      {/* Global Navbar */}
      <Navbar />

      {/* Conditional Rendering based on Mode */}
      {mode === 'recruiter' ? (
        <RecruiterView />
      ) : (
        <>
          {/* Act One — The Beginning */}
          <HeroSection />
          <EducationSection />

          {/* Act Two — The Builder */}
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <CodingProfilesSection />
          <CertificationsSection />

          {/* Act Three — The Future */}
          <ContactSection />
        </>
      )}

      {/* End Credits Footer */}
      <Footer />
    </main>
  );
}
