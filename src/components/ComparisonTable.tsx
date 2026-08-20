import React, { useState } from "react";
import { Table, Search, Download, ArrowUpDown, Eye, CheckCircle, AlertCircle, FileText } from "lucide-react";
import { CandidateAnalysisResult } from "../types";

interface ComparisonTableProps {
  candidates: CandidateAnalysisResult[];
  onSelectCandidate: (candidate: CandidateAnalysisResult) => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  candidates,
  onSelectCandidate,
  onExportCSV,
  onExportPDF,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof CandidateAnalysisResult["scores"] | "rank" | "name">("overallMatch");
  const [sortAsc, setSortAsc] = useState(false);

  if (!candidates || candidates.length === 0) return null;

  // Search filter
  const filtered = candidates.filter(
    (c) =>
      c.candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidate.professionalTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.skills.matched.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Sorting logic
  const sorted = [...filtered].sort((a, b) => {
    let valA: number | string = 0;
    let valB: number | string = 0;

    if (sortField === "name") {
      valA = a.candidate.name;
      valB = b.candidate.name;
    } else if (sortField === "rank") {
      valA = a.rank || 99;
      valB = b.rank || 99;
    } else {
      valA = a.scores[sortField] || 0;
      valB = b.scores[sortField] || 0;
    }

    if (typeof valA === "string") {
      return sortAsc ? valA.localeCompare(valB as string) : (valB as string).localeCompare(valA);
    }
    return sortAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
  });

  const handleSort = (field: keyof CandidateAnalysisResult["scores"] | "rank" | "name") => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Table className="w-5 h-5 text-cyan-400" />
            Detailed Candidate Comparison Table
          </h2>
          <p className="text-xs text-slate-400">
            Compare all {candidates.length} candidates across sub-scores, ATS readability, and critical skill gaps
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="input-search-candidate-table"
              type="text"
              placeholder="Search candidate or skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-400 w-48 sm:w-60"
            />
          </div>

          {/* Export Buttons */}
          <button
            id="btn-export-csv"
            onClick={onExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            Export CSV
          </button>

          <button
            id="btn-export-pdf"
            onClick={onExportPDF}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            Full PDF Summary
          </button>
        </div>
      </div>

      {/* Table Wrapper */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/90 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th
                onClick={() => handleSort("rank")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors"
              >
                <div className="flex items-center gap-1">
                  <span>Rank</span>
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("name")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors"
              >
                <div className="flex items-center gap-1">
                  <span>Candidate</span>
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("overallMatch")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors text-center"
              >
                <div className="flex items-center justify-center gap-1">
                  <span>Overall</span>
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("atsScore")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors text-center"
              >
                <span>ATS</span>
              </th>
              <th
                onClick={() => handleSort("skillsMatch")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors text-center"
              >
                <span>Skills</span>
              </th>
              <th
                onClick={() => handleSort("experienceMatch")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors text-center"
              >
                <span>Experience</span>
              </th>
              <th
                onClick={() => handleSort("educationMatch")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors text-center"
              >
                <span>Edu</span>
              </th>
              <th
                onClick={() => handleSort("keywordMatch")}
                className="py-3 px-4 cursor-pointer hover:text-white transition-colors text-center"
              >
                <span>Keywords</span>
              </th>
              <th className="py-3 px-4">Missing Skills</th>
              <th className="py-3 px-4 text-center">Recommendation</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {sorted.map((item, idx) => (
              <tr
                key={item.id}
                className="hover:bg-slate-900/60 transition-colors font-medium text-slate-200"
              >
                {/* Rank */}
                <td className="py-3.5 px-4 font-bold text-white">
                  #{item.rank || idx + 1}
                </td>

                {/* Candidate Name */}
                <td className="py-3.5 px-4 min-w-[180px]">
                  <div className="font-bold text-white hover:text-cyan-300 cursor-pointer" onClick={() => onSelectCandidate(item)}>
                    {item.candidate.name}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate max-w-[200px]">
                    {item.candidate.professionalTitle}
                  </div>
                </td>

                {/* Overall Score */}
                <td className="py-3.5 px-4 text-center">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-black text-sm">
                    {item.scores.overallMatch}%
                  </span>
                </td>

                {/* ATS Score */}
                <td className="py-3.5 px-4 text-center font-bold text-emerald-400">
                  {item.scores.atsScore}/100
                </td>

                {/* Skills */}
                <td className="py-3.5 px-4 text-center font-semibold text-blue-400">
                  {item.scores.skillsMatch}%
                </td>

                {/* Experience */}
                <td className="py-3.5 px-4 text-center font-semibold text-indigo-400">
                  {item.scores.experienceMatch}%
                </td>

                {/* Edu */}
                <td className="py-3.5 px-4 text-center font-semibold text-purple-400">
                  {item.scores.educationMatch}%
                </td>

                {/* Keywords */}
                <td className="py-3.5 px-4 text-center font-semibold text-amber-400">
                  {item.scores.keywordMatch}%
                </td>

                {/* Missing Skills */}
                <td className="py-3.5 px-4 max-w-[180px]">
                  {item.skills.criticalMissing.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {item.skills.criticalMissing.slice(0, 2).map((ms, mIdx) => (
                        <span key={mIdx} className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[10px]">
                          {ms}
                        </span>
                      ))}
                      {item.skills.criticalMissing.length > 2 && (
                        <span className="text-[10px] text-slate-400">+{item.skills.criticalMissing.length - 2}</span>
                      )}
                    </div>
                  ) : (
                    <span className="text-emerald-400 text-[11px] font-semibold">None (Full Match)</span>
                  )}
                </td>

                {/* Recommendation */}
                <td className="py-3.5 px-4 text-center">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                      item.recommendation === "Highly Recommended"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : item.recommendation === "Recommended"
                        ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}
                  >
                    {item.recommendation}
                  </span>
                </td>

                {/* Action */}
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => onSelectCandidate(item)}
                    className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600 text-cyan-300 hover:text-white border border-blue-500/30 transition-all text-xs font-semibold flex items-center gap-1 ml-auto"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Report</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
