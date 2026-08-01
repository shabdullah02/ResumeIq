"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  IconSparkles,
  IconBrandGithub,
  IconBrandTwitter,
  IconBrandLinkedin,
  IconBrandDiscord,
  IconMail,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative z-10 border-t border-neutral-200/80 dark:border-neutral-800/80 bg-slate-50/50 dark:bg-black text-neutral-600 dark:text-neutral-400 transition-colors duration-300">
      {/* Top decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 via-purple-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Brand & Description - Spans 2 cols on lg screens */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="size-9 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-black font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
                R
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                ResumeIQ
              </span>
            </Link>

            <p className="text-sm leading-relaxed max-w-sm text-neutral-600 dark:text-neutral-400">
              Transform your job search with intelligent, ATS-friendly resume creation, real-time feedback, and automated role matching.
            </p>

            {/* Gemini 3.6 Feature Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 dark:bg-purple-500/10 text-xs font-medium text-purple-700 dark:text-purple-300">
              <div className="relative flex items-center justify-center">
                <IconSparkles size={15} className="text-purple-500 animate-pulse" />
              </div>
              <span>
                Engineered with <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">Gemini 3.6</span> AI Technology
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors"
              >
                <IconBrandGithub size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors"
              >
                <IconBrandTwitter size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors"
              >
                <IconBrandLinkedin size={18} />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors"
              >
                <IconBrandDiscord size={18} />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/analyze" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  ATS Resume Checker
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Master CV Builder
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Resume Tailoring
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  ATS Templates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Cover Letter Generator
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Career Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  ATS Compatibility Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Resume Examples
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Action Verbs List
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Interview Prep AI
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">
              Stay Ahead
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Subscribe to get the latest resume tips & AI job search insights.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-slate-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-neutral-200 transition-colors"
              >
                {subscribed ? (
                  <>
                    <IconCheck size={16} className="text-green-500" /> Subscribed!
                  </>
                ) : (
                  <>
                    Subscribe <IconArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-neutral-200/60 dark:border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} ResumeIQ. All rights reserved.</p>

          {/* Powered By Gemini 3.6 Pill */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span className="text-neutral-500 dark:text-neutral-400">
              Powered by <span className="font-semibold text-slate-900 dark:text-white">Gemini 3.6</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-neutral-500 dark:text-neutral-400">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
