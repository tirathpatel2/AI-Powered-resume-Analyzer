import React from "react";
import { Sparkles, Shield, GitFork, Info } from "lucide-react";
import { ActiveTabType } from "../types";

interface FooterProps {
  setActiveTab: (tab: ActiveTabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-xs py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1 */}
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4 text-cyan-300" />
            </div>
            <span className="font-bold text-white text-base">AI Resume Analyzer</span>
          </div>
          <p className="text-slate-400 text-xs max-w-md leading-relaxed">
            Smart Candidate Matching System powered by Google Gemini 3.6 AI. Upload multiple resumes, compare candidates against job requirements, and hire smarter.
          </p>
          <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-2">
            <span>© 2026 AI Resume Analyzer</span>
            <span>•</span>
            <span className="text-cyan-400 font-semibold">Gemini 3.6 Flash Engine</span>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="font-bold text-white text-xs mb-3 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => setActiveTab("home")} className="hover:text-cyan-300 transition-colors">
                Home Landing
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("analyzer")} className="hover:text-cyan-300 transition-colors">
                Resume Analyzer
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("dashboard")} className="hover:text-cyan-300 transition-colors">
                Candidate Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("flowchart")} className="hover:text-cyan-300 transition-colors">
                Analysis Flowchart
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab("about")} className="hover:text-cyan-300 transition-colors">
                About & Privacy
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="font-bold text-white text-xs mb-3 uppercase tracking-wider">Privacy & Compliance</h4>
          <p className="text-slate-400 text-[11px] leading-relaxed mb-3">
            Resume data is processed in-memory for candidate evaluation only. Non-discriminatory algorithms enforce equal opportunity scoring.
          </p>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[10px] text-emerald-400 font-semibold">
            <Shield className="w-3 h-3" /> Privacy Compliant
          </div>
        </div>
      </div>
    </footer>
  );
};
