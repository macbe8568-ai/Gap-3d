import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn, smoothScroll } from '@/src/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scrollspy logic
      const sections = ['home', 'services', 'work', 'journal', 'booking', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services", id: "services" },
    { name: "Work", href: "#work", id: "work" },
    { name: "Journal", href: "#journal", id: "journal" },
    { name: "Booking", href: "#booking", id: "booking" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-3 sm:px-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3, duration: 0.8, ease: "circOut" }}
        className={cn(
          "flex items-center rounded-full backdrop-blur-xl border border-white/10 bg-surface/80 p-1.5 sm:p-2 transition-all duration-500 max-w-full overflow-hidden",
          isScrolled && "shadow-2xl shadow-black/60 border-white/20 bg-surface/90 translate-y-2"
        )}
      >
        {/* Logo Section */}
        <a 
          href="#" 
          onClick={(e) => smoothScroll(e, '#')}
          className="group relative flex items-center gap-2 sm:gap-3 pl-1 pr-3 sm:pr-4 border-r border-stroke flex-shrink-0"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full accent-gradient p-[1px] transition-transform duration-500 group-hover:rotate-180">
            <div className="w-full h-full bg-bg rounded-full flex items-center justify-center">
              <span className="font-display italic text-[9px] sm:text-[11px] text-text-primary">GAP</span>
            </div>
          </div>
          <span className="font-display italic text-[11px] sm:text-xs tracking-tighter text-text-primary hidden min-[400px]:block">
            Architect & Design
          </span>
        </a>

        {/* Links Container - Scrollable on mobile */}
        <div className="flex-1 overflow-x-auto no-scrollbar flex gap-0.5 px-1 sm:px-2 scroll-smooth">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
              className={cn(
                "relative text-[9px] sm:text-[10px] font-medium sm:tracking-[0.2em] rounded-full px-3 sm:px-4 py-2 transition-all uppercase tracking-[0.15em] flex-shrink-0",
                activeSection === link.id 
                  ? "text-text-primary" 
                  : "text-muted hover:text-text-primary hover:bg-stroke/30"
              )}
            >
              {activeSection === link.id && (
                <motion.div 
                  layoutId="nav-active"
                  className="absolute inset-x-0 inset-y-1 bg-stroke/50 rounded-full -z-10 border border-white/5"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {link.name}
            </a>
          ))}
        </div>

        <div className="w-px h-4 bg-stroke mx-1 flex-shrink-0" />

        {/* Contact CTA */}
        <a 
          href="#contact" 
          onClick={(e) => smoothScroll(e, '#contact')}
          className="group relative mr-1 overflow-hidden rounded-full py-2 px-3 sm:px-5 flex-shrink-0 transition-all"
        >
          {activeSection === 'contact' ? (
            <motion.div 
              layoutId="nav-active"
              className="absolute inset-0 bg-stroke/50 rounded-full -z-10 border border-white/5"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          ) : (
            <div className="absolute inset-0 bg-stroke/30 group-hover:bg-stroke/50 transition-colors rounded-full -z-10" />
          )}
          <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 italic text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-text-primary whitespace-nowrap">
            Say hi <span className="not-italic opacity-50 hidden sm:inline">↗</span>
          </span>
        </a>
      </motion.div>
    </nav>
  );
}
