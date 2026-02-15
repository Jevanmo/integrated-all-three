import { useLocation } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { getAnalysisById, type AnalysisEntry } from "@/lib/analysis";
import { useState, useEffect } from "react";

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
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">Readiness</span>
      </div>
    </div>
  );
};

/* ── Page ───────────────────────────────────────── */

const ResourcesPage = () => {
  const location = useLocation();
  const [entry, setEntry] = useState<AnalysisEntry | null>(null);

  useEffect(() => {
    const stateId = (location.state as { analysisId?: string })?.analysisId;
    if (stateId) {
      const found = getAnalysisById(stateId);
      if (found) setEntry(found);
    }
  }, [location.state]);

  if (!entry) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">Analysis Results</h1>
        <p className="text-muted-foreground">
          No analysis selected. Go to <span className="text-primary font-medium">Practice</span> to analyze a job description, or select one from <span className="text-primary font-medium">Assessments</span> (History).
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{entry.company} — {entry.role}</h1>
          <p className="text-sm text-muted-foreground">
            Analyzed on {new Date(entry.createdAt).toLocaleDateString()}
          </p>
        </div>
        <ReadinessCircle score={entry.readinessScore} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Key Skills */}
        <Card>
          <CardHeader><CardTitle>Key Skills Extracted</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {entry.extractedSkills.map((cat) => (
              <div key={cat.category}>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">{cat.category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                  ))}
                </div>
              </div>
            ))}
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
      </div>
    </div>
  );
};

export default ResourcesPage;
