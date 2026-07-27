'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ProjectCaseStudy } from '@/types/portfolio';
import { achievementsList } from '@/data/portfolioData';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiTailwindcss,
  SiPython, SiDocker, SiJavascript, SiJsonwebtokens,
  SiLeaflet, SiScikitlearn,
} from 'react-icons/si';
import { Cloud, Cpu, Database, Zap, Map, BrainCircuit } from 'lucide-react';

const PROJECT_IMAGES: Record<string, string> = {
  skillhive: '/images/proj_skillhive.jpeg',
  lunex: '/images/proj_lunex.jpeg',
  'urban-prism': '/images/proj_urban.jpeg',
  'safe-track': '/images/proj_safe.jpeg',
};

const TECH_ICONS: Record<string, React.ElementType> = {
  'React.js': SiReact,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'MongoDB': SiMongodb,
  'Tailwind CSS': SiTailwindcss,
  'Python': SiPython,
  'Docker': SiDocker,
  'JavaScript': SiJavascript,
  'JWT Authentication': SiJsonwebtokens,
  'AWS EC2': Cloud,
  'AWS S3': Cloud,
  'OpenStreetMap API': SiLeaflet,
  'Scikit-Learn': SiScikitlearn,
  'LightGBM': BrainCircuit,
  'C++': Cpu,
  'ESP32 Microcontroller': Zap,
  'RC522 RFID Reader': Zap,
  'Relay Module': Zap,
  'Buzzer & LCD Display': Zap,
  'Node-Cron': Cloud,
  'REST APIs': Cloud,
  'Groq API': BrainCircuit,
  'Gemini API': BrainCircuit,
  'Containerized Deployment': SiDocker,
  'SQL': Database,
  'PostgreSQL': Database,
  'Pandas & NumPy': Database,
  'Data Preprocessing': Database,
  'Feature Engineering': BrainCircuit,
  'Model Training': BrainCircuit,
  'Geospatial Analysis': Map,
};

const TECH_COLORS: Record<string, string> = {
  'React.js': '#61DAFB',
  'Node.js': '#339933',
  'Express.js': '#E5E7EB',
  'MongoDB': '#47A248',
  'Tailwind CSS': '#38BDF8',
  'Python': '#3776AB',
  'Docker': '#2496ED',
  'JavaScript': '#F7DF1E',
  'JWT Authentication': '#FB923C',
  'AWS EC2': '#FF9900',
  'AWS S3': '#FF9900',

  'OpenStreetMap API': '#7EBC6F',
  'Scikit-Learn': '#F7931E',
  'LightGBM': '#A78BFA',
  'C++': '#00599C',
  'ESP32 Microcontroller': '#E7352C',
  'Groq API': '#A78BFA',
  'Gemini API': '#4285F4',
  'Containerized Deployment': '#2496ED',
};

// Point-wise details per project: { heading, body }
const PROJECT_DETAILS: Record<string, { heading: string; body: string }[]> = {
  skillhive: [
    {
      heading: 'The Problem',
      body: 'Students and professionals lacked a structured, accessible platform to discover and track skill-building courses with secure access and reliable cloud delivery.',
    },
    {
      heading: 'Who It Serves',
      body: 'Students seeking structured online skill development, professionals upskilling through curated content, and platform administrators managing users and courses.',
    },
    {
      heading: 'What Was Built',
      body: 'A full-stack MERN application providing course browsing, user authentication, progress tracking, and cloud-hosted media delivery — built end-to-end during a professional internship at Better Tomorrow.',
    },
    {
      heading: 'Authentication & Security',
      body: 'JWT-based authentication with role claims and middleware-level route protection ensures secure, scoped access for students and administrators across all API endpoints.',
    },
    {
      heading: 'Core Features',
      body: 'RESTful API design with Node.js and Express.js, responsive React.js frontend with Tailwind CSS, MongoDB for users, courses, and progress data, and AWS S3 for media asset storage.',
    },
    {
      heading: 'Cloud Deployment',
      body: 'The application is deployed on AWS EC2 for production server hosting, with AWS S3 handling all media and file storage — providing scalable, reliable cloud infrastructure.',
    },
    {
      heading: 'Industry Experience',
      body: 'Built under real industry conditions at Better Tomorrow, covering the full software development lifecycle from API design and database schema to cloud deployment and testing.',
    },
  ],
  lunex: [
    {
      heading: 'The Problem',
      body: 'Hostel students faced long queues, machine unavailability, unmonitored usage, and laundry theft due to the absence of real-time slot scheduling and physical machine verification.',
    },
    {
      heading: 'Who It Serves',
      body: 'Hostel resident students booking and tracking laundry slots, hostel administrators controlling machines and viewing usage analytics, and maintenance personnel resolving issue tickets.',
    },
    {
      heading: 'The Solution',
      body: 'A combined MERN full-stack application and ESP32 microcontroller RFID physical verification system. Students schedule slots online, then tap their RFID student ID card at the machine to authenticate and start the session.',
    },
    {
      heading: 'IoT Hardware Integration',
      body: 'An ESP32 microcontroller running C++ firmware communicates over Wi-Fi with the REST API. An RC522 RFID reader verifies the student\'s card, and a relay module physically controls machine power — preventing unauthorized use.',
    },
    {
      heading: 'Real-Time Session Management',
      body: 'Node-cron background jobs automatically detect session completions, release machine slots, and dispatch instant web push and SMS/email notifications to students when their laundry cycle ends.',
    },
    {
      heading: 'Role-Based Access Control',
      body: 'JWT authentication with granular role claims enforces strict separation between student slot requests, technician maintenance modes, and administrator machine overrides and lockouts.',
    },
    {
      heading: 'Concurrency & Reliability',
      body: 'MongoDB atomic updates and conditional transaction locking prevent duplicate bookings when multiple students select the same slot simultaneously. Hardware-level retry logic handles Wi-Fi latency at the ESP32 node.',
    },
  ],
  'urban-prism': [
    {
      heading: 'The Problem',
      body: 'Municipal corporations suffered from fragmented grievance tracking, delayed field worker dispatch, manual asset maintenance schedules, and no spatial analytics for city infrastructure decisions.',
    },
    {
      heading: 'Who It Serves',
      body: 'City citizens reporting grievances with location data, municipal field workers receiving and executing task assignments, and city officials monitoring real-time infrastructure health on geospatial dashboards.',
    },
    {
      heading: 'The Solution',
      body: 'URBAN-PRISM unifies municipal operations into a single geospatial platform. Citizens submit complaints with coordinates; AI models categorize and prioritize issues; field workers receive automated assignments; administrators monitor city health on interactive OpenStreetMap dashboards.',
    },
    {
      heading: 'AI-Assisted Issue Classification',
      body: 'Groq API and Gemini API pipelines extract severity, location tags, and category classification from incoming citizen complaint text. An in-memory queue with exponential retry backoff handles API rate limits gracefully.',
    },
    {
      heading: 'Geospatial Intelligence',
      body: 'MongoDB 2DSphere spatial indexing enables native $near and $geoWithin queries to automatically locate the nearest available field technician to any reported grievance — delivering sub-second spatial search responses.',
    },
    {
      heading: 'Scalable Deployment',
      body: 'Docker containerization provides a reproducible local development environment and deployment isolation, enabling the platform to scale for real municipal infrastructure without environment-specific configuration issues.',
    },
    {
      heading: 'Map-Driven Operations',
      body: 'Dynamic tile bounding-box spatial queries and vector marker clustering on the OpenStreetMap frontend prevent UI frame drops when rendering thousands of asset nodes simultaneously on the interactive city map.',
    },
  ],
  'safe-track': [
    {
      heading: 'The Problem',
      body: 'Pedestrians and urban navigators lacked objective, data-driven safety risk assessments when planning travel routes during late hours or through unfamiliar districts.',
    },
    {
      heading: 'Who It Serves',
      body: 'Urban commuters and women navigators assessing route safety risk, and city planning and safety organizations identifying high-risk hotspots for infrastructure intervention.',
    },
    {
      heading: 'The Solution',
      body: 'Safe-Track aggregates historical crime records, temporal risk metrics, lighting and infrastructure density, and geospatial features to train a gradient-boosted model that forecasts risk levels — Low, Medium, or High — for any location coordinate and time window.',
    },
    {
      heading: 'Machine Learning Engine',
      body: 'A LightGBM gradient-boosted classifier was chosen over Random Forest and neural networks for its superior training speed, memory efficiency, and higher accuracy on tabular geospatial and temporal feature matrices.',
    },
    {
      heading: 'Feature Engineering',
      body: 'Geospatial proximity features — distance to police stations, commercial density, lighting indicators — were engineered using OpenStreetMap data. Temporal features (hour of day, day of week, seasonal variation) were extracted and weighted for late-night women safety scenarios.',
    },
    {
      heading: 'Handling Data Imbalance',
      body: 'Severe class imbalance, where high-risk events were far rarer than low-risk timestamps, was addressed using class-weight balancing and SMOTE synthetic minority oversampling during model training.',
    },
    {
      heading: 'Practical Output',
      body: 'Visual heatmap rendering scripts present safety risk scores on interactive maps, making model predictions immediately understandable to non-technical users and actionable for route planning decisions.',
    },
  ],
};

// User benefits per project
const PROJECT_BENEFITS: Record<string, string[]> = {
  skillhive: [
    'Students access structured, cloud-delivered courses with secure login and tracked progress from any device.',
    'Administrators manage users and content through a clean dashboard without manual database operations.',
    'Reliable AWS infrastructure ensures course media loads consistently without downtime or slow delivery.',
    'JWT role-based access prevents unauthorized content access and protects user data across all endpoints.',
  ],
  lunex: [
    'Students eliminate queue waiting by booking laundry slots in advance and receiving cycle-complete notifications.',
    'RFID card tap verification prevents unauthorized machine use and eliminates laundry theft entirely.',
    'Administrators gain real-time visibility into machine status, usage patterns, and maintenance needs.',
    'Automated slot clearing and cron-based session management remove the need for manual machine monitoring.',
  ],
  'urban-prism': [
    'Citizens submit grievances with precise location data and track resolution status in real time.',
    'Field workers receive automated, proximity-based task assignments — eliminating manual dispatch delays.',
    'City officials monitor infrastructure health, asset status, and grievance resolution rates on live geospatial dashboards.',
    'AI-assisted categorization reduces manual triage time and ensures urgent issues are prioritized automatically.',
  ],
  'safe-track': [
    'Commuters receive objective, data-driven safety risk scores for any urban location before travelling.',
    'Women navigators can assess late-night route safety using model features specifically weighted for their risk context.',
    'City planners identify high-risk hotspots from aggregated prediction data to prioritize infrastructure improvements.',
    'Visual heatmap output makes complex ML predictions immediately readable without technical knowledge.',
  ],
};

const SLUG_ACHIEVEMENT_IDS: Record<string, string[]> = {
  'urban-prism': ['ach-1', 'ach-2'],
  'safe-track': ['ach-3'],
};

export const CaseStudyView: React.FC<{ project: ProjectCaseStudy }> = ({ project }) => {
  const searchParams = useSearchParams();
  const fromIndex = searchParams.get('from');
  const backHref = fromIndex ? `/#projects?active=${fromIndex}` : '/#projects';

  const imgSrc = PROJECT_IMAGES[project.slug];
  const linkedAchievementIds = SLUG_ACHIEVEMENT_IDS[project.slug] ?? [];
  const linkedAchievements = achievementsList.filter(a => linkedAchievementIds.includes(a.id));
  const details = PROJECT_DETAILS[project.slug] ?? [];
  const benefits = PROJECT_BENEFITS[project.slug] ?? [];

  return (
    <article className="min-h-screen bg-[#FAFAF7] text-[#111111] pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-[#5F5F5F] mb-12">
          <Link href="/" className="hover:text-[#111111] transition-colors flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </Link>
          <span>/</span>
          <Link href="/#projects" className="hover:text-[#111111] transition-colors">Projects</Link>
          <span>/</span>
          <span className="text-[#111111]">{project.title.split('—')[0].trim()}</span>
        </nav>

        {/* 1. Title & purpose statement */}
        <header className="mb-12">
          {project.slug === 'skillhive' && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-white text-[11px] font-mono font-semibold mb-4">
              Internship Experience
            </div>
          )}
          <p className="text-xs font-mono text-[#5F5F5F] uppercase tracking-widest mb-3">{project.date}</p>
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-[#111111] leading-tight mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-xl text-[#5F5F5F] leading-relaxed max-w-3xl">
            {project.proposedSolution}
          </p>
        </header>

        {/* 2. Large project image */}
        <section className="mb-16">
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#D9D9D2]">
            {imgSrc ? (
              <Image
                src={imgSrc}
                alt={`${project.title} — project preview`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            ) : (
              <div className="w-full h-full bg-[#F3F3EE] flex items-center justify-center">
                <span className="font-heading font-black text-6xl text-[#D9D9D2]">
                  {project.title.charAt(0)}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
          </div>
        </section>

        {/* 3. Six-to-seven point-wise details */}
        {details.length > 0 && (
          <section className="mb-16">
            <div className="space-y-8">
              {details.map((point, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex-shrink-0 mt-1">
                    <span className="font-mono text-[11px] text-[#5F5F5F] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-base font-heading font-bold text-[#111111] mb-1.5">
                      {point.heading}
                    </h2>
                    <p className="text-sm sm:text-base text-[#5F5F5F] leading-[1.8]">
                      {point.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="w-full h-px bg-[#D9D9D2] mb-16" />

        {/* 4. Direct benefits for end users */}
        {benefits.length > 0 && (
          <section className="mb-16">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#5F5F5F] mb-8">
              Direct Benefits
            </h2>
            <div className="space-y-5">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#FFD400] mt-2.5" />
                  <p className="text-sm sm:text-base text-[#5F5F5F] leading-[1.8]">{benefit}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="w-full h-px bg-[#D9D9D2] mb-16" />

        {/* 5. Technology stack */}
        <section className="mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#5F5F5F] mb-6">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map(tech => {
              const Icon = TECH_ICONS[tech];
              const color = TECH_COLORS[tech] ?? '#5F5F5F';
              return (
                <div
                  key={tech}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#D9D9D2]"
                >
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                      style={{ color }}
                    />
                  )}
                  <span className="text-xs font-mono text-[#111111]">{tech}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Achievements — only when verified, no heading/placeholder otherwise */}
        {linkedAchievements.length > 0 && (
          <>
            <div className="w-full h-px bg-[#D9D9D2] mb-16" />
            <section className="mb-16">
              <div className="space-y-0">
                {linkedAchievements.map((ach, i) => (
                  <div key={ach.id}>
                    <div className="py-7">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-base sm:text-lg font-heading font-bold text-[#111111]">{ach.title}</h3>
                        <span className="text-xs font-mono text-[#111111] bg-[#FFD400]/20 border border-[#FFD400]/40 px-2 py-0.5 rounded-full shrink-0 mt-0.5">{ach.rank}</span>
                      </div>
                      <p className="text-xs font-mono text-[#5F5F5F] mb-3">
                        {ach.organization} · {ach.year}
                      </p>
                      <p className="text-sm sm:text-base text-[#5F5F5F] leading-[1.8]">{ach.description}</p>
                    </div>
                    {i < linkedAchievements.length - 1 && (
                      <div className="w-full h-px bg-[#D9D9D2]" />
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <div className="w-full h-px bg-[#D9D9D2] mb-12" />

        {/* 7. Actions: GitHub → Live Demo → Back to Projects */}
        <footer className="flex flex-wrap items-center gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D9D9D2] bg-white text-[#111111] hover:border-[#111111] text-sm font-semibold transition-all"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          )}
          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFD400] text-[#111111] hover:bg-[#EFC400] text-sm font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          ) : (
            <button
              disabled
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] text-[#D9D9D2] text-sm font-semibold cursor-not-allowed"
            >
              <ExternalLink className="w-4 h-4" /> Demo Unavailable
            </button>
          )}
          <Link
            href={backHref}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D9D9D2] bg-white text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] text-sm font-semibold transition-all ml-auto"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Link>
        </footer>

      </div>
    </article>
  );
};
