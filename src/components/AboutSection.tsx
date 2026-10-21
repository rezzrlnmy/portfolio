"use client";

import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function AboutSection() {
  const { profile, skills } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            03 / Tentang
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Tentang & Keahlian
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Siapa saya dan apa yang biasa saya kerjakan.
          </p>
        </div>

        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
              {profile.manifesto}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
              Di sini saya kumpulkan hasil kerja: aplikasi, game, tools, dan
              eksperimen. Semua project di halaman ini nyata dan bisa diakses
              kalau ada linknya.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 content-start">
            {profile.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02]"
              >
                <div className="text-xl sm:text-2xl font-semibold font-mono tracking-tight text-zinc-900 dark:text-zinc-100">
                  {metric.value}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((group, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/40 dark:bg-white/[0.02]"
            >
              <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 pb-3 mb-4 border-b border-zinc-200/50 dark:border-white/[0.05]">
                {group.category}
              </h3>
              <div className="space-y-2.5">
                {group.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div className="text-xs font-medium text-zinc-900 dark:text-zinc-200">
                      {item.name}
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
