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

// Set tema SEBELUM paint pertama, supaya tidak ada flash mode gelap
// saat pengguna sebelumnya memilih mode terang.
const themeScript = `(function(){try{var t=localStorage.getItem('rezz_theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`;

export const metadata: Metadata = {
  title: "Reja Irawan Alam Syah (rezz) — Developer & Founder",
  description:
    "Portfolio Reja Irawan Alam Syah: developer JavaScript, Python, Go, C++, PAWN; game Godot; founder DarkSecretNetwork dan RakyatId.",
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
      "Developer JavaScript, Python, Go, C++, PAWN dan Godot. Founder DarkSecretNetwork dan studio game RakyatId.",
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
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-white text-zinc-900 antialiased transition-colors duration-200 selection:bg-zinc-900 selection:text-white dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
