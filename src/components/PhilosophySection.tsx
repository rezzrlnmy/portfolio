"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function PhilosophySection() {
  return (
    <section id="principles" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            03 / Principles
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Engineering Principles
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Core ideas that guide how I design state boundaries, maintain performance, and write software.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.philosophies.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/40 dark:bg-white/[0.02] flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-3">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-medium tracking-tight text-zinc-900 dark:text-zinc-100 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
                  {item.subtitle}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-200/50 dark:border-white/[0.05] font-serif italic text-sm text-zinc-800 dark:text-zinc-300">
                &ldquo;{item.axiom}&rdquo;
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
