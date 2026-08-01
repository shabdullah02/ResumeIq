"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { IconSun, IconMoon, IconSparkles } from "@tabler/icons-react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-black/80 px-6 py-4 backdrop-blur-md border-b border-neutral-200/50 dark:border-neutral-800/50 transition-colors">
      <div className="flex w-full items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="size-8 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
            R
          </div>
          <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
            ResumeIQ
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
          <Link
            href="/"
            className="hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60 px-3 py-2 rounded-lg transition-colors"
          >
            Home
          </Link>
          <Link
            href="/analyze"
            className="text-slate-900 dark:text-white bg-neutral-100 dark:bg-neutral-800/80 px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <IconSparkles size={15} className="text-purple-500" />
            ATS Checker
          </Link>
          <a
            href="/#how-it-works"
            className="hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60 px-3 py-2 rounded-lg transition-colors"
          >
            How it works
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(dark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {dark ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>
          <Link
            href="/signin"
            className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/analyze"
            className="rounded-lg bg-black dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
          >
            Analyze Resume
          </Link>
        </div>
      </div>
    </nav>
  );
}
