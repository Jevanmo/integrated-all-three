


function SimpleButton({ children, onClick, disabled, variant = 'primary', className }: any) {
    const base = "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";
    const variants: Record<string, string> = {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground"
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

interface ProofFooterProps {
    onNext?: () => void;
    onBack?: () => void;
    canGoNext?: boolean;
    nextLabel?: string;
    showBack?: boolean;
}

export function ProofFooter({
    onNext,
    onBack,
    canGoNext = false,
    nextLabel = "Next Step",
    showBack = true
}: ProofFooterProps) {
    return (
        <div className="h-16 border-t bg-background flex items-center justify-between px-6 sticky bottom-0 z-50">
            <div>
                {showBack && (
                    <SimpleButton variant="ghost" onClick={onBack} disabled={!onBack} className="flex items-center gap-2">
                        <span>←</span>
                        Back
                    </SimpleButton>
                )}
            </div>
            <div>
                <SimpleButton onClick={onNext} disabled={!canGoNext} className="flex items-center gap-2">
                    {nextLabel}
                    <span>→</span>
                </SimpleButton>
            </div>
        </div>
    );
}
