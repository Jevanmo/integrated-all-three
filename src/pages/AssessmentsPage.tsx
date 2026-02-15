import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getHistory } from "@/lib/analysis";
import { Clock } from "lucide-react";

const AssessmentsPage = () => {
  const navigate = useNavigate();
  const history = getHistory();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-1">Analysis History</h1>
      <p className="text-muted-foreground mb-6">
        View your past job description analyses.
      </p>

      {history.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground mb-2">No analyses yet.</p>
            <p className="text-sm text-muted-foreground">
              Go to <span className="text-primary font-medium cursor-pointer" onClick={() => navigate("/dashboard/practice")}>Practice</span> to analyze your first job description.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {history.map((entry) => (
            <Card
              key={entry.id}
              className="cursor-pointer hover:border-primary/30 transition-colors"
              onClick={() => navigate("/dashboard/resources", { state: { analysisId: entry.id } })}
            >
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {entry.company} — {entry.role}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(entry.createdAt).toLocaleDateString()} · {entry.extractedSkills.flatMap(s => s.skills).length} skills detected
                    </p>
                  </div>
                </div>
                <Badge
                  variant={entry.readinessScore >= 70 ? "success" : entry.readinessScore >= 50 ? "warning" : "secondary"}
                >
                  {entry.readinessScore}/100
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssessmentsPage;
