import { useState, useMemo, useCallback } from "react";
import { jobs, uniqueLocations, uniqueModes, uniqueExperience, uniqueSources, type Job } from "@/data/jobs";
import { JobCard } from "@/components/jobs/JobCard";
import { JobModal } from "@/components/jobs/JobModal";
import { JobFilters } from "@/components/jobs/JobFilters";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { useJobStatus, type JobStatus, JOB_STATUSES } from "@/hooks/useJobStatus";
import { loadPreferences, hasPreferences } from "@/lib/preferences";
import type { SortOption } from "@/types/filters";
import { computeMatchScore } from "@/lib/matchScore";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, Settings as SettingsIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const extractSalaryNum = (s: string): number => {
  const match = s.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [mode, setMode] = useState("all");
  const [experience, setExperience] = useState("all");
  const [source, setSource] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState<SortOption>("latest");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  const { savedIds, toggleSave } = useSavedJobs();
  const { getStatus, setStatus } = useJobStatus();
  const { toast } = useToast();

  const prefs = useMemo(() => loadPreferences(), []);
  const prefsExist = hasPreferences();

  const handleStatusChange = useCallback((jobId: string, status: JobStatus) => {
    setStatus(jobId, status);
    if (status !== "Not Applied") {
      toast({ title: `Status updated: ${status}` });
    }
  }, [setStatus, toast]);

  const scoredJobs = useMemo(() => {
    return jobs.map((job) => ({
      ...job,
      matchScore: prefs ? computeMatchScore(job, prefs) : 0,
    }));
  }, [prefs]);

  const filtered = useMemo(() => {
    let result = [...scoredJobs];

    if (showOnlyMatches && prefs) {
      result = result.filter((j) => j.matchScore >= prefs.minMatchScore);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q)
      );
    }
    if (location !== "all") result = result.filter((j) => j.location === location);
    if (mode !== "all") result = result.filter((j) => j.mode === mode);
    if (experience !== "all") result = result.filter((j) => j.experience === experience);
    if (source !== "all") result = result.filter((j) => j.source === source);
    if (statusFilter !== "all") result = result.filter((j) => getStatus(j.id) === statusFilter);

    result.sort((a, b) => {
      if (sort === "latest") return a.postedDaysAgo - b.postedDaysAgo;
      if (sort === "oldest") return b.postedDaysAgo - a.postedDaysAgo;
      if (sort === "match") return b.matchScore - a.matchScore;
      if (sort === "salary-high") return extractSalaryNum(b.salaryRange) - extractSalaryNum(a.salaryRange);
      return 0;
    });

    return result;
  }, [scoredJobs, search, location, mode, experience, source, sort, showOnlyMatches, prefs, statusFilter, getStatus]);

  return (
    <div className="px-6 py-10 md:py-16 max-w-5xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Dashboard</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {filtered.length} job{filtered.length !== 1 ? "s" : ""} found
      </p>

      {!prefsExist && (
        <div className="mt-6 flex items-start gap-3 rounded-md border border-border bg-accent/50 p-4">
          <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Set your preferences to activate intelligent matching.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Configure role keywords, locations, and skills to see match scores on every job.
            </p>
            <Link to="/settings">
              <Button variant="outline" size="sm" className="mt-3">
                <SettingsIcon className="h-4 w-4 mr-1" />
                Go to Settings
              </Button>
            </Link>
          </div>
        </div>
      )}

      <JobFilters
        search={search}
        onSearchChange={setSearch}
        location={location}
        onLocationChange={setLocation}
        locations={uniqueLocations}
        mode={mode}
        onModeChange={setMode}
        modes={uniqueModes}
        experience={experience}
        onExperienceChange={setExperience}
        experiences={uniqueExperience}
        source={source}
        onSourceChange={setSource}
        sources={uniqueSources}
        sort={sort}
        onSortChange={setSort}
      />

      <div className="mt-4 flex flex-wrap items-center gap-4">
        {prefsExist && (
          <div className="flex items-center gap-3">
            <Switch
              id="match-toggle"
              checked={showOnlyMatches}
              onCheckedChange={setShowOnlyMatches}
            />
            <Label htmlFor="match-toggle" className="text-sm font-normal cursor-pointer">
              Show only jobs above my threshold ({prefs?.minMatchScore ?? 40}%)
            </Label>
          </div>
        )}

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-popover z-50">
            <SelectItem value="all">All Statuses</SelectItem>
            {JOB_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-6 grid gap-4">
        {filtered.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            matchScore={prefsExist ? job.matchScore : undefined}
            isSaved={savedIds.has(job.id)}
            status={getStatus(job.id)}
            onView={() => setSelectedJob(job)}
            onToggleSave={() => toggleSave(job.id)}
            onStatusChange={(s) => handleStatusChange(job.id, s)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
            <h4 className="font-serif text-xl font-semibold text-foreground">
              No roles match your criteria
            </h4>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Adjust filters or lower your match threshold in settings.
            </p>
          </div>
        )}
      </div>

      <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
};

export default Dashboard;
