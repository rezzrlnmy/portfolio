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

// Set the theme BEFORE the first paint, so there is no dark-mode flash
// when the user previously chose light mode.
const themeScript = `(function(){try{var t=localStorage.getItem('rezz_theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`;

export const metadata: Metadata = {
  title: "Reza Irawan Alamsyah (rezz) — Developer & Founder",
  description:
    "Portfolio of Reza Irawan Alamsyah: JavaScript, Python, Go, C++, and PAWN developer; Godot game developer; founder of DarkSecretNetwork and RakyatId.",
  keywords: [
    "Reza Irawan Alamsyah",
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
  authors: [{ name: "Reza Irawan Alamsyah" }],
  openGraph: {
    title: "Reza Irawan Alamsyah (rezz) — Developer & Founder",
    description:
      "JavaScript, Python, Go, C++, and PAWN developer, and Godot game developer. Founder of DarkSecretNetwork and the RakyatId game studio.",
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
