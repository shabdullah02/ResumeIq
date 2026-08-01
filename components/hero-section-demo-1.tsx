"use client";

import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { IconSun, IconMoon, IconSparkles, IconArrowRight } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

// Separate Navbar component – now uses global theme via useTheme
function Navbar() {
  const { theme, setTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-transparent px-8 py-5 backdrop-blur-sm border-b border-neutral-200/30 dark:border-neutral-800/30">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black font-bold text-sm">
            R
          </div>
          <span className="text-base font-bold text-slate-900 dark:text-white">ResumeIQ</span>
        </div>

      <div className="hidden md:flex items-center gap-5 text-sm text-neutral-600 dark:text-neutral-400">
  <a href="#" className="hover:bg-neutral-100 dark:hover:bg-neutral-800 px-3 py-2 rounded-md transition-colors">
    Templates
  </a>
  <a href="#" className="hover:bg-neutral-100 dark:hover:bg-neutral-800 px-3 py-2 rounded-md transition-colors">
    ATS Checker
  </a>
  <a href="#" className="hover:bg-neutral-100 dark:hover:bg-neutral-800 px-3 py-2 rounded-md transition-colors">
    Tailor Resume
  </a>
</div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(dark ? "light" : "dark")}
            className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {dark ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>
          <a href="#" className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">
            Log in
          </a>
          <button className="rounded-lg bg-black dark:bg-white px-4 py-1.5 text-sm font-medium text-white dark:text-black hover:bg-black/80 dark:hover:bg-white/80 transition-colors">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
}

export default function HeroSectionOne() {
  const router = useRouter();
  // No local state – theme is global
  return (
    <div className="relative min-h-screen bg-white dark:bg-black transition-colors duration-300 overflow-hidden">
      {/* Gradient overlay for dark mode only – from top-left corner */}
      <div className="pointer-events-none absolute inset-0 hidden dark:block">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 60%)'
          }}
        />
      </div>

      {/* Fixed navbar – no props needed */}
      <Navbar />

      {/* Main content – top padding to prevent overlap */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-32 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800/60 px-4 py-1.5 text-sm text-neutral-600 dark:text-neutral-400"
        >
          <IconSparkles size={14} />
          AI-Powered Resume Builder
        </motion.div>

        {/* Heading */}
        <h1 className="max-w-4xl text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
          {"Build a resume that beats the ATS every time"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.07 }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="mt-6 max-w-xl text-base md:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed"
        >
          Generate a tailored, ATS-ready resume in minutes. Paste a job description, get your score, and land more interviews.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
        <button
  onClick={() => router.push("/signin")}
  className="flex items-center gap-2 rounded-xl bg-black dark:bg-white px-7 py-3 text-sm font-semibold text-white dark:text-black hover:bg-black/80 dark:hover:bg-white/80 transition-colors"
>
  Get Started Free <IconArrowRight size={16} />
</button>
<button
  onClick={() => router.push("/analyze")}
  className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-7 py-3 text-sm font-semibold text-neutral-800 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
>
  Test ATS Score
</button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.2 }}
          className="mt-8 flex items-center gap-3"
        >
          <div className="flex -space-x-2">
            {["A", "B", "C", "D", "E"].map((l) => (
              <div
                key={l}
                className="size-8 rounded-full bg-neutral-300 dark:bg-neutral-700 border-2 border-white dark:border-black flex items-center justify-center text-xs font-semibold text-neutral-600 dark:text-neutral-300"
              >
                {l}
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex gap-0.5 text-yellow-400 text-sm">★★★★★</div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">20,000+ resumes created</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}