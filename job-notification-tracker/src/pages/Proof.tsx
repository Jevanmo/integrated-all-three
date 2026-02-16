import { useState, useEffect, useMemo } from "react";
import { ClipboardCheck, RotateCcw, Info, Copy, Check, ExternalLink } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

interface TestItem {
  id: string;
  label: string;
  hint: string;
}

const TEST_ITEMS: TestItem[] = [
  { id: "prefs-persist", label: "Preferences persist after refresh", hint: "Go to Settings, save preferences, refresh the page, and confirm they're still there." },
  { id: "match-score", label: "Match score calculates correctly", hint: "Set preferences, go to Dashboard, and verify scores reflect your keywords, location, and skills." },
  { id: "match-toggle", label: '"Show only matches" toggle works', hint: "Enable the toggle on Dashboard and confirm only jobs above your threshold appear." },
  { id: "save-persist", label: "Save job persists after refresh", hint: "Bookmark a job, refresh the page, and check it's still saved." },
  { id: "apply-tab", label: "Apply opens in new tab", hint: "Click Apply on a job card or modal and verify it opens in a new browser tab." },
  { id: "status-persist", label: "Status update persists after refresh", hint: "Change a job's status on Dashboard, refresh, and confirm the badge still shows." },
  { id: "status-filter", label: "Status filter works correctly", hint: "Set a job to Applied, then use the status dropdown to filter — only that job should appear." },
  { id: "digest-top10", label: "Digest generates top 10 by score", hint: "Go to Digest, generate today's digest, and verify it lists the 10 highest-scoring jobs." },
  { id: "digest-persist", label: "Digest persists for the day", hint: "Generate a digest, refresh, and confirm the same digest loads without regenerating." },
  { id: "no-errors", label: "No console errors on main pages", hint: "Open browser DevTools Console and navigate through all pages — no red errors should appear." },
];

const CHECKLIST_KEY = "jobTrackerTestChecklist";
const LINKS_KEY = "jobTrackerSubmissionLinks";

const STEPS = [
  "Preferences & Settings",
  "Match Score Engine",
  "Dashboard Filters",
  "Save & Bookmark",
  "Job Status Tracking",
  "Daily Digest Engine",
  "Test Checklist",
  "Proof & Submission",
];

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function loadChecked(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadLinks(): { lovable: string; github: string; deployed: string } {
  try {
    const raw = localStorage.getItem(LINKS_KEY);
    return raw ? JSON.parse(raw) : { lovable: "", github: "", deployed: "" };
  } catch {
    return { lovable: "", github: "", deployed: "" };
  }
}

const Proof = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(loadChecked);
  const [links, setLinks] = useState(loadLinks);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checked));
  }, [checked]);

  useEffect(() => {
    localStorage.setItem(LINKS_KEY, JSON.stringify(links));
  }, [links]);

  const passedCount = useMemo(
    () => TEST_ITEMS.filter((t) => checked[t.id]).length,
    [checked]
  );

  const allPassed = passedCount === TEST_ITEMS.length;

  const allLinksValid = useMemo(
    () => isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed),
    [links]
  );

  const shipStatus = useMemo(() => {
    if (allPassed && allLinksValid) return "Shipped" as const;
    if (passedCount > 0 || links.lovable || links.github || links.deployed) return "In Progress" as const;
    return "Not Started" as const;
  }, [allPassed, allLinksValid, passedCount, links]);

  const statusVariant = { "Not Started": "status" as const, "In Progress": "warning" as const, "Shipped": "success" as const };

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => setChecked({});

  const updateLink = (field: "lovable" | "github" | "deployed", value: string) => {
    setLinks((prev) => ({ ...prev, [field]: value }));
  };

  const submissionText = `Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable || "(not provided)"}

GitHub Repository:
${links.github || "(not provided)"}

Live Deployment:
${links.deployed || "(not provided)"}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(submissionText);
    setCopied(true);
    toast({ title: "Copied to clipboard" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-6 py-10 md:py-16 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Proof & Submission
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Project 1 — Job Notification Tracker
          </p>
        </div>
        <Badge variant={statusVariant[shipStatus]}>{shipStatus}</Badge>
      </div>

      {/* Step Completion Summary */}
      <div className="mt-8 rounded-md border border-border bg-card p-5">
        <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Step Completion</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-2 text-sm">
              <div className={`h-2 w-2 rounded-full ${i < 7 ? "bg-success" : shipStatus === "Shipped" ? "bg-success" : "bg-muted-foreground/30"}`} />
              <span className="text-muted-foreground">Step {i + 1}:</span>
              <span className="text-foreground">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Test Checklist */}
      <div className="mt-6">
        <div className="rounded-md border border-border bg-card p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ClipboardCheck className="h-5 w-5 text-muted-foreground/60" />
            <span className="font-serif text-2xl font-semibold text-foreground">
              {passedCount} / {TEST_ITEMS.length}
            </span>
            <span className="text-sm text-muted-foreground">tests passed</span>
          </div>
          {allPassed ? (
            <Badge variant="success">All clear</Badge>
          ) : (
            <Badge variant="warning">Resolve before shipping</Badge>
          )}
        </div>

        <div className="mt-3 rounded-md border border-border bg-card divide-y divide-border">
          {TEST_ITEMS.map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-3 px-5 py-3.5 cursor-pointer hover:bg-accent/50 transition-colors"
            >
              <Checkbox
                checked={!!checked[item.id]}
                onCheckedChange={() => toggle(item.id)}
              />
              <span
                className={`flex-1 text-sm ${
                  checked[item.id]
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {item.label}
              </span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="rounded p-1 text-muted-foreground hover:text-foreground"
                    onClick={(e) => e.preventDefault()}
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left" className="max-w-[220px] text-xs leading-relaxed">
                  {item.hint}
                </TooltipContent>
              </Tooltip>
            </label>
          ))}
        </div>

        <div className="mt-3 flex justify-end">
          <Button variant="ghost" size="sm" onClick={resetChecklist}>
            <RotateCcw className="h-3.5 w-3.5 mr-1" />
            Reset Test Status
          </Button>
        </div>
      </div>

      {/* Artifact Links */}
      <div className="mt-8 rounded-md border border-border bg-card p-5 space-y-4">
        <h2 className="font-serif text-lg font-semibold text-foreground">Artifact Links</h2>
        {([
          { key: "lovable" as const, label: "Lovable Project Link", placeholder: "https://lovable.dev/projects/..." },
          { key: "github" as const, label: "GitHub Repository Link", placeholder: "https://github.com/..." },
          { key: "deployed" as const, label: "Deployed URL", placeholder: "https://your-app.vercel.app" },
        ]).map(({ key, label, placeholder }) => (
          <div key={key} className="space-y-1.5">
            <Label className="text-sm">{label}</Label>
            <Input
              value={links[key]}
              onChange={(e) => updateLink(key, e.target.value)}
              placeholder={placeholder}
              className={links[key] && !isValidUrl(links[key]) ? "border-destructive" : ""}
            />
            {links[key] && !isValidUrl(links[key]) && (
              <p className="text-xs text-destructive">Enter a valid URL (http:// or https://)</p>
            )}
          </div>
        ))}
      </div>

      {/* Copy Submission */}
      <div className="mt-6 rounded-md border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg font-semibold text-foreground">Final Submission</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            disabled={!allLinksValid}
          >
            {copied ? <Check className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
            {copied ? "Copied" : "Copy Final Submission"}
          </Button>
        </div>
        <pre className="text-xs text-muted-foreground whitespace-pre-wrap bg-muted/50 rounded-md p-4 leading-relaxed">
          {submissionText}
        </pre>
      </div>

      {/* Ship Confirmation */}
      {shipStatus === "Shipped" && (
        <div className="mt-6 rounded-md border border-success/30 bg-success/5 p-5 text-center">
          <p className="text-sm font-medium text-foreground">Project 1 Shipped Successfully.</p>
        </div>
      )}

      {shipStatus !== "Shipped" && (
        <div className="mt-6 text-center text-xs text-muted-foreground/60 space-y-1">
          <p>Complete all 10 tests and provide all 3 links to mark as Shipped.</p>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-muted-foreground/60">
        Demo Mode: This page is for manual QA and submission verification.
      </p>
    </div>
  );
};

export default Proof;
