import { PersonalInfo, EducationEntry, SkillCategory, Internship, Achievement, CodingProfile, Certification } from '@/types/portfolio';

export const personalInfo: PersonalInfo = {
  name: 'Manoj V',
  role: 'Full-Stack Developer & Problem Solver',
  secondaryRole: 'Computer Science and Engineering Student',
  tagline: 'I build practical, scalable, and user-focused digital products by combining full-stack engineering, problem-solving, and emerging technologies.',
  bio: 'Computer Science and Engineering student exploring modern web development, artificial intelligence, cloud deployment, and real-world software systems.',
  location: 'Tamil Nadu, India',
  college: 'Sri Eshwar College of Engineering',
  degree: 'B.Tech Computer Science and Engineering',
  graduationPeriod: '2024–2028',
  cgpa: '8.44 through fourth semester',
  email: 'manojmanojvv123@gmail.com',
  phone: '+91 89251 49206',
  linkedin: 'https://www.linkedin.com/in/manoj-v-646218333',
  github: 'https://github.com/Manoj-V07',
  leetcode: 'https://leetcode.com/u/manojv07/',
  skillrack: 'https://www.skillrack.com/faces/resume.xhtml?id=514982&key=fe6f50a41ea205101e816b4730ec590bba106891',
  existingPortfolioRef: 'https://future-fs-01-rosy-three.vercel.app/',
  availability: 'Open to internships, hackathons, and collaborative projects',
  interests: [
    'Web Applications',
    'AI-Enabled Products',
    'Cloud Systems',
    'Hackathons',
    'Data Structures & Algorithms',
    'System Architecture',
  ],
};

export const educationEntries: EducationEntry[] = [
  {
    id: 'edu-1',
    institution: 'Sri Eshwar College of Engineering',
    degree: 'B.Tech Computer Science and Engineering',
    period: '2024–2028',
    score: 'CGPA: 8.44 through fourth semester',
    details: 'Focusing on Data Structures & Algorithms, Full-Stack MERN Development, Object-Oriented Programming, and Cloud Systems.',
  },
  {
    id: 'edu-2',
    institution: 'Sri Lathangi Matriculation Higher Secondary School',
    degree: 'Higher Secondary Education (12th Grade)',
    period: '2023–2024',
    score: 'Score: 93.5%',
    details: 'Strong foundation in Mathematics, Physics, and Computer Science.',
  },
  {
    id: 'edu-3',
    institution: 'Sri Lathangi Matriculation Higher Secondary School',
    degree: 'Secondary School Education (10th Grade)',
    period: '2021–2022',
    score: 'Score: 95%',
    details: 'Academic excellence with high distinction in core sciences and mathematics.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    description: 'Core programming languages for application development and DSA',
    skills: [
      { name: 'C', level: 'Applied in projects' },
      { name: 'C++', level: 'Applied in projects' },
      { name: 'JavaScript', level: 'Applied in projects' },
      { name: 'Java', level: 'Comfortable' },
      { name: 'HTML', level: 'Applied in projects' },
      { name: 'CSS', level: 'Applied in projects' },
    ],
  },
  {
    title: 'Frontend',
    description: 'User interface construction and modern responsive layout engineering',
    skills: [
      { name: 'React.js', level: 'Applied in projects' },
      { name: 'Tailwind CSS', level: 'Applied in projects' },
    ],
  },
  {
    title: 'Backend',
    description: 'Server architectures, RESTful endpoints, and API design',
    skills: [
      { name: 'Node.js', level: 'Applied in projects' },
      { name: 'Express.js', level: 'Applied in projects' },
      { name: 'REST APIs', level: 'Applied in projects' },
    ],
  },
  {
    title: 'Databases',
    description: 'Data storage, schema management, and relational/non-relational queries',
    skills: [
      { name: 'MongoDB', level: 'Applied in projects' },
      { name: 'SQL', level: 'Comfortable' },
      { name: 'PostgreSQL', level: 'Exploring' },
    ],
  },
  {
    title: 'Tools & Cloud',
    description: 'Version control, API testing platforms, and cloud infrastructure hosting',
    skills: [
      { name: 'Git', level: 'Applied in projects' },
      { name: 'GitHub', level: 'Applied in projects' },
      { name: 'Postman', level: 'Applied in projects' },
      { name: 'Vercel', level: 'Applied in projects' },
      { name: 'AWS EC2 & S3', level: 'Applied in projects' },
    ],
  },
  {
    title: 'Core Concepts',
    description: 'Fundamental computer science concepts and software engineering principles',
    skills: [
      { name: 'Object-Oriented Programming', level: 'Comfortable' },
    ],
  },
];

export const internshipExperience: Internship = {
  organization: 'Better Tomorrow',
  year: '2025',
  role: 'Full-Stack MERN Development Intern',
  description: 'Designed, developed, and deployed full-stack MERN applications using AWS services. Built RESTful APIs, implemented authentication mechanisms, optimized database interactions, created responsive React interfaces, and supported cloud-based deployment.',
  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React.js',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'REST APIs',
    'MongoDB',
    'AWS EC2',
    'AWS S3',
  ],
  liveUrl: 'https://skill-hive-9jos.vercel.app/login',
  certificateNote: 'Full-Stack MERN Development Internship at Better Tomorrow (2025)',
};

export const achievementsList: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Best Implementation Award',
    organization: 'Vel Idea-Forge 2K26',
    projectLinked: 'URBAN-PRISM',
    year: '2026',
    rank: '1st Place in Technical Implementation',
    description: 'Awarded top recognition for full-stack engineering excellence, IoT/geospatial integration, and role-based municipal asset routing in URBAN-PRISM.',
    featured: true,
  },
  {
    id: 'ach-2',
    title: 'Ranked 15th Nationwide among 5,000+ Teams',
    organization: 'India Innovates 2026',
    projectLinked: 'URBAN-PRISM',
    year: '2026',
    rank: 'Top 15 out of 5,000+ Teams',
    description: 'Selected in the national top 15 finalists for scalable smart city infrastructure, automated data pipelines, and citizen grievance dispatch systems.',
    featured: true,
  },
  {
    id: 'ach-3',
    title: 'First Prize',
    organization: 'AIML Hackathon',
    projectLinked: 'Safe-Track',
    year: '2025',
    rank: '1st Place',
    description: 'Won 1st prize for building an urban risk prediction model using LightGBM and spatial feature engineering focused on women safety.',
    featured: true,
  },
  {
    id: 'ach-4',
    title: 'Second Prize',
    organization: 'Design Thinking Hackathon',
    projectLinked: 'General Engineering',
    year: '2025',
    rank: '2nd Place',
    description: 'Recognized for structured user empathy mapping, rapid prototyping, and system flow design under timed hackathon constraints.',
    featured: false,
  },
  {
    id: 'ach-5',
    title: 'Finalist',
    organization: 'GDG Hackathon organized by iamneo',
    projectLinked: 'Web Solutions',
    year: '2025',
    rank: 'Finalist',
    description: 'Reached national final rounds by presenting real-time web application architectures and clean REST API integrations.',
    featured: false,
  },
];

export const codingProfiles: CodingProfile[] = [
  {
    platform: 'LeetCode',
    username: 'manojv07',
    profileUrl: 'https://leetcode.com/u/manojv07/',
    stats: [
      { label: 'Max Rating', value: 1426 },
      { label: 'Global Rank', value: '1,183,148' },
      { label: 'Problems Solved', value: 173 },
    ],
  },
  {
    platform: 'SkillRack',
    username: 'Manoj V (514982)',
    profileUrl: 'https://www.skillrack.com/faces/resume.xhtml?id=514982&key=fe6f50a41ea205101e816b4730ec590bba106891',
    stats: [
      { label: 'Global Rank', value: '15,197' },
      { label: 'Problems Solved', value: '1,213' },
      { label: 'Bronze Badges', value: 384 },
    ],
  },
];

export const certificationsList: Certification[] = [
  {
    id: 'cert-1',
    title: 'Java Basics',
    provider: 'Oracle',
    year: '2025',
    category: 'Java',
    description: 'Fundamental Java programming syntax, class structures, object instantiation, memory management, and control flow.',
    verifyUrl: 'https://education.oracle.com',
  },
  {
    id: 'cert-2',
    title: 'Java on Azure',
    provider: 'Microsoft',
    year: '2025',
    category: 'Azure',
    description: 'Deploying, scaling, and managing enterprise cloud-native Java applications and microservices on Microsoft Azure.',
    verifyUrl: 'https://learn.microsoft.com',
  },
  {
    id: 'cert-3',
    title: 'OOPS Concept',
    provider: 'Simplilearn',
    year: '2025',
    category: 'OOP',
    description: 'Core Object-Oriented Programming concepts including Encapsulation, Polymorphism, Inheritance, and Abstraction.',
    verifyUrl: 'https://www.simplilearn.com',
  },
  {
    id: 'cert-4',
    title: 'DSA using C/C++',
    provider: 'Udemy',
    year: '2025',
    category: 'DSA',
    description: 'In-depth Data Structures & Algorithms training covering trees, graphs, dynamic programming, and time complexity.',
    verifyUrl: 'https://www.udemy.com',
  },
  {
    id: 'cert-5',
    title: 'Java Badge',
    provider: 'Oracle',
    year: '2024',
    category: 'Java',
    description: 'Official skill verification badge for core Java application development and object-oriented logic.',
    verifyUrl: 'https://education.oracle.com',
  },
];
