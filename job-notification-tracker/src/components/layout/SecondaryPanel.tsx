import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, AlertCircle, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface SecondaryPanelProps {
  stepTitle: string;
  stepDescription: string;
  prompt: string;
  onBuildInLovable?: () => void;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
}

const SecondaryPanel: React.FC<SecondaryPanelProps> = ({
  stepTitle,
  stepDescription,
  prompt,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Step explanation */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-foreground">{stepTitle}</h3>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{stepDescription}</p>
      </div>

      {/* Copyable prompt box */}
      <div className="relative rounded-md border border-border bg-accent p-4">
        <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-sans">{prompt}</pre>
        <button
          onClick={handleCopy}
          className="absolute right-2 top-2 rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
          aria-label="Copy prompt"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-2">
        <Button variant="default" size="sm" onClick={onBuildInLovable}>
          Build in Lovable
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" onClick={onItWorked}>
            It Worked
          </Button>
          <Button variant="outline" size="sm" className="flex-1" onClick={onError}>
            <AlertCircle className="h-3.5 w-3.5" />
            Error
          </Button>
        </div>
        <Button variant="ghost" size="sm" onClick={onAddScreenshot}>
          <Camera className="h-3.5 w-3.5" />
          Add Screenshot
        </Button>
      </div>
    </div>
  );
};

export { SecondaryPanel };
export type { SecondaryPanelProps };
