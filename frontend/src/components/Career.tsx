import { motion } from "motion/react";
import type { CareerEntry } from "../types";

interface CareerProps {
  career: CareerEntry[];
}

export default function Career({ career }: CareerProps) {
  if (career.length === 0) return null;

  return (
    <section>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 items-start"
      >
        {/* Left — chapter label */}
        <div className="text-center md:text-left md:pt-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-1 font-[var(--font-sans)]">
            Chapter II
          </p>
          <h2 className="text-xl font-medium text-[var(--color-text-primary)] font-[var(--font-serif)]">
            The Path Walked
          </h2>
        </div>

        {/* Right — career entries */}
        <div className="grid gap-5">
          {career.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-5 md:p-6"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] font-[var(--font-serif)]">
                    {entry.role}
                  </h3>
                  <span className="text-xs text-[var(--color-text-muted)] shrink-0 mt-1 tracking-wide">
                    {entry.period}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-warm)] italic font-[var(--font-serif)] mb-4">
                  {entry.company}
                </p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {entry.highlights.map((item, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-sm text-[var(--color-text-secondary)] leading-[1.6]"
                    >
                      <span className="text-[var(--color-magic)] mt-1 shrink-0 text-[7px]">&#9670;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
