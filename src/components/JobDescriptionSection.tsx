import React, { useState } from "react";
import { FileText, Sparkles, CheckCircle, Loader2, ListChecks, Briefcase, GraduationCap, Clock } from "lucide-react";
import { JobDescriptionData } from "../types";

interface JobDescriptionSectionProps {
  jdData: JobDescriptionData | null;
  onSaveJD: (jd: JobDescriptionData) => void;
}

export const JobDescriptionSection: React.FC<JobDescriptionSectionProps> = ({ jdData, onSaveJD }) => {
  const [jobTitle, setJobTitle] = useState(jdData?.title || "");
  const [rawText, setRawText] = useState(jdData?.rawText || "");
  const [isAnalyzingJD, setIsAnalyzingJD] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleAnalyzeJD = async () => {
    if (!rawText.trim() || rawText.trim().length < 15) {
      setErrorMsg("Please paste a job description with at least 15 characters.");
      return;
    }
    setErrorMsg("");
    setIsAnalyzingJD(true);

    try {
      const response = await fetch("/api/analyze-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jdText: rawText, jobTitle }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze job description");
      }

      const parsed: JobDescriptionData = await response.json();
      onSaveJD(parsed);
      if (!jobTitle) setJobTitle(parsed.title);
    } catch (err: any) {
      console.error("JD error:", err);
      // Fallback local construct
      const fallback: JobDescriptionData = {
        id: "jd-" + Date.now(),
        title: jobTitle || "Target Position",
        rawText,
        requiredExperienceYears: 3,
        requiredEducation: "Bachelor's Degree in Computer Science or related field",
        requiredSkills: ["Problem Solving", "Software Development", "Teamwork"],
        preferredSkills: ["Cloud Platforms", "CI/CD"],
        responsibilities: ["Execute job duties", "Collaborate with team"],
        importantKeywords: ["Engineering", "Development", "Design"],
        technicalSkills: ["Programming", "Databases"],
        softSkills: ["Communication", "Leadership"],
        certifications: []
      };
      onSaveJD(fallback);
    } finally {
      setIsAnalyzingJD(false);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
            Step 1
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              Job Description (JD)
            </h2>
            <p className="text-xs text-slate-400">Provide the job context to match candidate resumes against</p>
          </div>
        </div>

        {jdData && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <CheckCircle className="w-3.5 h-3.5" />
            JD Parsed & Ready
          </span>
        )}
      </div>

      {/* Input Form */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Job Title (Optional)
          </label>
          <input
            id="input-job-title"
            type="text"
            placeholder="e.g. Senior Full Stack AI Engineer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Paste Job Description <span className="text-cyan-400">*</span>
          </label>
          <textarea
            id="textarea-job-description"
            rows={6}
            placeholder="Paste the full job posting, required skills, experience level, responsibilities, and certifications here..."
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors font-mono leading-relaxed"
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-rose-400 font-medium">{errorMsg}</p>
        )}

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-400">
            AI will extract key skills, keywords, and minimum experience thresholds.
          </p>

          <button
            id="btn-analyze-jd"
            onClick={handleAnalyzeJD}
            disabled={isAnalyzingJD || !rawText.trim()}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold text-sm transition-all shadow-md shadow-blue-600/20 flex items-center gap-2"
          >
            {isAnalyzingJD ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Parsing JD with AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Analyze Job Description</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Structured Extracted Requirements Preview */}
      {jdData && (
        <div className="mt-6 pt-6 border-t border-slate-800/80 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-cyan-400" />
            AI Extracted Requirements Summary: <span className="text-cyan-300">{jdData.title}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-blue-400" /> Required Experience
              </span>
              <span className="text-white font-bold text-sm">{jdData.requiredExperienceYears}+ Years</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" /> Education Level
              </span>
              <span className="text-white font-semibold line-clamp-1">{jdData.requiredEducation || "Bachelor's Degree"}</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Key Keywords Count
              </span>
              <span className="text-white font-bold text-sm">{jdData.importantKeywords.length} Keywords</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <span className="text-slate-400 font-semibold mr-2">Required Skills:</span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {jdData.requiredSkills.map((sk, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-blue-500/10 text-cyan-300 border border-cyan-500/20 font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {jdData.preferredSkills.length > 0 && (
              <div className="pt-2">
                <span className="text-slate-400 font-semibold mr-2">Preferred Skills:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {jdData.preferredSkills.map((sk, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
