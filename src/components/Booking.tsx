import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(prev => prev + 1);
    }, 1500);
  };

  return (
    <section id="booking" className="bg-bg py-24 md:py-40">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="relative rounded-[3rem] overflow-hidden bg-surface border border-stroke p-8 md:p-16 lg:p-24">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] accent-gradient blur-[120px] opacity-10 rounded-full translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-[10px] text-muted uppercase tracking-[0.4em] mb-4 block">Consultation</span>
              <h2 className="text-5xl md:text-7xl font-display italic text-text-primary leading-[1.1] mb-8">
                Reserve your <span className="not-italic">session</span>
              </h2>
              <p className="text-muted text-lg mb-12 max-w-sm">
                Begin your journey towards a bespoke environment. Our experts will contact you for a deep-dive briefing.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-bg border border-stroke flex items-center justify-center flex-shrink-0">
                    <Clock size={16} className="text-muted" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-text-primary mb-2">Studio Hours</h4>
                    <p className="text-sm text-muted">Mon — Sat: 10:00 AM — 06:00 PM</p>
                    <p className="text-sm text-muted">Sunday: Closed</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-bg border border-stroke flex items-center justify-center flex-shrink-0">
                    <Calendar size={16} className="text-muted" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-text-primary mb-2">Location</h4>
                    <p className="text-sm text-muted">Satna, Madhya Pradesh, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="bg-bg/50 backdrop-blur-xl border border-stroke rounded-[2rem] p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div>
                        <label className="text-[10px] text-muted uppercase tracking-[0.4em] mb-4 block">Select Expertise</label>
                        <div className="grid grid-cols-2 gap-3">
                          {["Interior", "Architecture", "Landscape", "Consulting"].map(item => (
                            <button key={item} className="p-4 rounded-2xl border border-stroke hover:border-white/20 hover:bg-surface text-[11px] uppercase tracking-widest text-muted hover:text-text-primary transition-all">
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <input 
                          type="text" 
                          placeholder="YOUR NAME" 
                          className="w-full bg-surface border border-stroke rounded-2xl p-4 text-xs uppercase tracking-widest focus:border-white/30 transition-all outline-none"
                        />
                        <input 
                          type="email" 
                          placeholder="EMAIL ADDRESS" 
                          className="w-full bg-surface border border-stroke rounded-2xl p-4 text-xs uppercase tracking-widest focus:border-white/30 transition-all outline-none"
                        />
                      </div>

                      <button 
                        onClick={handleNext}
                        disabled={loading}
                        className="w-full h-14 rounded-full accent-gradient text-text-primary text-xs uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-2 group transition-transform active:scale-95"
                      >
                        {loading ? "Processing..." : "Continue"} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 rounded-full accent-gradient flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-500/20">
                        <CheckCircle2 size={40} className="text-text-primary" />
                      </div>
                      <h3 className="text-3xl font-display italic text-text-primary mb-4">Request sent.</h3>
                      <p className="text-muted text-sm leading-relaxed max-w-[200px] mx-auto">
                        We have received your brief. A designer will reach out within 24 hours.
                      </p>
                      <button 
                        onClick={() => setStep(1)}
                        className="mt-12 text-[10px] text-muted uppercase tracking-[0.4em] hover:text-text-primary transition-colors"
                      >
                        Start another request
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
