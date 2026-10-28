"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Sumber kebenaran = class di <html>, yang sudah diset script
    // di layout sebelum paint pertama (termasuk pilihan tersimpan
    // dan preferensi sistem). Jangan menebak dari state awal.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("rezz_theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
  };

  if (!mounted) {
    return (
      <div
        aria-hidden
        className="h-8 w-8 rounded-full border border-zinc-300 bg-zinc-100 dark:border-white/10 dark:bg-white/[0.03]"
      />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
      aria-pressed={theme === "light"}
      className="group flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-zinc-50"
    >
      {theme === "dark" ? (
        <Sun className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-45" />
      ) : (
        <Moon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12" />
      )}
    </button>
  );
}
