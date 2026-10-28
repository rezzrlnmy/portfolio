"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Check, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Project", href: "#work", id: "work" },
  { label: "Tentang", href: "#about", id: "about" },
  { label: "Pengalaman", href: "#experience", id: "experience" },
  { label: "Kontak", href: "#contact", id: "contact" },
];

export function Header() {
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-200 dark:bg-zinc-950 ${
        scrolled
          ? "border-zinc-300 shadow-[0_1px_0_0_rgba(0,0,0,0.02),0_10px_28px_-16px_rgba(0,0,0,0.35)] dark:border-white/10 dark:shadow-[0_10px_28px_-16px_rgba(0,0,0,0.8)]"
          : "border-zinc-200 dark:border-white/[0.06]"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-5 sm:px-10 lg:px-16 xl:px-20">
        {/* Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Kembali ke atas"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 font-mono text-[11px] font-semibold text-white transition-transform duration-200 group-hover:-translate-y-0.5 dark:bg-zinc-100 dark:text-zinc-950">
            rz
          </span>
          <span className="text-sm font-medium tracking-tight text-zinc-900 transition-opacity group-hover:opacity-80 dark:text-zinc-100">
            rezz
          </span>
          <span className="hidden font-mono text-xs text-zinc-500 sm:inline-block dark:text-zinc-400">
            / rln.web.id
          </span>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "true" : undefined}
                className={`rounded-md px-2.5 py-1.5 text-xs tracking-wide transition-colors ${
                  active
                    ? "bg-zinc-100 font-medium text-zinc-950 dark:bg-white/10 dark:text-zinc-50"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Kanan */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-2 text-xs text-zinc-600 lg:flex dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Terbuka buat project</span>
          </div>

          <button
            onClick={copyEmail}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 sm:inline-flex dark:border-white/10 dark:bg-transparent dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-zinc-100"
            title="Copy email ke clipboard"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-500" />
                <span className="font-medium text-emerald-600 dark:text-emerald-400">Tercopy</span>
              </>
            ) : (
              <span>Email</span>
            )}
          </button>

          <ThemeToggle />

          {/* Hamburger mobile */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            className="rounded-md p-2 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 md:hidden dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile: latar solid, bukan tembus pandang */}
      {mobileMenuOpen && (
        <div
          id="menu-mobile"
          className="menu-in border-t border-zinc-200 bg-white px-5 py-3 shadow-lg md:hidden dark:border-white/[0.06] dark:bg-zinc-950 dark:shadow-black/40"
        >
          <div className="mb-2 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Terbuka buat kolaborasi</span>
          </div>
          <nav aria-label="Navigasi mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-11 items-center border-b border-zinc-100 py-2 text-sm transition-colors last:border-b-0 dark:border-white/[0.05] ${
                  activeSection === link.id
                    ? "font-medium text-zinc-950 dark:text-zinc-50"
                    : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            onClick={copyEmail}
            className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-300 py-2 text-xs text-zinc-700 transition-colors hover:border-zinc-400 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/20"
          >
            {copied ? "Email dicopy" : "Copy alamat email"}
          </button>
        </div>
      )}

      {/* Progress baca halaman */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-zinc-900 transition-transform duration-150 ease-out dark:bg-zinc-100"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
