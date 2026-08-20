import React from "react";
import { X, Award, CheckCircle2, XCircle, Sparkles, Download, FileText, Mail, Phone, MapPin, Briefcase, GraduationCap, ShieldCheck, HelpCircle } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { CandidateAnalysisResult } from "../types";

interface CandidateModalProps {
  candidate: CandidateAnalysisResult | null;
  onClose: () => void;
  onExportIndividualPDF: (c: CandidateAnalysisResult) => void;
}

export const CandidateModal: React.FC<CandidateModalProps> = ({
  candidate,
  onClose,
  onExportIndividualPDF,
}) => {
  if (!candidate) return null;

  const { scores, candidate: info, skills, strengths, weaknesses, recommendation, recommendationReason, explanation } = candidate;

  // Radar Chart Data
  const radarData = [
    { subject: "Skills", score: scores.skillsMatch, fullMark: 100 },
    { subject: "Experience", score: scores.experienceMatch, fullMark: 100 },
    { subject: "Education", score: scores.educationMatch, fullMark: 100 },
    { subject: "Keywords", score: scores.keywordMatch, fullMark: 100 },
    { subject: "Duties", score: scores.responsibilityMatch, fullMark: 100 },
    { subject: "Certs/Projects", score: scores.additionalMatch, fullMark: 100 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-lg overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl text-white relative my-8">
        {/* Modal Sticky Header */}
        <div className="sticky top-0 z-10 bg-slate-900/95 border-b border-slate-800 p-6 flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 flex items-center justify-center font-black text-xl text-white">
              {candidate.rank ? `#${candidate.rank}` : "AI"}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                {info.name}
              </h2>
              <p className="text-xs text-slate-300 font-medium">
                {info.professionalTitle} • {info.totalExperienceYears} Years Total Exp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-export-individual-pdf"
              onClick={() => onExportIndividualPDF(candidate)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/20"
            >
              <Download className="w-4 h-4" />
              Download Candidate PDF
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-8">
          {/* Section 1: Overview & Top Score Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Contact & Meta Card */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">
                Candidate Profile Info
              </h3>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="truncate">{info.email || "Not Found"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{info.phone || "Not Found"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{info.location || "Not Found"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="line-clamp-2">{info.education || "Not Found"}</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-[11px] font-semibold text-slate-400">Recommendation:</span>
                <div className="mt-1">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${
                      recommendation === "Highly Recommended"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : recommendation === "Recommended"
                        ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {recommendation}
                  </span>
                </div>
              </div>
            </div>

            {/* Score Big Circles */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center">
              <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-slate-900 border-4 border-cyan-400 shadow-xl shadow-cyan-400/20 mb-2">
                <div>
                  <div className="text-3xl font-black text-cyan-400">{scores.overallMatch}%</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Match</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium">Weighted Candidate Score</p>
            </div>

            {/* ATS Score Card */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center">
              <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-slate-900 border-4 border-emerald-400 shadow-xl shadow-emerald-400/20 mb-2">
                <div>
                  <div className="text-3xl font-black text-emerald-400">{scores.atsScore}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">/ 100</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium">ATS Structure & Readability</p>
            </div>
          </div>

          {/* Section 2: Radar Chart & Sub-Scores Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/60 p-6 rounded-2xl border border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" />
                Score Breakdown Radar Chart
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                    <Radar name="Candidate Score" dataKey="score" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-3 flex flex-col justify-center">
              <h3 className="text-sm font-bold text-white mb-2">Detailed Category Scores</h3>

              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Skills Match (30%)</span>
                    <span className="text-cyan-400">{scores.skillsMatch}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${scores.skillsMatch}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Experience Match (25%)</span>
                    <span className="text-indigo-400">{scores.experienceMatch}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-400 h-full rounded-full" style={{ width: `${scores.experienceMatch}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Responsibility Alignment (15%)</span>
                    <span className="text-blue-400">{scores.responsibilityMatch}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-400 h-full rounded-full" style={{ width: `${scores.responsibilityMatch}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Keyword Density (10%)</span>
                    <span className="text-amber-400">{scores.keywordMatch}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: `${scores.keywordMatch}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-slate-300">Education Requirement (10%)</span>
                    <span className="text-purple-400">{scores.educationMatch}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-400 h-full rounded-full" style={{ width: `${scores.educationMatch}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Matched & Missing Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matched Skills */}
            <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <h3 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Matched Skills ({skills.matched.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.matched.map((sk, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                    ✓ {sk}
                  </span>
                ))}
                {skills.matched.length === 0 && <span className="text-xs text-slate-500">No direct skills matched</span>}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Missing Skill Gaps
              </h3>

              {/* Critical Missing Skills */}
              <div>
                <span className="text-[11px] font-bold text-rose-300 uppercase tracking-wider block mb-1">
                  Critical Required Missing:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.criticalMissing.length > 0 ? (
                    skills.criticalMissing.map((sk, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-200 border border-rose-500/40 text-xs font-bold">
                        ✕ {sk}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-400 font-medium">None! All critical required skills matched.</span>
                  )}
                </div>
              </div>

              {/* Optional Missing Skills */}
              {skills.optionalMissing.length > 0 && (
                <div className="pt-2 border-t border-rose-500/20">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Optional / Preferred Missing:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.optionalMissing.map((sk, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs border border-slate-700">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section 4: Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <h3 className="text-sm font-bold text-cyan-400 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Candidate Strengths
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {strengths.map((st, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
              <h3 className="text-sm font-bold text-amber-400 mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                Candidate Skill / Resume Gaps
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {weaknesses.map((wk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 5: Transparent Explainable AI ("Why X%?") */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Explainable AI Score Matrix ("Why {scores.overallMatch}%?")
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-medium">Skills Match</div>
                <div className="text-cyan-300 font-bold mt-1">{explanation.skillsPoints}</div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-medium">Experience Match</div>
                <div className="text-indigo-300 font-bold mt-1">{explanation.experiencePoints}</div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-medium">Responsibilities</div>
                <div className="text-blue-300 font-bold mt-1">{explanation.responsibilityPoints}</div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-medium">Keywords Density</div>
                <div className="text-amber-300 font-bold mt-1">{explanation.keywordPoints}</div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-medium">Education Level</div>
                <div className="text-purple-300 font-bold mt-1">{explanation.educationPoints}</div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-medium">Certifications & Portfolio</div>
                <div className="text-emerald-300 font-bold mt-1">{explanation.additionalPoints}</div>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              <span className="font-bold text-cyan-400">ATS Formatting Audit:</span> {explanation.atsExplanation}
            </div>

            <div className="text-xs text-slate-400 italic">
              <span className="font-semibold text-white">AI Recommendation Rationale:</span> "{recommendationReason}"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
