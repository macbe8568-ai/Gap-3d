import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Vikram Malhotra",
    role: "Homeowner, Emerald Heights",
    content: "GAP Association turned our vision into a living masterpiece. Their attention to spatial flow and lighting is simply unparalleled in the Satna region.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Sarah Jenkins",
    role: "CEO, Azure Corp",
    content: "The corporate office they designed for us hasn't just improved aesthetics; it has completely transformed our team's productivity and mental well-being.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Rajesh Sharma",
    role: "Developer, Urban Scapes",
    content: "Working with GAP is a masterclass in architectural integrity. They balance technical constraints with artistic freedom perfectly.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-bg py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-[10px] text-muted uppercase tracking-[0.4em] mb-4">Voices</span>
          <h2 className="text-4xl md:text-6xl font-display italic text-text-primary">
            Client <span className="not-italic">endorsements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-8 md:p-10 rounded-[2.5rem] bg-surface border border-stroke flex flex-col justify-between"
            >
              <Quote className="absolute top-8 right-8 text-white/5 w-12 h-12" />
              
              <div className="relative z-10">
                <p className="text-text-primary/80 leading-relaxed italic mb-12">
                  "{t.content}"
                </p>
              </div>

              <div className="flex items-center gap-4">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full object-cover border border-stroke" 
                />
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">{t.name}</h4>
                  <p className="text-[10px] text-muted uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
