import { motion } from "motion/react";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card p-6 group"
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-semibold text-[var(--color-text-primary)] font-[var(--font-serif)]">
            {project.live_url ? (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent)] transition-colors duration-300"
              >
                {project.title}
                <span className="inline-block ml-1.5 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 text-[var(--color-accent)] translate-y-0.5 group-hover:-translate-y-0">
                  &#x2197;
                </span>
              </a>
            ) : (
              project.title
            )}
          </h3>
          {project.repo_url && (
            <a
              href={project.repo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors shrink-0 mt-1.5 border-b border-transparent hover:border-[var(--color-accent)]"
            >
              Source
            </a>
          )}
        </div>
        <p className="text-sm text-[var(--color-text-secondary)] leading-[1.8] mb-4 font-light">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] tracking-wider uppercase px-3 py-1 rounded-full text-[var(--color-magic)] border border-[var(--color-card-border)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
