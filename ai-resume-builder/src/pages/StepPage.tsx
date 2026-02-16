
import { ContextHeader } from '../components/layout/ContextHeader';

interface StepPageProps {
    title: string;
    description: string;
    children?: React.ReactNode;
}

export function StepPage({ title, description, children }: StepPageProps) {
    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <ContextHeader title={title} description={description} />
            <div className="prose prose-slate dark:prose-invert max-w-none">
                {children || (
                    <div className="p-8 border rounded-lg border-dashed text-center text-muted-foreground">
                        <p>Step content goes here.</p>
                        <p className="text-sm mt-2">Use the Build Panel on the right to define the artifact for this step.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
