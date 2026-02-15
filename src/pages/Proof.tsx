import { useState, useEffect, useMemo } from "react";
import { ClipboardCheck, RotateCcw, Info } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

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

const STORAGE_KEY = "jobTrackerTestChecklist";

function loadChecked(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const Proof = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(loadChecked);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const passedCount = useMemo(
    () => TEST_ITEMS.filter((t) => checked[t.id]).length,
    [checked]
  );

  const allPassed = passedCount === TEST_ITEMS.length;

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => setChecked({});

  return (
    <div className="px-6 py-10 md:py-16 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Test Checklist
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Verify every feature before shipping.
          </p>
        </div>
        <ClipboardCheck className="h-8 w-8 text-muted-foreground/40" />
      </div>

      {/* Summary */}
      <div className="mt-8 rounded-md border border-border bg-card p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-serif text-2xl font-semibold text-foreground">
            {passedCount} / {TEST_ITEMS.length}
          </span>
          <span className="text-sm text-muted-foreground">tests passed</span>
        </div>
        {allPassed ? (
          <Badge variant="success">All clear — ready to ship</Badge>
        ) : (
          <Badge variant="warning">Resolve all issues before shipping</Badge>
        )}
      </div>

      {/* Checklist */}
      <div className="mt-6 rounded-md border border-border bg-card divide-y divide-border">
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

      {/* Reset */}
      <div className="mt-4 flex justify-end">
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw className="h-3.5 w-3.5 mr-1" />
          Reset Test Status
        </Button>
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground/60">
        Demo Mode: This checklist is for manual QA verification.
      </p>
    </div>
  );
};

export default Proof;
