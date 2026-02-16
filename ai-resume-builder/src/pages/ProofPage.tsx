import { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, Clock, Globe, Github, ExternalLink, Clipboard, ListChecks, ShieldCheck, Box } from 'lucide-react';
import { cn } from '../lib/utils';
import { Toast } from '../components/ui/Toast';

const STEPS = [
    '01-problem', '02-market', '03-architecture', '04-hld', '05-lld', '06-build', '07-test', '08-ship'
];

const QA_ITEMS = [
    "All form sections save to localStorage",
    "Live preview updates in real-time",
    "Template switching preserves data",
    "Color theme persists after refresh",
    "ATS score calculates correctly",
    "Score updates live on edit",
    "Export buttons work (copy/download)",
    "Empty states handled gracefully",
    "Mobile responsive layout works",
    "No console errors on any page"
];

const LINKS_KEY = 'rb_final_submission';
const CHECKLIST_KEY = 'rb_qa_checklist';

export function ProofPage() {
    // Links state
    const [links, setLinks] = useState(() => {
        const saved = localStorage.getItem(LINKS_KEY);
        return saved ? JSON.parse(saved) : { lovable: '', github: '', deployed: '' };
    });

    // Checklist state
    const [checklist, setChecklist] = useState<boolean[]>(() => {
        const saved = localStorage.getItem(CHECKLIST_KEY);
        return saved ? JSON.parse(saved) : new Array(QA_ITEMS.length).fill(false);
    });

    const [showToast, setShowToast] = useState(false);

    // Persistence
    useEffect(() => {
        localStorage.setItem(LINKS_KEY, JSON.stringify(links));
    }, [links]);

    useEffect(() => {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklist));
    }, [checklist]);

    // Step verification
    const stepStatus = useMemo(() => {
        return STEPS.map((_, i) => {
            const artifact = localStorage.getItem(`rb_step_${i + 1}_artifact`);
            return artifact && artifact.trim().length > 10;
        });
    }, []);

    const allStepsDone = stepStatus.every(Boolean);
    const allLinksProvided = useMemo(() => {
        const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;
        return links.lovable && links.github && links.deployed &&
            urlRegex.test(links.lovable) && urlRegex.test(links.github) && urlRegex.test(links.deployed);
    }, [links]);
    const allChecked = checklist.every(Boolean);

    const isShipped = allStepsDone && allLinksProvided && allChecked;

    const handleLinkChange = (key: string, value: string) => {
        setLinks((prev: any) => ({ ...prev, [key]: value }));
    };

    const toggleCheck = (index: number) => {
        const newChecklist = [...checklist];
        newChecklist[index] = !newChecklist[index];
        setChecklist(newChecklist);
    };

    const handleCopySubmission = () => {
        const text = `
------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------
`.trim();
        navigator.clipboard.writeText(text);
        setShowToast(true);
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-6 space-y-12 pb-24">
            {/* Success Message */}
            {isShipped && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center space-y-2 animate-in fade-in slide-in-from-top-4 duration-1000">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                        <ShieldCheck className="w-6 h-6 text-green-600" />
                    </div>
                    <h2 className="text-xl font-semibold text-green-900">Project 3 Shipped Successfully.</h2>
                    <p className="text-green-700 text-sm">All requirements met. You are ready for final submission.</p>
                </div>
            )}

            <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Proof of Work</h1>
                <p className="text-muted-foreground">Verify your build artifacts and provide the final shipment details.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Column 1: Verification & Links */}
                <div className="space-y-8">
                    {/* Section A: Steps */}
                    <section className="bg-white p-6 rounded-xl border shadow-sm">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <Box className="w-4 h-4" />
                            Build Steps
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            {STEPS.map((step, i) => (
                                <div key={step} className={cn(
                                    "flex items-center gap-2 p-2.5 rounded-lg border text-xs font-medium",
                                    stepStatus[i] ? "bg-green-50 border-green-100 text-green-700" : "bg-gray-50 border-gray-100 text-gray-500"
                                )}>
                                    {stepStatus[i] ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                    <span className="truncate">Step {i + 1}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Section B: Links */}
                    <section className="bg-white p-6 rounded-xl border shadow-sm">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            Artifact Links
                        </h3>
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium">Lovable Project Link</label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        placeholder="https://lovable.dev/projects/..."
                                        className="w-full text-sm pl-9 pr-4 py-2 bg-muted/20 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                                        value={links.lovable}
                                        onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                    />
                                    <ExternalLink className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium">GitHub Repository Link</label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        className="w-full text-sm pl-9 pr-4 py-2 bg-muted/20 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                                        value={links.github}
                                        onChange={(e) => handleLinkChange('github', e.target.value)}
                                    />
                                    <Github className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium">Live Deployment URL</label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        placeholder="https://....surge.sh"
                                        className="w-full text-sm pl-9 pr-4 py-2 bg-muted/20 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                                        value={links.deployed}
                                        onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                    />
                                    <Globe className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Column 2: Checklist */}
                <div className="space-y-8">
                    {/* Section C: QA Checklist */}
                    <section className="bg-white p-6 rounded-xl border shadow-sm h-full flex flex-col">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <ListChecks className="w-4 h-4" />
                            Manual QA Checklist
                        </h3>
                        <div className="space-y-2 flex-1">
                            {QA_ITEMS.map((item, i) => (
                                <button
                                    key={i}
                                    onClick={() => toggleCheck(i)}
                                    className={cn(
                                        "w-full flex items-center gap-3 p-3 rounded-lg border text-sm transition-all text-left",
                                        checklist[i]
                                            ? "bg-blue-50/50 border-blue-100 text-blue-900"
                                            : "hover:bg-muted/50 border-transparent text-muted-foreground"
                                    )}
                                >
                                    <div className={cn(
                                        "w-5 h-5 rounded border flex items-center justify-center shrink-0",
                                        checklist[i] ? "bg-blue-600 border-blue-600 text-white" : "border-muted-foreground/30 bg-background"
                                    )}>
                                        {checklist[i] && <CheckCircle2 className="w-3.5 h-3.5" />}
                                    </div>
                                    <span className={cn(checklist[i] && "font-medium")}>{item}</span>
                                </button>
                            ))}
                        </div>

                        {/* Export Button */}
                        <button
                            onClick={handleCopySubmission}
                            disabled={!isShipped}
                            className={cn(
                                "mt-8 w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg font-semibold transition-all shadow-sm",
                                isShipped
                                    ? "bg-black text-white hover:bg-black/90"
                                    : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                            )}
                        >
                            <Clipboard className="w-4 h-4" />
                            Copy Final Submission
                        </button>
                    </section>
                </div>
            </div>

            {showToast && (
                <Toast
                    message="Submission copied! Everything looks ready."
                    onClose={() => setShowToast(false)}
                />
            )}
        </div>
    );
}
