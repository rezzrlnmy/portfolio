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
  title: "Reja Irawan Alam Syah (rezz) — Developer & Founder",
  description:
    "Portfolio Reja Irawan Alam Syah: developer JavaScript, Python, C++, PAWN; game Godot; founder DarkSecretNetwork dan RakyatId.",
  keywords: [
    "Reja Irawan Alam Syah",
    "rezz",
    "rezzylrn",
    "RakyatId",
    "DarkSecretNetwork",
    "Godot",
    "gapk",
    "Next.js",
    "Node.js",
    "Game Developer",
  ],
  authors: [{ name: "Reja Irawan Alam Syah" }],
  openGraph: {
    title: "Reja Irawan Alam Syah (rezz) — Developer & Founder",
    description:
      "Developer JavaScript, Python, C++, PAWN dan Godot. Founder DarkSecretNetwork dan studio game RakyatId.",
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
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} dark antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-50 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
