"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ChevronDown, ChevronUp } from "lucide-react";

export function TechnicalNotes() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="notes" className="py-20 md:py-24 border-b border-zinc-200/60 dark:border-white/[0.05]">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-2">
            05 / Writing & Notes
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Engineering Notes
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
            Short observations on socket protocols, state synchronization, and defense-in-depth security.
          </p>
        </div>

        {/* Notes Accordion */}
        <div className="space-y-3.5">
          {PORTFOLIO_DATA.technicalNotes.map((note) => {
            const isExpanded = expandedId === note.id;
            return (
              <div
                key={note.id}
                className="rounded-2xl border border-zinc-200/70 dark:border-white/[0.06] bg-zinc-50/40 dark:bg-white/[0.02] overflow-hidden transition-all"
              >
                {/* Note Header */}
                <button
                  onClick={() => toggleExpand(note.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-zinc-100/30 dark:hover:bg-white/[0.03] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-400">
                      <span>{note.date}</span>
                      <span>•</span>
                      <span className="text-zinc-600 dark:text-zinc-300">
                        {note.category}
                      </span>
                      <span>•</span>
                      <span>{note.readTime}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-100">
                      {note.title}
                    </h3>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-2xl pt-0.5">
                      {note.summary}
                    </p>
                  </div>

                  <div className="p-1 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="p-6 pt-0 border-t border-zinc-200/50 dark:border-white/[0.05] bg-white/40 dark:bg-white/[0.015] text-xs leading-relaxed space-y-3.5">
                    <div className="p-3.5 rounded-xl border border-zinc-200/60 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.02] text-zinc-700 dark:text-zinc-300">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        Key Takeaway:{" "}
                      </span>
                      {note.keyTakeaway}
                    </div>

                    {note.content.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-zinc-600 dark:text-zinc-300 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
