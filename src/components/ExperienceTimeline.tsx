"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Reveal } from "./Reveal";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200/60 py-16 md:py-24 dark:border-white/[0.05]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <Reveal>
          <div className="mb-10 md:mb-12">
            <div className="mb-2 font-mono text-xs text-zinc-400 dark:text-zinc-500">
              03 / Experience
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Experience
            </h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
              What I&apos;ve worked on and where.
            </p>
          </div>
        </Reveal>

        {/* Timeline Items */}
        <div className="space-y-10">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <Reveal key={`${exp.organization}-${idx}`} delay={Math.min(idx, 3) * 60}>
              <div className="relative space-y-3 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-white/[0.08]">
                {/* Timeline marker */}
                <div className="absolute top-1.5 -left-[4.5px] h-2 w-2 rounded-full bg-zinc-900 ring-4 ring-white dark:bg-zinc-100 dark:ring-zinc-950" />

                {/* Header */}
                <div>
                  <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                    {exp.period} • {exp.type}
                  </div>
                  <h3 className="mt-0.5 text-lg font-medium text-zinc-900 dark:text-zinc-100">
                    {exp.role}
                  </h3>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {exp.organization} — {exp.location}
                  </div>
                </div>

                {/* Description */}
                <p className="max-w-2xl text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {exp.description}
                </p>

                {/* Accomplishments */}
                <ul className="max-w-2xl space-y-1.5">
                  {exp.accomplishments.map((acc) => (
                    <li
                      key={acc}
                      className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400"
                    >
                      <span className="mt-0.5 text-zinc-400">•</span>
                      <span>{acc}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
