import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { LayoutDashboard, Award, Users, FileCheck, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";
import { CandidateAnalysisResult } from "../types";

interface DashboardChartsProps {
  candidates: CandidateAnalysisResult[];
  onSelectCandidate: (c: CandidateAnalysisResult) => void;
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({ candidates, onSelectCandidate }) => {
  if (!candidates || candidates.length === 0) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
        <LayoutDashboard className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-1">Dashboard Ready for Data</h3>
        <p className="text-xs">
          Analyze resumes on the Analyzer tab to view candidate score comparisons, skill gap distributions, and ranking analytics.
        </p>
      </div>
    );
  }

  // Calculate metrics
  const totalAnalyzed = candidates.length;
  const avgMatch = Math.round(candidates.reduce((acc, c) => acc + c.scores.overallMatch, 0) / totalAnalyzed);
  const avgAts = Math.round(candidates.reduce((acc, c) => acc + c.scores.atsScore, 0) / totalAnalyzed);
  const bestCandidate = [...candidates].sort((a, b) => b.scores.overallMatch - a.scores.overallMatch)[0];

  // Frequency of missing skills
  const missingSkillCounts: { [key: string]: number } = {};
  candidates.forEach((c) => {
    c.skills.missing.concat(c.skills.criticalMissing).forEach((sk) => {
      missingSkillCounts[sk] = (missingSkillCounts[sk] || 0) + 1;
    });
  });

  const missingSkillsData = Object.entries(missingSkillCounts)
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  // Bar chart candidate scores
  const scoreComparisonData = candidates.map((c) => ({
    name: c.candidate.name.split(" ")[0],
    fullName: c.candidate.name,
    OverallMatch: c.scores.overallMatch,
    ATSScore: c.scores.atsScore,
    SkillsMatch: c.scores.skillsMatch,
    ExperienceMatch: c.scores.experienceMatch,
  }));

  // Pie chart recommendation breakdown
  const recommendationCounts = candidates.reduce((acc: any, c) => {
    acc[c.recommendation] = (acc[c.recommendation] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(recommendationCounts).map(([name, value]) => ({ name, value }));

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#f43f5e"];

  return (
    <div className="space-y-6">
      {/* 5 Top Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1 */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
          <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-blue-400" /> Resumes Analyzed
          </div>
          <div className="text-2xl font-black text-white">{totalAnalyzed}</div>
          <div className="text-[10px] text-slate-500 mt-1">Multi-file processing</div>
        </div>

        {/* Card 2 */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
          <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" /> Average Match
          </div>
          <div className="text-2xl font-black text-cyan-400">{avgMatch}%</div>
          <div className="text-[10px] text-slate-500 mt-1">Weighted sub-scores</div>
        </div>

        {/* Card 3 */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
          <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" /> Best Candidate
          </div>
          <div className="text-lg font-bold text-white truncate">{bestCandidate?.candidate.name || "N/A"}</div>
          <div className="text-[10px] text-emerald-400 font-semibold">{bestCandidate?.scores.overallMatch}% Overall Score</div>
        </div>

        {/* Card 4 */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
          <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
            <FileCheck className="w-3.5 h-3.5 text-emerald-400" /> Avg ATS Score
          </div>
          <div className="text-2xl font-black text-emerald-400">{avgAts}/100</div>
          <div className="text-[10px] text-slate-500 mt-1">Format & keyword parse</div>
        </div>

        {/* Card 5 */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg col-span-2 lg:col-span-1">
          <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Most Missing Skill
          </div>
          <div className="text-sm font-bold text-rose-300 truncate">
            {missingSkillsData[0]?.skill || "None"}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">
            {missingSkillsData[0] ? `Missing in ${missingSkillsData[0].count} resumes` : "All skills matched"}
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Candidate Match & ATS Bar Chart */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            Candidate Overall vs ATS Score Comparison
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", color: "#fff" }}
                />
                <Bar dataKey="OverallMatch" fill="#38bdf8" radius={[6, 6, 0, 0]} name="Overall Match %" />
                <Bar dataKey="ATSScore" fill="#34d399" radius={[6, 6, 0, 0]} name="ATS Score /100" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Recommendation Distribution Pie Chart */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            AI Recommendation Distribution
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${((percent || 0) * 100).toFixed(0)}%)`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Missing Skill Frequency Chart */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl lg:col-span-2">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            Most Common Skill Gaps Across Applicants
          </h3>
          {missingSkillsData.length > 0 ? (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={missingSkillsData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="skill" type="category" stroke="#94a3b8" tick={{ fontSize: 11 }} width={120} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px" }} />
                  <Bar dataKey="count" fill="#fb7185" radius={[0, 6, 6, 0]} name="Missing Candidates" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-xs text-slate-500 py-8 text-center">No missing skills detected among applicants!</p>
          )}
        </div>
      </div>
    </div>
  );
};
