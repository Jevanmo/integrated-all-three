import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { TopBar } from './TopBar';
import { BuildPanel } from './BuildPanel';
import { ProofFooter } from './ProofFooter';
import { useStepArtifact } from '../../hooks/useStepArtifact';

const STEP_MAP: Record<string, number> = {
    '01-problem': 1,
    '02-market': 2,
    '03-architecture': 3,
    '04-hld': 4,
    '05-lld': 5,
    '06-build': 6,
    '07-test': 7,
    '08-ship': 8,
    'proof': 9
};

const STEPS = [
    '01-problem', '02-market', '03-architecture', '04-hld', '05-lld', '06-build', '07-test', '08-ship', 'proof'
];

export function AppLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const pathPart = location.pathname.split('/').pop() || '01-problem';
    const currentStep = STEP_MAP[pathPart] || 1;

    const stepKey = `rb_step_${currentStep}_artifact`;
    const [artifact, setArtifact] = useStepArtifact(stepKey);

    // Derive status - for now simplistic
    const [buildStatus, setBuildStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleNext = () => {
        if (currentStep < 8) {
            const nextStepIdx = currentStep; // currentStep is 1-based, index is 0-based. next is index `currentStep`.
            navigate(`/rb/${STEPS[nextStepIdx]}`);
        } else if (currentStep === 8) {
            navigate('/rb/proof');
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            const prevStepIdx = currentStep - 2;
            navigate(`/rb/${STEPS[prevStepIdx]}`);
        }
    };

    // Check if we can proceed
    const canGoNext = artifact.trim().length > 10; // Simple validation: artifact must exist

    return (
        <div className="flex flex-col h-screen bg-background text-foreground font-sans">
            <TopBar step={currentStep} />

            <div className="flex flex-1 overflow-hidden">
                {/* Main Workspace - 70% */}
                <div className="w-[70%] flex flex-col relative overflow-hidden">
                    <div className="flex-1 overflow-y-auto p-8">
                        <Outlet context={{ setArtifact }} />
                    </div>
                    {currentStep <= 8 && (
                        <ProofFooter
                            onNext={handleNext}
                            onBack={handleBack}
                            canGoNext={canGoNext}
                            showBack={currentStep > 1}
                        />
                    )}
                </div>

                {/* Build Panel - 30% */}
                {currentStep <= 8 && (
                    <div className="w-[30%] border-l bg-muted/10 h-full">
                        <BuildPanel
                            stepArtifact={artifact}
                            onArtifactChange={setArtifact}
                            onBuild={() => setBuildStatus('success')} // Simulate build
                            status={buildStatus}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
