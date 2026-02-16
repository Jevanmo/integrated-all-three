import { useState, useEffect } from 'react';

export function useStepArtifact(stepKey: string) {
    const [artifact, setArtifact] = useState(() => localStorage.getItem(stepKey) || '');

    useEffect(() => {
        setArtifact(localStorage.getItem(stepKey) || '');
    }, [stepKey]);

    useEffect(() => {
        localStorage.setItem(stepKey, artifact);
    }, [stepKey, artifact]);

    return [artifact, setArtifact] as const;
}
