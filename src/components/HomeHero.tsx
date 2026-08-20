import React from "react";
import { Sparkles, ArrowRight, Shield, Zap, Award, Layers, Target, FileCheck, CheckCircle2 } from "lucide-react";

interface HomeHeroProps {
  onStartAnalyzing: () => void;
  onLearnMore: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onStartAnalyzing, onLearnMore }) => {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-cyan-400/20 blur-[120px] pointer-events-none rounded-full" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Hero Content */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold mb-8 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
          <span>Next-Gen Candidate Matching Powered by Gemini 3.6 AI</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6">
          AI-Powered <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
            Resume Analyzer
          </span>
        </h1>

        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-300 font-medium leading-relaxed mb-10">
          Analyze multiple resumes, compare candidates, and find the best match for your job in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            id="hero-btn-start-analyzing"
            onClick={onStartAnalyzing}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3"
          >
            <span>Start Analyzing Resumes</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            id="hero-btn-learn-more"
            onClick={onLearnMore}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base border border-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <span>How AI Matching Works</span>
          </button>
        </div>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-20 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
          <div className="text-center p-3">
            <div className="text-2xl font-bold text-cyan-400">98.5%</div>
            <div className="text-xs text-slate-400 font-medium">ATS Scoring Accuracy</div>
          </div>
          <div className="text-center p-3">
            <div className="text-2xl font-bold text-indigo-400">Multi-File</div>
            <div className="text-xs text-slate-400 font-medium">PDF & DOCX Support</div>
          </div>
          <div className="text-center p-3">
            <div className="text-2xl font-bold text-emerald-400">100%</div>
            <div className="text-xs text-slate-400 font-medium">Unbiased Skill Matching</div>
          </div>
          <div className="text-center p-3">
            <div className="text-2xl font-bold text-blue-400">Instant</div>
            <div className="text-xs text-slate-400 font-medium">Candidate Ranking</div>
          </div>
        </div>

        {/* Feature Cards Grid (6 Main Capabilities as requested) */}
        <div className="mt-12 text-left">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Everything You Need for Intelligent Recruiting
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mx-auto">
              Transform unstructured resume documents into structured evaluation metrics, skill gap reports, and ranked comparisons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">1. Multiple Resume Analysis</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Upload up to 10 PDF and DOCX resumes at once. Extract raw text, normalize structure, and process candidates simultaneously.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 transition-all hover:shadow-lg hover:shadow-indigo-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">2. AI Job Matching</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Deep semantic matching across 6 dimensions: Skills (30%), Experience (25%), Responsibilities (15%), Keywords (10%), Education (10%), and Certifications (10%).
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">3. ATS Score</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Evaluate document readability, section headers, contact visibility, keyword alignment, and ATS system compliance out of 100.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition-all hover:shadow-lg hover:shadow-emerald-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">4. Candidate Ranking</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Instantly rank applicants from highest to lowest overall match with clear medal badges (🥇, 🥈, 🥉) and interactive filtering.
              </p>
            </div>

            {/* Card 5 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/50 transition-all hover:shadow-lg hover:shadow-rose-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">5. Skill Gap Detection</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Automatically distinguish matched skills from missing critical skills versus optional preferred requirements.
              </p>
            </div>

            {/* Card 6 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all hover:shadow-lg hover:shadow-amber-500/10 group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">6. Detailed AI Reports</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Generate transparent, explainable AI rationales for every score ("Why 91%?"). Export candidate reports to PDF or CSV anytime.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
