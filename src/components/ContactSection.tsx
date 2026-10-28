"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Mail, Check, Copy, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function ContactSection() {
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

  const links = [
    { label: "GitHub", href: profile.github },
    { label: "Telegram", href: profile.telegram },
    { label: "Website", href: profile.website },
    { label: "YouTube", href: "https://www.youtube.com/@graciouss-910" },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-16 md:py-24">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-16 xl:px-20">
        {/* Header Section */}
        <Reveal>
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            04 / Kontak
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Hubungi Saya
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Kalau ada project, kerja sama, atau sekadar mau ngobrol soal teknologi.
          </p>
        </div>
        </Reveal>

        {/* Kontak */}
        <Reveal>
        <div className="p-6 sm:p-10 rounded-2xl border border-zinc-200/70 bg-white shadow-sm dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Kiri */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{PORTFOLIO_DATA.profile.availability}</span>
              </div>

              <h3 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
                Ada project atau mau kolaborasi?
              </h3>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Paling cepat lewat email atau Telegram. Biasanya balas dalam
                sehari.
              </p>
            </div>

            {/* Kanan: kanal kontak */}
            <div className="lg:col-span-5 p-6 rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.025] flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs text-zinc-400 font-mono mb-2">
                  Email
                </div>
                <div className="text-sm font-medium font-mono text-zinc-900 dark:text-zinc-100 break-all mb-1">
                  {PORTFOLIO_DATA.profile.email}
                </div>
                <div className="text-xs text-zinc-400">
                  Balasan biasanya dalam 24 jam.
                </div>
              </div>

              {/* Tombol */}
              <div className="space-y-2.5">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Kirim Email</span>
                </a>

                <button
                  onClick={copyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-white/[0.14] text-xs transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500 font-medium">Email dicopy</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-50" />
                      <span>Copy Alamat Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Link */}
              <div className="pt-4 border-t border-zinc-100 dark:border-white/[0.05] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-zinc-400">Lainnya:</span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
