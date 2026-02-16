import { useState, useEffect, useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle, CheckCircle2, RotateCcw, ChevronDown, ChevronUp,
  ShieldCheck, Lock, Link as LinkIcon, Copy, Rocket, ExternalLink,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/* ── Constants ─────────────────────────────────── */

const CHECKLIST_KEY = "placement-prep-test-checklist";
const SUBMISSION_KEY = "prp_final_submission";
const STEPS_KEY = "prp_step_completion";

interface TestItem { id: string; label: string; hint: string }

const TEST_ITEMS: TestItem[] = [
  { id: "jd-required", label: "JD required validation works", hint: "Leave JD blank on Analyze JD page and click Analyze — an error toast should appear." },
  { id: "short-jd", label: "Short JD warning shows for <200 chars", hint: "Enter fewer than 200 characters in the JD field — a warning toast should appear on submit." },
  { id: "skill-groups", label: "Skills extraction groups correctly", hint: "Paste a JD mentioning React, SQL, Docker — Results should show Web, Data, Cloud/DevOps categories." },
  { id: "round-mapping", label: "Round mapping changes based on company + skills", hint: "Analyze with company 'Amazon' vs an unknown startup — round flow should differ." },
  { id: "score-deterministic", label: "Score calculation is deterministic", hint: "Analyze the same JD twice — readiness score should be identical both times." },
  { id: "skill-toggles", label: "Skill toggles update score live", hint: "On Results, click a skill to toggle 'I know this' — the readiness score circle should update instantly." },
  { id: "persist-refresh", label: "Changes persist after refresh", hint: "Toggle some skills, refresh the page, reopen from History — toggles and score should be preserved." },
  { id: "history-saves", label: "History saves and loads correctly", hint: "Analyze a JD, go to History — entry should appear. Click it — Results should load that entry." },
  { id: "export-buttons", label: "Export buttons copy the correct content", hint: "On Results, click 'Copy 7-day plan' — paste into a text editor and verify content matches." },
  { id: "no-console-errors", label: "No console errors on core pages", hint: "Open browser DevTools → Console. Navigate Dashboard, Analyze, History, Results — no red errors." },
];

const STEPS = [
  "Project scaffold & layout",
  "JD input form",
  "Skill extraction engine",
  "Results display",
  "History persistence",
  "Company intel & rounds",
  "Interactive scoring & export",
  "Test checklist & ship lock",
];

const URL_REGEX = /^https?:\/\/.+\..+/i;

/* ── Component ─────────────────────────────────── */

const ProfilePage = () => {
  const { toast } = useToast();

  // Checklist state
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}"); } catch { return {}; }
  });
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});

  // Step completion state
  const [steps, setSteps] = useState<Record<number, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(STEPS_KEY) || "{}"); } catch { return {}; }
  });

  // Submission links state
  const [links, setLinks] = useState<{ lovable: string; github: string; deployed: string }>(() => {
    try { return JSON.parse(localStorage.getItem(SUBMISSION_KEY) || '{"lovable":"","github":"","deployed":""}'); } catch { return { lovable: "", github: "", deployed: "" }; }
  });
  const [linkErrors, setLinkErrors] = useState<Record<string, string>>({});

  // Persist
  useEffect(() => { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checked)); }, [checked]);
  useEffect(() => { localStorage.setItem(STEPS_KEY, JSON.stringify(steps)); }, [steps]);
  useEffect(() => { localStorage.setItem(SUBMISSION_KEY, JSON.stringify(links)); }, [links]);

  // Derived
  const passedCount = useMemo(() => TEST_ITEMS.filter((t) => checked[t.id]).length, [checked]);
  const allTestsPassed = passedCount === TEST_ITEMS.length;
  const completedSteps = useMemo(() => STEPS.filter((_, i) => steps[i]).length, [steps]);
  const allStepsComplete = completedSteps === STEPS.length;

  const linksValid = useMemo(() => {
    return URL_REGEX.test(links.lovable.trim()) && URL_REGEX.test(links.github.trim()) && URL_REGEX.test(links.deployed.trim());
  }, [links]);

  const isShipped = allTestsPassed && allStepsComplete && linksValid;

  // Handlers
  const validateLink = (key: string, value: string) => {
    if (value.trim() && !URL_REGEX.test(value.trim())) {
      setLinkErrors((p) => ({ ...p, [key]: "Enter a valid URL starting with http:// or https://" }));
    } else {
      setLinkErrors((p) => { const n = { ...p }; delete n[key]; return n; });
    }
  };

  const updateLink = (key: "lovable" | "github" | "deployed", value: string) => {
    const sanitized = value.slice(0, 500);
    setLinks((p) => ({ ...p, [key]: sanitized }));
    validateLink(key, sanitized);
  };

  const copySubmission = () => {
    if (!linksValid) {
      toast({ title: "Invalid links", description: "All 3 URLs must be valid before copying.", variant: "destructive" });
      return;
    }
    const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable.trim()}
GitHub Repository: ${links.github.trim()}
Live Deployment: ${links.deployed.trim()}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Final submission copied to clipboard." });
  };

  const resetChecklist = () => { setChecked({}); setExpandedHints({}); };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      {/* ── Header ────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-1">Test & Ship</h1>
          <p className="text-sm text-muted-foreground">Complete all checks, add proof links, then ship.</p>
        </div>
        <Badge variant={isShipped ? "success" : "secondary"} className="text-xs h-6">
          {isShipped ? "Shipped" : "In Progress"}
        </Badge>
      </div>

      {/* ── Step Completion ────────── */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Step Completion</h2>
        <p className="text-xs text-muted-foreground">{completedSteps} / {STEPS.length} steps completed</p>
        <div className="space-y-1">
          {STEPS.map((step, i) => (
            <label key={i} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-2.5 cursor-pointer">
              <Checkbox
                checked={!!steps[i]}
                onCheckedChange={(v) => setSteps((p) => ({ ...p, [i]: !!v }))}
              />
              <span className={`text-sm ${steps[i] ? "line-through text-muted-foreground" : "text-foreground"}`}>
                {step}
              </span>
              <Badge variant={steps[i] ? "success" : "secondary"} className="ml-auto text-[10px]">
                {steps[i] ? "Completed" : "Pending"}
              </Badge>
            </label>
          ))}
        </div>
      </section>

      {/* ── Test Checklist ─────────── */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">Test Checklist</h2>
          <Button variant="ghost" size="sm" onClick={resetChecklist} className="gap-1.5 text-muted-foreground h-7 text-xs">
            <RotateCcw className="h-3 w-3" /> Reset
          </Button>
        </div>

        <div className={`rounded-lg border p-3 flex items-center gap-3 ${allTestsPassed ? "border-success/40 bg-success/5" : "border-warning/40 bg-warning/5"}`}>
          {allTestsPassed ? <CheckCircle2 className="h-4 w-4 text-success" /> : <AlertTriangle className="h-4 w-4 text-warning" />}
          <p className="text-sm font-medium text-foreground">Tests Passed: {passedCount} / {TEST_ITEMS.length}</p>
          {!allTestsPassed && <p className="text-xs text-muted-foreground ml-auto">Fix issues before shipping.</p>}
        </div>

        <div className="space-y-1">
          {TEST_ITEMS.map((item) => (
            <div key={item.id} className="rounded-md border border-border bg-card">
              <div className="flex items-center gap-3 px-4 py-2.5">
                <Checkbox
                  checked={!!checked[item.id]}
                  onCheckedChange={(v) => setChecked((p) => ({ ...p, [item.id]: !!v }))}
                />
                <span className={`flex-1 text-sm ${checked[item.id] ? "line-through text-muted-foreground" : "text-foreground"}`}>{item.label}</span>
                <button onClick={() => setExpandedHints((p) => ({ ...p, [item.id]: !p[item.id] }))} className="text-xs text-primary hover:underline flex items-center gap-1">
                  Hint {expandedHints[item.id] ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>
              </div>
              {expandedHints[item.id] && (
                <div className="px-4 pb-2.5"><p className="text-xs text-muted-foreground bg-muted rounded px-3 py-2">{item.hint}</p></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Proof Links ────────────── */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
          <LinkIcon className="h-4 w-4" /> Artifact Links
        </h2>
        <p className="text-xs text-muted-foreground">All 3 links required for Ship status.</p>
        <div className="space-y-3">
          {([
            { key: "lovable" as const, label: "Lovable Project Link", placeholder: "https://lovable.dev/projects/..." },
            { key: "github" as const, label: "GitHub Repository Link", placeholder: "https://github.com/..." },
            { key: "deployed" as const, label: "Deployed URL", placeholder: "https://your-app.lovable.app" },
          ]).map((field) => (
            <div key={field.key}>
              <label className="text-xs font-medium text-foreground mb-1 block">{field.label}</label>
              <div className="flex gap-2">
                <Input
                  value={links[field.key]}
                  onChange={(e) => updateLink(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="text-sm"
                  maxLength={500}
                />
                {URL_REGEX.test(links[field.key].trim()) && (
                  <a href={links[field.key].trim()} target="_blank" rel="noopener noreferrer" className="shrink-0 flex items-center justify-center w-9 h-9 rounded-md border border-border text-muted-foreground hover:text-foreground transition-colors">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              {linkErrors[field.key] && <p className="text-xs text-destructive mt-1">{linkErrors[field.key]}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ── Export ──────────────────── */}
      <section>
        <Button onClick={copySubmission} variant="outline" className="w-full gap-2">
          <Copy className="h-4 w-4" /> Copy Final Submission
        </Button>
      </section>

      {/* ── Ship Status ────────────── */}
      <section className={`rounded-lg border p-6 text-center space-y-3 ${isShipped ? "border-success/40 bg-success/5" : "border-border bg-muted/30"}`}>
        {isShipped ? (
          <>
            <Rocket className="h-10 w-10 text-success mx-auto" />
            <p className="text-base font-bold text-foreground">You built a real product.</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Not a tutorial. Not a clone.<br />
              A structured tool that solves a real problem.<br />
              <span className="font-medium text-foreground">This is your proof of work.</span>
            </p>
            <Badge variant="success">Shipped ✓</Badge>
          </>
        ) : (
          <>
            <Lock className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="text-sm font-semibold text-foreground">Ship Locked</p>
            <div className="text-xs text-muted-foreground space-y-0.5">
              <p>{allStepsComplete ? "✓" : "○"} All {STEPS.length} steps completed</p>
              <p>{allTestsPassed ? "✓" : "○"} All {TEST_ITEMS.length} tests passed</p>
              <p>{linksValid ? "✓" : "○"} All 3 proof links provided</p>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default ProfilePage;
