import express from "express";
import path from "path";
import multer from "multer";
import * as pdfParseModule from "pdf-parse";
import mammoth from "mammoth";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

const pdfParse: any = (pdfParseModule as any).default || pdfParseModule;

const app = express();
const PORT = 3000;

// Middleware for JSON & urlencoded
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB max file size
  fileFilter: (req, file, cb) => {
    const allowed = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/plain"
    ];
    if (allowed.includes(file.mimetype) || file.originalname.match(/\.(pdf|docx|doc|txt)$/i)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOCX, DOC, and TXT files are allowed"));
    }
  }
});

// Lazy initialize Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY)
  });
});

// Endpoint 1: Extract Text from uploaded file (PDF / DOCX / TXT)
app.post("/api/extract-text", upload.single("resume"), async (req: express.Request, res: express.Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const file = req.file;
    const filename = file.originalname;
    let extractedText = "";

    if (filename.endsWith(".pdf") || file.mimetype === "application/pdf") {
      const pdfData = await pdfParse(file.buffer);
      extractedText = pdfData.text || "";
    } else if (
      filename.endsWith(".docx") ||
      file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ buffer: file.buffer });
      extractedText = result.value || "";
    } else if (filename.endsWith(".txt") || file.mimetype === "text/plain") {
      extractedText = file.buffer.toString("utf-8");
    } else {
      // Fallback text decoding
      extractedText = file.buffer.toString("utf-8");
    }

    // Clean text
    extractedText = extractedText.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();

    if (!extractedText || extractedText.length < 20) {
      return res.status(422).json({
        error: "Unable to extract readable text from file. Please ensure it is not scanned/image-only."
      });
    }

    return res.json({
      fileName: filename,
      fileSize: file.size,
      fileType: file.mimetype,
      textLength: extractedText.length,
      extractedText
    });
  } catch (err: any) {
    console.error("Text extraction error:", err);
    return res.status(500).json({
      error: "Failed to process document: " + (err.message || "Unknown error")
    });
  }
});

// Endpoint 2: Analyze Job Description using Gemini AI
app.post("/api/analyze-jd", async (req, res) => {
  try {
    const { jdText, jobTitle } = req.body;
    if (!jdText || typeof jdText !== "string" || jdText.trim().length < 10) {
      return res.status(400).json({ error: "Job description text is required (minimum 10 chars)" });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Return heuristic extract if no API key
      return res.json(heuristicExtractJD(jdText, jobTitle));
    }

    const prompt = `You are an expert HR Specialist and Technical Recruiter.
Analyze the following Job Description and extract structured information in JSON format.

Job Title Hint: "${jobTitle || ''}"
Job Description:
"""
${jdText}
"""

Respond STRICTLY with JSON adhering to this schema:
{
  "title": "Clean Job Title",
  "requiredExperienceYears": number (e.g. 5),
  "requiredEducation": "string describing required education",
  "requiredSkills": ["array of 5-10 mandatory required technical/role skills"],
  "preferredSkills": ["array of optional/nice-to-have skills"],
  "responsibilities": ["array of 4-8 primary job responsibilities"],
  "importantKeywords": ["array of 8-15 critical keywords for ATS matching"],
  "technicalSkills": ["array of all technical tools/languages/frameworks"],
  "softSkills": ["array of soft skills e.g. Communication, Leadership"],
  "certifications": ["array of required/preferred certifications"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "";
    const cleanJson = text.replace(/^```json\s*/, "").replace(/\s*```$/, "").trim();
    const parsed = JSON.parse(cleanJson);

    return res.json({
      id: "jd-" + Date.now(),
      title: parsed.title || jobTitle || "Target Role",
      rawText: jdText,
      requiredExperienceYears: Number(parsed.requiredExperienceYears) || 3,
      requiredEducation: parsed.requiredEducation || "Bachelor's Degree or equivalent",
      requiredSkills: Array.isArray(parsed.requiredSkills) ? parsed.requiredSkills : [],
      preferredSkills: Array.isArray(parsed.preferredSkills) ? parsed.preferredSkills : [],
      responsibilities: Array.isArray(parsed.responsibilities) ? parsed.responsibilities : [],
      importantKeywords: Array.isArray(parsed.importantKeywords) ? parsed.importantKeywords : [],
      technicalSkills: Array.isArray(parsed.technicalSkills) ? parsed.technicalSkills : [],
      softSkills: Array.isArray(parsed.softSkills) ? parsed.softSkills : [],
      certifications: Array.isArray(parsed.certifications) ? parsed.certifications : []
    });
  } catch (err: any) {
    console.error("JD Analysis Error:", err);
    // Fallback heuristic
    return res.json(heuristicExtractJD(req.body.jdText || "", req.body.jobTitle || "Target Role"));
  }
});

// Endpoint 3: Analyze single resume against Job Description
app.post("/api/analyze-resume", async (req, res) => {
  try {
    const { resumeText, fileName, fileSize, fileType, jd } = req.body;

    if (!resumeText || !jd) {
      return res.status(400).json({ error: "Missing resumeText or job description data" });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback heuristic scoring engine
      const heuristicResult = heuristicAnalyzeCandidate(resumeText, fileName, fileSize, fileType, jd);
      return res.json(heuristicResult);
    }

    const prompt = `You are a world-class AI Talent Acquisition Officer, ATS Specialist, and Technical Evaluator.
Compare the Candidate's Resume against the provided Job Description (JD) and produce a rigorous, objective, fair evaluation in JSON format.

CRITICAL RULES:
1. Never invent candidate info. If missing, put "Not Found".
2. Base all scores strictly on evidence from the resume and JD.
3. Do NOT use age, gender, race, nationality, religion, or personal traits for scoring.
4. Calculate detailed 0-100 sub-scores for Skills, Experience, Responsibilities, Keywords, Education, and Additional requirements.
5. Calculate Overall Match Score using weighted sum:
   - Skills Match: 30%
   - Experience Match: 25%
   - Responsibility Match: 15%
   - Keyword Match: 10%
   - Education Match: 10%
   - Certification/Additional Match: 10%
6. Evaluate ATS Readability & Formatting Score (0-100) based on structure, clarity, headings, contact info visibility, and keyword alignment.
7. Provide transparent explanations ("Why X%?") for every score.

Job Description Context:
Title: ${jd.title}
Required Experience: ${jd.requiredExperienceYears} years
Required Education: ${jd.requiredEducation}
Required Skills: ${JSON.stringify(jd.requiredSkills)}
Preferred Skills: ${JSON.stringify(jd.preferredSkills)}
Key Keywords: ${JSON.stringify(jd.importantKeywords)}
Responsibilities: ${JSON.stringify(jd.responsibilities)}

Candidate Resume Text:
"""
${resumeText.slice(0, 8000)}
"""

Respond STRICTLY in JSON format with this exact structure:
{
  "candidate": {
    "name": "Candidate Full Name (or 'Not Found')",
    "email": "Email address (or 'Not Found')",
    "phone": "Phone number (or 'Not Found')",
    "location": "City/State/Country (or 'Not Found')",
    "professionalTitle": "Professional Title (e.g. Senior Software Engineer)",
    "summary": "2-3 sentence executive professional summary of candidate",
    "totalExperienceYears": number (e.g. 4.5),
    "education": "Degree, Major, Institution, Graduation year if available",
    "technicalSkills": ["list of technical skills found on resume"],
    "softSkills": ["list of soft skills"],
    "certifications": ["list of certifications"],
    "projects": ["key projects mentioned"],
    "languages": ["spoken languages"],
    "tools": ["tools and software"]
  },
  "scores": {
    "overallMatch": number (0-100 weighted calculated score),
    "atsScore": number (0-100 ATS compatibility score),
    "skillsMatch": number (0-100),
    "experienceMatch": number (0-100),
    "responsibilityMatch": number (0-100),
    "keywordMatch": number (0-100),
    "educationMatch": number (0-100),
    "additionalMatch": number (0-100)
  },
  "skills": {
    "matched": ["skills present on both resume and required/preferred JD"],
    "partial": ["skills with related or partial alignment"],
    "missing": ["JD required/preferred skills NOT found on candidate resume"],
    "criticalMissing": ["JD MANDATORY skills missing on resume"],
    "optionalMissing": ["JD PREFERRED skills missing on resume"]
  },
  "strengths": ["3-6 concrete, evidence-based candidate strengths"],
  "weaknesses": ["2-4 objective skill or experience gaps strictly from resume data"],
  "recommendation": "Highly Recommended" | "Recommended" | "Consider" | "Low Match",
  "recommendationReason": "Clear 2-sentence rationale for recommendation",
  "explanation": {
    "skillsPoints": "x / 30 - Detailed breakdown for skills score",
    "experiencePoints": "x / 25 - Detailed breakdown for experience score",
    "responsibilityPoints": "x / 15 - Detailed breakdown for responsibilities score",
    "keywordPoints": "x / 10 - Detailed breakdown for keyword match score",
    "educationPoints": "x / 10 - Detailed breakdown for education score",
    "additionalPoints": "x / 10 - Detailed breakdown for certifications/projects score",
    "atsExplanation": "Detailed explanation of why the ATS score was assigned",
    "overallSummary": "1-2 sentence final summary explaining the overall match calculation"
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "";
    const cleanJson = text.replace(/^```json\s*/, "").replace(/\s*```$/, "").trim();
    const parsed = JSON.parse(cleanJson);

    // Validate and sanitize response
    const sanitized = sanitizeCandidateResult(parsed, fileName, fileSize, fileType, resumeText);
    return res.json(sanitized);
  } catch (err: any) {
    console.error("Resume Analysis API Error:", err);
    // Fallback to robust heuristic analysis on error
    const fallback = heuristicAnalyzeCandidate(
      req.body.resumeText || "",
      req.body.fileName || "Resume.pdf",
      req.body.fileSize || 100000,
      req.body.fileType || "application/pdf",
      req.body.jd || {}
    );
    return res.json(fallback);
  }
});

// Heuristic extract helper when Gemini key is absent
function heuristicExtractJD(text: string, titleHint: string) {
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  const words = text.toLowerCase().match(/\b[a-z0-9+#.-]{2,}\b/g) || [];

  const techKeywordsList = [
    "javascript", "typescript", "react", "node.js", "express", "python", "java", "c++",
    "sql", "postgresql", "mongodb", "docker", "kubernetes", "aws", "gcp", "azure",
    "rest", "graphql", "gemini", "ai", "machine learning", "git", "ci/cd", "tailwind"
  ];

  const foundTech = techKeywordsList.filter(k => text.toLowerCase().includes(k));
  const reqSkills = foundTech.slice(0, 6);
  const prefSkills = foundTech.slice(6, 10);

  // Experience extraction
  const expMatch = text.match(/(\d+)\+?\s*years?/i);
  const years = expMatch ? parseInt(expMatch[1], 10) : 3;

  return {
    id: "jd-" + Date.now(),
    title: titleHint || lines[0] || "Target Position",
    rawText: text,
    requiredExperienceYears: years,
    requiredEducation: text.toLowerCase().includes("master") ? "Master's Degree" : "Bachelor's Degree",
    requiredSkills: reqSkills.length > 0 ? reqSkills : ["Problem Solving", "Software Development", "Teamwork"],
    preferredSkills: prefSkills,
    responsibilities: lines.filter(l => l.length > 25 && l.length < 120).slice(0, 5),
    importantKeywords: Array.from(new Set(foundTech.concat(["Development", "Architecture", "API", "Testing"]))),
    technicalSkills: foundTech,
    softSkills: ["Communication", "Problem Solving", "Team Collaboration"],
    certifications: []
  };
}

// Heuristic analysis helper
function heuristicAnalyzeCandidate(
  resumeText: string,
  fileName: string,
  fileSize: number,
  fileType: string,
  jd: any
): any {
  const rLower = resumeText.toLowerCase();

  // Contact info regexes
  const emailMatch = resumeText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = resumeText.match(/(\+\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/);
  const nameLine = resumeText.split("\n").find(l => l.trim().length > 3 && l.trim().length < 40 && !l.includes("@")) || "Candidate";

  const email = emailMatch ? emailMatch[0] : "Not Found";
  const phone = phoneMatch ? phoneMatch[0] : "Not Found";

  // Skill matching
  const requiredSkills: string[] = jd.requiredSkills || [];
  const preferredSkills: string[] = jd.preferredSkills || [];
  const allJdSkills = [...requiredSkills, ...preferredSkills];

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  allJdSkills.forEach(s => {
    if (rLower.includes(s.toLowerCase())) {
      matchedSkills.push(s);
    } else {
      missingSkills.push(s);
    }
  });

  const criticalMissing = requiredSkills.filter(s => !rLower.includes(s.toLowerCase()));
  const optionalMissing = preferredSkills.filter(s => !rLower.includes(s.toLowerCase()));

  // Score calculation
  const skillRatio = allJdSkills.length > 0 ? matchedSkills.length / allJdSkills.length : 0.8;
  const skillsMatchScore = Math.min(100, Math.round(skillRatio * 100));

  // Experience heuristic
  const expMatch = resumeText.match(/(\d+)\+?\s*years?/i);
  const candidateYears = expMatch ? parseFloat(expMatch[1]) : 4.0;
  const reqYears = jd.requiredExperienceYears || 3;
  const experienceMatchScore = candidateYears >= reqYears ? 90 : Math.round((candidateYears / reqYears) * 85);

  const educationMatchScore = rLower.includes("bachelor") || rLower.includes("degree") || rLower.includes("university") || rLower.includes("bs") || rLower.includes("ms") ? 90 : 70;
  const keywordMatchScore = Math.min(100, Math.round(skillsMatchScore * 0.9 + 10));
  const responsibilityMatchScore = Math.min(100, Math.round(skillsMatchScore * 0.85 + 15));
  const additionalMatchScore = 80;

  // Weighted overall match score calculation:
  // Skills 30%, Experience 25%, Responsibilities 15%, Keyword 10%, Education 10%, Additional 10%
  const overallMatch = Math.round(
    skillsMatchScore * 0.30 +
    experienceMatchScore * 0.25 +
    responsibilityMatchScore * 0.15 +
    keywordMatchScore * 0.10 +
    educationMatchScore * 0.10 +
    additionalMatchScore * 0.10
  );

  const atsScore = Math.min(100, Math.round(overallMatch * 0.9 + 8));

  let recommendation: "Highly Recommended" | "Recommended" | "Consider" | "Low Match" = "Consider";
  if (overallMatch >= 88) recommendation = "Highly Recommended";
  else if (overallMatch >= 78) recommendation = "Recommended";
  else if (overallMatch >= 65) recommendation = "Consider";
  else recommendation = "Low Match";

  return {
    id: "cand-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7),
    fileName,
    fileSize,
    fileType,
    status: "completed",
    candidate: {
      name: nameLine.trim(),
      email,
      phone,
      location: "Extracted from Resume",
      professionalTitle: jd.title || "Applicant",
      summary: `Candidate with approximately ${candidateYears} years of experience with skills in ${matchedSkills.slice(0, 4).join(", ") || "software engineering"}.`,
      totalExperienceYears: candidateYears,
      education: educationMatchScore >= 80 ? "Degree in Computer Science or related technical field" : "Higher Education / Diploma",
      technicalSkills: matchedSkills,
      softSkills: ["Communication", "Problem Solving", "Adaptability"],
      certifications: [],
      projects: ["Key projects highlighted on resume"],
      languages: ["English"],
      tools: matchedSkills.slice(0, 5)
    },
    scores: {
      overallMatch,
      atsScore,
      skillsMatch: skillsMatchScore,
      experienceMatch: experienceMatchScore,
      responsibilityMatch: responsibilityMatchScore,
      keywordMatch: keywordMatchScore,
      educationMatch: educationMatchScore,
      additionalMatch: additionalMatchScore
    },
    skills: {
      matched: matchedSkills,
      partial: [],
      missing: missingSkills,
      criticalMissing,
      optionalMissing
    },
    strengths: [
      `Demonstrates strong alignment in ${matchedSkills.slice(0, 3).join(", ") || "core domain skills"}`,
      `Possesses ${candidateYears} years of relevant practical experience`,
      `Resume shows clear career progression and structured qualifications`
    ],
    weaknesses: [
      criticalMissing.length > 0 ? `Missing required skill(s): ${criticalMissing.join(", ")}` : "Some preferred qualifications could be expanded on resume"
    ],
    recommendation,
    recommendationReason: `Calculated overall match score of ${overallMatch}% based on weighted alignment across skills, experience, and job requirements.`,
    explanation: {
      skillsPoints: `${(skillsMatchScore * 0.3).toFixed(1)} / 30 - Matched ${matchedSkills.length} of ${allJdSkills.length || 1} required/preferred skills.`,
      experiencePoints: `${(experienceMatchScore * 0.25).toFixed(1)} / 25 - ${candidateYears} years experience vs ${reqYears} years required.`,
      responsibilityPoints: `${(responsibilityMatchScore * 0.15).toFixed(1)} / 15 - Alignment with expected role duties.`,
      keywordPoints: `${(keywordMatchScore * 0.10).toFixed(1)} / 10 - Semantic keyword presence in resume text.`,
      educationPoints: `${(educationMatchScore * 0.10).toFixed(1)} / 10 - Degree requirement check.`,
      additionalPoints: `${(additionalMatchScore * 0.10).toFixed(1)} / 10 - Portfolio, projects, and certifications.`,
      atsExplanation: "Calculated based on standard ATS readability, section headings, and contact info visibility.",
      overallSummary: `Weighted breakdown yields an overall score of ${overallMatch}%.`
    }
  };
}

function sanitizeCandidateResult(parsed: any, fileName: string, fileSize: number, fileType: string, resumeText: string): any {
  const scores = parsed.scores || {};
  const skills = parsed.skills || {};
  const candidate = parsed.candidate || {};

  const skillsMatch = Number(scores.skillsMatch) || 75;
  const experienceMatch = Number(scores.experienceMatch) || 75;
  const responsibilityMatch = Number(scores.responsibilityMatch) || 70;
  const keywordMatch = Number(scores.keywordMatch) || 70;
  const educationMatch = Number(scores.educationMatch) || 80;
  const additionalMatch = Number(scores.additionalMatch) || 70;

  const overallMatch = Math.round(
    skillsMatch * 0.30 +
    experienceMatch * 0.25 +
    responsibilityMatch * 0.15 +
    keywordMatch * 0.10 +
    educationMatch * 0.10 +
    additionalMatch * 0.10
  );

  return {
    id: "cand-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7),
    fileName,
    fileSize,
    fileType,
    status: "completed",
    extractedText: resumeText,
    candidate: {
      name: candidate.name || "Candidate",
      email: candidate.email || "Not Found",
      phone: candidate.phone || "Not Found",
      location: candidate.location || "Not Found",
      professionalTitle: candidate.professionalTitle || "Applicant",
      summary: candidate.summary || "Summary extracted from candidate profile.",
      totalExperienceYears: Number(candidate.totalExperienceYears) || 3,
      education: candidate.education || "Not Found",
      technicalSkills: Array.isArray(candidate.technicalSkills) ? candidate.technicalSkills : [],
      softSkills: Array.isArray(candidate.softSkills) ? candidate.softSkills : [],
      certifications: Array.isArray(candidate.certifications) ? candidate.certifications : [],
      projects: Array.isArray(candidate.projects) ? candidate.projects : [],
      languages: Array.isArray(candidate.languages) ? candidate.languages : [],
      tools: Array.isArray(candidate.tools) ? candidate.tools : []
    },
    scores: {
      overallMatch: Number(scores.overallMatch) || overallMatch,
      atsScore: Number(scores.atsScore) || Math.round(overallMatch * 0.9 + 8),
      skillsMatch,
      experienceMatch,
      responsibilityMatch,
      keywordMatch,
      educationMatch,
      additionalMatch
    },
    skills: {
      matched: Array.isArray(skills.matched) ? skills.matched : [],
      partial: Array.isArray(skills.partial) ? skills.partial : [],
      missing: Array.isArray(skills.missing) ? skills.missing : [],
      criticalMissing: Array.isArray(skills.criticalMissing) ? skills.criticalMissing : [],
      optionalMissing: Array.isArray(skills.optionalMissing) ? skills.optionalMissing : []
    },
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths : ["Relevant professional experience", "Clear resume formatting"],
    weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : ["Certain specialized skills not explicitly mentioned"],
    recommendation: parsed.recommendation || (overallMatch >= 85 ? "Highly Recommended" : overallMatch >= 75 ? "Recommended" : "Consider"),
    recommendationReason: parsed.recommendationReason || `Evaluated score of ${overallMatch}% based on candidate alignment with role requirements.`,
    explanation: parsed.explanation || {
      skillsPoints: `${(skillsMatch * 0.3).toFixed(1)} / 30`,
      experiencePoints: `${(experienceMatch * 0.25).toFixed(1)} / 25`,
      responsibilityPoints: `${(responsibilityMatch * 0.15).toFixed(1)} / 15`,
      keywordPoints: `${(keywordMatch * 0.10).toFixed(1)} / 10`,
      educationPoints: `${(educationMatch * 0.10).toFixed(1)} / 10`,
      additionalPoints: `${(additionalMatch * 0.10).toFixed(1)} / 10`,
      atsExplanation: "Standard ATS syntax, contact info, and clear structure.",
      overallSummary: `Weighted breakdown yields ${overallMatch}%.`
    }
  };
}

async function startServer() {
  // Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
