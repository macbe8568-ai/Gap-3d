import { motion } from 'motion/react';

const STATS = [
  { label: "Years Experience", value: "20+" },
  { label: "Projects Done", value: "95+" },
  { label: "Satisfied Clients", value: "200%" }
];

export default function Stats() {
  return (
    <section className="bg-bg py-24 md:py-32 border-y border-stroke">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <h3 className="text-6xl md:text-8xl font-display italic text-text-primary mb-4 group-hover:scale-110 transition-transform duration-500">
                {stat.value}
              </h3>
              <p className="text-xs text-muted uppercase tracking-[0.4em]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
