import type { Metadata } from 'next';
import './globals.css';
import { ModeProvider } from '@/context/ModeContext';
import { personalInfo } from '@/data/portfolioData';

export const metadata: Metadata = {
  metadataBase: new URL('https://manojv.dev'),
  title: `${personalInfo.name} | ${personalInfo.role} — Portfolio`,
  description: personalInfo.tagline,
  keywords: [
    'Manoj V',
    'Full-Stack Developer',
    'MERN Stack',
    'Next.js Portfolio',
    'Computer Science Student',
    'Sri Eshwar College of Engineering',
    'Problem Solver',
    'React.js',
    'Node.js',
    'URBAN-PRISM',
    'Lunex',
    'Safe-Track',
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.github }],
  creator: personalInfo.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://manojv.dev',
    title: `${personalInfo.name} — Beyond the Screen Portfolio`,
    description: personalInfo.tagline,
    siteName: `${personalInfo.name} Portfolio`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${personalInfo.name} - ${personalInfo.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${personalInfo.name} — ${personalInfo.role}`,
    description: personalInfo.tagline,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdPerson = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.name,
    jobTitle: personalInfo.role,
    alumniOf: personalInfo.college,
    description: personalInfo.tagline,
    email: personalInfo.email,
    telephone: personalInfo.phone,
    url: 'https://manojv.dev',
    sameAs: [
      personalInfo.github,
      personalInfo.linkedin,
      personalInfo.leetcode,
      personalInfo.skillrack,
    ],
    knowsAbout: [
      'Full-Stack Web Development',
      'Data Structures & Algorithms',
      'React.js',
      'Node.js',
      'MongoDB',
      'C++',
      'IoT Systems',
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
      </head>
      <body className="bg-[#05070A] text-[#F8FAFC] min-h-screen antialiased selection:bg-blue-600/40 selection:text-white">
        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  );
}
