import React, { useState } from "react";
import { Award, ArrowUpDown, ChevronRight, UserCheck, ShieldCheck, Sparkles, CheckCircle, AlertTriangle } from "lucide-react";
import { CandidateAnalysisResult } from "../types";

interface CandidateRankingProps {
  candidates: CandidateAnalysisResult[];
  onSelectCandidate: (candidate: CandidateAnalysisResult) => void;
}

export const CandidateRanking: React.FC<CandidateRankingProps> = ({ candidates, onSelectCandidate }) => {
  const [sortBy, setSortBy] = useState<string>("overallMatch");
  const [filterRecommendation, setFilterRecommendation] = useState<string>("all");

  if (!candidates || candidates.length === 0) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center">
        <Award className="w-10 h-10 text-slate-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-1">No Candidate Analysis Results Yet</h3>
        <p className="text-xs text-slate-400">
          Upload resumes and click "Analyze All Resumes" to generate ranked evaluations.
        </p>
      </div>
    );
  }

  // Filter candidates
  const filtered = candidates.filter(c => {
    if (filterRecommendation === "all") return true;
    return c.recommendation === filterRecommendation;
  });

  // Sort candidates
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "overallMatch") return b.scores.overallMatch - a.scores.overallMatch;
    if (sortBy === "atsScore") return b.scores.atsScore - a.scores.atsScore;
    if (sortBy === "skillsMatch") return b.scores.skillsMatch - a.scores.skillsMatch;
    if (sortBy === "experienceMatch") return b.scores.experienceMatch - a.scores.experienceMatch;
    if (sortBy === "lowestScore") return a.scores.overallMatch - b.scores.overallMatch;
    if (sortBy === "name") return a.candidate.name.localeCompare(b.candidate.name);
    return 0;
  });

  const getRankBadge = (rankIndex: number) => {
    if (rankIndex === 0) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-xs shadow-sm">
          🥇 Rank #1
        </span>
      );
    }
    if (rankIndex === 1) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-300/10 border border-slate-300/30 text-slate-200 font-extrabold text-xs shadow-sm">
          🥈 Rank #2
        </span>
      );
    }
    if (rankIndex === 2) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-700/10 border border-amber-700/30 text-amber-500 font-extrabold text-xs shadow-sm">
          🥉 Rank #3
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 font-bold text-xs border border-slate-700">
        Rank #{rankIndex + 1}
      </span>
    );
  };

  const getRecommendationBadge = (rec: string) => {
    switch (rec) {
      case "Highly Recommended":
        return <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">Highly Recommended</span>;
      case "Recommended":
        return <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold">Recommended</span>;
      case "Consider":
        return <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold">Consider</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold">Low Match</span>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Candidate Leaderboard & Rankings
          </h2>
          <p className="text-xs text-slate-400">
            Automated AI ranking ordered by weighted match score against job description
          </p>
        </div>

        {/* Filter and Sort Options */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400 font-medium">Sort By:</span>
            <select
              id="select-sort-candidate-ranking"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="overallMatch" className="bg-slate-900 text-white">Highest Overall Match</option>
              <option value="atsScore" className="bg-slate-900 text-white">Highest ATS Score</option>
              <option value="skillsMatch" className="bg-slate-900 text-white">Best Skills Match</option>
              <option value="experienceMatch" className="bg-slate-900 text-white">Best Experience Match</option>
              <option value="lowestScore" className="bg-slate-900 text-white">Lowest Score First</option>
              <option value="name" className="bg-slate-900 text-white">Candidate Name</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400 font-medium">Recommendation:</span>
            <select
              id="select-filter-recommendation"
              value={filterRecommendation}
              onChange={(e) => setFilterRecommendation(e.target.value)}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-slate-900 text-white">All Candidates</option>
              <option value="Highly Recommended" className="bg-slate-900 text-white">Highly Recommended</option>
              <option value="Recommended" className="bg-slate-900 text-white">Recommended</option>
              <option value="Consider" className="bg-slate-900 text-white">Consider</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ranked Candidate Cards */}
      <div className="space-y-3">
        {sorted.map((item, index) => (
          <div
            key={item.id}
            onClick={() => onSelectCandidate(item)}
            className="group cursor-pointer bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-blue-500/5 relative overflow-hidden"
          >
            {/* Top Accent line for top 3 */}
            {index === 0 && <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />}
            {index === 1 && <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-300 via-slate-100 to-slate-400" />}
            {index === 2 && <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800" />}

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Candidate Info */}
              <div className="flex items-start gap-4">
                <div className="mt-1">{getRankBadge(index)}</div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.candidate.name}
                    </h3>
                    {getRecommendationBadge(item.recommendation)}
                  </div>

                  <p className="text-xs text-slate-300 font-medium mt-0.5">
                    {item.candidate.professionalTitle} • {item.candidate.totalExperienceYears} yrs experience
                  </p>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1 max-w-xl">
                    {item.candidate.summary}
                  </p>

                  {/* Skills tags preview */}
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {item.skills.matched.slice(0, 5).map((sk, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded-md bg-blue-500/10 text-cyan-300 border border-blue-500/20 text-[11px] font-medium">
                        ✓ {sk}
                      </span>
                    ))}
                    {item.skills.criticalMissing.slice(0, 2).map((mSk, mIdx) => (
                      <span key={mIdx} className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[11px] font-medium">
                        ✕ {mSk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Score Badges Breakdown */}
              <div className="flex items-center gap-3 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800/80">
                {/* Overall Score Circle */}
                <div className="text-center bg-slate-950 p-3 rounded-xl border border-slate-800 min-w-[90px]">
                  <div className="text-2xl font-black text-cyan-400">{item.scores.overallMatch}%</div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Overall Match</div>
                </div>

                {/* Sub-scores mini grid */}
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="font-bold text-emerald-400">{item.scores.atsScore}/100</div>
                    <div className="text-[9px] text-slate-400">ATS Score</div>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="font-bold text-blue-400">{item.scores.skillsMatch}%</div>
                    <div className="text-[9px] text-slate-400">Skills</div>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="font-bold text-indigo-400">{item.scores.experienceMatch}%</div>
                    <div className="text-[9px] text-slate-400">Experience</div>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="font-bold text-amber-400">{item.scores.keywordMatch}%</div>
                    <div className="text-[9px] text-slate-400">Keywords</div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden sm:flex items-center text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all">
                  <ChevronRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
