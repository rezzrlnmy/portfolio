"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Mail, Check, Copy, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const focusAreas = [
    {
      title: "Backend & Socket Daemons",
      desc: "Low-latency socket architectures, state synchronization loops, and high-concurrency event handlers.",
    },
    {
      title: "AI Workflows & Mini Apps",
      desc: "Telegram Mini Apps, agentic task queues, local vision/OCR pipelines, and prompt orchestration.",
    },
    {
      title: "Architectural Advisory",
      desc: "Performance reviews, memory footprint optimization, and cryptographic auth hardening.",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            06 / Contact
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Let&apos;s Connect
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Available for select backend buildouts, socket systems, and AI engineering contracts.
          </p>
        </div>

        {/* Contact Container */}
        <div className="p-7 sm:p-10 rounded-2xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-white/[0.02]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Open for select engagements</span>
              </div>

              <h3 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
                Have a project or technical challenge in mind?
              </h3>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Whether you need to architect a socket broker, stabilize a real-time event pipeline, or build out an AI-assisted toolchain—feel free to reach out directly.
              </p>

              {/* Focus areas */}
              <div className="space-y-2.5 pt-2">
                <div className="text-xs text-zinc-400 font-mono">
                  Primary Areas
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {focusAreas.map((area, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-zinc-200/60 dark:border-white/[0.05] bg-white/50 dark:bg-white/[0.015]"
                    >
                      <div className="text-xs font-medium text-zinc-900 dark:text-zinc-200 mb-1">
                        {area.title}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-normal">
                        {area.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Direct Channels */}
            <div className="lg:col-span-5 p-6 rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.025] flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs text-zinc-400 font-mono mb-2">
                  Direct Email
                </div>
                <div className="text-sm font-medium font-mono text-zinc-900 dark:text-zinc-100 break-all mb-1">
                  {PORTFOLIO_DATA.profile.email}
                </div>
                <div className="text-xs text-zinc-400">
                  Typical response time: within 24 hours.
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send an Email</span>
                </a>

                <button
                  onClick={copyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-white/[0.14] text-xs transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500 font-medium">Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-50" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>

              {/* Links */}
              <div className="pt-4 border-t border-zinc-100 dark:border-white/[0.05] flex items-center justify-between text-xs">
                <span className="text-zinc-400">Profiles:</span>
                <div className="flex items-center gap-4">
                  <a
                    href={PORTFOLIO_DATA.profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-0.5"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={PORTFOLIO_DATA.profile.telegram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors inline-flex items-center gap-0.5"
                  >
                    <span>Telegram</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
