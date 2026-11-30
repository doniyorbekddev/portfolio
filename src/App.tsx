import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';
import { ArrowUp } from 'lucide-react';

export function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#FBFBFD] text-[#1D1D1F] selection:bg-[#0071E3] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Apple-style Top Reading Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#0071E3] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Skip to main content link for keyboard & screen reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#1D1D1F] focus:text-white focus:text-xs focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <Navbar onOpenContact={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero />
        <BentoGrid />
        <Projects />
        <Experience />
      </main>

      {/* Footer & Contact Landmark */}
      <ContactSection />

      {/* Floating Scroll to Top Pill */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.08] text-[#1D1D1F] shadow-apple-card hover:bg-black hover:text-white transition-all flex items-center justify-center active:scale-95"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.2]" />
        </motion.button>
      )}
    </div>
  );
}

export default App;
