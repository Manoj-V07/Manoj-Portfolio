import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { projectsData } from '@/data/projectsData';
import { CaseStudyView } from '@/components/CaseStudyView';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projectsData.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = projectsData.find(p => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Case Study | Manoj V Portfolio`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.shortDescription,
    },
  };
}

export default function ProjectCaseStudyPage({ params }: PageProps) {
  const project = projectsData.find(p => p.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#05070A] text-[#F8FAFC]">
      <Navbar />
      <Suspense fallback={null}>
        <CaseStudyView project={project!} />
      </Suspense>
      <Footer />
    </main>
  );
}
