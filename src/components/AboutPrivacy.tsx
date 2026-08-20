import React from "react";
import { Shield, Lock, Cpu, Eye, CheckCircle2, FileCheck, Sparkles, Scale } from "lucide-react";

export const AboutPrivacy: React.FC = () => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 shadow-xl backdrop-blur-md space-y-8 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold mb-3">
          <Shield className="w-3.5 h-3.5 text-cyan-400" />
          System Architecture & Ethics Statement
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-2">
          About AI Resume Analyzer & Privacy Assurance
        </h1>
        <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
          Designed for recruiters, HR professionals, and talent acquisition teams to evaluate resumes objectively using Google Gemini 3.6 AI, transparent scoring algorithms, and ATS compliance parsers.
        </p>
      </div>

      {/* 3 Main Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Privacy First Policy</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            “Your resume data is processed strictly for analysis purposes. We do not permanently store candidate files or sell applicant data.”
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Scale className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Unbiased Skill Matching</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The scoring engine strictly excludes age, gender, race, nationality, religion, photographs, or protected personal characteristics from candidate evaluation.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Explainable AI Scoring</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every match percentage is fully auditable ("Why 91%?") with detailed sub-scores across skills, experience, duties, keywords, and education.
          </p>
        </div>
      </div>

      {/* Weighted Scoring Methodology Breakdown */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          Weighted Scoring Methodology Matrix
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-cyan-400 font-bold text-sm">30% — Skills Match</div>
            <div className="text-slate-400 mt-1">Direct overlay of candidate skills with required & preferred JD skills.</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-indigo-400 font-bold text-sm">25% — Experience Match</div>
            <div className="text-slate-400 mt-1">Total years of relevant experience vs job posting minimum requirement.</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-blue-400 font-bold text-sm">15% — Responsibilities</div>
            <div className="text-slate-400 mt-1">Semantic overlap with daily job responsibilities and achievements.</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-amber-400 font-bold text-sm">10% — Keywords Density</div>
            <div className="text-slate-400 mt-1">Presence of domain terms without rewarding artificial keyword stuffing.</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-purple-400 font-bold text-sm">10% — Education Level</div>
            <div className="text-slate-400 mt-1">Degree level, field of study, and academic background check.</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-emerald-400 font-bold text-sm">10% — Certs & Projects</div>
            <div className="text-slate-400 mt-1">Certifications, side projects, domain tools, and languages spoken.</div>
          </div>
        </div>
      </div>

      {/* Security & API Key handling */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-emerald-400" />
          Security Architecture
        </h3>

        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong className="text-white">Server-Side Gemini API Proxy:</strong> All AI requests are executed securely on the Node.js Express server. API keys are strictly kept in environment variables (`GEMINI_API_KEY`) and never sent to browser bundles.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong className="text-white">File Upload Validation:</strong> Strict MIME type checking (PDF, DOCX, TXT) and a 15MB file size limit per document.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong className="text-white">Resilient Fault Tolerance:</strong> If an individual candidate document fails parsing, the system logs the error and continues processing remaining batch candidates without freezing the UI.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
