"use client";

import { motion } from "motion/react";
import { FileText, Target, Download } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Build Your Master CV",
      icon: <FileText className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />,
      description:
        "Dump all your experience, skills, and projects into one place. Our AI structures it into a comprehensive master record.",
    },
    {
      number: "02",
      title: "Paste the Job Description",
      icon: <Target className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />,
      description:
        "Copy the job listing you want to apply for. Our AI analyzes keywords and requirements instantly.",
    },
    {
      number: "03",
      title: "Export Your Resume",
      icon: <Download className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />,
      description:
        "Get a perfectly tailored, ATS-friendly PDF resume that highlights exactly why you're the best fit.",
    },
  ];

  return (
    <section className="relative z-10 px-4 py-20 md:py-28 bg-white dark:bg-black border-t border-neutral-200 dark:border-neutral-800/50">
      <div className="mx-auto max-w-7xl">
        {/* Headings */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Create the perfect resume
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-xl md:text-2xl text-neutral-600 dark:text-neutral-400"
          >
            Three simple steps to your dream job
          </motion.p>
        </div>

        {/* Steps grid – same card style as hero/features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative flex flex-col p-6 rounded-2xl bg-white dark:bg-transparent border border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 transition-all duration-300 overflow-hidden"
            >
              {/* Background Number – smaller, very low opacity */}
              <div className="absolute top-4 right-4 text-5xl font-bold text-neutral-100 dark:text-neutral-800 opacity-80 pointer-events-none group-hover:text-neutral-200 dark:group-hover:text-neutral-700 transition-colors">
                {step.number}
              </div>

              {/* Icon Container */}
              <div className="relative z-10 w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800/50 flex items-center justify-center mb-6 border border-neutral-200 dark:border-neutral-700">
                {step.icon}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-semibold text-neutral-800 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}