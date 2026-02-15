import { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { uniqueLocations, uniqueExperience } from "@/data/jobs";
import { loadPreferences, savePreferences, type UserPreferences } from "@/lib/preferences";
import { toast } from "@/hooks/use-toast";
import { X } from "lucide-react";

const modes = ["Remote", "Hybrid", "Onsite"];

const Settings = () => {
  const [roleKeywords, setRoleKeywords] = useState("");
  const [preferredLocations, setPreferredLocations] = useState<string[]>([]);
  const [preferredModes, setPreferredModes] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState("");
  const [skills, setSkills] = useState("");
  const [minMatchScore, setMinMatchScore] = useState(40);

  useEffect(() => {
    const prefs = loadPreferences();
    if (prefs) {
      setRoleKeywords(prefs.roleKeywords.join(", "));
      setPreferredLocations(prefs.preferredLocations);
      setPreferredModes(prefs.preferredModes);
      setExperienceLevel(prefs.experienceLevel);
      setSkills(prefs.skills.join(", "));
      setMinMatchScore(prefs.minMatchScore);
    }
  }, []);

  const handleSave = useCallback(() => {
    const prefs: UserPreferences = {
      roleKeywords: roleKeywords.split(",").map((s) => s.trim()).filter(Boolean),
      preferredLocations,
      preferredModes,
      experienceLevel,
      skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
      minMatchScore,
    };
    savePreferences(prefs);
    toast({ title: "Preferences saved", description: "Your job matching criteria have been updated." });
  }, [roleKeywords, preferredLocations, preferredModes, experienceLevel, skills, minMatchScore]);

  const toggleMode = (mode: string) => {
    setPreferredModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const toggleLocation = (loc: string) => {
    setPreferredLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  return (
    <div className="px-6 py-10 md:py-16 max-w-2xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Preferences</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Configure your job tracking criteria to activate intelligent matching.
      </p>

      <div className="mt-10 space-y-8">
        {/* Role Keywords */}
        <div className="space-y-2">
          <Label htmlFor="keywords">Role Keywords</Label>
          <Input
            id="keywords"
            placeholder="e.g. Frontend, React, SDE Intern"
            value={roleKeywords}
            onChange={(e) => setRoleKeywords(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Comma-separated keywords matched against job titles and descriptions.
          </p>
        </div>

        {/* Preferred Locations */}
        <div className="space-y-2">
          <Label>Preferred Locations</Label>
          <div className="flex flex-wrap gap-2">
            {uniqueLocations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => toggleLocation(loc)}
                className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  preferredLocations.includes(loc)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-accent"
                }`}
              >
                {loc}
                {preferredLocations.includes(loc) && <X className="h-3 w-3" />}
              </button>
            ))}
          </div>
        </div>

        {/* Work Mode */}
        <div className="space-y-3">
          <Label>Work Mode</Label>
          <div className="flex gap-6">
            {modes.map((mode) => (
              <div key={mode} className="flex items-center gap-2">
                <Checkbox
                  id={`mode-${mode}`}
                  checked={preferredModes.includes(mode)}
                  onCheckedChange={() => toggleMode(mode)}
                />
                <Label htmlFor={`mode-${mode}`} className="font-normal cursor-pointer">
                  {mode}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="space-y-2">
          <Label>Experience Level</Label>
          <Select value={experienceLevel} onValueChange={setExperienceLevel}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {uniqueExperience.map((e) => (
                <SelectItem key={e} value={e}>
                  {e === "Fresher" ? "Fresher" : `${e} yrs`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <Label htmlFor="skills">Skills</Label>
          <Input
            id="skills"
            placeholder="e.g. React, TypeScript, Python, SQL"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Comma-separated skills matched against job requirements.
          </p>
        </div>

        {/* Min Match Score */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Minimum Match Score</Label>
            <Badge variant="secondary" className="text-xs tabular-nums">{minMatchScore}%</Badge>
          </div>
          <Slider
            value={[minMatchScore]}
            onValueChange={([v]) => setMinMatchScore(v)}
            min={0}
            max={100}
            step={5}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">
            Jobs below this score can be hidden on the dashboard.
          </p>
        </div>

        <Button onClick={handleSave} className="mt-4">
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default Settings;
