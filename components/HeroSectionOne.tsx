"use client";

import { motion } from "motion/react";
import {
  IconFileText,
  IconChartBar,
  IconEdit,
  IconBulb,
} from "@tabler/icons-react";

export default function ResumeIQFeatures() {
  const features = [
    {
      icon: IconFileText,
      title: "ATS-Optimized Templates",
      description:
        "Every template is designed to pass through applicant tracking systems. No more formatting issues or missing keywords.",
    },
    {
      icon: IconChartBar,
      title: "Real-Time Scoring",
      description:
        "Paste a job description and get instant feedback on how well your resume matches. Improve your score before you apply.",
    },
    {
      icon: IconEdit,
      title: "Intuitive Editor",
      description:
        "Drag, drop, and edit with ease. Our editor feels natural and requires zero design skills to create a professional resume.",
    },
    {
      icon: IconBulb,
      title: "Expert Tips & Insights",
      description:
        "Get actionable recommendations powered by AI and recruiter insights. Know exactly what to add or remove.",
    },
  ];

  return (
    <section className="relative z-10 px-4 py-20 md:py-20 border-t border-neutral-200 dark:border-neutral-800/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Why use ResumeIQ?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto"
          >
            A delightful experience <br className="hidden sm:block" />
            for you and your job search
          </motion.p>
        </div>

        {/* 4 cards – light mode: light background, dark mode: transparent */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white dark:bg-transparent border border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-500 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex size-14 items-center justify-center rounded-xl bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-white group-hover:scale-105 transition-transform mb-4">
                <feature.icon size={28} />
              </div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}