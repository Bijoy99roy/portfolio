import { motion } from "motion/react";

export default function Flourish() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex items-center justify-center my-8 md:my-10"
    >
      <div
        className="w-full max-w-[200px] h-px opacity-40"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--color-divider), transparent)",
        }}
      />
    </motion.div>
  );
}
