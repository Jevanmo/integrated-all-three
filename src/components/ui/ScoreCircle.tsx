interface ScoreCircleProps {
    score: number;
    size?: number;
    strokeWidth?: number;
}

export function ScoreCircle({ score, size = 120, strokeWidth = 10 }: ScoreCircleProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 71) return '#10b981'; // Green
        if (s >= 41) return '#f59e0b'; // Amber
        return '#ef4444'; // Red
    };

    const getLabel = (s: number) => {
        if (s >= 71) return 'Strong Resume';
        if (s >= 41) return 'Getting There';
        return 'Needs Work';
    };

    const color = getColor(score);

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative" style={{ width: size, height: size }}>
                {/* Background Circle */}
                <svg className="transform -rotate-90" width={size} height={size}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="transparent"
                        stroke="#e5e7eb"
                        strokeWidth={strokeWidth}
                    />
                    {/* Progress Circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="transparent"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
                {/* Score Text */}
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-bold" style={{ color }}>{score}</span>
                    <span className="text-[10px] text-gray-400 font-medium">ATS SCORE</span>
                </div>
            </div>
            <div
                className="px-3 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
                style={{ backgroundColor: color }}
            >
                {getLabel(score)}
            </div>
        </div>
    );
}
