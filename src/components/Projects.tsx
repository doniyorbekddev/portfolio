import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, Project } from '../../data/portfolioData';
import { 
  ArrowUpRight, 
  X, 
  ExternalLink, 
  Github, 
  Sparkles, 
  Check, 
  Layers, 
  Activity,
  Maximize2
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  // Only show filters for categories that actually have projects.
  const categories = ['All', ...Array.from(new Set(portfolioData.projects.map((p) => p.category)))];

  const filteredProjects = activeFilter === 'All'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <p className="text-xs font-semibold text-[#0071E3] uppercase tracking-widest mb-3">
            Portfolio Showcase
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight-apple text-[#1D1D1F]">
            Selected Works.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#86868B] max-w-xl">
            Full-stack web applications built with React, Next.js, and TypeScript — from AI-assisted tools to business systems.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F5F5F7] rounded-full self-start md:self-auto border border-black/[0.04]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === cat
                  ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                  : 'text-[#86868B] hover:text-[#1D1D1F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-white rounded-3xl border border-black/[0.06] overflow-hidden shadow-apple-card hover:shadow-apple-card-hover transition-all duration-500 flex flex-col cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            {/* Visual Card Mockup Area */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F5F7]">
              <img
                src={project.image}
                alt={`${project.title} — ${project.subtitle}`}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="apple-pill-btn bg-white/95 text-[#1D1D1F] text-xs px-4 py-2 font-medium shadow-md flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect Case Study</span>
                </span>
              </div>

              {/* Category & Year Floating Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-medium text-[#1D1D1F] shadow-sm">
                  {project.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-mono text-white">
                  {project.year}
                </span>
              </div>

              {/* Performance / Highlights Indicator */}
              {project.metrics && (
                <div className="absolute top-4 right-4 hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-medium text-white">
                  <Activity className="w-3 h-3 text-emerald-400" />
                  <span>{project.metrics}</span>
                </div>
              )}
            </div>

            {/* Content Caption */}
            <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-[#1D1D1F] tracking-tight-apple group-hover:text-[#0071E3] transition-colors">
                    {project.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-[#F5F5F7] group-hover:bg-[#0071E3] group-hover:text-white transition-all flex items-center justify-center text-[#86868B]">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-sm font-medium text-[#86868B] mt-1">
                  {project.subtitle}
                </p>

                <p className="text-sm text-[#1D1D1F]/70 mt-3 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Tags */}
              <div className="pt-6 mt-6 border-t border-black/[0.05] flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#FBFBFD] border border-black/[0.04] text-[#86868B]"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="text-[11px] font-medium px-2 py-1 text-[#86868B]">
                    +{project.tags.length - 4}
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Frosted Glass Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-apple-modal border border-black/[0.08] overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
            >
              {/* Modal Header Bar with Close Button */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-black/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0071E3]">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs text-[#86868B]">
                    Case Study • {selectedProject.year}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-black hover:text-white transition-colors flex items-center justify-center text-[#1D1D1F]"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                {/* Hero Image */}
                <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-[#F5F5F7] border border-black/[0.06]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight-apple text-[#1D1D1F]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-base text-[#86868B] mt-1 font-medium">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* Project Metadata Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.04]">
                  <div>
                    <div className="text-[11px] text-[#86868B] uppercase font-semibold">Role</div>
                    <div className="text-xs font-semibold text-[#1D1D1F] mt-0.5">{selectedProject.role}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#86868B] uppercase font-semibold">Timeline</div>
                    <div className="text-xs font-semibold text-[#1D1D1F] mt-0.5">{selectedProject.year}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#86868B] uppercase font-semibold">Impact</div>
                    <div className="text-xs font-semibold text-emerald-600 mt-0.5">{selectedProject.metrics || 'High-Impact'}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#86868B] uppercase font-semibold">Discipline</div>
                    <div className="text-xs font-semibold text-[#1D1D1F] mt-0.5">Design & Code</div>
                  </div>
                </div>

                {/* Long Description */}
                <div>
                  <h4 className="text-sm font-semibold text-[#1D1D1F] mb-2">Overview</h4>
                  <p className="text-sm text-[#1D1D1F]/80 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="text-sm font-semibold text-[#1D1D1F] mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#0071E3]" />
                    <span>Engineering & Interaction Highlights</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-[#1D1D1F]/80">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Full Badges */}
                <div>
                  <h4 className="text-sm font-semibold text-[#1D1D1F] mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#5856D6]" />
                    <span>Technologies & Tooling</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-medium border border-black/[0.04]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="p-6 bg-[#FBFBFD] border-t border-black/[0.06] flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-medium text-[#86868B] hover:text-[#1D1D1F] transition-colors"
                >
                  Back to Portfolio
                </button>

                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-pill-btn bg-white hover:bg-neutral-100 text-[#1D1D1F] border border-black/[0.08] text-xs px-4 py-2 shadow-sm flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Codebase</span>
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-pill-btn bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs px-5 py-2 font-medium shadow-sm flex items-center gap-1.5"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
