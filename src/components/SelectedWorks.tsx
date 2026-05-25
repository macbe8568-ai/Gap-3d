import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    title: "Minimalist Villa",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    cols: "md:col-span-7",
    aspect: "aspect-[16/10]"
  },
  {
    title: "Azure Corporate",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
    cols: "md:col-span-5",
    aspect: "aspect-[4/5]"
  },
  {
    title: "Urban Loft",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1200",
    cols: "md:col-span-5",
    aspect: "aspect-[4/5]"
  },
  {
    title: "Serene Boutique",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1571011234237-4523a1a8c991?auto=format&fit=crop&q=80&w=1200",
    cols: "md:col-span-7",
    aspect: "aspect-[16/10]"
  }
];

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 md:mb-24"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Selected Work</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-text-primary leading-tight">
              Featured <span className="italic">projects</span>
            </h2>
            <p className="text-muted mt-6 max-w-md">
              A curated selection of our finest architectural and interior transformations, where luxury meets functionality.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-3 rounded-full border border-stroke px-6 py-3 text-xs uppercase tracking-widest hover:bg-surface transition-colors">
            View all work <ArrowUpRight size={14} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${project.cols} group relative overflow-hidden rounded-[2rem] bg-surface border border-stroke cursor-none`}
            >
              <div className={project.aspect}>
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute inset-0 halftone opacity-20 transition-opacity group-hover:opacity-10" />

                {/* Content Fade In */}
                <div className="absolute inset-0 bg-bg/80 opacity-0 group-hover:opacity-100 backdrop-blur-md transition-opacity duration-500 flex items-center justify-center">
                  <div className="text-center p-8 scale-90 group-hover:scale-100 transition-transform duration-500">
                    <span className="text-[10px] text-muted uppercase tracking-[0.4em] mb-4 block">{project.category}</span>
                    <h3 className="text-3xl md:text-5xl font-display italic text-text-primary">{project.title}</h3>
                    <div className="mt-8 flex justify-center">
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group/btn relative">
                         <div className="absolute inset-0 accent-gradient rounded-full blur-md opacity-0 group-hover/btn:opacity-60 transition-opacity" />
                         <ArrowUpRight size={20} className="relative z-10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center md:hidden">
           <button className="flex items-center gap-3 rounded-full border border-stroke px-10 py-5 text-xs uppercase tracking-widest hover:bg-surface transition-colors w-full justify-center">
            View all work <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
