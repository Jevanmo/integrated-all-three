import { useState } from 'react';


// Reuse SimpleButton logic or import from a UI library later
function SimpleButton({ children, onClick, disabled, variant = 'primary', className }: any) {
    const base = "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
    const variants: Record<string, string> = {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80"
    };
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant] || variants.primary} ${className}`}
        >
            {children}
        </button>
    );
}

interface BuildPanelProps {
    stepArtifact: string;
    onArtifactChange: (value: string) => void;
    onBuild: () => void;
    status: 'idle' | 'success' | 'error';
}

export function BuildPanel({ stepArtifact, onArtifactChange, onBuild, status }: BuildPanelProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(stepArtifact);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-[calc(100vh-3.5rem)] flex flex-col border-l bg-muted/30">
            <div className="p-4 border-b bg-background">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                    <span>&gt;_</span>
                    Build Configuration
                </h3>
            </div>

            <div className="flex-1 p-4 overflow-auto flex flex-col gap-4">
                <div className="space-y-2 flex-1 flex flex-col">
                    <label className="text-xs font-medium text-muted-foreground">Copy This Into Lovable</label>
                    <div className="relative flex-1">
                        <textarea
                            className="w-full h-full min-h-[300px] resize-none p-3 font-mono text-xs bg-muted/50 rounded-md border focus:ring-2 focus:ring-ring focus:outline-none"
                            value={stepArtifact}
                            onChange={(e) => onArtifactChange(e.target.value)}
                            placeholder="Paste your prompt/artifact here..."
                        />
                        <button
                            onClick={handleCopy}
                            className="absolute top-2 right-2 p-1.5 rounded-md bg-background border shadow-sm hover:bg-accent transition-colors"
                            title="Copy to clipboard"
                        >
                            {copied ? <span>✅</span> : <span>📋</span>}
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <SimpleButton onClick={onBuild} className="w-full bg-black text-white hover:bg-black/90">
                        Build in Lovable
                    </SimpleButton>

                    {status === 'success' && (
                        <div className="p-2 bg-green-50 text-green-700 text-xs rounded border border-green-200 text-center">
                            Build Verified
                        </div>
                    )}
                    {status === 'error' && (
                        <div className="p-2 bg-red-50 text-red-700 text-xs rounded border border-red-200 text-center">
                            Build Failed - Check Screenshot
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
