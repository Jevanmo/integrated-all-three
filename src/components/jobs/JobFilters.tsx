import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import type { SortOption } from "@/pages/Dashboard";

interface JobFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  location: string;
  onLocationChange: (v: string) => void;
  locations: string[];
  mode: string;
  onModeChange: (v: string) => void;
  modes: string[];
  experience: string;
  onExperienceChange: (v: string) => void;
  experiences: string[];
  source: string;
  onSourceChange: (v: string) => void;
  sources: string[];
  sort: SortOption;
  onSortChange: (v: SortOption) => void;
}

const JobFilters: React.FC<JobFiltersProps> = ({
  search, onSearchChange,
  location, onLocationChange, locations,
  mode, onModeChange, modes,
  experience, onExperienceChange, experiences,
  source, onSourceChange, sources,
  sort, onSortChange,
}) => {
  return (
    <div className="mt-8 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search title or company…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <Select value={location} onValueChange={onLocationChange}>
        <SelectTrigger className="w-full md:w-[150px]">
          <SelectValue placeholder="Location" />
        </SelectTrigger>
        <SelectContent className="bg-popover z-50">
          <SelectItem value="all">All Locations</SelectItem>
          {locations.map((l) => (
            <SelectItem key={l} value={l}>{l}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={mode} onValueChange={onModeChange}>
        <SelectTrigger className="w-full md:w-[130px]">
          <SelectValue placeholder="Mode" />
        </SelectTrigger>
        <SelectContent className="bg-popover z-50">
          <SelectItem value="all">All Modes</SelectItem>
          {modes.map((m) => (
            <SelectItem key={m} value={m}>{m}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={experience} onValueChange={onExperienceChange}>
        <SelectTrigger className="w-full md:w-[140px]">
          <SelectValue placeholder="Experience" />
        </SelectTrigger>
        <SelectContent className="bg-popover z-50">
          <SelectItem value="all">All Levels</SelectItem>
          {experiences.map((e) => (
            <SelectItem key={e} value={e}>{e === "Fresher" ? "Fresher" : `${e} yrs`}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={source} onValueChange={onSourceChange}>
        <SelectTrigger className="w-full md:w-[130px]">
          <SelectValue placeholder="Source" />
        </SelectTrigger>
        <SelectContent className="bg-popover z-50">
          <SelectItem value="all">All Sources</SelectItem>
          {sources.map((s) => (
            <SelectItem key={s} value={s}>{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sort} onValueChange={(v) => onSortChange(v as SortOption)}>
        <SelectTrigger className="w-full md:w-[150px]">
          <SelectValue placeholder="Sort" />
        </SelectTrigger>
        <SelectContent className="bg-popover z-50">
          <SelectItem value="latest">Latest First</SelectItem>
          <SelectItem value="oldest">Oldest First</SelectItem>
          <SelectItem value="match">Match Score</SelectItem>
          <SelectItem value="salary-high">Salary (High)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export { JobFilters };
