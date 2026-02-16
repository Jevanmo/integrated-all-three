import { useMemo } from 'react';
import { cn } from '../../lib/utils';


interface TopBarProps {
    step: number;
}

const STEPS = [1, 2, 3, 4, 5, 6, 7, 8];
const QA_COUNT = 10;

export function TopBar({ step }: TopBarProps) {
    const isShipped = useMemo(() => {
        // 1. Check all 8 steps
        const allSteps = STEPS.every(i => {
            const artifact = localStorage.getItem(`rb_step_${i}_artifact`);
            return artifact && artifact.trim().length > 10;
        });

        // 2. Check links
        const rawLinks = localStorage.getItem('rb_final_submission');
        const links = rawLinks ? JSON.parse(rawLinks) : {};
        const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;
        const linksOk = links.lovable && links.github && links.deployed &&
            urlRegex.test(links.lovable) && urlRegex.test(links.github) && urlRegex.test(links.deployed);

        // 3. Check checklist
        const rawCheck = localStorage.getItem('rb_qa_checklist');
        const checklist = rawCheck ? JSON.parse(rawCheck) : [];
        const checklistOk = checklist.length === QA_COUNT && checklist.every(Boolean);

        return allSteps && linksOk && checklistOk;
    }, []);

    const status = isShipped ? 'Shipped' : (step < 9 ? 'In Progress' : 'Completed');

    return (
        <div className="h-14 border-b bg-background flex items-center justify-between px-6 sticky top-0 z-50">
            <div className="flex items-center gap-2 font-semibold text-lg">
                <span>⊞</span>
                <span>AI Resume Builder</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                <span>Project 3</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span>Step {step > 8 ? 8 : step} of 8</span>
            </div>

            <div className="flex items-center gap-2">
                <span className={cn(
                    "px-2.5 py-0.5 rounded-full text-xs font-medium border",
                    status === 'Shipped'
                        ? "bg-green-600 text-white border-green-700"
                        : status === 'Completed'
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-blue-50 text-blue-700 border-blue-200"
                )}>
                    {status}
                </span>
            </div>
        </div>
    );
}
