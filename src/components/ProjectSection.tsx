"use client";

import { useState } from "react";
import { Project } from "@/data/portfolioData";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import Link from "next/link";
import { Settings } from "lucide-react";

interface ProjectSectionProps {
  initialProjects?: Project[];
}

export function ProjectSection({ initialProjects = [] }: ProjectSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: "Semua" },
    { id: "ai", label: "Web & Tools" },
    { id: "distributed", label: "Game" },
    { id: "infra", label: "Lainnya" },
  ];

  const featuredProjects = initialProjects.filter((p) => p.featured);
  const archiveProjects = initialProjects.filter((p) => !p.featured);

  const filteredProjects =
    selectedCategory === "all"
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
              02 / Project
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Project Unggulan
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-lg">
              Yang paling mewakili apa yang biasa saya kerjakan.
            </p>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-zinc-100/70 dark:bg-white/[0.03] border border-zinc-200/50 dark:border-white/[0.06] self-start sm:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-white text-zinc-950 dark:bg-white/[0.09] dark:text-zinc-100 font-medium shadow-xs"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Project */}
        {filteredProjects.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-zinc-200 dark:border-white/[0.08] rounded-2xl">
            <p className="text-xs text-zinc-400 font-mono">
              Belum ada project di kategori ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setActiveModalProject(p)}
              />
            ))}
          </div>
        )}

        {/* Arsip */}
        {archiveProjects.length > 0 && (
          <div className="mt-14 pt-8 border-t border-zinc-100 dark:border-white/[0.05]">
            <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-4">
              Arsip & lainnya
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
              {archiveProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setActiveModalProject(project)}
                  className="group flex items-baseline justify-between gap-3 text-left py-1.5 border-b border-zinc-100 dark:border-white/[0.04] cursor-pointer"
                >
                  <span className="text-xs text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-100 transition-colors truncate">
                    {project.title}
                    <span className="text-zinc-400 dark:text-zinc-500 font-normal"> — {project.subtitle}</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 shrink-0">
                    {project.year}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Link Admin (Diskret) */}
        <div className="mt-12 pt-6 border-t border-zinc-100 dark:border-white/[0.05] flex items-center justify-end text-xs text-zinc-400">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
          >
            <Settings className="w-3.5 h-3.5 opacity-60" />
            <span>Kelola katalog</span>
          </Link>
        </div>
      </div>

      {/* Modal Project */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
