import React from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  message: string;
  suggestion: string;
  onRetry?: () => void;
  className?: string;
}

const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Something went wrong",
  message,
  suggestion,
  onRetry,
  className,
}) => {
  return (
    <div className={cn("rounded-md border border-border p-6", className)}>
      <div className="flex items-start gap-4">
        <div className="mt-0.5 rounded-md bg-destructive/10 p-2">
          <AlertCircle className="h-5 w-5 text-destructive" />
        </div>
        <div className="flex-1">
          <h4 className="font-serif text-lg font-semibold text-foreground">{title}</h4>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{message}</p>
          <p className="mt-4 text-sm text-foreground">
            <strong>Try this:</strong> {suggestion}
          </p>
          {onRetry && (
            <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
              Try again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  className,
}) => {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-md border border-dashed border-border p-16 text-center", className)}>
      <h4 className="font-serif text-xl font-semibold text-foreground">{title}</h4>
      <p className="mt-2 max-w-prose text-sm text-muted-foreground">{description}</p>
      <Button variant="default" size="sm" className="mt-6" onClick={onAction}>
        {actionLabel}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export { ErrorState, EmptyState };
export type { ErrorStateProps, EmptyStateProps };
