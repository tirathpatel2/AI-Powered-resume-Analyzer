import React, { useState } from "react";
import { GitFork, ArrowDown, CheckCircle, Info, Sparkles, Layers, Cpu, FileText, Database, ShieldCheck, Award } from "lucide-react";

interface FlowchartNode {
  id: string;
  title: string;
  category: "input" | "jd" | "file" | "parse" | "matching" | "scoring" | "output";
  description: string;
  details: string[];
}

export const AnalysisFlowchart: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string | null>("node-matching");

  const nodes: FlowchartNode[] = [
    {
      id: "node-start",
      title: "1. START & USER INPUT",
      category: "input",
      description: "Recruiter or HR pastes Job Description and uploads multi-format candidate resumes.",
      details: ["Accepts raw text or job posting title", "Supports multiple files (PDF, DOCX, TXT)", "Enforces file size limit & MIME type safety"],
    },
    {
      id: "node-jd-extract",
      title: "2. JD REQUIREMENT PARSER",
      category: "jd",
      description: "Gemini AI parses JD into structured JSON data model.",
      details: ["Extracts required & preferred skills", "Identifies minimum years of experience", "Categorizes responsibilities, education & ATS keywords"],
    },
    {
      id: "node-file-extract",
      title: "3. TEXT EXTRACTION ENGINE",
      category: "file",
      description: "Multi-threaded text extraction using pdf-parse and mammoth.",
      details: ["Extracts raw text from PDF & DOCX streams", "Normalizes line endings & removes corrupt whitespace", "Extracts candidate contact details (Email, Phone, Location)"],
    },
    {
      id: "node-candidate-parse",
      title: "4. CANDIDATE PROFILE STRUCTURING",
      category: "parse",
      description: "Parses unstructured resume text into standardized CandidateProfile JSON.",
      details: ["Calculates total professional experience years", "Separates technical skills from soft skills", "Identifies degrees, certifications, and portfolio projects"],
    },
    {
      id: "node-matching",
      title: "5. AI MATCHING PIPELINE (GEMINI 3.6)",
      category: "matching",
      description: "Semantic evaluation of candidate profile against Job Description.",
      details: [
        "Skills Match (30% weight) - Required & preferred skill overlap",
        "Experience Match (25% weight) - Tenure & industry relevance",
        "Responsibility Match (15% weight) - Alignment with daily duties",
        "Keyword Match (10% weight) - Semantic search term density",
        "Education Match (10% weight) - Degree qualification check",
        "Certifications Match (10% weight) - Certs, tools & projects",
      ],
    },
    {
      id: "node-scoring",
      title: "6. SCORING & ATS COMPLIANCE ENGINE",
      category: "scoring",
      description: "Calculates overall weighted match percentage and ATS readability score.",
      details: [
        "Overall Match = 0.3(Skills) + 0.25(Exp) + 0.15(Resp) + 0.1(Kw) + 0.1(Edu) + 0.1(Add)",
        "ATS Score (0-100) evaluated for standard section headers & formatting",
        "Classifies matched skills vs critical missing vs optional missing skills",
      ],
    },
    {
      id: "node-rank",
      title: "7. CANDIDATE RANKING & EXPLANATIONS",
      category: "output",
      description: "Ranks applicants, assigns medal badges, and generates AI explanations.",
      details: ["Assigns 🥇 Rank #1, 🥈 Rank #2, 🥉 Rank #3 badges", "Generates evidence-backed Strengths & Weaknesses", "Provides transparent 'Why X%?' points matrix"],
    },
    {
      id: "node-dashboard",
      title: "8. DASHBOARD & REPORT EXPORT",
      category: "output",
      description: "Displays candidate comparisons, radar charts, and PDF/CSV export options.",
      details: ["Interactive comparison table with search and filtering", "Individual candidate modal with radar charts", "Export summary reports for HR decision makers"],
    },
  ];

  const getCategoryColor = (cat: FlowchartNode["category"]) => {
    switch (cat) {
      case "input":
        return "border-blue-500/50 bg-blue-500/10 text-blue-300";
      case "jd":
        return "border-indigo-500/50 bg-indigo-500/10 text-indigo-300";
      case "file":
        return "border-purple-500/50 bg-purple-500/10 text-purple-300";
      case "parse":
        return "border-amber-500/50 bg-amber-500/10 text-amber-300";
      case "matching":
        return "border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-lg shadow-cyan-500/10";
      case "scoring":
        return "border-emerald-500/50 bg-emerald-500/10 text-emerald-300";
      case "output":
        return "border-blue-600/50 bg-blue-600/10 text-white";
    }
  };

  const activeNodeObj = nodes.find((n) => n.id === selectedNode) || nodes[4];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <GitFork className="w-5 h-5 text-emerald-400" />
          AI Analysis Flowchart & Data Architecture
        </h2>
        <p className="text-xs text-slate-400">
          Interactive visualization showing how raw job descriptions and resumes flow through Gemini AI to produce candidate rankings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flowchart Nodes Sequence */}
        <div className="lg:col-span-2 space-y-3 relative">
          {nodes.map((node, idx) => (
            <React.Fragment key={node.id}>
              <div
                onClick={() => setSelectedNode(node.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative ${getCategoryColor(
                  node.category
                )} ${
                  selectedNode === node.id ? "ring-2 ring-cyan-400 scale-[1.01]" : "hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">{node.title}</h3>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800">
                    {node.category}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{node.description}</p>
              </div>

              {idx < nodes.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <ArrowDown className="w-4 h-4 text-slate-600 animate-bounce" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Selected Node Details Side Panel */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 h-fit sticky top-24">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="text-sm font-bold text-white">{activeNodeObj.title}</h3>
              <p className="text-[11px] text-slate-400">Stage Details & Mechanics</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{activeNodeObj.description}</p>

          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold text-cyan-300">Key Sub-Operations:</span>
            <ul className="space-y-2 text-xs text-slate-300">
              {activeNodeObj.details.map((detail, dIdx) => (
                <li key={dIdx} className="flex items-start gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
