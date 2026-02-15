import { useState, useMemo, useCallback } from "react";
import { Mail, Copy, Check, AlertCircle, RefreshCw } from "lucide-react";
import { format } from "date-fns";
import { jobs, type Job } from "@/data/jobs";
import { loadPreferences, hasPreferences } from "@/lib/preferences";
import { computeMatchScore } from "@/lib/matchScore";
import { getScoreVariant } from "@/lib/matchScore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useJobStatus } from "@/hooks/useJobStatus";

interface DigestEntry {
  job: Job;
  matchScore: number;
}

interface StoredDigest {
  date: string;
  entries: { jobId: string; matchScore: number }[];
}

const DIGEST_KEY_PREFIX = "jobTrackerDigest_";

function getDigestKey(date: Date): string {
  return DIGEST_KEY_PREFIX + format(date, "yyyy-MM-dd");
}

function loadDigest(date: Date): StoredDigest | null {
  try {
    const raw = localStorage.getItem(getDigestKey(date));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveDigest(date: Date, entries: DigestEntry[]): StoredDigest {
  const stored: StoredDigest = {
    date: format(date, "yyyy-MM-dd"),
    entries: entries.map((e) => ({ jobId: e.job.id, matchScore: e.matchScore })),
  };
  localStorage.setItem(getDigestKey(date), JSON.stringify(stored));
  return stored;
}

function hydrateDigest(stored: StoredDigest): DigestEntry[] {
  const jobMap = new Map(jobs.map((j) => [j.id, j]));
  return stored.entries
    .map((e) => {
      const job = jobMap.get(e.jobId);
      return job ? { job, matchScore: e.matchScore } : null;
    })
    .filter(Boolean) as DigestEntry[];
}

function buildDigestText(entries: DigestEntry[], dateStr: string): string {
  const lines = [`Top 10 Jobs For You — 9AM Digest`, `Date: ${dateStr}`, ""];
  entries.forEach((e, i) => {
    lines.push(
      `${i + 1}. ${e.job.title} at ${e.job.company}`,
      `   Location: ${e.job.location} · ${e.job.mode}`,
      `   Experience: ${e.job.experience === "Fresher" ? "Fresher" : e.job.experience + " yrs"}`,
      `   Match: ${e.matchScore}%`,
      `   Apply: ${e.job.applyUrl}`,
      ""
    );
  });
  lines.push("This digest was generated based on your preferences.");
  return lines.join("\n");
}

const Digest = () => {
  const { log: statusLog } = useJobStatus();
  const today = useMemo(() => new Date(), []);
  const dateStr = format(today, "MMMM d, yyyy");
  const { toast } = useToast();

  const prefs = useMemo(() => loadPreferences(), []);
  const prefsExist = hasPreferences();

  const [digestEntries, setDigestEntries] = useState<DigestEntry[]>(() => {
    const stored = loadDigest(today);
    return stored ? hydrateDigest(stored) : [];
  });
  const [generated, setGenerated] = useState(() => !!loadDigest(today));
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    if (!prefs) return;
    const existing = loadDigest(today);
    if (existing) {
      setDigestEntries(hydrateDigest(existing));
      setGenerated(true);
      toast({ title: "Loaded existing digest for today." });
      return;
    }

    const scored = jobs
      .map((job) => ({ job, matchScore: computeMatchScore(job, prefs) }))
      .filter((e) => e.matchScore >= (prefs.minMatchScore ?? 0))
      .sort((a, b) => b.matchScore - a.matchScore || a.job.postedDaysAgo - b.job.postedDaysAgo)
      .slice(0, 10);

    saveDigest(today, scored);
    setDigestEntries(scored);
    setGenerated(true);
    toast({ title: "Digest generated!", description: `${scored.length} jobs selected.` });
  }, [prefs, today, toast]);

  const digestText = useMemo(
    () => (digestEntries.length ? buildDigestText(digestEntries, dateStr) : ""),
    [digestEntries, dateStr]
  );

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(digestText);
    setCopied(true);
    toast({ title: "Copied to clipboard." });
    setTimeout(() => setCopied(false), 2000);
  }, [digestText, toast]);

  const handleEmail = useCallback(() => {
    const subject = encodeURIComponent("My 9AM Job Digest");
    const body = encodeURIComponent(digestText);
    window.open(`mailto:?subject=${subject}&body=${body}`, "_self");
  }, [digestText]);

  // --- No preferences ---
  if (!prefsExist) {
    return (
      <div className="px-6 py-16 md:py-24 max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl font-semibold text-foreground">Daily Digest</h1>
        <p className="mt-3 text-sm text-muted-foreground">Your curated 9AM summary of top-matched opportunities.</p>
        <div className="mt-12 flex items-start gap-3 rounded-md border border-border bg-accent/50 p-6">
          <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Set preferences to generate a personalized digest.</p>
            <p className="mt-1 text-xs text-muted-foreground">Configure role keywords, locations, and skills first.</p>
            <Link to="/settings">
              <Button variant="outline" size="sm" className="mt-3">Go to Settings</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-16 md:py-24 max-w-3xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Daily Digest</h1>
      <p className="mt-3 text-sm text-muted-foreground">Your curated 9AM summary of top-matched opportunities.</p>

      {!generated ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
          <Mail className="h-10 w-10 text-muted-foreground/50" />
          <h4 className="mt-6 font-serif text-xl font-semibold text-foreground">No digest for today</h4>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Click below to simulate your 9AM digest based on current preferences.
          </p>
          <Button className="mt-6" onClick={generate}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Generate Today's 9AM Digest (Simulated)
          </Button>
        </div>
      ) : digestEntries.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center">
          <Mail className="h-10 w-10 text-muted-foreground/50" />
          <h4 className="mt-6 font-serif text-xl font-semibold text-foreground">No matching roles today</h4>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">Check again tomorrow or adjust your preferences.</p>
        </div>
      ) : (
        <>
          {/* Email-style digest card */}
          <Card className="mt-10 mx-auto max-w-2xl bg-card border-border overflow-hidden">
            <div className="border-b border-border px-6 py-5">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                Top {digestEntries.length} Jobs For You — 9AM Digest
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">{dateStr}</p>
            </div>

            <div className="divide-y divide-border">
              {digestEntries.map((entry, idx) => (
                <div key={entry.job.id} className="flex items-start justify-between gap-4 px-6 py-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-medium text-muted-foreground">{idx + 1}.</span>
                      <span className="text-sm font-semibold text-foreground">{entry.job.title}</span>
                      <Badge variant={getScoreVariant(entry.matchScore)} className="text-xs tabular-nums">
                        {entry.matchScore}%
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {entry.job.company} · {entry.job.location} · {entry.job.experience === "Fresher" ? "Fresher" : entry.job.experience + " yrs"}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                    onClick={() => window.open(entry.job.applyUrl, "_blank", "noopener")}
                  >
                    Apply
                  </Button>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-6 py-4">
              <p className="text-xs text-muted-foreground italic">
                This digest was generated based on your preferences.
              </p>
            </div>
          </Card>

          {/* Action buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
              {copied ? "Copied" : "Copy Digest to Clipboard"}
            </Button>
            <Button variant="outline" size="sm" onClick={handleEmail}>
              <Mail className="h-4 w-4 mr-1" />
              Create Email Draft
            </Button>
          </div>

          {/* Recent Status Updates */}
          {statusLog.length > 0 && (
            <Card className="mt-8 mx-auto max-w-2xl bg-card border-border overflow-hidden">
              <div className="border-b border-border px-6 py-5">
                <h2 className="font-serif text-xl font-semibold text-foreground">Recent Status Updates</h2>
              </div>
              <div className="divide-y divide-border">
                {statusLog.slice(0, 10).map((entry, idx) => {
                  const job = jobs.find((j) => j.id === entry.jobId);
                  if (!job) return null;
                  const statusColor =
                    entry.status === "Applied" ? "bg-blue-600 text-white border-blue-600" :
                    entry.status === "Selected" ? "bg-green-600 text-white border-green-600" :
                    entry.status === "Rejected" ? "bg-destructive text-destructive-foreground" : "";
                  return (
                    <div key={`${entry.jobId}-${idx}`} className="flex items-center justify-between gap-4 px-6 py-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{job.title}</p>
                        <p className="text-xs text-muted-foreground">{job.company}</p>
                      </div>
                      <Badge className={`text-xs shrink-0 ${statusColor}`}>{entry.status}</Badge>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {format(new Date(entry.date), "MMM d, h:mm a")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          <p className="mt-8 text-center text-xs text-muted-foreground/60">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </>
      )}
    </div>
  );
};

export default Digest;
