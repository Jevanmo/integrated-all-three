import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";

const Settings = () => {
  return (
    <div className="px-6 py-16 md:py-24 max-w-2xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        Preferences
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Configure your job tracking criteria. Logic will be connected in the next step.
      </p>

      <div className="mt-10 space-y-8">
        {/* Role Keywords */}
        <div className="space-y-2">
          <Label htmlFor="keywords">Role Keywords</Label>
          <Input
            id="keywords"
            placeholder="e.g. Frontend Engineer, Product Designer"
          />
          <p className="text-xs text-muted-foreground">
            Comma-separated keywords to match against job titles.
          </p>
        </div>

        {/* Preferred Locations */}
        <div className="space-y-2">
          <Label htmlFor="locations">Preferred Locations</Label>
          <Input
            id="locations"
            placeholder="e.g. Bangalore, Mumbai, Hyderabad"
          />
          <p className="text-xs text-muted-foreground">
            Cities or regions you're interested in.
          </p>
        </div>

        {/* Work Mode */}
        <div className="space-y-3">
          <Label>Work Mode</Label>
          <RadioGroup defaultValue="remote" className="flex gap-6">
            {["Remote", "Hybrid", "Onsite"].map((mode) => (
              <div key={mode} className="flex items-center gap-2">
                <RadioGroupItem value={mode.toLowerCase()} id={mode.toLowerCase()} />
                <Label htmlFor={mode.toLowerCase()} className="font-normal cursor-pointer">
                  {mode}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Experience Level */}
        <div className="space-y-2">
          <Label htmlFor="experience">Experience Level</Label>
          <Input
            id="experience"
            placeholder="e.g. 2–5 years"
          />
        </div>

        <Button disabled className="mt-4">
          Save Preferences
        </Button>
        <p className="text-xs text-muted-foreground -mt-4">
          Saving will be enabled once logic is connected.
        </p>
      </div>
    </div>
  );
};

export default Settings;
