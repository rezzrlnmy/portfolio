"use client";

import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Check, Copy, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Link from "next/link";

export function Header() {
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Focus", href: "#focus" },
    { label: "Principles", href: "#principles" },
    { label: "Experience", href: "#experience" },
    { label: "Notes", href: "#notes" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-zinc-50/90 dark:bg-zinc-950/85 border-b border-zinc-200/70 dark:border-white/[0.06] transition-colors">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:opacity-80 transition-opacity">
              Gracious
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono hidden sm:inline-block">
              / backend & ai
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-wide text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>Available for projects</span>
          </div>

          <button
            onClick={copyEmail}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-white/[0.14] text-xs transition-colors cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium">Copied</span>
              </>
            ) : (
              <span>Email</span>
            )}
          </button>

          <ThemeToggle />

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-200 dark:border-white/[0.06] bg-zinc-50 dark:bg-zinc-950 px-6 py-4 flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-1 text-emerald-600 dark:text-emerald-400 text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            <span>Available for select projects</span>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 py-1 border-b border-zinc-100 dark:border-white/[0.05]"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={copyEmail}
            className="mt-2 flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300"
          >
            {copied ? "Copied to clipboard" : "Copy email address"}
          </button>
        </div>
      )}
    </header>
  );
}
