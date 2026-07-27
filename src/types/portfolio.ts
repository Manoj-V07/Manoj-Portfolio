export type Mode = 'cinematic' | 'recruiter';

export interface PersonalInfo {
  name: string;
  role: string;
  secondaryRole: string;
  tagline: string;
  bio: string;
  location: string;
  college: string;
  degree: string;
  graduationPeriod: string;
  cgpa: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  leetcode: string;
  skillrack: string;
  existingPortfolioRef: string;
  availability: string;
  interests: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  period: string;
  location?: string;
  score: string;
  details?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: 'Applied in projects' | 'Comfortable' | 'Currently strengthening' | 'Exploring';
    iconName?: string;
  }[];
}

export interface Internship {
  organization: string;
  year: string;
  role: string;
  description: string;
  skills: string[];
  liveUrl?: string;
  certificateNote?: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  type: 'frontend' | 'backend' | 'database' | 'hardware' | 'ai' | 'cloud' | 'external';
  description: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  githubUrl: string;
  liveDemoUrl?: string;
  shortDescription: string;
  problemStatement: string;
  targetUsers: string[];
  proposedSolution: string;
  importantFeatures: string[];
  technologies: string[];
  architectureNodes: ArchitectureNode[];
  manojContribution: string[];
  developmentChallenges: {
    challenge: string;
    solution: string;
  }[];
  technicalDecisions: {
    decision: string;
    rationale: string;
  }[];
  outcomes: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
  achievementsLinked?: string[];
  hardwareSpecs?: string[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  projectLinked: string;
  year: string;
  rank: string;
  description: string;
  featured: boolean;
}

export interface CodingProfile {
  platform: string;
  username: string;
  profileUrl: string;
  stats: {
    label: string;
    value: string | number;
  }[];
}

export interface Certification {
  id: string;
  title: string;
  provider: string;
  year: string;
  category: 'Java' | 'Azure' | 'OOP' | 'DSA' | 'All';
  description: string;
  verifyUrl: string;
}
