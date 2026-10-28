"use client";

import { Project } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

const CATEGORY_LABEL: Record<Project["category"], string> = {
  web: "Web & Backend",
  game: "Games",
  mobile: "Mobile & Android",
  tools: "Tools",
};

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const open = () => onSelect(project);

  return (
    <article
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details ${project.title}`}
      className="group relative flex h-full cursor-pointer flex-col justify-between rounded-xl border border-zinc-200/70 bg-white p-6 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md focus-visible:outline-2 sm:p-7 dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none dark:hover:border-white/[0.12] dark:hover:bg-white/[0.035] dark:hover:shadow-none"
    >
      <div>
        {/* Top Info */}
        <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-zinc-200/50 pb-2.5 dark:border-white/[0.05]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {project.index}
            </span>
            <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400">
              {CATEGORY_LABEL[project.category]}
            </span>
            {project.status && (
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                {project.status}
              </span>
            )}
            {project.featured && !project.status && (
              <span className="rounded-full border border-amber-500/20 bg-amber-500/5 px-2 py-0.5 font-mono text-[10px] text-amber-600 dark:text-amber-400">
                Featured
              </span>
            )}
          </div>
          <span className="shrink-0 font-mono text-xs text-zinc-400 dark:text-zinc-500">
            {project.year}
          </span>
        </div>

        {/* Title and subtitle */}
        <h3 className="text-xl font-medium tracking-tight text-zinc-900 transition-colors group-hover:text-zinc-950 dark:text-zinc-100 dark:group-hover:text-white">
          {project.title}
        </h3>

        <p className="mt-1 mb-3.5 text-xs text-zinc-500 dark:text-zinc-400">
          {project.subtitle}
        </p>

        <p className="mb-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {project.summary}
        </p>

        {/* Impact Metric Chips */}
        {project.impact.length > 0 && (
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {project.impact.map((imp) => (
              <div
                key={imp.label}
                className="rounded-lg border border-zinc-200/50 bg-zinc-50 p-2.5 dark:border-white/[0.05] dark:bg-white/[0.015]"
              >
                <div className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {imp.value}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {imp.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Stack & CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/50 pt-3.5 dark:border-white/[0.05]">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-zinc-200/60 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-white/[0.06] dark:text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="px-1.5 py-0.5 font-mono text-[11px] text-zinc-400">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs font-medium text-zinc-700 transition-transform duration-200 group-hover:translate-x-0.5 dark:text-zinc-300">
          <span>View details</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
        </div>
      </div>
    </article>
  );
}
