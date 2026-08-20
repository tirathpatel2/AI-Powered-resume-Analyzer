import React from "react";
import { Play, Sparkles, Loader2, CheckCircle2, AlertCircle, Cpu, ArrowRight } from "lucide-react";

interface AnalysisProgressProps {
  onStartBatchAnalysis: () => void;
  isAnalyzing: boolean;
  currentStep: number;
  totalSteps: number;
  stepMessage: string;
  filesCount: number;
  hasJD: boolean;
  activeProcessingResume: string;
}

export const AnalysisProgress: React.FC<AnalysisProgressProps> = ({
  onStartBatchAnalysis,
  isAnalyzing,
  currentStep,
  totalSteps,
  stepMessage,
  filesCount,
  hasJD,
  activeProcessingResume,
}) => {
  const stepsList = [
    "Preparing files",
    "Extracting resumes",
    "Understanding JD",
    "AI analysis",
    "Calculating scores",
    "Ranking candidates",
  ];

  const canStart = hasJD && filesCount > 0 && !isAnalyzing;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Step 3 – Start AI Batch Analysis</h2>
          </div>
          <p className="text-xs text-slate-400">
            Compare every uploaded resume against the Job Description, calculate sub-scores, and generate ATS rankings.
          </p>
        </div>

        <button
          id="btn-analyze-all-resumes"
          onClick={onStartBatchAnalysis}
          disabled={!canStart}
          className={`px-8 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-3 shadow-xl ${
            canStart
              ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-blue-600/30 transform hover:-translate-y-0.5 cursor-pointer"
              : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-cyan-300" />
              <span>Analyzing Resumes...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-cyan-300 animate-pulse" />
              <span>Analyze All Resumes ({filesCount})</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      {!hasJD && (
        <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Please enter and parse a Job Description in Step 1 before starting analysis.</span>
        </div>
      )}

      {hasJD && filesCount === 0 && (
        <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Please upload at least 1 resume in Step 2 to begin candidate evaluation.</span>
        </div>
      )}

      {/* Real-time Progress Bar */}
      {isAnalyzing && (
        <div className="mt-6 pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-cyan-400 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              {stepMessage || "Processing candidate pipeline..."}
            </span>
            <span className="text-slate-400">
              Step {currentStep} of {totalSteps}
            </span>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 h-full rounded-full transition-all duration-300 shadow-md shadow-cyan-400/30"
              style={{ width: `${Math.min(100, (currentStep / totalSteps) * 100)}%` }}
            />
          </div>

          {activeProcessingResume && (
            <p className="text-xs text-slate-400 font-mono">
              Currently analyzing: <span className="text-white font-bold">{activeProcessingResume}</span>
            </p>
          )}

          {/* Steps Breadcrumbs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-2">
            {stepsList.map((stepLabel, idx) => {
              const stepNum = idx + 1;
              const isDone = currentStep > stepNum;
              const isCurrent = currentStep === stepNum;

              return (
                <div
                  key={idx}
                  className={`p-2 rounded-lg text-center border text-[11px] font-medium transition-colors ${
                    isDone
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : isCurrent
                      ? "bg-blue-500/20 border-cyan-400 text-cyan-300 animate-pulse"
                      : "bg-slate-950/60 border-slate-800 text-slate-500"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 mb-0.5">
                    {isDone ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-full bg-current opacity-70" />
                    )}
                    <span>Step {stepNum}</span>
                  </div>
                  <div className="truncate">{stepLabel}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
