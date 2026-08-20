import { JobDescriptionData, CandidateAnalysisResult } from "../types";

export const SAMPLE_JOB_DESCRIPTION: JobDescriptionData = {
  id: "jd-sample-1",
  title: "Senior Full Stack AI Engineer",
  rawText: `Job Title: Senior Full Stack AI Engineer
Location: Remote / San Francisco, CA
Experience Required: 5+ years of full-stack engineering experience

Role Overview:
We are looking for an experienced Senior Full Stack AI Engineer to lead the design and development of next-generation web applications powered by Gemini AI and generative models. You will be responsible for building robust Node.js/Express backends, modern React dynamic user interfaces, integrating LLMs, and architecting scalable cloud solutions.

Key Responsibilities:
- Build high-performance backend microservices using Node.js, Express, and TypeScript.
- Develop interactive, responsive frontend applications using React, Next.js, and Tailwind CSS.
- Integrate Google Gemini AI models, function calling, search grounding, and vector databases.
- Design RESTful and GraphQL APIs, manage PostgreSQL/Firestore databases, and enforce security best practices.
- Implement automated testing, CI/CD pipelines, Docker containerization, and AWS/GCP cloud deployments.
- Collaborate with product managers, UX designers, and data scientists to build intuitive AI products.

Required Qualifications:
- 5+ years of professional full-stack software development experience.
- Strong proficiency in TypeScript, React, Node.js, and Express.
- Direct experience integrating Generative AI APIs (Gemini, OpenAI, or Claude).
- Solid knowledge of SQL (PostgreSQL, MySQL) and NoSQL (MongoDB, Firestore) databases.
- Experience with Docker, Kubernetes, CI/CD, and AWS or Google Cloud Platform.
- Strong understanding of web security, OAuth2, REST API design, and performance optimization.

Preferred Qualifications & Skills:
- B.S. or M.S. in Computer Science, Software Engineering, or related field.
- Experience with Python, PyTorch, LangChain, or vector search engines (Pinecone, ChromaDB).
- AWS Certified Developer or Google Cloud Professional Cloud Architect certification.
- Background in building ATS, HR Tech, or recruiter workflow SaaS platforms.`,
  requiredExperienceYears: 5,
  requiredEducation: "Bachelor's in Computer Science or related field",
  requiredSkills: ["TypeScript", "React", "Node.js", "Express", "Generative AI / Gemini API", "PostgreSQL", "Docker", "REST APIs"],
  preferredSkills: ["Python", "Kubernetes", "AWS / GCP", "LangChain", "Vector Databases", "GraphQL", "CI/CD"],
  responsibilities: [
    "Build backend services in Node.js and Express",
    "Develop responsive frontends in React and Tailwind CSS",
    "Integrate Gemini AI models and vector databases",
    "Deploy containers using Docker and cloud platforms",
    "Implement automated testing and CI/CD pipelines"
  ],
  importantKeywords: ["Generative AI", "Gemini", "Full Stack", "TypeScript", "React", "Node.js", "Docker", "AWS", "REST API", "PostgreSQL"],
  technicalSkills: ["TypeScript", "JavaScript", "React", "Node.js", "Express", "Tailwind CSS", "PostgreSQL", "MongoDB", "Docker", "AWS", "Gemini API", "Python"],
  softSkills: ["Leadership", "Problem Solving", "Collaboration", "Communication", "Agile/Scrum"],
  certifications: ["AWS Certified Developer", "GCP Professional Architect"]
};

export const SAMPLE_CANDIDATES: CandidateAnalysisResult[] = [
  {
    id: "cand-1",
    fileName: "Sarah_Jenkins_Resume.pdf",
    fileSize: 245000,
    fileType: "application/pdf",
    status: "completed",
    candidate: {
      name: "Sarah Jenkins",
      email: "sarah.jenkins@email.com",
      phone: "+1 (555) 382-9102",
      location: "San Francisco, CA",
      professionalTitle: "Lead Full Stack AI Engineer",
      summary: "Innovative Full Stack Engineer with 6.5 years of experience architecting cloud applications and deploying server-side Gemini AI features. Proficient in React, Node.js, TypeScript, Docker, and PostgreSQL.",
      totalExperienceYears: 6.5,
      education: "M.S. in Computer Science, Stanford University (2019)",
      technicalSkills: ["TypeScript", "React", "Node.js", "Express", "Gemini API", "PostgreSQL", "Docker", "AWS", "Python", "REST APIs", "Tailwind CSS", "Git"],
      softSkills: ["Team Leadership", "Cross-functional Collaboration", "Technical Mentorship", "System Design"],
      certifications: ["AWS Certified Solutions Architect - Associate", "Google Cloud Professional Developer"],
      projects: ["AI Candidate Matcher Platform", "Enterprise LLM Assistant Pipeline", "Real-time Analytics Dashboard"],
      languages: ["English (Native)", "Spanish (Conversational)"],
      tools: ["Docker", "Kubernetes", "VS Code", "Postman", "GitHub Actions"]
    },
    scores: {
      overallMatch: 94,
      atsScore: 96,
      skillsMatch: 96,
      experienceMatch: 95,
      responsibilityMatch: 92,
      keywordMatch: 94,
      educationMatch: 100,
      additionalMatch: 90
    },
    skills: {
      matched: ["TypeScript", "React", "Node.js", "Express", "Generative AI / Gemini API", "PostgreSQL", "Docker", "REST APIs", "Python", "AWS / GCP"],
      partial: ["Kubernetes", "CI/CD"],
      missing: ["LangChain"],
      criticalMissing: [],
      optionalMissing: ["LangChain", "Vector Databases"]
    },
    strengths: [
      "Exceeds required full-stack experience (6.5 years vs 5 required)",
      "Direct hands-on experience with Gemini AI integration and prompt engineering",
      "Master's Degree in CS with top-tier academic background",
      "Holds both AWS and GCP Developer certifications matching cloud needs",
      "Strong proficiency in TypeScript, React, and Node.js microservices"
    ],
    weaknesses: [
      "Limited explicit mention of LangChain framework",
      "No direct vector database (Pinecone/ChromaDB) experience detailed"
    ],
    recommendation: "Highly Recommended",
    recommendationReason: "Sarah is an exceptional candidate who exceeds all primary technical and experience requirements. Her proven track record in full-stack web development and direct Gemini AI integration makes her a top contender.",
    explanation: {
      skillsPoints: "28.8 / 30 - Matched 10/11 core required and preferred technical skills seamlessly.",
      experiencePoints: "23.8 / 25 - 6.5 years of senior-level engineering experience in cloud & AI applications.",
      responsibilityPoints: "13.8 / 15 - Past responsibilities mirror 95% of job description duties.",
      keywordPoints: "9.4 / 10 - High semantic alignment with key search terms like Gemini, Docker, and Microservices.",
      educationPoints: "10.0 / 10 - M.S. in Computer Science exceeds B.S. requirement.",
      additionalPoints: "9.0 / 10 - Relevant GCP & AWS certifications and AI product portfolio.",
      atsExplanation: "Clean standard formatting, clear section headers, standard contact info, excellent keyword placement, and high readability.",
      overallSummary: "Candidate A exhibits near-perfect alignment across skills, experience, education, and ATS readability standards."
    },
    rank: 1
  },
  {
    id: "cand-2",
    fileName: "Marcus_Vance_Resume.pdf",
    fileSize: 198000,
    fileType: "application/pdf",
    status: "completed",
    candidate: {
      name: "Marcus Vance",
      email: "marcus.vance@techmail.io",
      phone: "+1 (555) 721-4433",
      location: "Austin, TX",
      professionalTitle: "Senior Full Stack Developer",
      summary: "Results-driven Full Stack Engineer with 5.2 years building high-traffic React and Express applications. Strong SQL/NoSQL database management and REST API design experience.",
      totalExperienceYears: 5.2,
      education: "B.S. in Software Engineering, UT Austin (2020)",
      technicalSkills: ["React", "JavaScript", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Docker", "REST APIs", "Tailwind CSS", "Git", "Jest"],
      softSkills: ["Problem Solving", "Agile Development", "Self-motivated"],
      certifications: ["AWS Certified Developer - Associate"],
      projects: ["E-commerce GraphQL Engine", "Microservices Auth Service"],
      languages: ["English"],
      tools: ["Docker", "AWS S3", "GitLab CI"]
    },
    scores: {
      overallMatch: 85,
      atsScore: 89,
      skillsMatch: 84,
      experienceMatch: 88,
      responsibilityMatch: 85,
      keywordMatch: 83,
      educationMatch: 90,
      additionalMatch: 80
    },
    skills: {
      matched: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "Docker", "REST APIs"],
      partial: ["AWS / GCP"],
      missing: ["Generative AI / Gemini API", "Python", "Kubernetes", "Vector Databases"],
      criticalMissing: ["Generative AI / Gemini API"],
      optionalMissing: ["Python", "Kubernetes", "Vector Databases", "LangChain"]
    },
    strengths: [
      "Meets required 5+ years full stack requirement",
      "Solid mastery of core React, Node.js, Express, and PostgreSQL tech stack",
      "Good containerization experience with Docker and GitLab CI",
      "Holds AWS Developer certification"
    ],
    weaknesses: [
      "Lacks direct experience with Gemini API or Generative AI integrations",
      "No Python or machine learning exposure mentioned in resume"
    ],
    recommendation: "Recommended",
    recommendationReason: "Marcus has strong foundational full-stack skills and meets the experience threshold. With minimal onboarding on Gemini AI APIs, he can quickly adapt to the role.",
    explanation: {
      skillsPoints: "25.2 / 30 - Strong core Web stack, missing direct AI/LLM API background.",
      experiencePoints: "22.0 / 25 - 5.2 years of relevant software engineering.",
      responsibilityPoints: "12.8 / 15 - Solid history building REST services and React frontends.",
      keywordPoints: "8.3 / 10 - Good match on general full-stack keywords.",
      educationPoints: "9.0 / 10 - B.S. in Software Engineering.",
      additionalPoints: "8.0 / 10 - AWS Developer certified.",
      atsExplanation: "Well-structured single-column format, distinct skills matrix, easy for parsers.",
      overallSummary: "A solid traditional full-stack developer who needs light training on Generative AI SDKs."
    },
    rank: 2
  },
  {
    id: "cand-3",
    fileName: "Elena_Rostova_Resume.docx",
    fileSize: 182000,
    fileType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    status: "completed",
    candidate: {
      name: "Elena Rostova",
      email: "elena.r@devspace.com",
      phone: "+1 (555) 901-2281",
      location: "Seattle, WA",
      professionalTitle: "Frontend & AI Integration Developer",
      summary: "Passionate Frontend Specialist with 3.5 years of experience building modern React dashboards and connecting OpenAI / Gemini API endpoints in Node environments.",
      totalExperienceYears: 3.5,
      education: "B.S. in Computer Science, University of Washington (2022)",
      technicalSkills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Gemini API", "Python", "Node.js", "HTML5/CSS3", "Git"],
      softSkills: ["UI/UX Sense", "Fast Learner", "Communication"],
      certifications: [],
      projects: ["AI Document Summarizer App", "Interactive Data Visualization Portal"],
      languages: ["English", "Russian"],
      tools: ["Figma", "Vite", "VS Code", "Vercel"]
    },
    scores: {
      overallMatch: 73,
      atsScore: 82,
      skillsMatch: 76,
      experienceMatch: 65,
      responsibilityMatch: 72,
      keywordMatch: 78,
      educationMatch: 90,
      additionalMatch: 68
    },
    skills: {
      matched: ["TypeScript", "React", "Generative AI / Gemini API", "Node.js"],
      partial: ["Express", "REST APIs"],
      missing: ["PostgreSQL", "Docker", "Kubernetes", "AWS / GCP"],
      criticalMissing: ["Docker", "PostgreSQL"],
      optionalMissing: ["Kubernetes", "AWS / GCP", "CI/CD"]
    },
    strengths: [
      "Direct experience working with Gemini API and AI prompt engineering",
      "High visual and frontend proficiency with React and Tailwind CSS",
      "Good Python scripting and API integration skills"
    ],
    weaknesses: [
      "Experience (3.5 years) is below the 5-year requirement",
      "Missing Docker and cloud deployment/DevOps skills",
      "Lacks deep PostgreSQL or database administration background"
    ],
    recommendation: "Consider",
    recommendationReason: "Elena brings strong AI integration enthusiasm and frontend talent, but falls short on total years of experience and backend infrastructure (Docker, cloud, SQL).",
    explanation: {
      skillsPoints: "22.8 / 30 - Excellent frontend & AI API skills, but lacks backend/DevOps stack.",
      experiencePoints: "16.3 / 25 - 3.5 years vs 5.0 required years.",
      responsibilityPoints: "10.8 / 15 - Strong frontend responsibilities, fewer backend duties.",
      keywordPoints: "7.8 / 10 - Matches AI and React terms, misses Docker/K8s/AWS terms.",
      educationPoints: "9.0 / 10 - B.S. Computer Science.",
      additionalPoints: "6.8 / 10 - No certifications listed.",
      atsExplanation: "DOCX file parsed smoothly; section headings clean but missing a dedicated summary section.",
      overallSummary: "Strong mid-level candidate with high AI potential who may need senior mentoring for complex backend infrastructure."
    },
    rank: 3
  }
];
