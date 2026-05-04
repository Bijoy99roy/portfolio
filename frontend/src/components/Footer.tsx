export default function Footer({ name }: { name: string }) {
  return (
    <footer className="pt-14 text-center">
      <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-text-muted)] mb-2 font-[var(--font-sans)]">
        Fin
      </p>
      <p className="text-xs text-[var(--color-text-muted)] italic font-[var(--font-serif)] tracking-widest">
        &copy; {new Date().getFullYear()} {name}
      </p>
    </footer>
  );
}
