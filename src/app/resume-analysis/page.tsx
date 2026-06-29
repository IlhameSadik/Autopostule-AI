import { AppShell } from "@/components/app-shell";
import { ResumeAnalysisPanel } from "@/components/resume-analysis-panel";

export default function ResumeAnalysisPage() {
  return (
    <AppShell
      title="Resume Analysis"
      subtitle="Upload your CV to analyze it with AI."
      active="/resume-analysis"
    >
      <ResumeAnalysisPanel initialResume={null} />
    </AppShell>
  );
}