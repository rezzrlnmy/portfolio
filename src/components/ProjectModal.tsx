"use client";

import { useEffect, useState } from "react";
import { Project } from "@/data/portfolioData";
import { X, ExternalLink, FileText, Check, Copy, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function safeUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copiedDiagram, setCopiedDiagram] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copyDiagram = () => {
    if (project.architectureDiagram) {
      navigator.clipboard.writeText(project.architectureDiagram);
      setCopiedDiagram(true);
      setTimeout(() => setCopiedDiagram(false), 2000);
    }
  };

  const safeGithub = safeUrl(project.links?.github);
  const safeDemo = safeUrl(project.links?.demo);
  const safeSpec = safeUrl(project.links?.spec);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 shadow-2xl p-6 sm:p-8 z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-zinc-100 dark:border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2.5 mb-2 font-mono text-xs text-zinc-400 dark:text-zinc-500">
              <span>{project.index}</span>
              <span>•</span>
              <span>{project.year}</span>
              <span>•</span>
              <span>{project.role}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {project.title}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Impact Metrics Banner */}
        {project.impact.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
            {project.impact.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-zinc-100 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.02]"
              >
                <div className="text-xl font-semibold font-mono text-zinc-900 dark:text-zinc-100 mb-0.5">
                  {item.value}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Case Study Details */}
        <div className="space-y-6 text-sm leading-relaxed mt-6">
          {project.problem && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                The Challenge
              </h3>
              <p className="text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-white/[0.015] p-4 rounded-xl border border-zinc-100 dark:border-white/[0.05] leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          {project.solution && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                Architecture & Implementation
              </h3>
              <p className="text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-white/[0.015] p-4 rounded-xl border border-zinc-100 dark:border-white/[0.05] leading-relaxed">
                {project.solution}
              </p>
            </div>
          )}

          {/* ASCII Architecture Diagram */}
          {project.architectureDiagram && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Data Flow Diagram
                </h3>
                <button
                  onClick={copyDiagram}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  {copiedDiagram ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span className="text-emerald-500">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy ASCII</span>
                    </>
                  )}
                </button>
              </div>
              <div className="relative rounded-xl border border-zinc-200 dark:border-white/[0.07] bg-zinc-950 text-zinc-200 p-4 font-mono text-xs overflow-x-auto">
                <pre className="leading-relaxed">{project.architectureDiagram}</pre>
              </div>
            </div>
          )}

          {/* Highlights */}
          {project.highlights.length > 0 && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2.5">
                Key Highlights
              </h3>
              <ul className="space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-zinc-600 dark:text-zinc-300"
                  >
                    <span className="text-zinc-400 mt-1">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          {project.stack.length > 0 && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2.5">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.02] font-mono text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {safeGithub && (
              <a
                href={safeGithub}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            )}

            {safeDemo && (
              <a
                href={safeDemo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}

            {safeSpec && (
              <a
                href={safeSpec}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 text-xs transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Technical Spec</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-xs text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
          >
            Close (Esc)
          </button>
        </div>
      </div>
    </div>
  );
}
