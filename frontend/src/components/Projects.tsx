import { motion } from "motion/react";
import type { Project } from "../types";
import ProjectCard from "./ProjectCard";

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 items-start"
      >
        {/* Left — chapter label, same as Bio and Career */}
        <div className="text-center md:text-left md:pt-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-1 font-[var(--font-sans)]">
            Chapter III
          </p>
          <h2 className="text-xl font-medium text-[var(--color-text-primary)] font-[var(--font-serif)]">
            Selected Work
          </h2>
        </div>

        {/* Right — project grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
