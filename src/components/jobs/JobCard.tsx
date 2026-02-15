import { type Job } from "@/data/jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Bookmark, BookmarkCheck, ExternalLink, Eye } from "lucide-react";
import { getScoreVariant } from "@/lib/matchScore";
import React from "react";

interface JobCardProps {
  job: Job;
  matchScore?: number;
  isSaved: boolean;
  onView: () => void;
  onToggleSave: () => void;
}

function postedLabel(days: number): string {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

const sourceBadgeVariant = (source: Job["source"]) => {
  switch (source) {
    case "LinkedIn": return "default" as const;
    case "Naukri": return "secondary" as const;
    case "Indeed": return "outline" as const;
  }
};

const JobCard: React.FC<JobCardProps> = React.memo(({ job, matchScore, isSaved, onView, onToggleSave }) => {
  return (
    <Card className="p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-serif text-lg font-semibold text-foreground leading-snug">
              {job.title}
            </h3>
            <Badge variant={sourceBadgeVariant(job.source)} className="text-xs">
              {job.source}
            </Badge>
            {matchScore !== undefined && (
              <Badge variant={getScoreVariant(matchScore)} className="text-xs tabular-nums">
                {matchScore}% match
              </Badge>
            )}
          </div>

          <p className="mt-1 text-sm font-medium text-foreground/80">{job.company}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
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
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={onView}>
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            variant={isSaved ? "default" : "outline"}
            size="sm"
            onClick={onToggleSave}
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4 mr-1" /> : <Bookmark className="h-4 w-4 mr-1" />}
            {isSaved ? "Saved" : "Save"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(job.applyUrl, "_blank", "noopener")}
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            Apply
          </Button>
        </div>
      </div>
    </Card>
  );
});

JobCard.displayName = "JobCard";

export { JobCard };
