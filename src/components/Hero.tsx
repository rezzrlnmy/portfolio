"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ArrowDownRight, Check, Copy, ArrowRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const { profile } = PORTFOLIO_DATA;

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-16 pb-16 md:pt-24 md:pb-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Kiri: Nama & Intro */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tracking-wide">
                {profile.title} — {profile.location}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.12] mb-6">
              Reja Irawan Alam Syah
            </h1>

            <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed mb-6 max-w-4xl">
              {profile.descriptor}
            </p>

            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed mb-9 max-w-2xl">
              Biasa dipanggil rezz. Siswa SMK kimia farmasi yang ngoding tiap
              hari: game, aplikasi Android, tools, dan bahasa pemrograman
              sendiri.
            </p>

            {/* Aksi */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
              >
                <span>Lihat Project</span>
                <ArrowDownRight className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 hover:border-zinc-400 dark:hover:border-white/[0.14] text-xs transition-colors cursor-pointer"
              >
                <span>Kontak</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 font-mono text-xs transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Email dicopy</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 opacity-50" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Kanan: Kartu Profil */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02] space-y-5">
            <div className="flex items-center justify-between pb-3.5 border-b border-zinc-200/50 dark:border-white/[0.05]">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <span>Profil</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400">
                {profile.statusBadge}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-zinc-400 font-mono text-[11px] block mb-1">STACK UTAMA</span>
                <div className="flex flex-wrap gap-1.5">
                  {["JavaScript", "Python", "C / C++", "PAWN", "Godot 4", "Flutter"].map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md border border-zinc-200/60 dark:border-white/[0.06] bg-white/60 dark:bg-white/[0.02] text-zinc-700 dark:text-zinc-300 font-mono text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-zinc-400 font-mono text-[11px] block mb-1">LAGI APA</span>
                <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed">
                  {profile.availability} — game RakyatId, jasa IT DarkSecretNetwork, dan bahasa gapk.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={profile.telegram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.14] text-zinc-700 dark:text-zinc-300 text-xs transition-colors"
                >
                  <span>Chat di Telegram</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Statistik ringkas */}
        <div className="mt-16 pt-8 border-t border-zinc-200/60 dark:border-white/[0.05] grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {profile.metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-xl sm:text-2xl lg:text-3xl font-semibold font-mono tracking-tight text-zinc-900 dark:text-zinc-100">
                {metric.value}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
