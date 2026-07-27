import { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ResumeView } from '@/components/ResumeView';
import { personalInfo } from '@/data/portfolioData';

export const metadata: Metadata = {
  title: `Résumé — ${personalInfo.name} | ${personalInfo.role}`,
  description: `Official résumé of ${personalInfo.name}, ${personalInfo.role} and CSE student at ${personalInfo.college}.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#05070A] text-[#F8FAFC]">
      <div className="no-print">
        <Navbar />
      </div>
      <ResumeView />
      <div className="no-print">
        <Footer />
      </div>
    </main>
  );
}
