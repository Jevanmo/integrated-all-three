import { useLocation } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { getAnalysisById, updateAnalysis, type AnalysisEntry } from "@/lib/analysis";
import { generateCompanyIntel, type CompanyIntel } from "@/lib/companyIntel";
import { useState, useEffect, useCallback, useMemo } from "react";
import { Copy, Download, ArrowRight, Building2, Users, Briefcase, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/* ── Readiness Circle ──────────────────────────── */

const ReadinessCircle = ({ score }: { score: number }) => {
  const r = 60;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="150" height="150" className="-rotate-90">
        <circle cx="75" cy="75" r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth={10} />
        <circle
          cx="75" cy="75" r={r} fill="none"
          stroke="hsl(var(--primary))" strokeWidth={10} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">Readiness</span>
      </div>
    </div>
  );
};

/* ── Helpers ────────────────────────────────────── */

function computeLiveScore(baseScore: number, confidenceMap: Record<string, "know" | "practice">): number {
  let delta = 0;
  for (const val of Object.values(confidenceMap)) {
    delta += val === "know" ? 2 : -2;
  }
  return Math.max(0, Math.min(100, baseScore + delta));
}

function formatPlanText(entry: AnalysisEntry): string {
  return entry.plan.map((d) => `${d.day}: ${d.focus}\n${d.tasks.map((t) => `  • ${t}`).join("\n")}`).join("\n\n");
}

function formatChecklistText(entry: AnalysisEntry): string {
  return entry.checklist.map((r) => `${r.round}: ${r.title}\n${r.items.map((i) => `  □ ${i}`).join("\n")}`).join("\n\n");
}

function formatQuestionsText(entry: AnalysisEntry): string {
  return entry.questions.map((q, i) => `${i + 1}. ${q}`).join("\n");
}

function formatFullExport(entry: AnalysisEntry, liveScore: number): string {
  const header = `Placement Readiness Analysis\n${"=".repeat(40)}\nCompany: ${entry.company}\nRole: ${entry.role}\nReadiness Score: ${liveScore}/100\nDate: ${new Date(entry.createdAt).toLocaleDateString()}\n`;
  const skills = `\nKey Skills Extracted\n${"-".repeat(30)}\n${entry.extractedSkills.map((c) => `${c.category}: ${c.skills.join(", ")}`).join("\n")}\n`;
  const plan = `\n7-Day Preparation Plan\n${"-".repeat(30)}\n${formatPlanText(entry)}\n`;
  const checklist = `\nRound-wise Checklist\n${"-".repeat(30)}\n${formatChecklistText(entry)}\n`;
  const questions = `\n10 Likely Interview Questions\n${"-".repeat(30)}\n${formatQuestionsText(entry)}\n`;
  return header + skills + plan + checklist + questions;
}

/* ── Page ───────────────────────────────────────── */

const ResourcesPage = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [entry, setEntry] = useState<AnalysisEntry | null>(null);
  const [confidenceMap, setConfidenceMap] = useState<Record<string, "know" | "practice">>({});

  useEffect(() => {
    const stateId = (location.state as { analysisId?: string })?.analysisId;
    if (stateId) {
      const found = getAnalysisById(stateId);
      if (found) {
        setEntry(found);
        setConfidenceMap(found.skillConfidenceMap || {});
      }
    }
  }, [location.state]);

  const liveScore = useMemo(() => {
    if (!entry) return 0;
    return computeLiveScore(entry.readinessScore, confidenceMap);
  }, [entry, confidenceMap]);

  const intel = useMemo(() => {
    if (!entry) return null;
    if (entry.companyIntel) return entry.companyIntel;
    // Backfill for older entries without intel
    return generateCompanyIntel(entry.company, entry.jdText, entry.extractedSkills);
  }, [entry]);

  const persistConfidence = useCallback(
    (newMap: Record<string, "know" | "practice">) => {
      if (!entry) return;
      const updated = { ...entry, skillConfidenceMap: newMap, readinessScore: entry.readinessScore };
      updateAnalysis(updated);
    },
    [entry]
  );

  const toggleSkill = (skill: string) => {
    setConfidenceMap((prev) => {
      const next = { ...prev, [skill]: prev[skill] === "know" ? "practice" as const : "know" as const };
      persistConfidence(next);
      return next;
    });
  };

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    toast({ title: "Copied", description: `${label} copied to clipboard.` });
  };

  const downloadTxt = () => {
    if (!entry) return;
    const text = formatFullExport(entry, liveScore);
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${entry.company}-${entry.role}-prep.txt`.replace(/\s+/g, "-").toLowerCase();
    a.click();
    URL.revokeObjectURL(url);
  };

  const weakSkills = useMemo(() => {
    return Object.entries(confidenceMap)
      .filter(([, v]) => v === "practice")
      .map(([k]) => k)
      .slice(0, 3);
  }, [confidenceMap]);

  if (!entry) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">Analysis Results</h1>
        <p className="text-muted-foreground">
          No analysis selected. Go to <span className="text-primary font-medium">Analyze JD</span> to analyze a job description, or select one from <span className="text-primary font-medium">History</span>.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header with live score */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{entry.company} — {entry.role}</h1>
          <p className="text-sm text-muted-foreground">
            Analyzed on {new Date(entry.createdAt).toLocaleDateString()}
          </p>
        </div>
        <ReadinessCircle score={liveScore} />
      </div>

      {/* Export bar */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => copyToClipboard(formatPlanText(entry), "7-day plan")}>
          <Copy className="h-3.5 w-3.5" /> Copy 7-day plan
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => copyToClipboard(formatChecklistText(entry), "Round checklist")}>
          <Copy className="h-3.5 w-3.5" /> Copy round checklist
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => copyToClipboard(formatQuestionsText(entry), "10 questions")}>
          <Copy className="h-3.5 w-3.5" /> Copy 10 questions
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={downloadTxt}>
          <Download className="h-3.5 w-3.5" /> Download as TXT
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Intel */}
        {intel && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" /> Company Intel
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Company</p>
                  <p className="text-sm font-medium text-foreground">{intel.company}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Industry</p>
                  <p className="text-sm font-medium text-foreground">{intel.industry}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Estimated Size</p>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-muted-foreground" />
                    <p className="text-sm font-medium text-foreground">{intel.size}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1.5 flex items-center gap-1">
                  <Briefcase className="h-3 w-3" /> Typical Hiring Focus
                </p>
                <p className="text-sm text-foreground leading-relaxed">{intel.hiringFocus}</p>
              </div>
              <div className="flex items-center gap-1.5 pt-1 border-t border-border">
                <Info className="h-3 w-3 text-muted-foreground shrink-0" />
                <p className="text-[11px] text-muted-foreground">Demo Mode: Company intel generated heuristically.</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Round Mapping Timeline */}
        {intel && (
          <Card>
            <CardHeader>
              <CardTitle>Expected Round Flow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative pl-6">
                {/* Vertical line */}
                <div className="absolute left-[9px] top-1 bottom-1 w-px bg-border" />
                <div className="space-y-5">
                  {intel.rounds.map((r, i) => (
                    <div key={r.round} className="relative">
                      {/* Dot */}
                      <div className={`absolute -left-6 top-0.5 h-[18px] w-[18px] rounded-full border-2 border-primary flex items-center justify-center ${
                        i === 0 ? "bg-primary" : "bg-card"
                      }`}>
                        <span className={`text-[9px] font-bold ${i === 0 ? "text-primary-foreground" : "text-primary"}`}>{i + 1}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{r.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{r.why}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Key Skills with toggles */}
        <Card>
          <CardHeader><CardTitle>Key Skills Extracted</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {entry.extractedSkills.map((cat) => (
              <div key={cat.category}>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">{cat.category}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => {
                    const isKnown = confidenceMap[s] === "know";
                    return (
                      <button
                        key={s}
                        onClick={() => toggleSkill(s)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isKnown
                            ? "border-success/40 bg-success/10 text-success"
                            : "border-warning/40 bg-warning/10 text-warning"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${isKnown ? "bg-success" : "bg-warning"}`} />
                        {s}
                        <span className="text-[10px] opacity-70">{isKnown ? "I know" : "Need practice"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">Click a skill to toggle between "I know" and "Need practice". Your score updates live.</p>
          </CardContent>
        </Card>

        {/* 7-Day Plan */}
        <Card>
          <CardHeader><CardTitle>7-Day Preparation Plan</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {entry.plan.map((d) => (
              <div key={d.day}>
                <p className="text-sm font-medium text-foreground">{d.day}: {d.focus}</p>
                <ul className="mt-1 space-y-0.5">
                  {d.tasks.map((t, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Round-wise Checklist */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Round-wise Preparation Checklist</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {entry.checklist.map((round) => (
                <div key={round.round}>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    {round.round}: {round.title}
                  </p>
                  <ul className="space-y-2">
                    {round.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Checkbox className="mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Interview Questions */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>10 Likely Interview Questions</CardTitle></CardHeader>
          <CardContent>
            <ol className="space-y-2">
              {entry.questions.map((q, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="text-primary font-semibold shrink-0">{i + 1}.</span>
                  <span className="text-foreground">{q}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* Action Next */}
        <Card className="lg:col-span-2 border-primary/20">
          <CardHeader><CardTitle>Action Next</CardTitle></CardHeader>
          <CardContent>
            {weakSkills.length > 0 ? (
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Top skills that need practice:</p>
                  <div className="flex flex-wrap gap-2">
                    {weakSkills.map((s) => (
                      <Badge key={s} variant="outline" className="border-warning/40 text-warning">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <ArrowRight className="h-4 w-4 text-primary" />
                  <p className="text-sm font-medium text-foreground">Start Day 1 plan now.</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <ArrowRight className="h-4 w-4 text-success" />
                <p className="text-sm font-medium text-foreground">All skills confident — review your plan and stay sharp.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResourcesPage;
