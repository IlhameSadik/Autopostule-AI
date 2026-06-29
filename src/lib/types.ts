export type DashboardStat = {
  label: string;
  value: number;
  change: string;
};

export type ResumeInsights = {
  skills: string[];
  softSkills: string[];
  education: string;
  experience: string[];
  languages: string[];
  location: string;
  seniority: string;
};

export type MatchCandidate = {
  job_id: string;
  job_title: string;
  employer_name: string;
  employer_logo: string | null;
  employer_website: string | null;
  job_location: string;
  job_salary_string: string | null;
  job_apply_link: string;
  job_description: string;
  job_is_remote: boolean;
};

export type ApplicationPipeline = {
  Applied: unknown[];
  "Under Review": unknown[];
  Interview: unknown[];
  Rejected: unknown[];
  Accepted: unknown[];
};

export type ResumeWebhookResponse = {
  dashboardStats: DashboardStat[];
  resumeInsights: ResumeInsights;
  matchCandidates: MatchCandidate[];
  applicationPipeline: ApplicationPipeline;
};