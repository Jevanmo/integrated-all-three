import { Badge } from "@/components/ui/badge";

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: "not-started" | "in-progress" | "shipped";
}

const statusConfig = {
  "not-started": { label: "Not Started", variant: "secondary" as const },
  "in-progress": { label: "In Progress", variant: "warning" as const },
  "shipped": { label: "Shipped", variant: "success" as const },
};

const TopBar = ({ projectName, currentStep, totalSteps, status }: TopBarProps) => {
  const { label, variant } = statusConfig[status];

  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-4">
      <span className="text-sm font-medium text-foreground">{projectName}</span>
      <span className="text-sm text-muted-foreground">
        Step {currentStep} / {totalSteps}
      </span>
      <Badge variant={variant}>{label}</Badge>
    </header>
  );
};

export default TopBar;
