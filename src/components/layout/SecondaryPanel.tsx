import { Button } from "@/components/ui/button";
import PromptBox from "./PromptBox";
import { Copy, Rocket, CheckCircle, AlertCircle, Camera } from "lucide-react";

interface SecondaryPanelProps {
  explanation: string;
  prompt: string;
}

const SecondaryPanel = ({ explanation, prompt }: SecondaryPanelProps) => {
  return (
    <aside className="border-l border-border p-6 flex flex-col gap-6">
      <div>
        <h3 className="text-sm font-medium text-foreground mb-2 font-serif">Step Explanation</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{explanation}</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-foreground mb-2 font-serif">Prompt</h3>
        <PromptBox prompt={prompt} />
      </div>

      <div className="flex flex-col gap-2">
        <Button variant="default" className="justify-start gap-2">
          <Copy className="h-4 w-4" /> Copy
        </Button>
        <Button variant="outline" className="justify-start gap-2">
          <Rocket className="h-4 w-4" /> Build in Lovable
        </Button>
        <Button variant="outline" className="justify-start gap-2">
          <CheckCircle className="h-4 w-4" /> It Worked
        </Button>
        <Button variant="outline" className="justify-start gap-2">
          <AlertCircle className="h-4 w-4" /> Error
        </Button>
        <Button variant="outline" className="justify-start gap-2">
          <Camera className="h-4 w-4" /> Add Screenshot
        </Button>
      </div>
    </aside>
  );
};

export default SecondaryPanel;
