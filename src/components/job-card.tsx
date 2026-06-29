import type { JobMatch } from "@/lib/api";
import { ApplicationActions } from "@/components/application-actions";

type JobCardProps = {
  job: JobMatch;
};

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="glass-panel-strong rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      
<div className="rounded-3xl border p-8 text-center">
          No CV analyzed yet.
        </div>
     

      
    </article>
  );
}
