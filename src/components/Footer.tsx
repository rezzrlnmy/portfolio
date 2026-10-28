"use client";

import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-200/60 dark:border-white/[0.05] bg-zinc-50/40 dark:bg-zinc-950 py-10 text-zinc-400 text-xs">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-16 xl:px-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-zinc-800 dark:text-zinc-200 font-medium">
            Reza Irawan Alamsyah
          </div>
          <div className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">
            Developer & Founder — DarkSecretNetwork, RakyatId
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span>Banten, Indonesia</span>
          <span>•</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
