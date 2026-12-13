export const personalInfo = {
  name: "Yoseph Aderaw",
  firstName: "Yoseph",
  title: "Full-Stack & Mobile Software Engineer",
  tagline:
    "Full-Stack & Mobile Software Engineer at Haye Fintax — building production-grade microservices, React Native apps, AI-powered platforms, and containerized cloud deployments for the Ethiopian market and beyond.",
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
    projects: "17+",
    technologies: "60+",
    platforms: "4",
    clients: "5+",
  },
  availability: true,
};

export const aboutInfo = {
  bio: `Hi, I'm Yoseph Aderaw — a Full-Stack & Mobile Software Engineer at Haye Fintax, based in Addis Ababa, Ethiopia. I build production-grade systems end-to-end: NestJS microservices communicating over Apache Pulsar, React Native apps with Amharic/English localization, AI-powered services (LLM, RAG, vector search, voice coaching, computer vision), and containerized cloud deployments on Kubernetes. I delivered the Besew recruitment ecosystem — a multi-app Ethiopian labor-market platform with event-driven backends, semantic candidate matching with Qdrant, real-time AI voice coaching, and GPU-accelerated proctoring. I'm passionate about clean architecture, security, and shipping systems that work at scale.`,
  details: [
    { label: "NAME",     value: "Yoseph Aderaw" },
    { label: "ROLE",     value: "Full-Stack & Mobile Software Engineer" },
    { label: "EMAIL",    value: "betrem26@gmail.com" },
    { label: "PHONE",    value: "+251910296505" },
    { label: "LOCATION", value: "Addis Ababa, Ethiopia" },
    { label: "COMPANY",  value: "Haye Fintax" },
    { label: "BACKEND",  value: "NestJS · FastAPI · Express" },
    { label: "LANGUAGES", value: "Amharic (native) · English (professional)" },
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
    title: "Full-Stack & Mobile Software Engineer",
    company: "Haye Fintax",
    period: "Nov 2026 – Present",
    type: "Full-Stack · Mobile · AI · DevOps",
  },
  quickFacts: [
    { icon: "⚙️", text: "11 NestJS microservices + 1 Python AI service (production)" },
    { icon: "📱", text: "React Native 0.73 — 2 mobile apps (iOS & Android)" },
    { icon: "🤖", text: "AI: OpenAI, Gemini, Ollama, Deepgram, ElevenLabs, PyTorch" },
    { icon: "🗄️", text: "MongoDB, PostgreSQL, Qdrant (vector DB), Redis, SQLite" },
    { icon: "🐋", text: "Docker, Kubernetes, GitLab CI, GitHub Actions, Nginx" },
    { icon: "🔒", text: "JWT, MFA/TOTP, OAuth 2.0, RBAC, Arcjet, rate limiting" },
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
      { name: "React.js / React 19",   percent: 90 },
      { name: "Next.js 14/15/16",      percent: 82 },
      { name: "TypeScript",            percent: 85 },
      { name: "Tailwind CSS / MUI",    percent: 88 },
      { name: "Vite / Storybook",      percent: 78 },
      { name: "Redux Toolkit / Zustand", percent: 80 },
    ],
  },
  {
    icon: "⚙️",
    category: "Backend & APIs",
    skills: [
      { name: "NestJS 10",             percent: 88 },
      { name: "FastAPI (Python)",      percent: 72 },
      { name: "Express.js",            percent: 85 },
      { name: "REST / Swagger / gRPC", percent: 83 },
      { name: "WebSockets / Socket.IO", percent: 78 },
      { name: "Apache Pulsar (event-driven)", percent: 75 },
    ],
  },
  {
    icon: "📱",
    category: "Mobile Development",
    skills: [
      { name: "React Native 0.73",     percent: 85 },
      { name: "React Navigation v6",   percent: 83 },
      { name: "i18n (Amharic/English)", percent: 80 },
      { name: "Android / iOS Build",   percent: 72 },
      { name: "Chapa Payments",        percent: 75 },
      { name: "SSE / Real-time RN",    percent: 70 },
    ],
  },
  {
    icon: "🗄️",
    category: "Databases",
    skills: [
      { name: "MongoDB + Mongoose",    percent: 88 },
      { name: "PostgreSQL + Prisma",   percent: 82 },
      { name: "Qdrant (Vector DB)",    percent: 70 },
      { name: "Redis (caching)",       percent: 72 },
      { name: "SQLite / libSQL (Turso)", percent: 75 },
      { name: "MySQL",                 percent: 78 },
    ],
  },
  {
    icon: "🤖",
    category: "AI / ML",
    skills: [
      { name: "OpenAI GPT / Gemini",   percent: 78 },
      { name: "RAG + Qdrant pipelines", percent: 72 },
      { name: "Deepgram / ElevenLabs", percent: 70 },
      { name: "PyTorch / CUDA (GPU)",  percent: 60 },
      { name: "OpenCV / InsightFace",  percent: 62 },
      { name: "Faster Whisper (Amharic)", percent: 65 },
    ],
  },
  {
    icon: "🐋",
    category: "DevOps & Cloud",
    skills: [
      { name: "Docker / Docker Compose", percent: 82 },
      { name: "Kubernetes (K8s)",       percent: 70 },
      { name: "GitLab CI / GitHub Actions", percent: 80 },
      { name: "Nginx",                  percent: 75 },
      { name: "AWS S3 / MinIO",         percent: 70 },
      { name: "Render / Vercel / Koyeb", percent: 82 },
    ],
  },
  {
    icon: "🔒",
    category: "Security & Auth",
    skills: [
      { name: "JWT + Passport.js",     percent: 88 },
      { name: "MFA / TOTP (Speakeasy)", percent: 75 },
      { name: "Google OAuth 2.0",      percent: 78 },
      { name: "Clerk Auth",            percent: 80 },
      { name: "Arcjet (bot protection)", percent: 68 },
      { name: "Rate limiting / RBAC",  percent: 85 },
    ],
  },
  {
    icon: "🧪",
    category: "Testing",
    skills: [
      { name: "Jest + Supertest",      percent: 82 },
      { name: "Vitest + Playwright",   percent: 75 },
      { name: "fast-check (property)", percent: 65 },
      { name: "mongodb-memory-server", percent: 72 },
      { name: "Storybook / Chromatic", percent: 70 },
      { name: "@testing-library/react", percent: 78 },
    ],
  },
];

export const allTechnologies = [
  // Languages
  "TypeScript", "JavaScript", "Python 3",
  // Frontend
  "React.js", "Next.js", "Vite", "Tailwind CSS", "MUI", "Chakra UI",
  "Radix UI", "Framer Motion", "Styled Components", "SCSS / Sass",
  "Redux Toolkit", "Redux Saga", "Zustand", "Storybook", "Recharts",
  // Mobile
  "React Native", "React Navigation", "Expo toolchain",
  "React Native Paper", "UI Kitten (EVA)", "Chapa Payments",
  // Backend
  "NestJS", "FastAPI", "Express.js", "REST API", "Swagger / OpenAPI",
  "gRPC", "WebSockets", "Socket.IO", "SSE",
  // Databases & ORM
  "MongoDB", "PostgreSQL", "MySQL", "Redis", "Qdrant (Vector DB)",
  "SQLite", "Turso / libSQL", "Prisma", "Mongoose",
  // AI / ML
  "OpenAI GPT", "Google Gemini", "Ollama", "RAG Pipelines",
  "Deepgram (ASR)", "ElevenLabs (TTS)", "Faster Whisper",
  "InsightFace", "MediaPipe", "OpenCV",
  "PyTorch", "Stable Diffusion", "HuggingFace Transformers",
  // Messaging
  "Apache Pulsar",
  // Auth & Security
  "JWT", "Passport.js", "Clerk", "Google OAuth 2.0",
  "MFA / TOTP", "Arcjet", "bcrypt", "RBAC",
  // DevOps & Cloud
  "Docker", "Docker Compose", "Kubernetes", "GitLab CI", "GitHub Actions",
  "Nginx", "PM2", "Render", "Vercel", "Koyeb",
  "AWS S3", "MinIO", "Cloudinary", "Neon (Postgres)",
  // Testing
  "Jest", "Vitest", "Playwright", "Supertest", "fast-check",
  "mongodb-memory-server", "Chromatic",
  // Tools
  "Git", "Figma", "Postman", "Prisma Studio",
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
  // ── PRODUCTION: BESEW PLATFORM ──────────────────────────────────────────
  {
    title: "Besew Online — Job Seeker Mobile App",
    description:
      "Cross-platform React Native 0.73 app for the Ethiopian job market. Features OTP authentication, Amharic/English i18n, Ethiopian calendar, Chapa payment integration, SSE-based AI response streaming, psychometric assessments, casting marketplace, and full Android/iOS build automation.",
    category: "Mobile",
    tags: ["React Native", "TypeScript", "React Navigation", "Chapa", "i18n", "AsyncStorage", "SSE", "Android", "iOS"],
    github: "https://github.com/Betrem26",
    icon: "📱",
  },
  {
    title: "Besew Agency — Broker Mobile App",
    description:
      "React Native marketplace for employment agency brokers. Features broker dashboard, candidate management, commission/escrow tracking, trust score, QR codes, Google Maps, Ethiopian calendar, multi-language support (Amharic, English, Oromifa), and APK build scripts.",
    category: "Mobile",
    tags: ["React Native", "UI Kitten (EVA)", "React Navigation", "Maps", "QR Code", "i18n", "Escrow", "GitLab CI"],
    github: "https://github.com/Betrem26",
    icon: "🤝",
  },
  {
    title: "Besew Admin Dashboard",
    description:
      "Enterprise React + Vite admin panel for employers and platform admins. Redux Toolkit, Redux Saga, MUI v5, Chakra UI, Recharts analytics, role-based views, multi-environment Docker/Nginx deployment, and SSH-based CI/CD.",
    category: "Web",
    tags: ["React", "TypeScript", "Redux Toolkit", "Redux Saga", "MUI", "Chakra UI", "Docker", "Nginx", "GitLab CI"],
    github: "https://github.com/Betrem26",
    icon: "🖥️",
  },
  {
    title: "Besew Public Website",
    description:
      "Public-facing job platform (React 18 + Vite 7). Real-time AI voice coach via Socket.IO + Deepgram + ElevenLabs, Amharic/English i18n, Storybook component library, Playwright E2E tests, Vitest unit tests, fast-check property-based tests, and Nginx/Docker deployment.",
    category: "Web",
    tags: ["React", "TypeScript", "Vite", "Socket.IO", "Storybook", "Playwright", "Vitest", "Tailwind CSS", "Docker"],
    github: "https://github.com/Betrem26",
    icon: "🌐",
  },
  {
    title: "Besew Microservices Backend (11 services)",
    description:
      "Production NestJS 10 microservices: account (MFA/TOTP, Google OAuth), job (OpenAI/Gemini AI), matching (Qdrant RAG vector search), notification (hexagonal architecture, AfroMessage SMS), casting (FFmpeg, MinIO), commission (escrow, event-driven), party (AWS S3, Telegram bot), career-intelligence (Deepgram STT, ElevenLabs TTS, gRPC, Prometheus), employer-dashboard, psychometric-engine (RIASEC/Big Five, LLM questions), all over Apache Pulsar.",
    category: "Full-Stack",
    tags: ["NestJS", "TypeScript", "MongoDB", "Apache Pulsar", "Docker", "Kubernetes", "GitLab CI", "Swagger", "Redis", "Qdrant"],
    github: "https://github.com/Betrem26",
    icon: "⚙️",
  },
  {
    title: "AI Proctor — Computer Vision Proctoring",
    description:
      "Python FastAPI service with GPU inference on Tesla T4 (CUDA 12.1). Real-time face detection (InsightFace + ONNX), head pose and gaze tracking (MediaPipe), Amharic speech recognition (Faster Whisper), audio emotion analysis (Librosa), Stable Diffusion visual generation, Gemini/Ollama LLM screenplay generation — streamed over SSE.",
    category: "Full-Stack",
    tags: ["Python", "FastAPI", "PyTorch", "CUDA", "OpenCV", "InsightFace", "MediaPipe", "Faster Whisper", "Stable Diffusion", "Gemini", "Ollama"],
    github: "https://github.com/Betrem26",
    icon: "🤖",
  },
  // ── PRODUCTION: GIBI GUBAIE ─────────────────────────────────────────────
  {
    title: "Gibi Gubaie — Student Association System",
    description:
      "Full-stack monorepo for Ethiopian Orthodox university student organization management. NestJS + Prisma + PostgreSQL (Neon) backend with Clerk auth, Twilio SMS reminders, and cron scheduling. React 18 + Vite frontend with Socket.IO real-time updates and Vitest tests. Deployed on Render and Vercel.",
    category: "Full-Stack",
    tags: ["NestJS", "Prisma", "PostgreSQL", "Clerk", "Twilio", "React", "Vite", "Socket.IO", "Vitest", "Docker"],
    github: "https://github.com/Betrem26/gibi-gubaie-backend",
    icon: "🏛️",
  },
  // ── TELEGRAM BOTS ───────────────────────────────────────────────────────
  {
    title: "DMU Gibi Gubaie Bot — Telegram Academic Bot",
    description:
      "Telegram bot (Telegraf v4 + SQLite) for DMU student association. Handler-based command routing, reply rules engine, department/representative management, stateful onboarding flows, and GitHub Actions CI.",
    category: "Full-Stack",
    tags: ["Node.js", "Telegraf", "SQLite", "better-sqlite3", "GitHub Actions"],
    github: "https://github.com/Betrem26/DMU-Gibi-Gubaie-Bot",
    icon: "🤖",
  },
  {
    title: "Tewahdo Betekabo Bot — Church Community Bot",
    description:
      "Telegram bot for Tewahedo Orthodox church community. Telegraf v4 + Turso/libSQL (cloud-synced distributed SQLite). Multi-platform deployment: Koyeb, Render, and PM2 self-hosted, with automated backup scripts.",
    category: "Full-Stack",
    tags: ["Node.js", "Telegraf", "Turso", "libSQL", "Koyeb", "Render", "PM2"],
    github: "https://github.com/Betrem26/Tewahdo-Betekabo-Bot",
    icon: "⛪",
  },
  // ── PERSONAL PROJECTS ───────────────────────────────────────────────────
  {
    title: "Portfolio Site",
    description:
      "Personal developer portfolio — Next.js 16 (App Router, SSR/SSG), React 19, Tailwind CSS v4, Nodemailer contact form, deployed on Vercel.",
    category: "Web",
    tags: ["Next.js", "React 19", "Tailwind CSS v4", "Nodemailer", "TypeScript", "Vercel"],
    github: "https://github.com/Betrem26/portfolio-site",
    live: "https://portfolio-site-betrem26.vercel.app",
    icon: "🗂️",
  },
  {
    title: "Chatify — Real-Time Chat App",
    description:
      "Full-stack chat application. React 19 + Zustand + Socket.IO frontend; Express + MongoDB + Socket.IO backend with JWT cookie auth, Cloudinary media uploads, Resend email verification, and Arcjet bot protection and rate limiting.",
    category: "Full-Stack",
    tags: ["React 19", "Zustand", "Socket.IO", "Express", "MongoDB", "Cloudinary", "Arcjet", "Resend", "DaisyUI"],
    github: "https://github.com/Betrem26",
    icon: "💬",
  },
  {
    title: "School Management Dashboard",
    description:
      "Full-stack Next.js 14 school management system. Prisma v5/v6 + PostgreSQL, Clerk v5 role-based access, React Hook Form + Zod validation, Recharts analytics, React Big Calendar scheduling, and Cloudinary image management.",
    category: "Full-Stack",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Zod", "Recharts", "Cloudinary", "Docker"],
    github: "https://github.com/Betrem26",
    icon: "🏫",
  },
  {
    title: "Bonik E-Commerce Website",
    description:
      "React 17 SPA e-commerce store with product listings, shopping cart, MUI v5 components, Styled Components theming, and React Slick product carousels.",
    category: "Web",
    tags: ["React", "MUI", "Styled Components", "React Slick", "React Router"],
    github: "https://github.com/Betrem26",
    live: "https://648e99873722947deac636f5--sage-dusk-64ff08.netlify.app/",
    icon: "🛒",
  },
  {
    title: "Education Academy Website",
    description:
      "React 18 education platform with course listings, instructor profiles, MUI v5 components, Google Maps integration, and responsive multi-section layout.",
    category: "Web",
    tags: ["React", "MUI", "Google Maps", "Styled Components", "React Router"],
    github: "https://github.com/Betrem26",
    live: "https://scintillating-smakager-860376.netlify.app/",
    icon: "🎓",
  },
  {
    title: "Login & Registration System",
    description:
      "Full-stack authentication flow — React 19 + rolldown-vite (Rust bundler) frontend with SCSS, Axios, and React Router; Express + MySQL backend with JWT and Nodemon.",
    category: "Full-Stack",
    tags: ["React", "Vite", "SCSS", "Axios", "Express", "MySQL", "JWT"],
    github: "https://github.com/Betrem26",
    icon: "🔐",
  },
  {
    title: "Plants Admin Dashboard",
    description:
      "Responsive React 19 admin dashboard with a pure SCSS custom design system — no UI library. Data tables, icon-based metrics, and a clean modular component structure.",
    category: "Web",
    tags: ["React", "SCSS", "React Icons", "CRA"],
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

