import { motion } from 'motion/react';
import { Sofa, Landmark, Trees, Palette } from 'lucide-react';

const SERVICES = [
  {
    icon: Sofa,
    title: "Interior Design",
    description: "Curated furniture, bespoke decor, and sensory spatial planning for high-end residential living.",
    features: ["Furniture Sourcing", "Lighting Design", "Texture Palettes"]
  },
  {
    icon: Landmark,
    title: "Architectural Planning",
    description: "Structural blueprints that balance technical precision with breathtaking aesthetic forms.",
    features: ["Blueprint Design", "Permit Handling", "Structural Audit"]
  },
  {
    icon: Trees,
    title: "Landscape Design",
    description: "Integrating structure with nature through harmonized exterior environments and greenery.",
    features: ["Garden Planning", "Hardscaping", "Pool Design"]
  },
  {
    icon: Palette,
    title: "Art Consultation",
    description: "Selecting and commissioning fine art pieces that resonate with the soul of the space.",
    features: ["Portfolio Selection", "Frame Customization", "Art Hanging"]
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-bg py-24 md:py-32 border-t border-stroke">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <span className="text-[10px] text-muted uppercase tracking-[0.4em] mb-4 block">Expertise</span>
            <h2 className="text-5xl md:text-7xl font-display italic text-text-primary leading-[1.1] mb-8">
              Crafting <span className="not-italic">environments</span><br/>of distinction.
            </h2>
            <p className="text-muted max-w-md leading-relaxed text-lg">
              We don't just design buildings; we choreograph the human experience within them. Our holistic approach ensures every touchpoint is intentional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-[2rem] bg-surface/30 border border-stroke hover:bg-surface transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-2xl bg-bg border border-stroke flex items-center justify-center mb-6 group-hover:accent-gradient transition-colors">
                  <s.icon size={24} className="text-text-primary" />
                </div>
                <h3 className="text-xl font-display text-text-primary mb-4 group-hover:italic transition-all">{s.title}</h3>
                <p className="text-sm text-muted mb-6 leading-relaxed">
                  {s.description}
                </p>
                <ul className="space-y-2">
                  {s.features.map(f => (
                    <li key={f} className="text-[10px] uppercase tracking-widest text-text-primary/60 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full accent-gradient" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
