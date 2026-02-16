import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";

const checklistItems = [
  { id: "ui", label: "UI Built" },
  { id: "logic", label: "Logic Working" },
  { id: "test", label: "Test Passed" },
  { id: "deployed", label: "Deployed" },
];

const ProofFooter = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <footer className="border-t border-border px-6 py-4">
      <div className="flex items-center gap-6">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Proof</span>
        {checklistItems.map((item) => (
          <label key={item.id} className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={checked[item.id] || false}
              onCheckedChange={(v) => setChecked((prev) => ({ ...prev, [item.id]: !!v }))}
            />
            <span className="text-sm text-foreground">{item.label}</span>
          </label>
        ))}
      </div>
    </footer>
  );
};

export default ProofFooter;
