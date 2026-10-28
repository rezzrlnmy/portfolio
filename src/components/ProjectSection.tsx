"use client";

import { useState } from "react";
import { Project } from "@/data/portfolioData";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";

interface ProjectSectionProps {
  initialProjects?: Project[];
}

const CATEGORIES: { id: string; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "web", label: "Web & Backend" },
  { id: "game", label: "Game" },
  { id: "mobile", label: "Mobile & Android" },
  { id: "tools", label: "Tools" },
];

export function ProjectSection({ initialProjects = [] }: ProjectSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const featuredProjects = initialProjects.filter((p) => p.featured);
  const archiveProjects = initialProjects.filter((p) => !p.featured);

  const filteredProjects =
    selectedCategory === "all"
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-zinc-200/60 py-16 md:py-24 dark:border-white/[0.05]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-20">
        {/* Header Section */}
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end md:mb-12">
            <div>
              <div className="mb-2 font-mono text-xs text-zinc-400 dark:text-zinc-500">
                01 / Project
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                Project Unggulan
              </h2>
              <p className="mt-1 max-w-lg text-sm text-zinc-500 dark:text-zinc-400">
                Yang paling mewakili apa yang biasa saya kerjakan.
              </p>
            </div>

            {/* Filter */}
            <div
              role="tablist"
              aria-label="Filter project"
              className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-zinc-200/50 bg-zinc-100/70 p-1 sm:self-auto dark:border-white/[0.06] dark:bg-white/[0.03]"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-zinc-900 font-medium text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid Project */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-200 p-12 text-center dark:border-white/[0.08]">
            <p className="font-mono text-xs text-zinc-400">
              Belum ada project di kategori ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7 xl:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={Math.min(idx, 5) * 60} className="h-full">
                <ProjectCard
                  project={project}
                  onSelect={(p) => setActiveModalProject(p)}
                />
              </Reveal>
            ))}
          </div>
        )}

        {/* Arsip */}
        {archiveProjects.length > 0 && (
          <Reveal delay={60}>
            <div className="mt-14 border-t border-zinc-100 pt-8 dark:border-white/[0.05]">
              <div className="mb-4 font-mono text-xs text-zinc-400 dark:text-zinc-500">
                Arsip & lainnya
              </div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {archiveProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setActiveModalProject(project)}
                    className="group flex min-h-11 cursor-pointer items-baseline justify-between gap-3 border-b border-zinc-100 py-1.5 text-left transition-colors last:border-b-0 dark:border-white/[0.04]"
                  >
                    <span className="truncate text-xs text-zinc-600 transition-colors group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-zinc-100">
                      {project.title}
                      <span className="font-normal text-zinc-400 dark:text-zinc-500">
                        {" "}
                        — {project.subtitle}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                      {project.year}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {/* Modal Project */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
