"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function ArchitectureArsenal() {
  return (
    <section id="focus" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            02 / Core Focus
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Technical Focus & Primitives
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Key areas of practical experience across event-driven architectures, socket daemons, and AI pipelines.
          </p>
        </div>

        {/* 3-Column Grid on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PORTFOLIO_DATA.skills.map((group, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/40 dark:bg-white/[0.02]"
            >
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-zinc-200/50 dark:border-white/[0.05]">
                <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-zinc-400">
                  0{idx + 1}
                </span>
              </div>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5 leading-relaxed">
                {group.description}
              </p>

              <div className="space-y-2.5">
                {group.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="p-3 rounded-xl border border-zinc-200/50 dark:border-white/[0.05] bg-white/60 dark:bg-white/[0.015] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div>
                      <div className="text-xs font-medium text-zinc-900 dark:text-zinc-200">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {item.note}
                      </div>
                    </div>

                    <span className="self-start sm:self-center font-mono text-[10px] px-2 py-0.5 rounded-full border border-zinc-200 dark:border-white/[0.07] text-zinc-500 dark:text-zinc-400">
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
