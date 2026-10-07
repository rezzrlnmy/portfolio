import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Gracious — Backend & AI Systems Engineer",
  description:
    "Backend & AI Systems Engineer specializing in low-latency event runtimes, memory primitives, and AI-accelerated systems synthesis.",
  keywords: [
    "Backend Engineer",
    "AI Systems Engineer",
    "Pawn Runtime",
    "Socket Networking",
    "Distributed Systems",
    "LLM Orchestration",
    "Python",
    "FastAPI",
    "Redis",
  ],
  authors: [{ name: "Gracious" }],
  openGraph: {
    title: "Gracious — Backend & AI Systems Engineer",
    description:
      "Deterministic event runtimes, socket state synchronization, and AI-accelerated systems synthesis.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} dark antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-50 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
