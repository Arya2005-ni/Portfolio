export type ProjectStatus = 'Working Application' | 'Prototype' | 'Concept';

export type ProjectCategory = 'All' | 'Web' | 'IoT' | 'AI';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email' | 'recursa';
  label: string;
  href: string;
  external: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'globe' | 'smartphone' | 'brain' | 'cpu' | 'shield' | 'layers';
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend & Data' | 'AI, IoT & Cloud' | 'Security & Tools';
  iconKey: string;
}

export interface ProjectGalleryImage {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  status: ProjectStatus;
  team?: string;
  image?: string;
  imageBg?: string;
  gallery?: ProjectGalleryImage[];
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl?: string;
  liveUrl?: string;
  overviewUrl?: string;
  overviewLabel?: string;
  previewType: 'issue-pilot' | 'lifeflow' | 'e-tongue' | 'hammer-time';
}

export interface TimelineItem {
  id: string;
  type: 'Education' | 'Startup' | 'Community' | 'Internship';
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  link?: string;
  pendingNote?: string;
}

export interface RecursaOffering {
  title: string;
  description: string;
  icon: 'code' | 'sparkles' | 'cloud' | 'activity' | 'devices';
}

/**
 * CENTRALIZED PORTFOLIO DATA
 * Edit personal details, links, projects, skills, and timeline entries in this file.
 */
export const PERSONAL_INFO = {
  name: 'Arya Sanjay Nigavekar',
  shortName: 'Arya',
  monogram: 'AN',
  location: 'Kolhapur, Maharashtra, India',
  education: 'B.Tech Computer Science and Engineering',
  company: 'Recursa Technologies',
  companyFullName: 'Recursa Technologies LLP',
  companyUrl: 'https://www.recursa.in/',
  email: 'aryanigavekar@gmail.com',
  githubUrl: 'https://github.com/Arya2005-ni',
  linkedinUrl: 'https://www.linkedin.com/in/aryanigavakar/',
  cvUrl: '/resume.pdf',
  cvFileName: 'Arya_Sanjay_Nigavekar_CV.pdf',
  portraitUrl: '/images/profile.webp',
  rotatingRoles: [
    'Software Developer',
    'Full Stack Developer',
    'Cybersecurity Enthusiast',
    'AI & IoT Developer',
  ],
  heroDescription:
    'I build intelligent software, explore cybersecurity and develop AI-powered solutions for real-world problems.',
  aboutParagraphs: [
    'I am a B.Tech Computer Science and Engineering student based in Kolhapur, Maharashtra, India, and a Co-Founder & Designated Partner at Recursa Technologies LLP. My work centers on designing practical, dependable software — from full-stack web applications and SaaS tools to AI workflows and connected IoT systems.',
    'Beyond product engineering, I actively explore cybersecurity fundamentals, industrial automation, and intelligent edge systems. I enjoy turning complex operational problems into clean, maintainable interfaces and resilient backends.',
    'Outside of coding, I contribute to the local developer community through WordCamp Kolhapur and WordPress Campus Connect Kolhapur, supporting student workshops and hands-on learning.',
  ],
  interests: [
    'Software Engineering',
    'Cybersecurity',
    'Artificial Intelligence',
    'Industrial Automation',
    'IoT',
    'Entrepreneurship',
  ],
  availabilityNote: 'Open to software collaborations, SaaS builds, and engineering opportunities.',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: PERSONAL_INFO.githubUrl,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PERSONAL_INFO.linkedinUrl,
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${PERSONAL_INFO.email}`,
    external: false,
  },
  {
    id: 'recursa',
    label: 'Recursa Technologies',
    href: PERSONAL_INFO.companyUrl,
    external: true,
  },
];

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact Me', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Responsive, fast, and accessible web applications engineered with modern React, TypeScript, and clean backend APIs.',
    icon: 'globe',
  },
  {
    id: 'mobile-development',
    title: 'Mobile Application Development',
    description:
      'Cross-platform mobile experiences designed for smooth daily workflows, offline reliability, and intuitive touch interfaces.',
    icon: 'smartphone',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description:
      'Practical LLM integrations, document processing flows, and intelligent task automation tailored to real business needs.',
    icon: 'brain',
  },
  {
    id: 'industrial-iot',
    title: 'Industrial IoT',
    description:
      'Connected sensor pipelines, telemetry dashboards, and condition-monitoring prototypes bridging hardware with the web.',
    icon: 'cpu',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description:
      'Security-first engineering covering authentication hardening, secure API design, vulnerability awareness, and safe defaults.',
    icon: 'shield',
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    description:
      'End-to-end product architecture from MVP scoping and multi-tenant data models to billing workflows and production launch.',
    icon: 'layers',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Languages', iconKey: 'python' },
  { name: 'TypeScript', category: 'Languages', iconKey: 'typescript' },
  { name: 'JavaScript', category: 'Languages', iconKey: 'javascript' },
  { name: 'C / C++', category: 'Languages', iconKey: 'cplusplus' },
  { name: 'React', category: 'Frontend', iconKey: 'react' },
  { name: 'Next.js', category: 'Frontend', iconKey: 'nextjs' },
  { name: 'HTML5', category: 'Frontend', iconKey: 'html5' },
  { name: 'Node.js', category: 'Backend & Data', iconKey: 'nodejs' },
  { name: 'MongoDB', category: 'Backend & Data', iconKey: 'mongodb' },
  { name: 'Firebase', category: 'Backend & Data', iconKey: 'firebase' },
  { name: 'OpenCV', category: 'AI, IoT & Cloud', iconKey: 'opencv' },
  { name: 'Arduino', category: 'AI, IoT & Cloud', iconKey: 'arduino' },
  { name: 'Docker', category: 'Security & Tools', iconKey: 'docker' },
  { name: 'Linux', category: 'Security & Tools', iconKey: 'linux' },
  { name: 'Git', category: 'Security & Tools', iconKey: 'git' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'Web', 'IoT', 'AI'];

/**
 * Note on links & statuses:
 * Add verified individual repository URLs (`githubUrl`) or live deployments (`liveUrl`)
 * as they become public. Currently omitted where unverified to avoid broken links.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'issue-pilot',
    number: '01',
    title: 'Issue-Pilot',
    tagline:
      'Open-source issue discovery and matching platform indexing unclaimed issues across GitHub, GitLab, Codeberg, and Bugzilla.',
    categories: ['Web', 'AI'],
    status: 'Working Application',
    image: '/images/projects/issue-pilot.jpg',
    imageBg: '#ECEEFF',
    gallery: [
      {
        src: '/images/projects/issue-pilot.jpg',
        caption: 'Issue Pilot landing page and stack-based issue matching search',
      },
    ],
    overview:
      'Issue-Pilot continuously indexes unclaimed open-source issues across GitHub, GitLab, Codeberg, and Bugzilla, matching them to your verified stack proficiency and capability target so contributors can ship code that matters.',
    problemStatement:
      'Developers looking to contribute to open source often spend hours digging through stale, already-claimed, or mismatched issues spread across multiple code hosting platforms.',
    proposedSolution:
      'A unified discovery and recommendation engine with fast stack-based search (e.g., Rust, TypeScript, Go, Python, Good First Issue) and an Issue Explorer that highlights relevant, unclaimed tasks.',
    technologies: ['React', 'TypeScript', 'Node.js'],
    keyFeatures: [
      'Cross-platform indexing across GitHub, GitLab, Codeberg, and Bugzilla',
      'Instant search with popular stack tags (Rust, TypeScript, Go, Python)',
      'Personalized recommendations matched to verified stack proficiency',
      'Live deployed web application with clean Issue Explorer interface',
    ],
    liveUrl: 'https://issuepilot0.vercel.app/',
    previewType: 'issue-pilot',
  },
  {
    id: 'lifeflow-dashboard',
    number: '02',
    title: 'LifeFlow Dashboard',
    tagline:
      'Live medical data portal for monitoring blood, plasma, and platelet inventory, appointments, and donor records.',
    categories: ['Web'],
    status: 'Working Application',
    image: '/images/projects/lifeflow-dashboard.jpg',
    imageBg: '#F8FAFC',
    gallery: [
      {
        src: '/images/projects/lifeflow-dashboard.jpg',
        caption: 'LifeFlow Dashboard showing live inventory cards, appointment status, and donor records',
      },
    ],
    overview:
      'LifeFlow Dashboard is a real-time medical operations portal designed to display blood bank unit counts (Blood, Plasma, Platelet), donor totals, appointment progress, and searchable donor records from one responsive view.',
    problemStatement:
      'Managing blood unit availability, scheduled donations, and multi-channel donor records (website, phone, walk-in) across disconnected logs slows down coordination when stock levels shift.',
    proposedSolution:
      'A centralized web dashboard combining high-visibility inventory cards, inline inventory editing, appointment status bars, system sync status, and a filterable donor records table.',
    technologies: ['React', 'TypeScript', 'JavaScript', 'HTML5'],
    keyFeatures: [
      'Live unit tracking cards for Blood, Plasma, and Platelet inventory',
      'Appointment status summary with confirmed vs. scheduled progress bar',
      'Searchable & filterable Donor Records table across Website, Phone, and Walk-in channels',
      'System status indicator with auto-refresh and demo-data fallback notice',
    ],
    liveUrl: 'https://blood-bank-dashboard1.onrender.com/',
    previewType: 'lifeflow',
  },
  {
    id: 'e-tongue',
    number: '03',
    title: 'E-Tongue',
    tagline:
      'Arduino-powered IoT & Machine Learning system identifying Ayurvedic herbs (Dravya), dominant taste (Rasa), and purity.',
    categories: ['IoT', 'AI'],
    status: 'Prototype',
    image: '/images/projects/e-tongue-demo.jpg',
    imageBg: '#1A1A1A',
    gallery: [
      {
        src: '/images/projects/e-tongue-demo.jpg',
        caption: 'Live hardware demonstration — E-Tongue unit connected via USB to the Dravya Identifier web app',
      },
      {
        src: '/images/projects/e-tongue-story.jpg',
        caption: 'Research & dataset story — herb collection across Indian states, extraction, and ML training',
      },
      {
        src: '/images/projects/e-tongue-system.jpg',
        caption: 'E-Tongue system architecture — hardware enclosure, workflow, and Rasa/purity identification',
      },
    ],
    overview:
      'Built to recognize the taste (Rasa) and purity of Ayurvedic herbs like Neem and Haldi, E-Tongue pairs a custom stainless-steel sample chamber and Arduino-based sensor unit with a Random Forest ML model trained on herb extracts collected across multiple Indian states.',
    problemStatement:
      'Manual identification of Ayurvedic herb authenticity and purity can be subjective and slow without lab-grade equipment.',
    proposedSolution:
      'A compact USB-connected sensor hardware device sending live readings to a web dashboard, where a custom Python/Scikit-learn model predicts Dravya (substance), dominant Rasa (taste), Purity (Pure / Impure / Adulterated), and confidence score in real time.',
    technologies: ['Arduino', 'Python', 'C / C++'],
    keyFeatures: [
      'Compact sensor chamber with removable stainless-steel sample cup and USB link',
      'Original multi-state herb extract dataset prepared and tested by our team',
      'Custom Random Forest ML pipeline (Scikit-learn, Pandas, NumPy, Matplotlib, Flask)',
      'Live web dashboard showing sensor readings, Dravya, Rasa, purity & confidence',
    ],
    previewType: 'e-tongue',
  },
  {
    id: 'hammer-time',
    number: '04',
    title: 'Hammer Time',
    tagline:
      'Our team explored how computer vision could help race stewards review track limits by comparing a car’s position with the track boundary and flagging frames for review.',
    categories: ['AI'],
    status: 'Working Application',
    team: 'Team Hammer Time',
    image: '/images/projects/hammer-time-hero.jpg',
    imageBg: '#050505',
    gallery: [
      {
        src: '/images/projects/hammer-time-hero.jpg',
        caption: 'Hammer Time pilot landing screen — TT Circuit Assen track-limit detection concept',
      },
      {
        src: '/images/projects/hammer-time-dashboard.jpg',
        caption: 'Race Steward Review Dashboard (static preview) — onboard replay, track map & incident list',
      },
    ],
    overview:
      'Our team explored how computer vision could help race stewards review track limits. We designed a workflow that compares a car’s position with the track boundary using a YOLOv8 pipeline concept and flags excursion frames for a steward to review.',
    problemStatement:
      'During high-speed motorsport sessions, manually scanning every lap and camera angle to detect subtle track-limit infringements is time-intensive and prone to fatigue.',
    proposedSolution:
      'A Race Steward Incident Review interface pairing onboard replay, a live circuit track map, and a prioritized incident queue with confidence scores and Confirm/Dismiss actions.',
    technologies: ['Python', 'OpenCV', 'YOLOv8'],
    keyFeatures: [
      'Track boundary reference mapping across race camera angles',
      'Onboard replay viewer synced with circuit track map markers',
      'Prioritized Incident List with confidence badges and Confirm/Dismiss controls',
      'Human-in-the-loop workflow built for fast steward sign-off',
    ],
    liveUrl: 'https://hammer-time-abx9.vercel.app/',
    overviewUrl: 'https://track-limit-watchtower.lovable.app',
    overviewLabel: 'Project Overview',
    previewType: 'hammer-time',
  },
];

/**
 * EXPERIENCE & EDUCATION TIMELINE
 * Contains only verified public & user-provided information.
 * Update dates, college name, or add verified internship entries from your resume here.
 */
export const TIMELINE: TimelineItem[] = [
  {
    id: 'recursa-cofounder',
    type: 'Startup',
    period: 'Current',
    title: 'Co-Founder & Designated Partner',
    organization: 'Recursa Technologies LLP',
    location: 'Kolhapur, Maharashtra, India',
    description:
      'Co-leading engineering and digital product delivery across SaaS platforms, web and mobile applications, AI automation workflows, and connected IoT initiatives.',
    highlights: [
      'Architecting full-stack web applications and custom software solutions',
      'Exploring AI automation and industrial IoT product concepts',
      'Collaborating with clients from MVP scoping through deployment',
    ],
    link: PERSONAL_INFO.companyUrl,
  },
  {
    id: 'btech-cse',
    type: 'Education',
    period: 'Pursuing',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'Engineering Undergraduate Program',
    location: 'Kolhapur, Maharashtra, India',
    description:
      'Building strong foundations in algorithms, operating systems, computer networks, software engineering, cybersecurity, and applied AI.',
    highlights: [
      'Hands-on focus across full-stack development, AI, and IoT systems',
      'Active participant in student technical outreach and engineering builds',
    ],
  },
  {
    id: 'wordcamp-volunteer',
    type: 'Community',
    period: 'Community Involvement',
    title: 'Volunteer & Community Contributor',
    organization: 'WordCamp Kolhapur & WordPress Campus Connect',
    location: 'Kolhapur, Maharashtra, India',
    description:
      'Actively involved in the regional and global WordPress community, attending WordCamp Asia and supporting student-focused technical workshops across Kolhapur.',
    highlights: [
      'Volunteered at WordCamp Kolhapur supporting event coordination',
      'Official volunteer for WordPress Campus Connect Kolhapur outreach',
      'Attended WordCamp Asia and inaugural WordCamp Kolhapur',
    ],
  },
];

export const RECURSA_OFFERINGS: RecursaOffering[] = [
  {
    title: 'Custom Software Development',
    description: 'Tailored internal tools, operational dashboards, and reliable backend platforms built around business workflows.',
    icon: 'code',
  },
  {
    title: 'AI Automation',
    description: 'Intelligent document pipelines, LLM-powered workflows, and practical process automation that saves manual effort.',
    icon: 'sparkles',
  },
  {
    title: 'SaaS Products',
    description: 'From product discovery and MVP validation to scalable multi-tenant platforms ready for growth.',
    icon: 'cloud',
  },
  {
    title: 'Industrial IoT',
    description: 'Connected monitoring solutions combining embedded hardware data with clean real-time web interfaces.',
    icon: 'activity',
  },
  {
    title: 'Web and Mobile Applications',
    description: 'Modern, responsive interfaces engineered for web, iOS, and Android with strong UX and performance.',
    icon: 'devices',
  },
];

/**
 * Computed hero statistics driven directly by real data arrays above.
 */
export const HERO_STATS = [
  {
    value: PROJECTS.length,
    suffix: '',
    label: PROJECTS.length === 1 ? 'Featured Project' : 'Featured Projects',
  },
  {
    value: SERVICES.length,
    suffix: '',
    label: 'Core Services',
  },
  {
    value: SKILLS.length,
    suffix: '+',
    label: 'Technologies Used',
  },
];
