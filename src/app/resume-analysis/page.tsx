import { AppShell } from "@/components/app-shell";
import { ResumeAnalysisPanel } from "@/components/resume-analysis-panel";
import { getResumeAnalysis } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ResumeAnalysisPage() {
  const resume = await getResumeAnalysis();

  return (
    <AppShell title="Resume analysis" subtitle="AI extracts your strongest profile signals from a PDF resume." active="/resume-analysis">
      <ResumeAnalysisPanel initialResume={resume} />
    </AppShell>
  );
}
