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
    { id: "all", label: "All" },
    { id: "ai", label: "AI & Agents" },
    { id: "distributed", label: "Systems & Sockets" },
    { id: "infra", label: "Infrastructure" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? initialProjects
      : initialProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
              01 / Selected Work
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Projects & Systems
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-lg">
              A curated selection of backend daemons, socket synchronizers, and AI tools.
            </p>
          </div>

          {/* Filter Tabs */}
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

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-zinc-200 dark:border-white/[0.08] rounded-2xl">
            <p className="text-xs text-zinc-400 font-mono">
              No projects in this category yet.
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

        {/* Admin Link (Discreet) */}
        <div className="mt-12 pt-6 border-t border-zinc-100 dark:border-white/[0.05] flex items-center justify-between text-xs text-zinc-400">
          <span>Continuous delivery & refinement</span>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
          >
            <Settings className="w-3.5 h-3.5 opacity-60" />
            <span>Manage catalog</span>
          </Link>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
