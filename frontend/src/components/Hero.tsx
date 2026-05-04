import { motion } from "motion/react";

interface HeroProps {
  name: string;
  tagline: string;
}

export default function Hero({ name, tagline }: HeroProps) {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="text-center"
    >
      {/* Magic circle ornament — smaller */}
      <motion.div
        initial={{ opacity: 0, rotate: -180, scale: 0.5 }}
        animate={{ opacity: 0.3, rotate: 0, scale: 1 }}
        transition={{ duration: 2, delay: 0.1, ease: "easeOut" }}
        className="flex justify-center mb-4"
      >
        <svg width="40" height="40" viewBox="0 0 60 60" fill="none" className="text-[var(--color-magic)]">
          <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
          <circle cx="30" cy="30" r="22" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" opacity="0.3" />
          <circle cx="30" cy="30" r="15" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
          <path d="M30 5L31.5 26L55 22L34 30L55 38L31.5 34L30 55L28.5 34L5 38L26 30L5 22L28.5 26Z" fill="currentColor" opacity="0.15" />
        </svg>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        className="text-4xl md:text-7xl font-bold tracking-tight mb-3 font-[var(--font-serif)] leading-[1.1] text-[var(--color-text-primary)]"
      >
        {name}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="flex items-center justify-center gap-3"
      >
        <span className="w-6 h-px bg-[var(--color-warm)] opacity-40" />
        <p className="text-base md:text-lg text-[var(--color-warm)] font-normal leading-relaxed italic font-[var(--font-serif)] tracking-wide">
          {tagline}
        </p>
        <span className="w-6 h-px bg-[var(--color-warm)] opacity-40" />
      </motion.div>
    </motion.header>
  );
}
