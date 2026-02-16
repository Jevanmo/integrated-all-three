import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: "Not Started" | "In Progress" | "Shipped";
}

const statusVariantMap = {
  "Not Started": "status" as const,
  "In Progress": "warning" as const,
  "Shipped": "success" as const,
};

const TopBar: React.FC<TopBarProps> = ({ projectName, currentStep, totalSteps, status }) => {
  return (
    <header className="flex h-12 items-center justify-between border-b border-border bg-background px-6">
      <span className="text-sm font-medium text-foreground">{projectName}</span>
      <span className="text-sm text-muted-foreground">
        Step {currentStep} / {totalSteps}
      </span>
      <Badge variant={statusVariantMap[status]}>{status}</Badge>
    </header>
  );
};

interface ContextHeaderProps {
  headline: string;
  subtext?: string;
}

const ContextHeader: React.FC<ContextHeaderProps> = ({ headline, subtext }) => {
  return (
    <div className="px-6 py-10">
      <h1 className="font-serif text-4xl font-semibold text-foreground">{headline}</h1>
      {subtext && <p className="mt-2 text-body text-muted-foreground">{subtext}</p>}
    </div>
  );
};

interface ProofItem {
  label: string;
  checked: boolean;
  onToggle: () => void;
  proofValue?: string;
  onProofChange?: (value: string) => void;
}

interface ProofFooterProps {
  items: ProofItem[];
}

const ProofFooter: React.FC<ProofFooterProps> = ({ items }) => {
  return (
    <footer className="border-t border-border bg-background px-6 py-4">
      <div className="flex flex-wrap items-center gap-6">
        {items.map((item) => (
          <label key={item.label} className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={item.onToggle}
              className="h-4 w-4 rounded-sm border border-border accent-primary"
            />
            <span>{item.label}</span>
            {item.checked && item.onProofChange && (
              <input
                type="text"
                placeholder="Add proof..."
                value={item.proofValue || ""}
                onChange={(e) => item.onProofChange?.(e.target.value)}
                className="ml-2 h-8 w-40 rounded-md border border-input bg-background px-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            )}
          </label>
        ))}
      </div>
    </footer>
  );
};

interface AppLayoutProps {
  topBar: React.ReactNode;
  contextHeader: React.ReactNode;
  primaryContent: React.ReactNode;
  secondaryPanel: React.ReactNode;
  proofFooter: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({
  topBar,
  contextHeader,
  primaryContent,
  secondaryPanel,
  proofFooter,
}) => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {topBar}
      {contextHeader}
      <div className="flex flex-1 px-6 pb-6">
        <main className="w-[70%] pr-6">{primaryContent}</main>
        <aside className="w-[30%] border-l border-border pl-6">{secondaryPanel}</aside>
      </div>
      {proofFooter}
    </div>
  );
};

export { TopBar, ContextHeader, ProofFooter, AppLayout };
export type { TopBarProps, ContextHeaderProps, ProofFooterProps, ProofItem, AppLayoutProps };
