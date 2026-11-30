import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { ArrowDown, Copy, Check, Sparkles, Terminal, Layers } from 'lucide-react';

interface HeroProps {
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Subtle ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#0071E3]/5 via-[#5856D6]/5 to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-black/[0.06] shadow-apple-sm text-xs text-[#1D1D1F] font-medium mb-8 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[#86868B] font-normal">Status:</span>
          <span>{portfolioData.personal.status.label}</span>
        </motion.div>

        {/* Hero Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-[#1D1D1F] tracking-tight-apple leading-[1.08] max-w-4xl mx-auto font-sans"
        >
          <span className="sr-only">
            {portfolioData.personal.fullName} — {portfolioData.personal.title}.{' '}
          </span>
          Obsessive about craft.{' '}
          <span className="bg-gradient-to-r from-[#1D1D1F] via-[#434346] to-[#86868B] bg-clip-text text-transparent">
            Engineered with motion.
          </span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-lg sm:text-xl md:text-[22px] text-[#86868B] max-w-2xl mx-auto leading-relaxed font-normal"
        >
          Hello, I'm <span className="text-[#1D1D1F] font-medium">{portfolioData.personal.name}</span> — {portfolioData.personal.title}. 
          Crafting human-centric interfaces with Apple-grade precision and fluid spring physics.
        </motion.p>

        {/* Actions & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {/* Primary Action Button */}
          <a
            href="#projects"
            className="apple-pill-btn bg-[#1D1D1F] hover:bg-black text-white text-[15px] px-7 py-3.5 shadow-md hover:shadow-lg active:scale-98 transition-all flex items-center gap-2 group"
          >
            <span>Explore Selected Works</span>
            <ArrowDown className="w-4 h-4 text-[#86868B] group-hover:text-white transition-colors group-hover:translate-y-0.5 transform duration-200" />
          </a>

          {/* Secondary Action - Copy Email */}
          <button
            onClick={handleCopyEmail}
            className="apple-pill-btn bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border border-black/[0.08] text-[15px] px-6 py-3.5 shadow-apple-sm hover:shadow active:scale-98 transition-all flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-medium">Copied: {portfolioData.personal.contact.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#86868B]" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Interactive Floating Bento Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-20 max-w-4xl mx-auto rounded-3xl bg-white border border-black/[0.06] p-4 sm:p-6 shadow-apple-card relative overflow-hidden"
        >
          {/* Card Top Bar with macOS Window Dots */}
          <div className="flex items-center justify-between pb-4 border-b border-black/[0.04]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]/80 border border-[#E0443E]/50" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/80 border border-[#DEA123]/50" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]/80 border border-[#1AAB29]/50" />
              <span className="text-xs text-[#86868B] ml-2 font-mono hidden sm:inline">
                portfolio-craft.engine — 120fps
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#86868B]">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
                <span>Pixel-Perfect</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#5856D6]" />
                <span>Framer Motion</span>
              </span>
            </div>
          </div>

          {/* Interactive Core Preview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 text-left">
            <div className="p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.04] transition-transform hover:scale-[1.02]">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0071E3] flex items-center justify-center mb-3">
                <Terminal className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-semibold text-[#1D1D1F]">TypeScript & React</h4>
              <p className="text-xs text-[#86868B] mt-1">
                Clean, robust component architecture with zero compromises on type safety and reusability.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.04] transition-transform hover:scale-[1.02]">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-[#5856D6] flex items-center justify-center mb-3">
                <Layers className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-semibold text-[#1D1D1F]">Apple HIG & Bento UX</h4>
              <p className="text-xs text-[#86868B] mt-1">
                Spatial harmony, generous negative space, and intuitive tactile hierarchies.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FBFBFD] border border-black/[0.04] transition-transform hover:scale-[1.02]">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#34C759] flex items-center justify-center mb-3">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-semibold text-[#1D1D1F]">Fluid Physics</h4>
              <p className="text-xs text-[#86868B] mt-1">
                Silky spring physics with zero layout thrashing and butter-smooth frame rates.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
