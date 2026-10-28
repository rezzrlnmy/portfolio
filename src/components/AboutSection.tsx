"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Reveal } from "./Reveal";

export function AboutSection() {
  const { profile, skills } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-zinc-200/60 py-16 md:py-24 dark:border-white/[0.05]"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <Reveal>
          <div className="mb-10 md:mb-12">
            <div className="mb-2 font-mono text-xs text-zinc-400 dark:text-zinc-500">
              02 / Tentang
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Tentang & Keahlian
            </h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
              Siapa saya dan apa yang biasa saya kerjakan.
            </p>
          </div>
        </Reveal>

        {/* Intro */}
        <Reveal>
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 md:mb-14">
            <div className="space-y-4 lg:col-span-7">
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
                {profile.manifesto}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Di sini saya kumpulkan hasil kerja: aplikasi, game, tools, dan
                eksperimen. Semua project di halaman ini nyata dan bisa diakses
                kalau ada linknya.
              </p>
            </div>

            <div className="grid grid-cols-2 content-start gap-4 lg:col-span-5">
              {profile.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-zinc-200/70 bg-white p-4 shadow-sm dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none"
                >
                  <div className="font-mono text-xl font-semibold tracking-tight text-zinc-900 tabular-nums sm:text-2xl dark:text-zinc-100">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Skills */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {skills.map((group, idx) => (
            <Reveal key={group.category} delay={Math.min(idx, 2) * 70} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-zinc-200/70 bg-white p-6 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-zinc-300 hover:shadow-md dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none dark:hover:border-white/[0.12] dark:hover:shadow-none">
                <h3 className="mb-4 border-b border-zinc-200/50 pb-3 text-sm font-medium text-zinc-900 dark:border-white/[0.05] dark:text-zinc-100">
                  {group.category}
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {group.description}
                </p>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <div key={item.name} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-medium text-zinc-900 dark:text-zinc-200">
                          {item.name}
                        </div>
                        <span className="shrink-0 rounded-full border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400">
                          {item.level}
                        </span>
                      </div>
                      <div className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {item.note}
                      </div>
                    </div>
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
