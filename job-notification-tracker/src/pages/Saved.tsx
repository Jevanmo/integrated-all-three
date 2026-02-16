import { useState } from "react";
import { jobs, type Job } from "@/data/jobs";
import { JobCard } from "@/components/jobs/JobCard";
import { JobModal } from "@/components/jobs/JobModal";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { useJobStatus, type JobStatus } from "@/hooks/useJobStatus";
import { Bookmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Saved = () => {
  const { savedIds, toggleSave } = useSavedJobs();
  const { getStatus, setStatus } = useJobStatus();
  const { toast } = useToast();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const savedJobs = jobs.filter((j) => savedIds.has(j.id));

  const handleStatusChange = (jobId: string, status: JobStatus) => {
    setStatus(jobId, status);
    if (status !== "Not Applied") {
      toast({ title: `Status updated: ${status}` });
    }
  };

  return (
    <div className="px-6 py-10 md:py-16 max-w-5xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        Saved Jobs
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {savedJobs.length} job{savedJobs.length !== 1 ? "s" : ""} saved
      </p>

      <div className="mt-8 grid gap-4">
        {savedJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={true}
            status={getStatus(job.id)}
            onView={() => setSelectedJob(job)}
            onToggleSave={() => toggleSave(job.id)}
            onStatusChange={(s) => handleStatusChange(job.id, s)}
          />
        ))}

        {savedJobs.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
            <Bookmark className="h-10 w-10 text-muted-foreground/50" />
            <h4 className="mt-6 font-serif text-xl font-semibold text-foreground">
              Nothing saved yet
            </h4>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              When you save jobs from the dashboard, they'll appear here.
            </p>
          </div>
        )}
      </div>

      <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
};

export default Saved;
