import { useContent } from "./hooks/useContent";
import Hero from "./components/Hero";
import Bio from "./components/Bio";
import Career from "./components/Career";
import Projects from "./components/Projects";
import SocialLinks from "./components/SocialLinks";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import Flourish from "./components/Flourish";

export default function App() {
  const { site, projects, career, loading, error } = useContent();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-5 h-5 border-2 border-[var(--color-text-muted)] border-t-[var(--color-accent)] rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !site) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[var(--color-text-secondary)]">
        <p className="font-[var(--font-serif)] italic text-lg">
          Something went wrong. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div className="vignette" />
      <ThemeToggle />

      <main className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-20">
        {/* Hero — centered, narrow */}
        <div className="max-w-2xl mx-auto">
          <Hero name={site.name} tagline={site.tagline} />
        </div>

        <Flourish />

        {/* Bio — horizontal on desktop */}
        <Bio paragraphs={site.bio} />

        <Flourish />

        {/* Career — horizontal layout */}
        <Career career={career} />

        <Flourish />

        {/* Projects — 2-col grid */}
        <Projects projects={projects} />

        <Flourish />

        <SocialLinks links={site.social_links} email={site.email} />
        <Footer name={site.name} />
      </main>
    </div>
  );
}
