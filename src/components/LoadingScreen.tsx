import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const WORDS = ["Design", "Create", "Inspire"];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const duration = 2700;
    const interval = 20;
    const totalSteps = duration / interval;
    const increment = 100 / totalSteps;

    const counterTimer = setInterval(() => {
      setCount((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(counterTimer);
          return 100;
        }
        return next;
      });
    }, interval);

    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 900);

    return () => {
      clearInterval(counterTimer);
      clearInterval(wordTimer);
    };
  }, []);

  useEffect(() => {
    if (count === 100) {
      setTimeout(() => {
        onComplete();
      }, 400);
    }
  }, [count, onComplete]);

  return (
    <div id="loading-screen" className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-12 overflow-hidden">
      {/* Top Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-start"
      >
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          Portfolio
        </span>
        <span className="text-xs text-muted uppercase tracking-[0.3em] text-right">
          GAP Architect & Design<br/>Association
        </span>
      </motion.div>

      {/* Center Word Cycle */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.h2
            key={wordIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/80"
          >
            {WORDS[wordIndex]}
          </motion.h2>
        </AnimatePresence>
      </div>

      {/* Bottom Counter & Bar */}
      <div className="space-y-8">
        <div className="flex justify-end">
          <span className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums">
            {Math.floor(count).toString().padStart(3, "0")}
          </span>
        </div>
        <div className="relative w-full h-[3px] bg-stroke/50 overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full accent-gradient"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: count / 100 }}
            style={{ transformOrigin: 'left', boxShadow: '0 0 8px rgba(137, 170, 204, 0.35)' }}
          />
        </div>
      </div>
    </div>
  );
}
