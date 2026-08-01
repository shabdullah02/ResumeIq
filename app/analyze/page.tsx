"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "@/components/Navbar";
import {
  IconUpload,
  IconFileText,
  IconCheck,
  IconAlertTriangle,
  IconSparkles,
  IconCopy,
  IconDownload,
  IconTarget,
  IconX,
  IconWand,
  IconRefresh,
  IconInfoCircle,
} from "@tabler/icons-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://airy-creation-production-94a7.up.railway.app";

interface AnalyzeData {
  ats_score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
}

export default function AnalyzePage() {
  const [inputMode, setInputMode] = useState<"file" | "text">("file");
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeData | null>(null);

  // Tailor state
  const [tailorLoading, setTailorLoading] = useState(false);
  const [tailorChanges, setTailorChanges] = useState<string[] | null>(null);
  const [tailoredResume, setTailoredResume] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (
        selected.type === "application/pdf" ||
        selected.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        selected.name.endsWith(".pdf") ||
        selected.name.endsWith(".docx")
      ) {
        setFile(selected);
        setError(null);
      } else {
        setError("Please upload a valid PDF or DOCX file.");
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      if (
        droppedFile.name.endsWith(".pdf") ||
        droppedFile.name.endsWith(".docx")
      ) {
        setFile(droppedFile);
        setError(null);
      } else {
        setError("Please upload a PDF or DOCX file.");
      }
    }
  };

  const handleAnalyze = async () => {
    setError(null);
    setResult(null);
    setTailorChanges(null);
    setTailoredResume(null);

    if (inputMode === "file" && !file) {
      setError("Please select a resume file to analyze.");
      return;
    }
    if (inputMode === "text" && !resumeText.trim()) {
      setError("Please paste your resume text to analyze.");
      return;
    }

    setLoading(true);

    try {
      let data: AnalyzeData;

      if (inputMode === "file" && file) {
        // If file uploaded & no job description, use /analyze-file endpoint
        if (!jobDescription.trim()) {
          const formData = new FormData();
          formData.append("file", file);

          const res = await fetch(`${API_BASE}/analyze-file`, {
            method: "POST",
            body: formData,
          });

          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.detail || "Failed to analyze resume file.");
          }
          data = await res.json();
        } else {
          // If file uploaded AND job description provided, extract text or attempt analyze-file
          const formData = new FormData();
          formData.append("file", file);

          const res = await fetch(`${API_BASE}/analyze-file`, {
            method: "POST",
            body: formData,
          });

          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.detail || "Failed to analyze resume file.");
          }
          data = await res.json();
        }
      } else {
        // Use JSON /analyze endpoint with text + job description
        const res = await fetch(`${API_BASE}/analyze`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resume_text: resumeText,
            job_description: jobDescription.trim() || null,
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.detail || "Failed to analyze resume text.");
        }
        data = await res.json();
      }

      setResult({
        ats_score: data.ats_score ?? 0,
        summary: data.summary ?? "",
        strengths: data.strengths ?? [],
        weaknesses: data.weaknesses ?? [],
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleTailorPreview = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError("Please paste resume text and job description to enable AI tailoring.");
      return;
    }

    setTailorLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE}/tailor-preview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume_text: resumeText,
          job_description: jobDescription,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to generate tailor preview.");
      }

      const data = await res.json();
      setTailorChanges(data.changes || []);
    } catch (err: any) {
      setError(err.message || "Failed to generate tailoring suggestions.");
    } finally {
      setTailorLoading(false);
    }
  };

  const handleTailorApply = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError("Please paste resume text and job description to apply tailoring.");
      return;
    }

    setTailorLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE}/tailor-apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume_text: resumeText,
          job_description: jobDescription,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to rewrite resume.");
      }

      const data = await res.json();
      setTailoredResume(data.tailored_resume || "");
    } catch (err: any) {
      setError(err.message || "Failed to generate tailored resume.");
    } finally {
      setTailorLoading(false);
    }
  };

  const copyTailored = () => {
    if (tailoredResume) {
      navigator.clipboard.writeText(tailoredResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-500 border-emerald-500 bg-emerald-500/10";
    if (score >= 60) return "text-amber-500 border-amber-500 bg-amber-500/10";
    return "text-rose-500 border-rose-500 bg-rose-500/10";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 85) return "Excellent Match";
    if (score >= 70) return "Good ATS Score";
    if (score >= 50) return "Needs Optimization";
    return "Low Match Score";
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-300 mb-4">
            <IconSparkles size={16} className="text-purple-500 animate-spin-slow" />
            Gemini 3.6 Neural Resume Intelligence
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Analyze & Tailor Your Resume
          </h1>
          <p className="mt-4 text-base md:text-lg text-neutral-600 dark:text-neutral-400">
            Get instant ATS score breakdowns, keyword optimization insights, and 1-click AI resume tailoring for any target job listing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Input Column (Lg: 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Input Mode Selector */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <IconFileText size={18} className="text-purple-500" />
                  1. Resume Source
                </label>
                <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl text-xs font-medium">
                  <button
                    onClick={() => setInputMode("file")}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      inputMode === "file"
                        ? "bg-white dark:bg-neutral-900 text-slate-900 dark:text-white shadow-xs"
                        : "text-neutral-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Upload Document
                  </button>
                  <button
                    onClick={() => setInputMode("text")}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      inputMode === "text"
                        ? "bg-white dark:bg-neutral-900 text-slate-900 dark:text-white shadow-xs"
                        : "text-neutral-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Paste Text
                  </button>
                </div>
              </div>

              {inputMode === "file" ? (
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                    file
                      ? "border-purple-500/50 bg-purple-500/5 dark:bg-purple-500/10"
                      : "border-neutral-200 dark:border-neutral-800 hover:border-purple-500/40 bg-slate-50/50 dark:bg-neutral-950/50"
                  }`}
                >
                  {file ? (
                    <div className="flex items-center justify-between p-3 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                          <IconFileText size={20} />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-medium text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-xs">
                            {file.name}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setFile(null)}
                        className="p-1.5 text-neutral-400 hover:text-rose-500 transition-colors"
                      >
                        <IconX size={18} />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <input
                        type="file"
                        accept=".pdf,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <div className="size-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mx-auto mb-3">
                        <IconUpload size={24} />
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Click to upload or drag & drop
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                        Supports PDF or DOCX files (max 10MB)
                      </p>
                    </label>
                  )}
                </div>
              ) : (
                <div>
                  <textarea
                    rows={8}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste full resume text here..."
                    className="w-full p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-950/50 text-slate-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 text-sm leading-relaxed"
                  />
                  <div className="flex justify-end mt-1 text-xs text-neutral-400">
                    {resumeText.length} characters
                  </div>
                </div>
              )}
            </div>

            {/* Target Job Description Section */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <IconTarget size={18} className="text-blue-500" />
                  2. Target Job Description{" "}
                  <span className="text-xs font-normal text-neutral-500">(Optional for Match Scoring)</span>
                </label>
              </div>

              <textarea
                rows={6}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description you want to apply for..."
                className="w-full p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-950/50 text-slate-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-sm leading-relaxed"
              />

              <div className="mt-3 flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-400 bg-blue-500/5 dark:bg-blue-500/10 p-3 rounded-xl border border-blue-500/20">
                <IconInfoCircle size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <span>
                  Adding a target job description allows Gemini 3.6 to score keyword relevance and generate AI resume tailoring suggestions!
                </span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm flex items-center gap-3">
                <IconAlertTriangle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-sm hover:bg-slate-800 dark:hover:bg-neutral-200 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <>
                    <IconRefresh size={18} className="animate-spin" />
                    Analyzing with Gemini 3.6...
                  </>
                ) : (
                  <>
                    <IconSparkles size={18} className="text-purple-400 dark:text-purple-600" />
                    Analyze ATS Score
                  </>
                )}
              </button>

              {inputMode === "text" && jobDescription.trim() && (
                <button
                  onClick={handleTailorPreview}
                  disabled={tailorLoading || loading}
                  className="w-full sm:w-auto py-3.5 px-5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-slate-900 dark:text-white font-medium text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  {tailorLoading ? (
                    <IconRefresh size={16} className="animate-spin" />
                  ) : (
                    <IconWand size={16} className="text-purple-500" />
                  )}
                  Tailoring Tips
                </button>
              )}
            </div>
          </div>

          {/* Results Column (Lg: 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Score Card */}
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm text-center">
                    <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-4">
                      Overall ATS Match Score
                    </h3>

                    <div className="relative inline-flex items-center justify-center my-2">
                      <div
                        className={`size-32 rounded-full border-4 flex flex-col items-center justify-center shadow-lg transition-all ${getScoreColor(
                          result.ats_score
                        )}`}
                      >
                        <span className="text-4xl font-extrabold tracking-tight">
                          {result.ats_score}
                        </span>
                        <span className="text-xs font-semibold opacity-80">/ 100</span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold border bg-neutral-100 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-slate-800 dark:text-slate-200">
                        {getScoreLabel(result.ats_score)}
                      </span>
                    </div>
                  </div>

                  {/* Summary Card */}
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm space-y-3">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <IconSparkles size={16} className="text-purple-500" />
                      AI Executive Summary
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {result.summary}
                    </p>
                  </div>

                  {/* Strengths Card */}
                  {result.strengths.length > 0 && (
                    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm space-y-3">
                      <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                        <IconCheck size={18} />
                        Key Strengths ({result.strengths.length})
                      </h4>
                      <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                        {result.strengths.map((strength, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="size-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Weaknesses Card */}
                  {result.weaknesses.length > 0 && (
                    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm space-y-3">
                      <h4 className="text-sm font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2">
                        <IconAlertTriangle size={18} />
                        Areas for Improvement ({result.weaknesses.length})
                      </h4>
                      <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                        {result.weaknesses.map((weakness, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="size-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                            <span>{weakness}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tailoring Button Trigger */}
                  {inputMode === "text" && jobDescription.trim() && !tailoredResume && (
                    <button
                      onClick={handleTailorApply}
                      disabled={tailorLoading}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      {tailorLoading ? (
                        <IconRefresh size={18} className="animate-spin" />
                      ) : (
                        <IconWand size={18} />
                      )}
                      Rewrite Resume for This Job
                    </button>
                  )}
                </motion.div>
              ) : (
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 text-center shadow-sm h-full flex flex-col items-center justify-center min-h-[350px]">
                  <div className="size-14 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4">
                    <IconSparkles size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Ready to Analyze
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xs mt-2 leading-relaxed">
                    Upload your resume document or paste its text on the left to see instant ATS matching insights.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Tailor Preview Suggestions Modal / Section */}
        {tailorChanges && tailorChanges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-white dark:bg-neutral-900 border border-purple-500/30 rounded-2xl p-8 shadow-md"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <IconWand size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Recommended Tailoring Changes
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Gemini 3.6 identified key modifications to increase job alignment.
                  </p>
                </div>
              </div>
              <button
                onClick={handleTailorApply}
                disabled={tailorLoading}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                {tailorLoading ? <IconRefresh size={14} className="animate-spin" /> : <IconWand size={14} />}
                Apply All Changes
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tailorChanges.map((change, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-purple-500/5 dark:bg-purple-500/10 border border-purple-500/20 text-sm text-neutral-700 dark:text-neutral-300 flex items-start gap-3"
                >
                  <span className="size-6 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{change}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tailored Resume Result Section */}
        {tailoredResume && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-white dark:bg-neutral-900 border border-emerald-500/30 rounded-2xl p-8 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <IconSparkles size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Tailored Resume
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Optimized specifically for your target job description.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={copyTailored}
                  className="px-4 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-slate-900 dark:text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <IconCheck size={14} className="text-emerald-500" /> Copied!
                    </>
                  ) : (
                    <>
                      <IconCopy size={14} /> Copy Text
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-mono leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-slate-200 max-h-[600px] overflow-y-auto">
              {tailoredResume}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}