"use client";

import { Project } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      onClick={() => onSelect(project)}
      className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02] hover:border-zinc-300 dark:hover:border-white/[0.12] hover:bg-zinc-100/30 dark:hover:bg-white/[0.035] transition-all cursor-pointer"
    >
      <div>
        {/* Top Info */}
        <div className="flex items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-zinc-200/50 dark:border-white/[0.05]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {project.index}
            </span>
            {project.featured && (
              <span className="text-[10px] px-2 py-0.2 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-600 dark:text-amber-400 font-mono">
                Featured
              </span>
            )}
          </div>
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
            {project.year}
          </span>
        </div>

        {/* Title and subtitle */}
        <h3 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
          {project.title}
        </h3>

        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-3.5">
          {project.subtitle}
        </p>

        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-5">
          {project.summary}
        </p>

        {/* Impact Metric Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
          {project.impact.map((imp, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg border border-zinc-200/50 dark:border-white/[0.05] bg-zinc-100/50 dark:bg-white/[0.015]"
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
      </div>

      {/* Footer: Stack & CTA */}
      <div className="pt-3.5 border-t border-zinc-200/50 dark:border-white/[0.05] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded text-[11px] font-mono border border-zinc-200/60 dark:border-white/[0.06] text-zinc-500 dark:text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="px-1.5 py-0.5 text-[11px] font-mono text-zinc-400">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1 text-xs text-zinc-700 dark:text-zinc-300 group-hover:translate-x-0.5 transition-transform font-medium">
          <span>Read case study</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
        </div>
      </div>
    </article>
  );
}
