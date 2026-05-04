import { motion } from "motion/react";

interface BioProps {
  paragraphs: string[];
}

export default function Bio({ paragraphs }: BioProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 items-start"
    >
      {/* Left — chapter label */}
      <div className="text-center md:text-left md:pt-2">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-1 font-[var(--font-sans)]">
          Chapter I
        </p>
        <h3 className="text-xl font-medium text-[var(--color-text-primary)] font-[var(--font-serif)]">
          The Journey So Far
        </h3>
      </div>

      {/* Right — content in a card */}
      <div className="glass-card p-5 md:p-6">
        <div className="relative z-10">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-sm md:text-base text-[var(--color-text-secondary)] leading-[1.8] mb-4 last:mb-0 font-[var(--font-serif)]"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
