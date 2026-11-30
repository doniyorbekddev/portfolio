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
    fullName: "Doniyorbek Ergashev",
    title: "Senior Frontend Engineer & UI/UX Designer",
    tagline: "Building digital experiences with Apple-grade precision and fluid motion.",
    bio: "Obsessed with the subtle details that turn good software into unforgettable experiences. Specializing in high-performance web applications, bespoke design systems, and micro-interactions powered by fluid physics.",
    status: {
      available: true,
      label: "Available for select opportunities & consulting",
    },
    location: {
      city: "Tashkent",
      country: "Uzbekistan",
      timezone: "Asia/Tashkent",
      coordinates: "41.2995° N, 69.2401° E",
    },
    contact: {
      email: "doniyorbek@example.com",
      github: "https://github.com/doniyorbekddev",
      linkedin: "https://linkedin.com",
      telegram: "https://t.me",
      twitter: "https://twitter.com",
    },
  },

  metrics: [
    {
      value: "5+",
      label: "Years of Craft",
      detail: "Shipping production-grade software",
    },
    {
      value: "20+",
      label: "Products Shipped",
      detail: "From 0-to-1 startups to enterprise systems",
    },
    {
      value: "120fps",
      label: "Fluid Motion",
      detail: "Optimized spring physics & Core Web Vitals",
    },
    {
      value: "99.8%",
      label: "Design Fidelity",
      detail: "Pixel-perfect translation from Figma to Code",
    },
  ] as Metric[],

  skillCategories: [
    {
      title: "Frontend Engineering",
      description: "Modern, performant web platforms built with clean architecture.",
      skills: [
        { name: "React 19 / 18" },
        { name: "Next.js (App Router)" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
        { name: "Framer Motion" },
        { name: "Vite" },
        { name: "State (Zustand / Redux)" },
        { name: "TanStack Query" },
        { name: "WebGL / Three.js Basics" },
        { name: "GraphQL & REST APIs" },
      ],
    },
    {
      title: "UI/UX & Design Systems",
      description: "Crafting interfaces that feel natural, tactile, and effortless.",
      skills: [
        { name: "Apple HIG Principles" },
        { name: "Design Systems & Tokens" },
        { name: "Figma & Auto Layout" },
        { name: "Fluid Micro-interactions" },
        { name: "Typography & Spatial Grids" },
        { name: "Accessibility (WCAG 2.1)" },
        { name: "Tactile Prototyping" },
      ],
    },
    {
      title: "Performance & Quality",
      description: "Fast by default. Zero jank, minimal bundle size, reliable builds.",
      skills: [
        { name: "Core Web Vitals 100/100" },
        { name: "Sub-millisecond Render Paths" },
        { name: "Bundle Splitting & Lazy Loading" },
        { name: "SEO & Social OpenGraph" },
        { name: "CI/CD & Automated Testing" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "aether-os",
      title: "Aether OS",
      subtitle: "Spatial Web Desktop Experience",
      category: "Web App",
      year: "2024",
      description: "A spatial browser desktop inspired by visionOS, featuring frosted-glass window management, physics-based gesture navigation, and real-time audio visualization.",
      longDescription: "Aether OS reimagines the personal computing desktop for the modern web browser. Designed with meticulous attention to spatial depth, realistic refraction shaders, and fluid spring animations, it features responsive multi-window docking, an integrated command palette, and spatial audio feedback.",
      role: "Lead Frontend Engineer & Interaction Designer",
      tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Web Audio API"],
      metrics: "60-120 FPS on all modern displays",
      featured: true,
      accentColor: "#0071E3",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
      demoUrl: "https://apple.com",
      githubUrl: "https://github.com",
      highlights: [
        "Dynamic blur layering mimicking Apple's material design system",
        "Compound spring physics engine for window dragging, resizing, and docking",
        "Sub-15ms interaction latency with zero frame drops during heavy animations",
      ],
    },
    {
      id: "luminary-studio",
      title: "Luminary Studio",
      subtitle: "AI Creative Canvas & Node Editor",
      category: "AI Platform",
      year: "2024",
      description: "Infinite collaborative canvas for generative image and video workflows. Engineered with high-performance HTML5 Canvas and GPU-accelerated rendering.",
      longDescription: "Luminary Studio gives digital artists and creative directors an intuitive, infinite playground for orchestrating generative AI pipelines. Built from the ground up with custom pan-and-zoom matrix math, dynamic bezier connectors, and low-latency node evaluation.",
      role: "Frontend Architect",
      tags: ["Next.js", "TypeScript", "Canvas API", "Zustand", "Tailwind CSS"],
      metrics: "50,000+ interactive nodes handled smoothly",
      featured: true,
      accentColor: "#5856D6",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1600&q=80",
      demoUrl: "https://apple.com",
      githubUrl: "https://github.com",
      highlights: [
        "Custom spatial quadtree spatial indexing for instantaneous node culling",
        "Apple Pencil / stylus pressure sensitivity and gesture recognition",
        "Modular plug-and-play node ecosystem with instant undo/redo state",
      ],
    },
    {
      id: "pulse-health",
      title: "Pulse Health",
      subtitle: "Cardiovascular Telemetry & Insight Engine",
      category: "Mobile & Web",
      year: "2023",
      description: "A biometric health dashboard inspired by Apple Health and watchOS. Transforms complex multi-sensor ECG and HRV data into calm, legible visual stories.",
      longDescription: "Healthcare software doesn't have to look sterile or clinical. Pulse Health introduces a human-first aesthetic to clinical telemetry: high-density vital graphs, soothing ambient backgrounds that reflect circadian cycles, and instant anomaly detection alerts.",
      role: "Senior UI/UX & Frontend Engineer",
      tags: ["React", "TypeScript", "D3.js", "Tailwind CSS", "Framer Motion"],
      metrics: "Used by 12,000+ active cardiology patients",
      featured: true,
      accentColor: "#FF2D55",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
      demoUrl: "https://apple.com",
      githubUrl: "https://github.com",
      highlights: [
        "Real-time streaming ECG waveform with dynamic SVG hardware acceleration",
        "Dark & Light mode meticulously calibrated to medical monitor standards",
        "WCAG AAA compliance across all high-contrast biometric color schemes",
      ],
    },
    {
      id: "nova-pay",
      title: "Nova Pay",
      subtitle: "Next-Generation Global Treasury & Card",
      category: "Design System",
      year: "2023",
      description: "Minimalist corporate financial platform. Features interactive 3D metallic card rendering, instant FX swaps, and frictionless approval flows.",
      longDescription: "Nova Pay was designed to make corporate spend feel effortless. Drawing inspiration from the Apple Card titanium finish, the platform renders dynamic virtual cards that respond to device tilt and cursor position, paired with instant multi-currency settlement.",
      role: "Design Systems Engineer",
      tags: ["React", "Tailwind CSS", "Three.js", "Framer Motion", "Stripe API"],
      metrics: "$180M+ monthly transactions processed",
      featured: false,
      accentColor: "#34C759",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1600&q=80",
      demoUrl: "https://apple.com",
      githubUrl: "https://github.com",
      highlights: [
        "Physical PBR shader simulating iridescent brushed titanium under dynamic lighting",
        "Micro-interaction feedback for OTP entry, card locks, and biometric authorization",
        "Comprehensive Figma-to-code design tokens synchronized via automated CI",
      ],
    },
  ] as Project[],

  experience: [
    {
      period: "2023 — Present",
      role: "Lead Frontend Engineer & UI Architect",
      company: "Apex Design Labs",
      location: "Remote",
      description: "Directing the frontend architecture and interactive motion language for next-gen SaaS and consumer web platforms. Mentoring a team of 6 engineers and maintaining the unified design system.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    },
    {
      period: "2021 — 2023",
      role: "Senior Frontend Engineer",
      company: "Starlight Digital",
      location: "Tashkent",
      description: "Spearheaded user experience redesigns for high-volume enterprise fintech clients, reducing onboarding drop-off by 34% and achieving 100/100 Core Web Vitals across critical conversion paths.",
      technologies: ["TypeScript", "React", "State Architecture", "Design Systems"],
    },
    {
      period: "2019 — 2021",
      role: "UI/UX & Frontend Developer",
      company: "Vertex Interactive",
      location: "Tashkent",
      description: "Crafted bespoke marketing web experiences and client web applications with heavy focus on fluid micro-interactions, responsive typography, and accessibility.",
      technologies: ["JavaScript", "React", "CSS3 / Sass", "Figma"],
    },
  ] as ExperienceItem[],
};
