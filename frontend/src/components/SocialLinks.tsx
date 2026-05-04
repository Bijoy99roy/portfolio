import { motion } from "motion/react";

interface SocialLinksProps {
  links: { platform: string; url: string; label: string }[];
  email: string | null;
}

export default function SocialLinks({ links, email }: SocialLinksProps) {
  const allLinks = [
    ...links.map((l) => ({ href: l.url, label: l.label, key: l.platform })),
    ...(email
      ? [{ href: `mailto:${email}`, label: "Email", key: "email" }]
      : []),
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-16"
    >
      <div className="flex flex-wrap justify-center gap-3">
        {allLinks.map((link, i) => (
          <motion.a
            key={link.key}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="social-pill text-sm px-6 py-2.5 rounded-full border border-[var(--color-card-border)] bg-[var(--color-card-bg)] backdrop-blur-md text-[var(--color-text-muted)] hover:text-[var(--color-magic)] hover:border-[var(--color-magic)] transition-all duration-300 relative z-10"
          >
            {link.label}
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}
