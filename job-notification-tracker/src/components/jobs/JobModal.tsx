import { type Job } from "@/data/jobs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin, Clock } from "lucide-react";

interface JobModalProps {
  job: Job | null;
  onClose: () => void;
}

function postedLabel(days: number): string {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

const JobModal: React.FC<JobModalProps> = ({ job, onClose }) => {
  if (!job) return null;

  return (
    <Dialog open={!!job} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg bg-popover">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{job.title}</DialogTitle>
          <DialogDescription className="text-sm font-medium text-foreground/80">
            {job.company}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground mt-1">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {job.location} · {job.mode}
          </span>
          <span>{job.experience === "Fresher" ? "Fresher" : `${job.experience} yrs`}</span>
          <span className="font-medium text-foreground/70">{job.salaryRange}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {postedLabel(job.postedDaysAgo)}
          </span>
        </div>

        <div className="mt-4">
          <h4 className="text-sm font-semibold text-foreground mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <h4 className="text-sm font-semibold text-foreground mb-2">Description</h4>
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {job.description}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            size="sm"
            onClick={() => window.open(job.applyUrl, "_blank", "noopener")}
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            Apply Now
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { JobModal };
