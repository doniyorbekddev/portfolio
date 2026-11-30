import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'About & Bento', href: '#about' },
    { label: 'Selected Works', href: '#projects' },
    { label: 'Trajectory', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'apple-glass shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-3'
          : 'bg-[#FBFBFD]/80 backdrop-blur-md border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Monogram */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-[#1D1D1F] font-semibold text-base tracking-tight-apple hover:opacity-80 transition-opacity"
        >
          <span className="w-8 h-8 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center font-bold text-xs tracking-normal shadow-sm group-hover:scale-105 transition-transform">
            D
          </span>
          <span className="text-[17px] font-semibold font-sans tracking-tight">
            {portfolioData.personal.name}
          </span>
          <span className="hidden sm:inline-block text-xs text-[#86868B] font-normal px-2 py-0.5 rounded-full bg-black/[0.04]">
            Portfolio
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-[14px] font-normal text-[#1D1D1F]/80">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#0071E3] transition-colors relative py-1 hover:font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={portfolioData.personal.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#86868B] hover:text-[#1D1D1F] transition-colors px-2 py-1"
          >
            GitHub
          </a>
          <button
            onClick={() => {
              if (onOpenContact) {
                onOpenContact();
              } else {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="apple-pill-btn bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs px-4 py-2 font-medium shadow-sm hover:shadow active:scale-95 transition-all flex items-center gap-1.5"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#1D1D1F] hover:text-black focus:outline-none"
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden apple-glass border-b border-black/[0.06] px-6 py-5 flex flex-col gap-4 shadow-lg"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base text-[#1D1D1F] font-medium hover:text-[#0071E3] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between">
              <a
                href={portfolioData.personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#86868B] hover:text-[#1D1D1F]"
              >
                GitHub Profile
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenContact) onOpenContact();
                  else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="apple-pill-btn bg-[#0071E3] text-white text-xs px-4 py-2"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
