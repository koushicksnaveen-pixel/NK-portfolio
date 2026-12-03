/**
 * Centralized portfolio data for S. Naveen Koushick.
 * All profile info, education, NPTEL certification details, and GitHub links
 * reflect the uploaded resume and certificate.
 */

export interface SkillItem {
  id: string;
  name: string;
  group: 'languages' | 'systems';
  category: string;
  levelLabel: string;
  proficiency: number;
  snippetFile: string;
  codeSnippet: string;
  summary: string;
  highlights: string[];
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  repoName: string;
  category: 'python-ai' | 'systems';
  language: string;
  description: string;
  techTag: string;
  highlights: string[];
  githubUrl: string;
}

export const PROFILE = {
  name: 'S. Naveen Koushick',
  shortName: 'Naveen Koushick',
  initials: 'NK',
  title: 'B.E. Computer Science & Engineering Student | AI/ML Enthusiast',
  location: 'Thoothukudi, Tamil Nadu',
  email: 'Koushicksnaveen@gmail.com',
  emailHref: 'mailto:koushicksnaveen@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/naveen-koushick-s-708b90382',
  githubUrl: 'https://github.com/koushicksnaveen-pixel',
  photoPath: '/images/profile-photo.png',
  resumePdfPath: '/assets/aistudio/S_Naveen_Koushick_Resume_d5a1ea76.pdf',
  certificateImagePath: '/images/nptel-certificate.png',
  certificatePdfPath: '/assets/aistudio/Nptelcertificate1_c07d975d.pdf',
  tagline:
    'Building practical software foundations across Python, C, C++, and Cloud Computing with a dedicated path toward Artificial Intelligence and Machine Learning.',
  aboutSummary:
    'I am a 4th-semester Computer Science and Engineering student at P.S.R. Engineering College, Sivakasi. With working knowledge of Python, C, and C++ alongside an IIT Kharagpur NPTEL Elite certification in Cloud Computing, I am actively seeking an internship or hands-on training opportunity to apply core fundamentals to real-world engineering problems.',
};

export const TYPING_ROLES: string[] = [
  'Python Developer',
  'AI/ML Learner',
  'Cloud Computing Enthusiast',
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    group: 'languages',
    category: 'Primary Language',
    levelLabel: 'Working Knowledge',
    proficiency: 85,
    snippetFile: 'pipeline.py',
    codeSnippet: 'def solve_pipeline(data):\n  return [transform(x) for x in data]',
    summary:
      'Applied to structured scripting, algorithmic problem-solving, and foundational exploration in Artificial Intelligence and Machine Learning.',
    highlights: ['Clean modular scripting', 'Data structures & logic', 'AI/ML learning workflows'],
  },
  {
    id: 'c',
    name: 'C',
    group: 'languages',
    category: 'Procedural Core',
    levelLabel: 'Core Foundation',
    proficiency: 80,
    snippetFile: 'memory.c',
    codeSnippet: 'void swap(int *a, int *b) {\n  int tmp = *a; *a = *b; *b = tmp;\n}',
    summary:
      'Grounded in memory concepts, pointers, control flow, and clean procedural design developed through engineering coursework.',
    highlights: ['Pointers & memory discipline', 'Structured routines', 'Algorithmic clarity'],
  },
  {
    id: 'cpp',
    name: 'C++',
    group: 'languages',
    category: 'Object-Oriented Systems',
    levelLabel: 'Working Knowledge',
    proficiency: 78,
    snippetFile: 'engine.cpp',
    codeSnippet: 'class Engine {\n  public: void run() const;\n};',
    summary:
      'Used for object-oriented architecture, class design, and standard library data handling with maintainable patterns.',
    highlights: ['Classes & encapsulation', 'Standard library usage', 'Problem decomposition'],
  },
  {
    id: 'cloud',
    name: 'Cloud Computing',
    group: 'systems',
    category: 'NPTEL Certified',
    levelLabel: 'Elite Certified',
    proficiency: 75,
    snippetFile: 'cloud.yaml',
    codeSnippet: 'service: cloud-compute\nmodel: IaaS / PaaS / SaaS',
    summary:
      'Completed the 12-week IIT Kharagpur NPTEL curriculum spanning virtualization, cloud service models, and distributed computing.',
    highlights: ['IaaS, PaaS & SaaS models', 'Virtualization fundamentals', 'Scalable cloud concepts'],
  },
];

export const EDUCATION = {
  period: '2024 – Present · Ongoing',
  degree: 'B.E. Computer Science & Engineering',
  institution: 'P.S.R. Engineering College, Sivakasi',
  semester: '4th Semester',
  highlights: [
    'Focused coursework in programming paradigms, data structures, and computing systems.',
    'Supplementing academic study with NPTEL certification and practical GitHub builds.',
  ],
};

export const CERTIFICATION = {
  title: 'Cloud Computing',
  provider: 'NPTEL · IIT Kharagpur',
  period: 'Jul – Oct 2026',
  duration: '12-Week Course',
  badge: 'Elite',
  consolidatedScore: '66%',
  assignmentsScore: '25 / 25',
  examScore: '40.5 / 75',
  creditsRecommended: '4 Credits Recommended',
  rollNumber: 'NPTEL26CS150S666500730',
};

export const AREAS_OF_INTEREST: InterestItem[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description:
      'Exploring intelligent problem-solving frameworks, reasoning systems, and practical automation.',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description:
      'Learning supervised workflows, pattern extraction, and turning structured data into reliable predictions.',
  },
  {
    id: 'python-prog',
    title: 'Python Programming',
    description:
      'Writing readable, modular Python code for engineering exercises and hands-on utility applications.',
  },
];

export const CORE_STRENGTHS: StrengthItem[] = [
  {
    id: 'learner',
    title: 'Quick Learner',
    description: 'Adapts rapidly to new languages, frameworks, and technical concepts.',
  },
  {
    id: 'problem-solving',
    title: 'Strong Problem-Solving Drive',
    description: 'Approaches debugging and analytical challenges with patience and clarity.',
  },
  {
    id: 'hands-on',
    title: 'Motivated by Hands-On Work',
    description: 'Thrives in practical training, project building, and real-world engineering tasks.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cars',
    title: 'Cars',
    repoName: 'koushicksnaveen-pixel/Cars',
    category: 'python-ai',
    language: 'Python',
    description:
      'Vehicle catalog and management repository structured around clean object modeling, attribute filtering, and interactive user workflows.',
    techTag: 'Python · Object-Oriented Design',
    highlights: ['Clean object modeling', 'Attribute filtering', 'Interactive user workflows'],
    githubUrl: 'https://github.com/koushicksnaveen-pixel/Cars',
  },
  {
    id: 'train',
    title: 'train',
    repoName: 'koushicksnaveen-pixel/train',
    category: 'systems',
    language: 'C / C++',
    description:
      'Railway scheduling and reservation logic project emphasizing structured record handling, route states, and input validation.',
    techTag: 'C / C++ · Structured Logic',
    highlights: ['Structured record handling', 'Route state management', 'Input validation'],
    githubUrl: 'https://github.com/koushicksnaveen-pixel/train',
  },
  {
    id: 'practice-lab',
    title: 'Python & AI/ML Practice Lab',
    repoName: 'koushicksnaveen-pixel',
    category: 'python-ai',
    language: 'Python · C++',
    description:
      'Curated GitHub archive of foundational C, C++, and Python programs alongside ongoing Artificial Intelligence and Machine Learning exercises.',
    techTag: 'Python · C++ · AI/ML Foundations',
    highlights: ['C, C++ & Python programs', 'AI/ML learning exercises', 'Continuous GitHub practice'],
    githubUrl: 'https://github.com/koushicksnaveen-pixel',
  },
];
