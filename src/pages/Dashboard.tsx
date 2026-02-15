import { useState, useMemo } from "react";
import { jobs, uniqueLocations, uniqueModes, uniqueExperience, uniqueSources, type Job } from "@/data/jobs";
import { JobCard } from "@/components/jobs/JobCard";
import { JobModal } from "@/components/jobs/JobModal";
import { JobFilters } from "@/components/jobs/JobFilters";
import { useSavedJobs } from "@/hooks/useSavedJobs";

export type SortOption = "latest" | "oldest" | "salary-high" | "salary-low";

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [mode, setMode] = useState("all");
  const [experience, setExperience] = useState("all");
  const [source, setSource] = useState("all");
  const [sort, setSort] = useState<SortOption>("latest");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const { savedIds, toggleSave } = useSavedJobs();

  const filtered = useMemo(() => {
    let result = [...jobs];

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

    result.sort((a, b) => {
      if (sort === "latest") return a.postedDaysAgo - b.postedDaysAgo;
      if (sort === "oldest") return b.postedDaysAgo - a.postedDaysAgo;
      return 0;
    });

    return result;
  }, [search, location, mode, experience, source, sort]);

  return (
    <div className="px-6 py-10 md:py-16 max-w-5xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        Dashboard
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {filtered.length} job{filtered.length !== 1 ? "s" : ""} found
      </p>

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

      <div className="mt-6 grid gap-4">
        {filtered.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedIds.has(job.id)}
            onView={() => setSelectedJob(job)}
            onToggleSave={() => toggleSave(job.id)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
            <h4 className="font-serif text-xl font-semibold text-foreground">
              No matching jobs
            </h4>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Try adjusting your filters or search keywords.
            </p>
          </div>
        )}
      </div>

      <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </div>
  );
};

export default Dashboard;
