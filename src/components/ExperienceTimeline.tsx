"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            04 / Background
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Experience & Milestones
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Selected engineering contracts, client projects, and autonomous systems buildouts.
          </p>
        </div>

        {/* Timeline Items */}
        <div className="space-y-10">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-white/[0.08] space-y-3"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-100 ring-3 ring-zinc-50 dark:ring-zinc-950" />

              {/* Header */}
              <div>
                <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  {exp.period} • {exp.type}
                </div>
                <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                  {exp.role}
                </h3>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {exp.organization} — {exp.location}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                {exp.description}
              </p>

              {/* Accomplishments */}
              <ul className="space-y-1.5 max-w-2xl">
                {exp.accomplishments.map((acc, aIdx) => (
                  <li
                    key={aIdx}
                    className="text-xs text-zinc-500 dark:text-zinc-400 flex items-start gap-2"
                  >
                    <span className="text-zinc-400 mt-0.5">•</span>
                    <span>{acc}</span>
                  </li>
                ))}
              </ul>

              {/* Tech chips */}
              <div className="flex flex-wrap gap-1.5 pt-1.5">
                {exp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded text-[11px] font-mono border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.02] text-zinc-500 dark:text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
