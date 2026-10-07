"use client";

import { useEffect, useState } from "react";

export function TelemetryStrip() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Jakarta",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full border-b border-zinc-200/60 dark:border-white/[0.05] bg-zinc-50/50 dark:bg-zinc-950/40 text-zinc-500 dark:text-zinc-400 text-xs py-2.5">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500">
          <span>Jakarta</span>
          <span>•</span>
          <span>{time || "00:00"} WIB</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80"></span>
          <span className="text-zinc-600 dark:text-zinc-400">Available for backend & AI engagements</span>
        </div>
      </div>
    </div>
  );
}
