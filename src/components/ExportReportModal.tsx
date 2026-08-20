import React from "react";
import { Download, FileText, Printer, Table, X, CheckCircle, ShieldCheck } from "lucide-react";
import jsPDF from "jspdf";
import { CandidateAnalysisResult, JobDescriptionData } from "../types";

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  jdData: JobDescriptionData | null;
  candidates: CandidateAnalysisResult[];
  selectedCandidate?: CandidateAnalysisResult | null;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  jdData,
  candidates,
  selectedCandidate,
}) => {
  if (!isOpen) return null;

  // Export CSV Function
  const handleExportCSV = () => {
    if (!candidates || candidates.length === 0) return;

    const headers = [
      "Rank",
      "Candidate Name",
      "Email",
      "Phone",
      "Overall Match %",
      "ATS Score /100",
      "Skills Match %",
      "Experience Match %",
      "Education Match %",
      "Keyword Match %",
      "Responsibilities Match %",
      "Recommendation",
      "Matched Skills",
      "Critical Missing Skills",
      "Strengths",
    ];

    const rows = candidates.map((c, idx) => [
      c.rank || idx + 1,
      `"${c.candidate.name}"`,
      `"${c.candidate.email}"`,
      `"${c.candidate.phone}"`,
      c.scores.overallMatch,
      c.scores.atsScore,
      c.scores.skillsMatch,
      c.scores.experienceMatch,
      c.scores.educationMatch,
      c.scores.keywordMatch,
      c.scores.responsibilityMatch,
      `"${c.recommendation}"`,
      `"${c.skills.matched.join("; ")}"`,
      `"${c.skills.criticalMissing.join("; ")}"`,
      `"${c.strengths.join("; ")}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Candidate_Matching_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export PDF Summary using jsPDF
  const handleExportPDF = () => {
    if (!candidates || candidates.length === 0) return;

    const doc = new jsPDF();
    const title = jdData?.title || "Job Candidate Evaluation";

    // Title Section
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text("AI Resume Analyzer - Candidate Matching Report", 14, 20);

    doc.setFontSize(11);
    doc.setTextColor(100, 116, 139);
    doc.text(`Target Job Title: ${title}`, 14, 28);
    doc.text(`Report Generated: ${new Date().toLocaleDateString()}`, 14, 34);
    doc.text(`Total Candidates Analyzed: ${candidates.length}`, 14, 40);

    doc.setLineWidth(0.5);
    doc.setDrawColor(203, 213, 225);
    doc.line(14, 45, 196, 45);

    let yPos = 55;

    candidates.slice(0, 10).forEach((c, index) => {
      if (yPos > 260) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59);
      doc.setFont("helvetica", "bold");
      doc.text(`#${c.rank || index + 1} ${c.candidate.name} - ${c.scores.overallMatch}% Match (ATS: ${c.scores.atsScore}/100)`, 14, yPos);

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(71, 85, 105);
      doc.text(`Title: ${c.candidate.professionalTitle} | Exp: ${c.candidate.totalExperienceYears} yrs | Recommendation: ${c.recommendation}`, 14, yPos + 6);
      doc.text(`Matched Skills: ${c.skills.matched.slice(0, 6).join(", ")}`, 14, yPos + 12);

      if (c.skills.criticalMissing.length > 0) {
        doc.setTextColor(225, 29, 72);
        doc.text(`Missing Critical Skills: ${c.skills.criticalMissing.join(", ")}`, 14, yPos + 18);
        yPos += 26;
      } else {
        yPos += 20;
      }
    });

    doc.save(`Candidate_Analysis_Summary_${Date.now()}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl text-white space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold">Export Resume Analysis Reports</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <p className="text-xs text-slate-300">
            Download complete candidate evaluation summaries for hiring managers, recruiters, and HR reviews.
          </p>

          <button
            onClick={handleExportCSV}
            className="w-full p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
                CSV
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-cyan-300">Export Raw CSV Data</div>
                <div className="text-xs text-slate-400">All scores, sub-metrics, email contacts, and skills</div>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
          </button>

          <button
            onClick={handleExportPDF}
            className="w-full p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                PDF
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-cyan-300">Export Executive PDF Summary</div>
                <div className="text-xs text-slate-400">Print-ready candidate ranking & ATS evaluation report</div>
              </div>
            </div>
            <FileText className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
          </button>

          <button
            onClick={handlePrint}
            className="w-full p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                <Printer className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-cyan-300">Print Dashboard / Save as PDF</div>
                <div className="text-xs text-slate-400">Opens browser standard print view</div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
