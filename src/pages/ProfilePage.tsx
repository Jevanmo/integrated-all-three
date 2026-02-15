import { useState, useEffect, useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle2, RotateCcw, ChevronDown, ChevronUp, ShieldCheck, Lock } from "lucide-react";

const STORAGE_KEY = "placement-prep-test-checklist";

interface TestItem {
  id: string;
  label: string;
  hint: string;
}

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

const ProfilePage = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const passedCount = useMemo(() => TEST_ITEMS.filter((t) => checked[t.id]).length, [checked]);
  const allPassed = passedCount === TEST_ITEMS.length;

  const toggleHint = (id: string) =>
    setExpandedHints((prev) => ({ ...prev, [id]: !prev[id] }));

  const resetChecklist = () => {
    setChecked({});
    setExpandedHints({});
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">Test Checklist</h1>
        <p className="text-sm text-muted-foreground">Verify every feature before shipping.</p>
      </div>

      {/* Summary card */}
      <div className={`rounded-lg border p-4 flex items-center justify-between ${allPassed ? "border-success/40 bg-success/5" : "border-warning/40 bg-warning/5"}`}>
        <div className="flex items-center gap-3">
          {allPassed ? (
            <CheckCircle2 className="h-5 w-5 text-success" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-warning" />
          )}
          <div>
            <p className="text-sm font-semibold text-foreground">
              Tests Passed: {passedCount} / {TEST_ITEMS.length}
            </p>
            {!allPassed && (
              <p className="text-xs text-muted-foreground">Fix issues before shipping.</p>
            )}
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={resetChecklist} className="gap-1.5 text-muted-foreground">
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </Button>
      </div>

      {/* Test items */}
      <div className="space-y-1">
        {TEST_ITEMS.map((item) => {
          const isChecked = !!checked[item.id];
          const hintOpen = !!expandedHints[item.id];

          return (
            <div key={item.id} className="rounded-md border border-border bg-card">
              <div className="flex items-center gap-3 px-4 py-3">
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={(v) => setChecked((prev) => ({ ...prev, [item.id]: !!v }))}
                />
                <span className={`flex-1 text-sm ${isChecked ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {item.label}
                </span>
                <button
                  onClick={() => toggleHint(item.id)}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                >
                  How to test
                  {hintOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>
              </div>
              {hintOpen && (
                <div className="px-4 pb-3 pt-0">
                  <p className="text-xs text-muted-foreground bg-muted rounded px-3 py-2">{item.hint}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Ship lock card */}
      <div className={`rounded-lg border p-5 text-center space-y-3 ${allPassed ? "border-success/40 bg-success/5" : "border-border bg-muted/30"}`}>
        {allPassed ? (
          <>
            <ShieldCheck className="h-8 w-8 text-success mx-auto" />
            <p className="text-sm font-semibold text-foreground">All tests passed — ready to ship!</p>
            <Badge variant="success" className="text-xs">Ship Unlocked</Badge>
          </>
        ) : (
          <>
            <Lock className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="text-sm font-semibold text-foreground">Ship Locked</p>
            <p className="text-xs text-muted-foreground">Complete all {TEST_ITEMS.length} tests to unlock shipping.</p>
            <Badge variant="secondary" className="text-xs">{TEST_ITEMS.length - passedCount} remaining</Badge>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
