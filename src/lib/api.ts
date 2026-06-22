import {
  applicationPipeline,
  dashboardStats,
  matchCandidates,
  resumeInsights,
  type ApplicationItem,
} from "@/lib/mock-data";

const API_BASE_URL = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

export type DashboardStat = {
  label: string;
  value: string;
  change: string;
};

export type ResumeAnalysis = {
  technical_skills: string[];
  soft_skills: string[];
  education: string;
  experience: string[];
  languages: string[];
  location: string;
  seniority: string;
  insights: string[];
};

export type JobMatch = {
  id: string;
  title: string;
  company: string;
  source: string;
  location: string;
  score: number;
  salary: string;
  tags: string[];
  strengths: string[];
  missing_skills: string[];
  recommendation: string;
};

export type ApplicationSummary = {
  applications: number;
  interviews: number;
  rejections: number;
  success_rate: number;
};

export type DashboardOverview = {
  stats: DashboardStat[];
  summary: ApplicationSummary;
  resume: ResumeAnalysis;
  top_jobs: JobMatch[];
  pipeline: Record<string, ApplicationItem[]>;
};

async function apiFetch<T>(path: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${path}: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  } catch (error) {
    const fallback = getMockResponse(path);

    if (fallback) {
      return fallback as T;
    }

    throw error;
  }
}

export function getDashboardOverview() {
  return apiFetch<DashboardOverview>("/dashboard/overview");
}

export function getResumeAnalysis() {
  return apiFetch<ResumeAnalysis>("/resume/analysis");
}

export function getJobRecommendations() {
  return apiFetch<JobMatch[]>("/jobs/recommendations");
}

function getMockResumeAnalysis(): ResumeAnalysis {
  return {
    technical_skills: resumeInsights.skills,
    soft_skills: resumeInsights.softSkills,
    education: resumeInsights.education,
    experience: resumeInsights.experience,
    languages: resumeInsights.languages,
    location: resumeInsights.location,
    seniority: resumeInsights.seniority,
    insights: [
      "Strong fit for junior full-stack and frontend roles with clear React, TypeScript, and API experience.",
      "Add Docker, automated tests, and one deployment case study to raise backend and DevOps confidence.",
      "Casablanca and remote roles should be prioritized because they produce the best location compatibility.",
    ],
  };
}

function getMockOverview(): DashboardOverview {
  const applications = Object.values(applicationPipeline).flat();
  const interviews = applicationPipeline.Interview.length;
  const accepted = applicationPipeline.Accepted.length;

  return {
    stats: dashboardStats,
    summary: {
      applications: applications.length,
      interviews,
      rejections: applicationPipeline.Rejected.length,
      success_rate: applications.length ? accepted / applications.length : 0,
    },
    resume: getMockResumeAnalysis(),
    top_jobs: matchCandidates,
    pipeline: applicationPipeline,
  };
}

function getMockResponse(path: string) {
  const responses: Record<string, unknown> = {
    "/dashboard/overview": getMockOverview(),
    "/resume/analysis": getMockResumeAnalysis(),
    "/jobs/recommendations": matchCandidates,
  };

  return responses[path];
}
