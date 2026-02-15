import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { runAnalysis } from "@/lib/analysis";
import { Search } from "lucide-react";

const PracticePage = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jdText, setJdText] = useState("");

  const handleAnalyze = () => {
    if (!jdText.trim()) return;
    const entry = runAnalysis(company, role, jdText);
    navigate("/dashboard/resources", { state: { analysisId: entry.id } });
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground mb-1">Analyze Job Description</h1>
      <p className="text-muted-foreground mb-6">
        Paste a job description to get a personalized preparation plan.
      </p>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Job Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input
                id="company"
                placeholder="e.g. Google"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                placeholder="e.g. SDE-1"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="jd">Job Description</Label>
            <Textarea
              id="jd"
              placeholder="Paste the full job description here..."
              rows={10}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              className="resize-y"
            />
            <p className="text-xs text-muted-foreground">
              {jdText.length} characters {jdText.length > 800 && "✓ Good length for accurate analysis"}
            </p>
          </div>
          <Button onClick={handleAnalyze} disabled={!jdText.trim()} className="gap-2">
            <Search className="h-4 w-4" />
            Analyze &amp; Generate Plan
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PracticePage;
