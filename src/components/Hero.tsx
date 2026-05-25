import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';

import { smoothScroll } from '@/src/lib/utils';

const ROLES = ["Creative", "Architect", "Designer", "Visionary"];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const source = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(source);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = source;
    }

    // GSAP Entrance
    const tl = gsap.timeline();
    tl.to(".name-reveal", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      delay: 3.2,
      ease: "power3.out"
    })
    .to(".blur-in", {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out"
    }, "-=0.8");

    const roleInterval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);

    return () => clearInterval(roleInterval);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-grayscale-[0.2]" />
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] px-6 text-center mt-20">
        <motion.p
          className="text-xs text-muted uppercase tracking-[0.3em] mb-8 blur-in"
        >
          COLLECTION '26
        </motion.p>
        
        <h1 className="name-reveal text-6xl md:text-8xl lg:text-[10rem] font-display italic leading-[0.85] tracking-tighter text-text-primary mb-12">
          GAP Association
        </h1>

        <div className="blur-in space-y-6">
          <p className="text-xl md:text-3xl font-display text-text-primary/90">
            A{" "}
            <span className="inline-block relative overflow-hidden h-[1.2em] align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="block italic"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            firm in Satna.
          </p>

          <p className="text-sm md:text-base text-muted max-w-lg mx-auto leading-relaxed">
            Crafting soul-stirring environments where architecture meets artistry. 
            We design seamless spatial interactions that bring structures to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button 
              onClick={(e) => smoothScroll(e, '#work')}
              className="group relative overflow-hidden rounded-full bg-text-primary text-bg px-8 py-4 text-sm font-semibold transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">See Works</span>
              <div className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </button>
            <button 
              onClick={(e) => smoothScroll(e, '#contact')}
              className="group relative overflow-hidden rounded-full border-2 border-stroke bg-bg/20 backdrop-blur-sm text-text-primary px-8 py-4 text-sm font-semibold transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Reach out...</span>
              <div className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-10 transition-opacity -z-10 blur-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[10px] text-muted uppercase tracking-[0.4em] translate-x-[0.2em]">Scroll</span>
        <div className="w-px h-12 bg-stroke relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
