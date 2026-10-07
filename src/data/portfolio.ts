export const personalInfo = {
  name: "Yoseph Aderaw",
  firstName: "Yoseph",
  title: "Full-Stack & Mobile Developer",
  tagline:
    "Full-Stack Developer & Mobile App Engineer passionate about building scalable web platforms, real-time apps, and cross-platform mobile experiences that solve real problems.",
  location: "Addis Ababa, Ethiopia",
  email: "betrem26@gmail.com",
  phone: "+251910296505",
  github: "https://github.com/Betrem26",
  telegram: "https://t.me/Jph2126",
  linkedin: "https://linkedin.com/in/yoseph-aderaw",
  cvLink: "/downloads/Yoseph_Aderaw_Resume.pdf",
  resumeLink: "/downloads/Yoseph_Aderaw_Resume.pdf",
  profileImage: "/images/profile.jpg",
  stats: {
    experience: "3+",
    projects: "11+",
    technologies: "20+",
    platforms: "3",
    clients: "5+",
  },
  availability: true,
};

export const aboutInfo = {
  bio: `Hi, I'm Yoseph Aderaw — a Full-Stack Developer and Mobile App Engineer based in Addis Ababa, Ethiopia. I build end-to-end digital products: from responsive React & Next.js frontends and robust Node.js/Express backends to cross-platform mobile apps with React Native. I'm passionate about clean architecture, great UX, and shipping products that work at scale.`,
  details: [
    { label: "NAME", value: "Yoseph Aderaw" },
    { label: "ROLE", value: "Full-Stack & Mobile Developer" },
    { label: "EMAIL", value: "betrem26@gmail.com" },
    { label: "PHONE", value: "+251910296505" },
    { label: "LOCATION", value: "Addis Ababa, Ethiopia" },
    { label: "MOBILE", value: "React Native" },
    { label: "BACKEND", value: "Node.js · NestJS · Express" },
    { label: "LANGUAGES", value: "Amharic, English" },
  ],
  education: {
    icon: "🎓",
    degree: "Software Engineering",
    detail: "Computer Science Background",
    institution: "Addis Ababa Institute of Technology",
    period: "2020 – Present",
  },
  currentRole: {
    icon: "💻",
    title: "Full-Stack & Mobile Developer",
    company: "Freelance / Open Projects",
    period: "2022 – Present",
    type: "Full-Stack · Mobile · Frontend",
  },
  quickFacts: [
    { icon: "⚛️", text: "React & Next.js web applications" },
    { icon: "📱", text: "React Native cross-platform mobile apps" },
    { icon: "🔧", text: "NestJS microservices & REST API backends" },
    { icon: "🗄️", text: "PostgreSQL, MongoDB database design" },
    { icon: "🐋", text: "Docker, NGINX & CI/CD deployment" },
    { icon: "🚀", text: "Full product delivery, end-to-end" },
  ],
};

export type SkillGroup = {
  icon: string;
  category: string;
  skills: { name: string; percent: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "🌐",
    category: "Frontend",
    skills: [
      { name: "React.js", percent: 88 },
      { name: "Next.js", percent: 80 },
      { name: "TypeScript", percent: 72 },
      { name: "Tailwind CSS", percent: 85 },
    ],
  },
  {
    icon: "⚙️",
    category: "Backend & APIs",
    skills: [
      { name: "Node.js / Express", percent: 85 },
      { name: "NestJS",            percent: 78 },
      { name: "REST APIs",         percent: 88 },
      { name: "JWT / Auth",        percent: 80 },
    ],
  },
  {
    icon: "📱",
    category: "Mobile Development",
    skills: [
      { name: "React Native", percent: 80 },
      { name: "React Navigation", percent: 78 },
      { name: "AsyncStorage / SQLite", percent: 70 },
      { name: "Android / iOS Build", percent: 65 },
    ],
  },
  {
    icon: "🗄️",
    category: "Database & Tools",
    skills: [
      { name: "MySQL / PostgreSQL", percent: 80 },
      { name: "MongoDB",            percent: 72 },
      { name: "Prisma ORM",         percent: 68 },
      { name: "Git & GitHub",       percent: 88 },
    ],
  },
  {
    icon: "🐋",
    category: "DevOps & Infrastructure",
    skills: [
      { name: "Docker",         percent: 72 },
      { name: "NGINX",          percent: 70 },
      { name: "Apache Pulsar",  percent: 65 },
      { name: "CI/CD Pipelines", percent: 68 },
    ],
  },
];

export const allTechnologies = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "React Native",
  "Node.js",
  "NestJS",
  "Express.js",
  "REST API",
  "JWT Auth",
  "MySQL",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Bootstrap",
  "SASS / SCSS",
  "Vite",
  "Clerk Auth",
  "Cloudinary",
  "Recharts",
  "Framer Motion",
  "Redux / Zustand",
  "Apache Pulsar",
  "Docker",
  "NGINX",
  "Git",
  "Swagger",
  "Figma",
];

export type Project = {
  title: string;
  description: string;
  category: "Web" | "Mobile" | "Full-Stack";
  tags: string[];
  github: string;
  live?: string;
  icon: string;
};

// TODO: Replace github links with actual repo URLs when repos are made public
export const projects: Project[] = [
  {
    title: "Besew Online — Job & Agency Platform",
    description:
      "A full-scale job-seeker and service-provider agency platform. Public React/Vite/TypeScript frontend with advanced filtering, employer dashboards, 3D magnetic hover cards, Framer Motion animations, and a complete microservices backend.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Microservices", "Framer Motion"],
    github: "https://github.com/Betrem26",
    icon: "🏢",
  },
  {
    title: "Besew Agency — Worker Marketplace Mobile App",
    description:
      "A 3-role React Native marketplace connecting householders, brokers, and agents for domestic worker placement. Features broker dashboard with candidate management, commission/escrow tracking, contract builder, trust score system, household requests, worker verification (ID/health), matching engine, salary tracker, QR codes, maps, Ethiopian calendar, multi-language support (Amharic, English, Oromifa, Somali, Tigrinya, Arabic), and Chapa payment integration.",
    category: "Mobile",
    tags: ["React Native", "React Navigation", "Maps", "QR Code", "i18n", "Escrow", "JWT", "Chapa", "Android", "iOS"],
    github: "https://github.com/Betrem26",
    icon: "🤝",
  },
  {
    title: "Besew Online — Job Seeker Mobile App",
    description:
      "Cross-platform React Native mobile app for the Besew job platform. Features OTP authentication, employee onboarding, job browsing, AI-powered career coaching, psychometric assessments, casting marketplace, bottom-tab navigation, and full Android/iOS build with Chapa payment integration.",
    category: "Mobile",
    tags: ["React Native", "TypeScript", "React Navigation", "Chapa", "JWT Auth", "AsyncStorage", "Android", "iOS"],
    github: "https://github.com/Betrem26",
    icon: "📱",
  },
  {
    title: "Besew — Microservices Backend",
    description:
      "Production-grade NestJS microservices backend powering the Besew platform. Services include: account, job, matching, casting, commission/escrow, notification (SMS/email/push via Pulsar), employer-dashboard, career-intelligence (AI/RAG/LLM), psychometric-engine, and party-profile. Deployed with Docker, NGINX, and CI/CD pipelines.",
    category: "Full-Stack",
    tags: ["NestJS", "Node.js", "PostgreSQL", "MongoDB", "Docker", "Apache Pulsar", "JWT", "Swagger", "NGINX"],
    github: "https://github.com/Betrem26",
    icon: "⚙️",
  },
  {
    title: "Besew Admin Dashboard",
    description:
      "Enterprise admin panel for the Besew platform. Built with React, TypeScript, Redux Saga, Chakra UI, and Recharts. Includes role management, analytics dashboards, user/job/subscription management, and full REST API integration.",
    category: "Web",
    tags: ["React", "TypeScript", "Redux Saga", "Chakra UI", "Recharts", "Framer Motion"],
    github: "https://github.com/Betrem26",
    icon: "🖥️",
  },
  {
    title: "School Management Dashboard",
    description:
      "Full-stack Next.js school management system with attendance tracking, finance charts, student/teacher/class management, role-based access via Clerk Auth, Prisma ORM, real-time calendar, and Cloudinary image uploads.",
    category: "Full-Stack",
    tags: ["Next.js", "TypeScript", "Prisma", "Clerk Auth", "Recharts", "PostgreSQL", "Cloudinary"],
    github: "https://github.com/Betrem26",
    icon: "🏫",
  },
  {
    title: "Chatify — Full-Stack Chat App",
    description:
      "Real-time full-stack chat application with authentication, image uploads via Cloudinary, API rate-limiting with Arcjet, MongoDB persistence, Zustand state management, and DaisyUI components.",
    category: "Full-Stack",
    tags: ["React", "Node.js", "MongoDB", "Express", "Cloudinary", "Zustand", "Tailwind CSS"],
    github: "https://github.com/Betrem26",
    icon: "💬",
  },
  {
    title: "Bonik E-Commerce Website",
    description:
      "Feature-rich React e-commerce store with product listings, shopping cart, category browsing, MUI components, and React Router navigation.",
    category: "Web",
    tags: ["React", "MUI", "React Router", "Styled Components"],
    github: "https://github.com/Betrem26",
    live: "https://648e99873722947deac636f5--sage-dusk-64ff08.netlify.app/",
    icon: "🛒",
  },
  {
    title: "Education Academy Website",
    description:
      "Full-featured education platform landing page with course listings, instructor profiles, MUI components, Google Maps integration, and responsive multi-section layout.",
    category: "Web",
    tags: ["React", "MUI", "Google Maps", "React Router"],
    github: "https://github.com/Betrem26",
    live: "https://scintillating-smakager-860376.netlify.app/",
    icon: "🎓",
  },
  {
    title: "Login & Registration System",
    description:
      "Secure full-stack authentication system with React frontend and Express/Node.js backend. Features JWT-based login, registration, protected routes, and Axios API integration.",
    category: "Full-Stack",
    tags: ["React", "Vite", "Node.js", "Express", "JWT", "Axios", "SASS"],
    github: "https://github.com/Betrem26",
    icon: "🔐",
  },
  {
    title: "Plants Admin Dashboard",
    description:
      "Responsive admin dashboard for plant management built with React and SASS. Features data tables, icon-based metrics, and a clean modular UI system.",
    category: "Web",
    tags: ["React", "SASS", "React Icons", "CSS Modules"],
    github: "https://github.com/Betrem26",
    icon: "🌿",
  },
];

export type Certificate = {
  icon: string;
  title: string;
  category:
    | "Full-Stack"
    | "Mobile Dev"
    | "Frontend"
    | "Backend"
    | "Tools & DevOps";
  issuer: string;
  date: string;
  description: string;
  link?: string;
  linkType?: "view" | "download";
};

export const certificates: Certificate[] = [
  {
    icon: "⚛️",
    title: "React.js — Complete Developer Course",
    category: "Frontend",
    issuer: "Udemy / Self-Directed Learning",
    date: "2023",
    description:
      "Comprehensive React development covering hooks, context, Redux, React Router, and performance optimization patterns for modern SPAs.",
  },
  {
    icon: "📱",
    title: "React Native — Cross-Platform Mobile",
    category: "Mobile Dev",
    issuer: "Self-Directed Learning",
    date: "2023",
    description:
      "React Native development including navigation, native modules, AsyncStorage, Android & iOS builds, and app store deployment workflow.",
  },
  {
    icon: "🔧",
    title: "Node.js & Express REST APIs",
    category: "Backend",
    issuer: "Self-Directed Learning",
    date: "2022",
    description:
      "Server-side development with Node.js, Express routing, middleware patterns, JWT authentication, and MySQL/MongoDB integration.",
  },
  {
    icon: "🌐",
    title: "Next.js Full-Stack Development",
    category: "Full-Stack",
    issuer: "Self-Directed Learning",
    date: "2024",
    description:
      "Server-side rendering, App Router, API routes, Prisma ORM, authentication with Clerk, and deployment best practices.",
  },
  {
    icon: "🐋",
    title: "Docker & DevOps Fundamentals",
    category: "Tools & DevOps",
    issuer: "Self-Directed Learning",
    date: "2024",
    description:
      "Containerization with Docker, Dockerfile creation, docker-compose multi-service orchestration, and CI/CD pipeline basics.",
  },
];

