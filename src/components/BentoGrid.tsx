import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { 
  MapPin, 
  Clock, 
  Code2, 
  Palette, 
  Zap, 
  Sparkles, 
  Compass, 
  Cpu, 
  Layers, 
  ArrowUpRight
} from 'lucide-react';

export const BentoGrid: React.FC = () => {
  const [time, setTime] = useState<string>('');
  const [activeTab, setActiveTab] = useState<number>(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: portfolioData.personal.location.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-semibold text-[#0071E3] uppercase tracking-widest mb-3">
          Behind the Craft
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight-apple text-[#1D1D1F]">
          Engineered down to the last pixel.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#86868B] leading-relaxed">
          Design and code as one continuous process — from the first Figma frame to a working product.
        </p>
      </div>

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
        
        {/* Bento 1: Philosophy & Story (Col 7) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-black/[0.06] shadow-apple-card flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50/60 to-transparent rounded-bl-full pointer-events-none -z-0" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] text-xs font-medium text-[#1D1D1F] mb-6">
              <Compass className="w-3.5 h-3.5 text-[#0071E3]" />
              <span>Engineering Philosophy</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight-apple leading-snug">
              "Simple can be harder than complex. You have to work hard to get your thinking clean."
            </h3>
            
            <p className="mt-4 text-[#86868B] text-base leading-relaxed">
              I believe the best interfaces feel simple and obvious. I keep components small and reusable, layouts clear, and code readable — the same habits I teach my students.
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-black/[0.05] flex items-center justify-between relative z-10">
            <div>
              <div className="text-sm font-semibold text-[#1D1D1F]">{portfolioData.personal.fullName}</div>
              <div className="text-xs text-[#86868B]">{portfolioData.personal.title}</div>
            </div>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:text-[#0077ED] transition-colors"
            >
              <span>View Works</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Bento 2: Key Career Metrics (Col 5) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-5 bg-white rounded-3xl p-8 border border-black/[0.06] shadow-apple-card flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] text-xs font-medium text-[#1D1D1F]">
              <Cpu className="w-3.5 h-3.5 text-[#5856D6]" />
              <span>Career Benchmarks</span>
            </div>
            <span className="text-[11px] font-mono text-[#86868B] uppercase">At a Glance</span>
          </div>

          {/* 2x2 Metric Grid */}
          <div className="grid grid-cols-2 gap-4 my-auto">
            {portfolioData.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.04] transition-all hover:bg-white hover:border-black/[0.08]"
              >
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] font-sans">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold text-[#1D1D1F] mt-1">
                  {metric.label}
                </div>
                <div className="text-[11px] text-[#86868B] mt-0.5 leading-tight">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>

        </motion.div>

        {/* Bento 3: Live Location & Timezone (Col 4) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-4 bg-white rounded-3xl p-7 border border-black/[0.06] shadow-apple-card flex flex-col justify-between relative overflow-hidden"
        >
          {/* Subtle map grid styling */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#1D1D1F_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#86868B]">
                <MapPin className="w-3.5 h-3.5 text-[#FF2D55]" />
                <span>Base Location</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="text-xl font-bold text-[#1D1D1F] tracking-tight">
              {portfolioData.personal.location.city}, {portfolioData.personal.location.country}
            </div>
            <div className="text-xs font-mono text-[#86868B] mt-1">
              {portfolioData.personal.location.coordinates}
            </div>
          </div>

          {/* Live Clock Card */}
          <div className="mt-8 pt-6 border-t border-black/[0.05] relative z-10">
            <div className="flex items-center gap-2 text-xs text-[#86868B] mb-1">
              <Clock className="w-3.5 h-3.5 text-[#0071E3]" />
              <span>Local Time ({portfolioData.personal.location.city})</span>
            </div>
            <div className="text-2xl font-mono font-semibold text-[#1D1D1F] tracking-tight">
              {time || '12:00:00 PM'}
            </div>
            <div className="mt-2 text-xs text-[#86868B]">
              Open for asynchronous collaboration worldwide.
            </div>
          </div>
        </motion.div>

        {/* Bento 4: Interactive Tech Stack (Col 8) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-8 bg-white rounded-3xl p-7 sm:p-8 border border-black/[0.06] shadow-apple-card flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] text-xs font-medium text-[#1D1D1F]">
                <Code2 className="w-3.5 h-3.5 text-[#0071E3]" />
                <span>Interactive Tech Stack</span>
              </div>

              {/* Category Tab Pills */}
              <div className="flex items-center gap-1.5 p-1 bg-[#F5F5F7] rounded-full text-xs">
                {portfolioData.skillCategories.map((category, idx) => (
                  <button
                    key={category.title}
                    onClick={() => setActiveTab(idx)}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      activeTab === idx
                        ? 'bg-white text-[#1D1D1F] shadow-sm'
                        : 'text-[#86868B] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {category.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Category Description */}
            <p className="text-xs text-[#86868B] mb-5">
              {portfolioData.skillCategories[activeTab].description}
            </p>

            {/* Skills Pills */}
            <div className="flex flex-wrap gap-2">
              {portfolioData.skillCategories[activeTab].skills.map((skill) => (
                <span
                  key={skill.name}
                  className="px-3.5 py-1.5 rounded-full bg-[#FBFBFD] border border-black/[0.06] text-xs font-medium text-[#1D1D1F] hover:bg-black hover:text-white transition-all cursor-default"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Highlights */}
          <div className="pt-6 mt-6 border-t border-black/[0.05] flex flex-wrap items-center justify-between gap-4 text-xs text-[#86868B]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-purple-600" />
                <span>Figma</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                <span>Responsive UI</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Clean Code</span>
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#1D1D1F]">React.js · Next.js</span>
          </div>
        </motion.div>

        {/* Bento 5: Apple Design Principles Banner (Col 12) */}
        <div className="md:col-span-12 rounded-3xl bg-gradient-to-r from-[#1D1D1F] to-[#2D2D2F] text-white p-8 sm:p-10 shadow-apple-card flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white/90 mb-4 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>How I Work</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight-apple">
              Clear interfaces, clean code, practical teaching.
            </h3>
            <p className="mt-2 text-sm text-[#86868B] leading-relaxed">
              From the first Figma frame to deployment — and helping students do the same through hands-on projects at IT-Academy.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto apple-pill-btn bg-white hover:bg-neutral-100 text-[#1D1D1F] text-xs px-6 py-3 font-semibold transition-all shadow-sm active:scale-95 text-center"
            >
              Inspect Selected Projects
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto apple-pill-btn bg-white/10 hover:bg-white/20 text-white text-xs px-6 py-3 font-medium transition-all text-center"
            >
              Discuss a Project
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
