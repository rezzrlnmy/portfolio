"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Reveal } from "./Reveal";
import { ArrowDownRight, Check, Copy, ArrowRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const { profile } = PORTFOLIO_DATA;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative border-b border-zinc-200/60 pt-14 pb-14 md:pt-20 md:pb-20 dark:border-white/[0.05]">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Name & Intro */}
          <Reveal className="lg:col-span-8">
            <div className="mb-5">
              <span className="font-mono text-xs tracking-wide text-zinc-500 dark:text-zinc-400">
                {profile.title} — {profile.location}
              </span>
            </div>

            <h1 className="mb-5 text-[2rem] leading-[1.12] font-semibold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl lg:text-6xl dark:text-zinc-50">
              Reza Irawan Alamsyah
            </h1>

            <p className="mb-5 max-w-4xl font-serif text-lg leading-relaxed font-normal text-zinc-600 italic sm:text-xl md:text-2xl dark:text-zinc-300">
              {profile.descriptor}
            </p>

            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base dark:text-zinc-400">
              I&apos;m usually called rezz. A pharmaceutical chemistry
              vocational school student who codes every day: games, Android
              apps, tools, and a programming language of my own.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-xs font-medium text-zinc-100 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-100 dark:text-zinc-950"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-3.5 w-3.5 opacity-80" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-4 py-2.5 text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:border-white/[0.14] dark:hover:text-zinc-100"
              >
                <span>Contact</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-60" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2.5 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 sm:min-h-0 dark:hover:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 opacity-50" />
                    <span className="break-all">{profile.email}</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>

          {/* Right: Profile Card */}
          <Reveal delay={90} className="lg:col-span-4">
            <div className="space-y-5 rounded-2xl border border-zinc-200/70 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-7 dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none dark:hover:shadow-none">
              <div className="flex items-center justify-between border-b border-zinc-200/50 pb-3.5 dark:border-white/[0.05]">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  <span className="flex h-6 w-6 items-center justify-center rounded bg-zinc-900 font-mono text-[10px] text-white dark:bg-zinc-100 dark:text-zinc-950">
                    rz
                  </span>
                  <span>Profile</span>
                </div>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  {profile.statusBadge}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="mb-1.5 block font-mono text-[11px] text-zinc-400">MAIN STACK</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["JavaScript", "Python", "Go", "C / C++", "PAWN", "Godot 4"].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200/60 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/[0.12]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-1 block font-mono text-[11px] text-zinc-400">CURRENTLY</span>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {profile.availability} — the gapk language, offline AI
                    Rlnova, GarudaPanel server panel, and RakyatId games.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={profile.telegram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex w-full items-center justify-between rounded-lg border border-zinc-200 px-3.5 py-2.5 text-xs text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/[0.08] dark:text-zinc-300 dark:hover:border-white/[0.14] dark:hover:bg-white/[0.03] dark:hover:text-zinc-100"
                  >
                    <span>Chat on Telegram</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Quick stats */}
        <Reveal delay={120}>
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-zinc-200/60 pt-8 md:grid-cols-4 lg:gap-8 dark:border-white/[0.05]">
            {profile.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-mono text-xl font-semibold tracking-tight text-zinc-900 tabular-nums sm:text-2xl lg:text-3xl dark:text-zinc-100">
                  {metric.value}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{metric.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
