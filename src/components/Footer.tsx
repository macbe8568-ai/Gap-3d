import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { Mail, Instagram, Twitter, Linkedin, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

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

    // Marquee GSAP
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      duration: 30,
      ease: "none",
      repeat: -1
    });
  }, []);

  const socialLinks = [
    { icon: Instagram, name: "Instagram", href: "#" },
    { icon: Twitter, name: "Twitter", href: "#" },
    { icon: Linkedin, name: "LinkedIn", href: "#" }
  ];

  return (
    <footer id="contact" className="relative bg-bg pt-32 pb-12 overflow-hidden">
      {/* Background Video (Flipped) */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-bg to-transparent" />
      </div>

      <div className="relative z-10">
        {/* Marquee */}
        <div className="border-y border-white/5 py-8 overflow-hidden mb-24">
          <div ref={marqueeRef} className="flex whitespace-nowrap gap-12">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/10 tracking-tighter uppercase select-none">
                BUILDING THE FUTURE • 
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
            {/* Contact Form/CTA */}
            <div>
              <h2 className="text-6xl md:text-8xl font-display text-text-primary leading-[0.9] mb-12">
                Let's <span className="italic">start</span><br/>something.
              </h2>
              <a 
                href="mailto:hello@gap-association.com" 
                className="group relative inline-flex items-center gap-6 rounded-full border border-stroke bg-surface/50 p-2 pr-12 transition-all hover:pr-14"
              >
                <div className="w-16 h-16 rounded-full accent-gradient flex items-center justify-center text-text-primary">
                  <Mail size={24} />
                </div>
                <div className="absolute inset-[-1px] accent-gradient rounded-full -z-10 opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
                <span className="text-lg md:text-xl font-display italic text-text-primary">hello@gap-association.com</span>
              </a>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="space-y-6">
                <span className="text-[10px] text-muted uppercase tracking-[0.4em]">Visit us</span>
                <p className="text-sm text-text-primary/80 flex gap-3">
                  <MapPin size={18} className="text-muted flex-shrink-0" />
                  Loco Colony, Satna,<br/>Madhya Pradesh 485001
                </p>
                <p className="text-sm text-text-primary/80 flex gap-3">
                  <Phone size={18} className="text-muted flex-shrink-0" />
                  09090900xx
                </p>
              </div>
              <div className="space-y-6">
                <span className="text-[10px] text-muted uppercase tracking-[0.4em]">Hours</span>
                <ul className="text-sm space-y-2 text-text-primary/80">
                   <li className="flex justify-between"><span>Mon — Sat</span><span>10 am – 6 pm</span></li>
                   <li className="flex justify-between text-muted"><span>Sunday</span><span>Closed</span></li>
                </ul>
                <div className="pt-6">
                   <span className="text-[10px] text-muted uppercase tracking-[0.4em] block mb-4">Availability</span>
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs text-text-primary font-medium tracking-widest uppercase">Available for new projects</span>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-stroke">
            <div className="flex gap-8">
              {socialLinks.map(({ icon: Icon, name, href }) => (
                <a key={name} href={href} className="text-muted hover:text-text-primary transition-colors flex items-center gap-2 group">
                  <Icon size={18} className="group-hover:accent-gradient rounded-sm overflow-hidden" />
                  <span className="text-[10px] uppercase tracking-widest">{name}</span>
                </a>
              ))}
            </div>
            
            <p className="text-[10px] text-muted uppercase tracking-[0.2em]">
              © 2026 GAP Architect & Design Association. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
