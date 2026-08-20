/**
 * Types for AI-Powered Resume Analyzer
 */

export interface JobDescriptionData {
  id: string;
  title: string;
  rawText: string;
  requiredExperienceYears: number;
  requiredEducation: string;
  requiredSkills: string[];
  preferredSkills: string[];
  responsibilities: string[];
  importantKeywords: string[];
  technicalSkills: string[];
  softSkills: string[];
  certifications: string[];
}

export interface CandidateScores {
  overallMatch: number; // 0 - 100
  atsScore: number; // 0 - 100
  skillsMatch: number; // 0 - 100 (weighted 30%)
  experienceMatch: number; // 0 - 100 (weighted 25%)
  responsibilityMatch: number; // 0 - 100 (weighted 15%)
  keywordMatch: number; // 0 - 100 (weighted 10%)
  educationMatch: number; // 0 - 100 (weighted 10%)
  additionalMatch: number; // 0 - 100 (weighted 10%)
}

export interface CandidateSkillsBreakdown {
  matched: string[];
  partial: string[];
  missing: string[];
  criticalMissing: string[];
  optionalMissing: string[];
}

export interface CandidateProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  professionalTitle: string;
  summary: string;
  totalExperienceYears: number;
  education: string;
  technicalSkills: string[];
  softSkills: string[];
  certifications: string[];
  projects: string[];
  languages: string[];
  tools: string[];
}

export type AIRecommendationType =
  | "Highly Recommended"
  | "Recommended"
  | "Consider"
  | "Low Match";

export interface CandidateAnalysisResult {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  candidate: CandidateProfile;
  scores: CandidateScores;
  skills: CandidateSkillsBreakdown;
  strengths: string[];
  weaknesses: string[];
  recommendation: AIRecommendationType;
  recommendationReason: string;
  explanation: {
    skillsPoints: string;
    experiencePoints: string;
    responsibilityPoints: string;
    keywordPoints: string;
    educationPoints: string;
    additionalPoints: string;
    atsExplanation: string;
    overallSummary: string;
  };
  rank?: number;
  status: "idle" | "uploading" | "extracting" | "analyzing" | "completed" | "error";
  errorDetails?: string;
  extractedText?: string;
}

export interface UploadedFileItem {
  id: string;
  file?: File;
  name: string;
  size: number;
  type: string;
  status: "ready" | "extracting" | "analyzing" | "completed" | "error";
  extractedText?: string;
  errorMessage?: string;
  isSample?: boolean;
}

export type ActiveTabType = "home" | "analyzer" | "dashboard" | "flowchart" | "about";
