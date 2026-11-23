import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { Briefcase, ArrowUpRight } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 max-w-6xl mx-auto px-6">
      <div className="max-w-2xl mb-14">
        <p className="text-xs font-semibold text-[#0071E3] uppercase tracking-widest mb-3">
          Experience & Trajectory
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight-apple text-[#1D1D1F]">
          A track record of high-impact shipping.
        </h2>
        <p className="mt-3 text-base sm:text-lg text-[#86868B]">
          Leading frontend engineering teams and delivering resilient, design-driven software across startups and scale-ups.
        </p>
      </div>

      <div className="space-y-6">
        {portfolioData.experience.map((item, index) => (
          <motion.div
            key={item.company + item.period}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-black/[0.06] shadow-apple-card hover:shadow-apple-card-hover transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-[#0071E3]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
                      {item.role}
                    </h3>
                    <div className="text-sm font-medium text-[#86868B]">
                      <span className="text-[#1D1D1F] font-semibold">{item.company}</span> • {item.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="inline-flex self-start md:self-auto px-3.5 py-1.5 rounded-full bg-[#F5F5F7] text-xs font-mono font-medium text-[#1D1D1F]">
                {item.period}
              </div>
            </div>

            <p className="mt-6 text-sm sm:text-base text-[#1D1D1F]/75 leading-relaxed max-w-3xl">
              {item.description}
            </p>

            <div className="mt-6 pt-6 border-t border-black/[0.04] flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-full bg-[#FBFBFD] border border-black/[0.05] text-[#86868B]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Career Resume / Recommendations note */}
      <div className="mt-10 p-6 rounded-2xl bg-white/60 border border-black/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs text-[#86868B] text-center sm:text-left">
          Looking for a complete chronological resume, client references, or technical leadership deep-dives?
        </span>
        <a
          href={`mailto:${portfolioData.personal.contact.email}?subject=Resume & Leadership Inquiry`}
          className="apple-pill-btn bg-white hover:bg-black hover:text-white text-[#1D1D1F] border border-black/[0.08] text-xs px-4 py-2 font-medium shadow-sm transition-all flex items-center gap-1.5 shrink-0"
        >
          <span>Request Full CV / Case Studies</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
