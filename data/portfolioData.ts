export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web App' | 'Design System' | 'Mobile & Web' | 'AI Platform';
  year: string;
  description: string;
  longDescription: string;
  role: string;
  client?: string;
  tags: string[];
  metrics?: string;
  featured: boolean;
  accentColor: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; level?: string; icon?: string }[];
}

export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  technologies: string[];
}

export const portfolioData = {
  personal: {
    name: "Doniyorbek",
    fullName: "Doniyorbek Tursunov",
    title: "Frontend Developer & Programming Mentor",
    tagline: "Building clean, user-friendly web applications with React.js and Next.js — and teaching others to do the same.",
    bio: "Frontend Developer with 1+ years of experience, specializing in React.js, Next.js, and JavaScript. Founder of IT-Academy, passionate about crafting impactful web applications and empowering the next generation of IT professionals through education.",
    status: {
      available: true,
      label: "Open to projects, collaboration & mentorship",
    },
    location: {
      city: "Andijan",
      country: "Uzbekistan",
      timezone: "Asia/Tashkent",
      coordinates: "40.7821° N, 72.3442° E",
    },
    contact: {
      email: "tursunovdoniyorbek077@gmail.com",
      github: "https://github.com/doniyorbekddev",
      linkedin: "https://www.linkedin.com/in/doniyorbekdev/",
      instagram: "https://instagram.com/doniyorbekdev_",
      facebook: "https://www.facebook.com/tursunov.doniyorbek.5/",
      youtube: "https://www.youtube.com/@DoniyorbekDev",
      // Leave empty until a real URL is provided — empty links are hidden.
      telegram: "",
    },
  },

  metrics: [
    {
      value: "1+",
      label: "Years of Experience",
      detail: "Building web apps with React.js & Next.js",
    },
    {
      value: "2",
      label: "Full-stack Products",
      detail: "ResumeFlow & Academy CRM",
    },
    {
      value: "88%",
      label: "Test Coverage",
      detail: "Academy CRM backend (statements)",
    },
    {
      value: "2025",
      label: "Founded IT-Academy",
      detail: "Training the next generation of IT professionals",
    },
  ] as Metric[],

  skillCategories: [
    {
      title: "Frontend",
      description: "Clean, user-friendly interfaces built with modern React tooling.",
      skills: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "HTML5 & CSS3" },
        { name: "SASS" },
        { name: "Tailwind CSS" },
        { name: "Bootstrap" },
        { name: "Redux" },
        { name: "React Router" },
        { name: "React Hook Form" },
        { name: "Radix UI" },
      ],
    },
    {
      title: "Backend & Tooling",
      description: "Shipping full-stack products from database to deployment.",
      skills: [
        { name: "Firebase" },
        { name: "JWT Authentication" },
        { name: "Express.js" },
        { name: "Prisma & PostgreSQL" },
        { name: "Git & GitHub" },
        { name: "Webpack" },
        { name: "PNPM" },
        { name: "Netlify & Vercel" },
      ],
    },
    {
      title: "Design & Mentorship",
      description: "From Figma mockups to teaching students how to ship real projects.",
      skills: [
        { name: "Figma" },
        { name: "Pixso" },
        { name: "Programming Mentorship" },
        { name: "Practical Project Training" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "resume-flow",
      title: "ResumeFlow",
      subtitle: "AI-Powered CV & Resume Builder",
      category: "AI Platform",
      year: "2026",
      description: "A full-stack SaaS platform for building, customizing, and exporting professional A4 resumes with live preview, autosave, multiple templates, and bilingual EN/UZ support.",
      longDescription: "ResumeFlow guides users through an 8-step wizard and a split-screen editor to build professional resumes. All six A4 templates — Classic, Modern, Minimal, Executive, Creative, and ATS Friendly — share one data model, so users can switch designs without losing content. PDFs are rendered server-side with Puppeteer, and optional AI assistance (OpenAI or Google Gemini) helps write summaries, rewrite experience, and translate between English and Uzbek.",
      role: "Full-stack Developer",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "Express.js", "Prisma", "PostgreSQL"],
      metrics: "6 A4 templates · EN/UZ",
      featured: true,
      accentColor: "#0071E3",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
      githubUrl: "https://github.com/doniyorbekddev/resume-flow",
      highlights: [
        "8-step guided wizard and split-screen editor with undo/redo and debounced cloud autosave",
        "Server-side PDF export via Puppeteer with accurate A4 page breaks",
        "Secure auth: bcrypt hashing, HttpOnly session cookies, CSRF origin checks, per-user ownership",
      ],
    },
    {
      id: "academy-crm",
      title: "Academy CRM",
      subtitle: "Sales & Management System for Educational Centers",
      category: "Web App",
      year: "2026",
      description: "A CRM for educational centers covering leads, calls and follow-ups, sales funnel, courses, groups, students, payments, debts, reports, notifications, and an audit log.",
      longDescription: "Academy CRM is the day-to-day system for an educational center's sales and management teams. It covers the full journey from lead to enrolled student — Kanban lead pipeline, follow-up reminders, groups and attendance, payments and debt tracking — plus a director dashboard, teacher payroll, finance ledger, homework and exams, gamification, and 15 report types with CSV and Excel export.",
      role: "Full-stack Developer",
      tags: ["React", "TypeScript", "TanStack Query", "React Hook Form", "Express.js", "Prisma", "PostgreSQL", "Docker"],
      metrics: "209 backend tests · 88% coverage",
      featured: true,
      accentColor: "#34C759",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=80",
      demoUrl: "https://it-academycrm.uz/",
      githubUrl: "https://github.com/doniyorbekddev/crm",
      highlights: [
        "Role-based access control with a permissions matrix across 7 roles",
        "Director dashboard with clickable KPIs, sales funnel, and 6-month trends",
        "Automated alerts, audit log, global Ctrl+K search, and Excel/CSV export",
      ],
    },
  ] as Project[],

  experience: [
    {
      period: "2025 — Present",
      role: "Founder",
      company: "IT-Academy",
      location: "Uzbekistan",
      description: "Founded IT-Academy, an institution dedicated to training the next generation of IT professionals and fostering a community of learners passionate about technology.",
      technologies: ["Education", "Mentorship", "Community"],
    },
    {
      period: "2024",
      role: "Senior Instructor",
      company: "New Look Educational Center",
      location: "Uzbekistan",
      description: "Mentored students in programming and guided them to apply their skills in practical projects.",
      technologies: ["HTML", "CSS", "JavaScript", "React.js"],
    },
    {
      period: "2023 — 2024",
      role: "Frontend Developer",
      company: "FindWork",
      location: "Uzbekistan",
      description: "Developed various web applications with a focus on creating clean and user-friendly interfaces.",
      technologies: ["React.js", "JavaScript", "HTML", "CSS"],
    },
  ] as ExperienceItem[],
};
