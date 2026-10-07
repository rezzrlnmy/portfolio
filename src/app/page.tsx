import { Header } from "@/components/Header";
import { TelemetryStrip } from "@/components/TelemetryStrip";
import { Hero } from "@/components/Hero";
import { ProjectSection } from "@/components/ProjectSection";
import { ArchitectureArsenal } from "@/components/ArchitectureArsenal";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { TechnicalNotes } from "@/components/TechnicalNotes";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      <Header />
      <TelemetryStrip />
      <main className="flex-1">
        <Hero />
        <ProjectSection initialProjects={projects} />
        <ArchitectureArsenal />
        <PhilosophySection />
        <ExperienceTimeline />
        <TechnicalNotes />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
