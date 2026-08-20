import React from "react";
import { Sparkles, FileSearch, LayoutDashboard, GitFork, Info, PlayCircle, ShieldCheck } from "lucide-react";
import { ActiveTabType } from "../types";

interface NavbarProps {
  activeTab: ActiveTabType;
  setActiveTab: (tab: ActiveTabType) => void;
  onLoadSampleData: () => void;
  candidateCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onLoadSampleData,
  candidateCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => setActiveTab("home")} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white tracking-tight">AI Resume Analyzer</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-500/10 text-cyan-400 border border-cyan-500/20 rounded-full">
                v2.5 AI
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Upload. Analyze. Match. Hire Smarter.</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
          <button
            id="nav-tab-home"
            onClick={() => setActiveTab("home")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "home"
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "text-slate-300 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            Home
          </button>

          <button
            id="nav-tab-analyzer"
            onClick={() => setActiveTab("analyzer")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "analyzer"
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "text-slate-300 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            <FileSearch className="w-4 h-4 text-cyan-400" />
            Resume Analyzer
            {candidateCount > 0 && (
              <span className="px-1.5 py-0.2 text-[11px] bg-cyan-500/20 text-cyan-300 rounded-full font-bold">
                {candidateCount}
              </span>
            )}
          </button>

          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "dashboard"
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "text-slate-300 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-indigo-400" />
            Dashboard
          </button>

          <button
            id="nav-tab-flowchart"
            onClick={() => setActiveTab("flowchart")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "flowchart"
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "text-slate-300 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            <GitFork className="w-4 h-4 text-emerald-400" />
            Flowchart
          </button>

          <button
            id="nav-tab-about"
            onClick={() => setActiveTab("about")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "about"
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "text-slate-300 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            <Info className="w-4 h-4 text-slate-400" />
            About
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            id="btn-load-sample-dataset"
            onClick={onLoadSampleData}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all shadow-sm"
            title="Load pre-analyzed demo resumes and JD"
          >
            <PlayCircle className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Try Demo Dataset</span>
            <span className="sm:hidden">Demo</span>
          </button>

          <button
            onClick={() => setActiveTab("analyzer")}
            className="hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-600/25"
          >
            Start Analyzing
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-900/90 border-t border-slate-800 py-2 px-2 text-xs">
        <button
          onClick={() => setActiveTab("home")}
          className={`px-3 py-1 rounded-md ${activeTab === "home" ? "bg-blue-600 text-white" : "text-slate-400"}`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveTab("analyzer")}
          className={`px-3 py-1 rounded-md ${activeTab === "analyzer" ? "bg-blue-600 text-white" : "text-slate-400"}`}
        >
          Analyzer
        </button>
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`px-3 py-1 rounded-md ${activeTab === "dashboard" ? "bg-blue-600 text-white" : "text-slate-400"}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab("flowchart")}
          className={`px-3 py-1 rounded-md ${activeTab === "flowchart" ? "bg-blue-600 text-white" : "text-slate-400"}`}
        >
          Flowchart
        </button>
        <button
          onClick={() => setActiveTab("about")}
          className={`px-3 py-1 rounded-md ${activeTab === "about" ? "bg-blue-600 text-white" : "text-slate-400"}`}
        >
          About
        </button>
      </div>
    </header>
  );
};
