import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { Share2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EXPLORATIONS = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1556912177-c54030639a09?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1616486341353-c5833211e993?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&q=80&w=800"
];

export default function Explorations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Parallax Columns
    gsap.to(leftColRef.current, {
      y: -300,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });

    gsap.to(rightColRef.current, {
      y: 300,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[200vh] bg-bg py-32 overflow-hidden">
      {/* Pinned Text Content */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 pointer-events-none">
        <div className="text-center max-w-2xl px-6">
          <motion.span 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-[10px] text-muted uppercase tracking-[0.4em] mb-4 block"
          >
            Explorations
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display italic text-text-primary text-glow mb-8"
          >
            Visual <span className="not-italic">playground</span>
          </motion.h2>
          <motion.p
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-muted text-sm max-w-xs mx-auto mb-12 pointer-events-auto"
          >
            A collection of experimental spaces, lighting studies, and material moodboards from the GAP lab.
          </motion.p>
          <button className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-white/10 bg-surface/50 backdrop-blur-xl px-8 py-4 text-xs uppercase tracking-widest hover:border-white/30 transition-all">
             See Dribbble <Share2 size={14} />
          </button>
        </div>
      </div>

      {/* Floating Image Columns */}
      <div className="absolute inset-x-0 bottom-0 top-0 max-w-[1400px] mx-auto px-6 md:px-12 pointer-events-none">
        <div className="grid grid-cols-2 gap-12 md:gap-40 h-full">
          {/* Left Column */}
          <div ref={leftColRef} className="flex flex-col gap-12 md:gap-48 pt-[20vh]">
            {EXPLORATIONS.slice(0, 3).map((img, i) => (
              <div key={i} className="aspect-square w-full max-w-[320px] rounded-3xl overflow-hidden pointer-events-auto rotate-[-3deg] hover:rotate-0 transition-transform duration-500 border border-stroke">
                <img src={img} alt="Exploration" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div ref={rightColRef} className="flex flex-col gap-12 md:gap-48 pt-[40vh] items-end">
            {EXPLORATIONS.slice(3, 6).map((img, i) => (
              <div key={i} className="aspect-square w-full max-w-[320px] rounded-3xl overflow-hidden pointer-events-auto rotate-[3deg] hover:rotate-0 transition-transform duration-500 border border-stroke">
                <img src={img} alt="Exploration" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
