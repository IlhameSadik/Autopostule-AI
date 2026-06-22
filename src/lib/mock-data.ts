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

export type ApplicationItem = {
  title: string;
  company: string;
  status: "Applied" | "Under Review" | "Interview" | "Rejected" | "Accepted";
  date: string;
  score: number;
};

export const dashboardStats = [
  { label: "Applications", value: "128", change: "+18 this week" },
  { label: "Average match", value: "87%", change: "+6 points" },
  { label: "Interviews", value: "14", change: "3 scheduled" },
  { label: "Success rate", value: "11%", change: "+2.1 points" },
];

export const featureHighlights = [
  {
    title: "AI resume analysis",
    text: "Extracts technical skills, soft skills, seniority, languages, and location fit from a PDF resume.",
  },
  {
    title: "Multi-source discovery",
    text: "Searches opportunities from Rekrute, Emploi.ma, Indeed, Dreamjob, and future LinkedIn feeds.",
  },
  {
    title: "Match explanations",
    text: "Shows why each job is recommended with strengths, missing skills, and location compatibility.",
  },
  {
    title: "Auto applications",
    text: "Generates tailored cover letters, custom emails, and application tracking in one workflow.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "For graduates exploring the job market.",
    perks: ["3 resume analyses", "Basic job matching", "Manual applications"],
  },
  {
    name: "Pro",
    price: "$19",
    description: "For active candidates applying every week.",
    perks: ["Unlimited analyses", "Auto-apply workflows", "Advanced analytics"],
    featured: true,
  },
  {
    name: "Team",
    price: "$49",
    description: "For career coaches and placement partners.",
    perks: ["Multi-usera dashboards", "Shared pipelines", "Custom reporting"],
  },
];

export const testimonials = [
  {
    name: "Aya B.",
    role: "Software engineering graduate",
    text: "AutoPostule AI surfaced relevant roles I would have missed and cut my application time by half.",
  },
  {
    name: "Youssef M.",
    role: "Career services mentor",
    text: "The match explanations are the difference-maker. Students understand what to improve before applying.",
  },
];

export const resumeInsights = {
  skills: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS", "SQL", "Git"],
  softSkills: ["Communication", "Problem solving", "Teamwork", "Adaptability"],
  education: "BSc in Computer Science, 2024",
  experience: [
    "Frontend intern at Atlas Digital, 6 months",
    "Freelance landing page projects for local businesses",
  ],
  languages: ["Arabic", "French", "English"],
  location: "Casablanca, Morocco",
  seniority: "Junior / Entry level",
};

export const matchCandidates: JobMatch[] = [
  {
    id: "job_001",
    title: "Junior Full-Stack Developer",
    company: "Nova Maroc",
    source: "Rekrute",
    location: "Casablanca, Morocco",
    score: 94,
    salary: "8k - 12k MAD",
    tags: ["React", "FastAPI", "Remote-friendly"],
    strengths: ["Strong stack overlap", "Entry-level friendly", "Location match"],
    missing_skills: ["Docker"],
    recommendation: "The role matches your web stack and junior seniority with a high semantic fit.",
  },
  {
    id: "job_002",
    title: "Data Analyst Trainee",
    company: "Atlas Insights",
    source: "Emploi.ma",
    location: "Rabat, Morocco",
    score: 82,
    salary: "6k - 9k MAD",
    tags: ["SQL", "Dashboards", "Excel"],
    strengths: ["Analytical profile", "SQL coverage", "Training program"],
    missing_skills: ["Python analytics", "Power BI"],
    recommendation: "A strong secondary option if you want to broaden into data-focused roles.",
  },
  {
    id: "job_003",
    title: "AI Product Associate",
    company: "FutureStack",
    source: "Indeed",
    location: "Remote",
    score: 88,
    salary: "$900 - $1,300",
    tags: ["AI", "Product", "B2B"],
    strengths: ["AI interest", "Product storytelling", "Remote fit"],
    missing_skills: ["Product analytics", "Stakeholder management"],
    recommendation: "Good fit if you want to work close to AI products and user workflows.",
  },
  {
    id: "job_004",
    title: "Frontend Engineer",
    company: "Spark Agency",
    source: "Dreamjob",
    location: "Marrakech, hybrid",
    score: 89,
    salary: "7k - 10k MAD",
    tags: ["Next.js", "Tailwind CSS", "Client projects"],
    strengths: ["UI portfolio match", "React experience", "Hybrid flexibility"],
    missing_skills: ["Testing Library"],
    recommendation: "A practical frontend role that matches your React background and project-based experience.",
  },
];

export const applicationPipeline: Record<
  ApplicationItem["status"],
  ApplicationItem[]
> = {
  Applied: [
    { title: "Junior Full-Stack Developer", company: "Nova Maroc", status: "Applied", date: "Today", score: 94 },
    { title: "Frontend Engineer", company: "Spark Agency", status: "Applied", date: "Yesterday", score: 89 },
  ],
  "Under Review": [
    { title: "AI Product Associate", company: "FutureStack", status: "Under Review", date: "2 days ago", score: 88 },
  ],
  Interview: [
    { title: "Web App Developer", company: "Morocco Labs", status: "Interview", date: "Fri, 10:30", score: 91 },
  ],
  Rejected: [
    { title: "Backend Intern", company: "North Star Studio", status: "Rejected", date: "Last week", score: 73 },
  ],
  Accepted: [
    { title: "Freelance UI Builder", company: "Studio Bloom", status: "Accepted", date: "Offer signed", score: 86 },
  ],
};
