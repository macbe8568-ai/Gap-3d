import { motion } from 'motion/react';
import { ArrowUpRight, Clock } from 'lucide-react';

const ENTRIES = [
  {
    title: "The Art of Natural Light",
    category: "Insights",
    date: "MAR 20, 2026",
    readTime: "5 MIN",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=300"
  },
  {
    title: "Bespoke Furniture Trends",
    category: "Design",
    date: "FEB 12, 2026",
    readTime: "8 MIN",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=300"
  },
  {
    title: "Sustainability in Concrete",
    category: "Materials",
    date: "JAN 05, 2026",
    readTime: "4 MIN",
    image: "https://images.unsplash.com/photo-1518481612222-68bbe828eba1?auto=format&fit=crop&q=80&w=300"
  }
];

export default function Journal() {
  return (
    <section id="journal" className="bg-bg py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display text-text-primary leading-tight">
              Recent <span className="italic">thoughts</span>
            </h2>
          </div>
          <button className="text-xs uppercase tracking-widest text-muted hover:text-text-primary flex items-center gap-2 border-b border-stroke pb-1">
             Read all entries <ArrowUpRight size={14} />
          </button>
        </motion.div>

        <div className="space-y-4">
          {ENTRIES.map((entry, index) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col md:flex-row items-center gap-6 p-4 md:p-6 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] md:rounded-full transition-all duration-500 hover:border-white/20"
            >
              <div className="w-full md:w-32 h-32 md:h-16 rounded-[32px] md:rounded-full overflow-hidden flex-shrink-0">
                <img src={entry.image} alt={entry.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              
              <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4 text-center md:text-left px-4">
                <div>
                  <span className="text-[10px] text-muted uppercase tracking-[0.3em]">{entry.category}</span>
                  <h3 className="text-xl md:text-2xl font-display text-text-primary group-hover:italic transition-all">{entry.title}</h3>
                </div>
                
                <div className="flex items-center justify-center md:justify-end gap-8 text-muted text-[10px] tracking-widest uppercase">
                  <div className="flex items-center gap-2">
                    <Clock size={12} /> {entry.readTime}
                  </div>
                  <div>{entry.date}</div>
                  <div className="hidden md:flex w-10 h-10 rounded-full border border-stroke items-center justify-center group-hover:accent-gradient group-hover:border-transparent transition-all">
                    <ArrowUpRight size={16} className="text-text-primary" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
