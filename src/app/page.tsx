import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectSection } from "@/components/ProjectSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import type { Project } from "@/data/portfolioData";
import projectsData from "@/data/projects.json";

// Situs statis: daftar project dibaca dari projects.json saat build.
// Tidak ada admin panel dan tidak ada API — edit file JSON-nya saja.
const projects = projectsData as Project[];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProjectSection initialProjects={projects} />
        <AboutSection />
        <ExperienceTimeline />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
