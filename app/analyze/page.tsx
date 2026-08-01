"use client";
import { useState } from "react";

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("https://airy-creation-production-94a7.up.railway.app/analyze-file", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResult(
        `ATS Score: ${data.ats_score}/100\n\n${data.summary}\n\nStrengths:\n${(data.strengths || []).map((s: string) => "- " + s).join("\n")}\n\nWeaknesses:\n${(data.weaknesses || []).map((w: string) => "- " + w).join("\n")}`
      );
    } catch (err) {
      console.error(err);
      setResult("Error analyzing resume. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto p-8 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Analyze Your Resume</h1>
      <input
        type="file"
        accept=".pdf,.docx"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="w-full p-4 border rounded-lg bg-transparent"
      />
      <textarea
        className="w-full h-48 p-4 border rounded-lg bg-transparent"
        placeholder="Paste job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />
      <button
        onClick={handleAnalyze}
        disabled={loading || !file}
        className="bg-white text-black font-semibold py-3 px-6 rounded-lg disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
      {result && (
        <div className="p-6 border rounded-lg whitespace-pre-wrap">{result}</div>
      )}
    </main>
  );
}