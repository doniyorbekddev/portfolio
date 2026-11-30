import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { 
  Copy, 
  Check, 
  Send, 
  Github, 
  Linkedin, 
  Mail, 
  MessageCircle, 
  ArrowUpRight,
  Heart
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setFormSent(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setFormSent(false);
    }, 4000);
  };

  return (
    <footer id="contact" className="pt-24 pb-12 border-t border-black/[0.06] bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Main Giant Call to Action */}
        <div className="bg-white rounded-3xl p-8 sm:p-14 lg:p-16 border border-black/[0.06] shadow-apple-card mb-16 relative overflow-hidden">
          {/* Subtle decorative background gradient */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl">
            <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-widest mb-3 inline-block">
              Get in Touch
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight-apple text-[#1D1D1F] leading-[1.08]">
              Let’s build something extraordinary together.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#86868B] leading-relaxed max-w-2xl">
              Whether you are launching a 0-to-1 product, scaling an enterprise frontend architecture, or seeking advisory on design systems and fluid micro-interactions — my inbox is always open.
            </p>

            {/* One-click email copy bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyEmail}
                className="apple-pill-btn bg-[#1D1D1F] hover:bg-black text-white text-sm px-6 py-3.5 shadow-sm active:scale-95 transition-all flex items-center gap-2.5"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Email Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-neutral-400" />
                    <span>Copy: {portfolioData.personal.contact.email}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${portfolioData.personal.contact.email}`}
                className="apple-pill-btn bg-white hover:bg-[#F5F5F7] text-[#0071E3] border border-black/[0.08] text-sm px-6 py-3.5 font-medium shadow-apple-sm transition-all flex items-center gap-2"
              >
                <span>Direct Mail Client</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Clean Contact Form & Direct Links Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-14 pt-10 border-t border-black/[0.05]">
            
            {/* Quick Interactive Inquiry Form (Col 7) */}
            <div className="lg:col-span-7">
              <h3 className="text-sm font-semibold text-[#1D1D1F] mb-4">
                Quick Project Inquiry
              </h3>

              {formSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200/60 text-emerald-900"
                >
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Message received with gratitude!</span>
                  </div>
                  <p className="text-xs text-emerald-700 mt-1">
                    Thank you, {name || 'friend'}. I typically respond within 12 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="name"
                      aria-label="Your Name"
                      autoComplete="name"
                      placeholder="Your Name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-black/[0.08] text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-[#0071E3] transition-all"
                    />
                    <input
                      type="email"
                      name="email"
                      aria-label="Your Email Address"
                      autoComplete="email"
                      placeholder="Your Email Address"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-black/[0.08] text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-[#0071E3] transition-all"
                    />
                  </div>
                  <textarea
                    rows={3}
                    name="message"
                    aria-label="Project inquiry message"
                    placeholder="Tell me a bit about your product, timeline, or idea..."
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FBFBFD] border border-black/[0.08] text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-[#0071E3] transition-all resize-none"
                  />
                  <button
                    type="submit"
                    className="apple-pill-btn bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs px-6 py-2.5 font-medium shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <span>Send Inquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Connect & Social Links (Col 5) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#1D1D1F] mb-4">
                  Channels & Networks
                </h3>
                
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={portfolioData.personal.contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:bg-white hover:border-black/[0.1] hover:shadow-apple-sm transition-all flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-[#0071E3] flex items-center justify-center">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">Telegram</div>
                      <div className="text-[11px] text-[#86868B]">Instant chat</div>
                    </div>
                  </a>

                  <a
                    href={portfolioData.personal.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:bg-white hover:border-black/[0.1] hover:shadow-apple-sm transition-all flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-neutral-100 text-[#1D1D1F] flex items-center justify-center">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">GitHub</div>
                      <div className="text-[11px] text-[#86868B]">Open source</div>
                    </div>
                  </a>

                  <a
                    href={portfolioData.personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:bg-white hover:border-black/[0.1] hover:shadow-apple-sm transition-all flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">LinkedIn</div>
                      <div className="text-[11px] text-[#86868B]">Trajectory</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${portfolioData.personal.contact.email}`}
                    className="p-3.5 rounded-2xl bg-[#FBFBFD] border border-black/[0.05] hover:bg-white hover:border-black/[0.1] hover:shadow-apple-sm transition-all flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">Direct Email</div>
                      <div className="text-[11px] text-[#86868B]">doniyorbek@...</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Status Note */}
              <div className="mt-6 pt-4 border-t border-black/[0.04] text-xs text-[#86868B]">
                Available for freelance contracts, fractional engineering leadership, and strategic product design.
              </div>
            </div>

          </div>
        </div>

        {/* Minimalist Apple Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-[#86868B]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span>Crafted with pure care, React, Tailwind & Framer Motion</span>
            <span className="inline-flex items-center gap-1 text-[#1D1D1F] font-medium">
              <span>Apple HIG Inspired</span>
              <Heart className="w-3 h-3 text-[#FF2D55] fill-current" />
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
