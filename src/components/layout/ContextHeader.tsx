

interface ContextHeaderProps {
    title: string;
    description: string;
}

export function ContextHeader({ title, description }: ContextHeaderProps) {
    return (
        <div className="mb-6 space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
        </div>
    );
}
