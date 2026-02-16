import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import type { TemplateType } from '../context/ResumeContext';
import { ResumeView } from '../components/resume/ResumeView';
import { Toast } from '../components/ui/Toast';
import { ScoreCircle } from '../components/ui/ScoreCircle';
import { Printer, Copy, Check, AlertTriangle, CheckCircle2, ListChecks } from 'lucide-react';

const COLOR_THEMES = [
    { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
    { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
    { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
    { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
    { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
];

export function PreviewPage() {
    const { resume, template, setTemplate, color, setColor } = useResume();
    const [copied, setCopied] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const isMissingName = !resume.personalInfo.fullName;
    const isMissingContent = resume.experience.length === 0 && resume.projects.length === 0;
    const showWarning = isMissingName || isMissingContent;

    const handlePrint = () => {
        setShowToast(true);
    };

    const handleCopy = () => {
        const allSkills = [
            ...resume.skills.technical,
            ...resume.skills.soft,
            ...resume.skills.tools
        ].join(', ');

        const text = `
${resume.personalInfo.fullName.toUpperCase()}
${resume.personalInfo.email} | ${resume.personalInfo.phone} | ${resume.personalInfo.location}
${resume.links.linkedin ? `LinkedIn: ${resume.links.linkedin}` : ''}
${resume.links.github ? `GitHub: ${resume.links.github}` : ''}
${resume.links.portfolio ? `Portfolio: ${resume.links.portfolio}` : ''}

SUMMARY
${resume.summary}

EXPERIENCE
${resume.experience.map(exp => `
${exp.role} at ${exp.company} (${exp.duration})
${exp.description}
`).join('\n')}

PROJECTS
${resume.projects.map(proj => `
${proj.name}${proj.liveUrl || proj.githubUrl ? ` (${proj.liveUrl || proj.githubUrl})` : ''}
${proj.description}
${proj.techStack.length > 0 ? `Tech: ${proj.techStack.join(', ')}` : ''}
`).join('\n')}

EDUCATION
${resume.education.map(edu => `
${edu.degree}, ${edu.school} (${edu.year})
`).join('\n')}

SKILLS
${allSkills}
        `.trim();

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Toolbar */}
            <div className="no-print bg-white border-b sticky top-0 z-10 p-4 shadow-sm">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <h1 className="text-xl font-bold text-gray-800">Final Preview</h1>

                    {showWarning && (
                        <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-md border border-amber-200 text-sm">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Your resume may look incomplete. (Missing name or content)</span>
                        </div>
                    )}

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleCopy}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                        >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            {copied ? "Copied!" : "Copy Text"}
                        </button>
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 transition-colors shadow-sm"
                        >
                            <Printer className="w-4 h-4" />
                            Print / Save PDF
                        </button>
                    </div>
                </div>
            </div>

            {/* Template & Color Picker */}
            <div className="no-print bg-white border-b p-6">
                <div className="max-w-5xl mx-auto space-y-6">
                    {/* Template Thumbnails */}
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700 mb-3">Choose Template</h2>
                        <div className="flex gap-4">
                            {(['classic', 'modern', 'minimal'] as TemplateType[]).map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTemplate(t)}
                                    className={`relative w-32 h-40 border-2 rounded-lg p-3 transition-all hover:shadow-md ${template === t ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
                                        }`}
                                >
                                    {/* Template Sketch */}
                                    <div className="h-full flex flex-col gap-1">
                                        {t === 'classic' && (
                                            <>
                                                <div className="h-3 bg-gray-300 rounded"></div>
                                                <div className="h-px bg-gray-300"></div>
                                                <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                                                <div className="h-2 bg-gray-200 rounded"></div>
                                                <div className="h-px bg-gray-300 mt-1"></div>
                                                <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                                                <div className="h-2 bg-gray-200 rounded"></div>
                                            </>
                                        )}
                                        {t === 'modern' && (
                                            <div className="flex gap-1 h-full">
                                                <div className="w-1/3 bg-gray-400 rounded"></div>
                                                <div className="flex-1 flex flex-col gap-1">
                                                    <div className="h-2 bg-gray-200 rounded"></div>
                                                    <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                                                    <div className="h-px bg-gray-300 my-1"></div>
                                                    <div className="h-2 bg-gray-200 rounded"></div>
                                                </div>
                                            </div>
                                        )}
                                        {t === 'minimal' && (
                                            <>
                                                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                                                <div className="h-2 bg-gray-100 rounded w-3/4 mt-2"></div>
                                                <div className="h-2 bg-gray-200 rounded"></div>
                                                <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                                                <div className="h-2 bg-gray-100 rounded w-2/3 mt-2"></div>
                                                <div className="h-2 bg-gray-200 rounded"></div>
                                            </>
                                        )}
                                    </div>

                                    {/* Active Indicator */}
                                    {template === t && (
                                        <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-0.5">
                                            <CheckCircle2 className="w-3 h-3 text-white" />
                                        </div>
                                    )}

                                    {/* Label */}
                                    <div className="absolute bottom-2 left-0 right-0 text-center">
                                        <span className="text-xs font-medium capitalize text-gray-700">{t}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Picker and ATS Score Sidebar */}
                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Left Side: Color Picker */}
                        <div className="flex-1">
                            <h2 className="text-sm font-semibold text-gray-700 mb-3">Choose Color Theme</h2>
                            <div className="flex gap-3">
                                {COLOR_THEMES.map((theme) => (
                                    <button
                                        key={theme.name}
                                        onClick={() => setColor(theme.value)}
                                        className={`relative w-10 h-10 rounded-full transition-all hover:scale-110 ${color === theme.value ? 'ring-4 ring-white ring-offset-2 ring-offset-gray-200' : ''
                                            }`}
                                        style={{ backgroundColor: theme.value }}
                                        title={theme.name}
                                    >
                                        {color === theme.value && (
                                            <CheckCircle2 className="w-5 h-5 text-white absolute inset-0 m-auto" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right Side: ATS Score */}
                        <div className="flex-shrink-0 bg-gray-50 p-6 rounded-xl border border-gray-200 flex items-start gap-8 min-w-[400px]">
                            <ScoreCircle score={useResume().score} />

                            <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                    <ListChecks className="w-4 h-4 text-blue-500" />
                                    <span>Top Improvements</span>
                                </div>
                                <ul className="space-y-2">
                                    {useResume().suggestions.map((suggestion, idx) => (
                                        <li key={idx} className="text-xs text-gray-600 flex items-start gap-2 bg-white p-2 rounded border border-gray-100 italic transition-all hover:border-blue-200">
                                            <span className="text-blue-500 font-bold shrink-0">•</span>
                                            {suggestion}
                                        </li>
                                    ))}
                                    {useResume().suggestions.length === 0 && (
                                        <li className="text-xs text-green-600 font-medium flex items-center gap-2">
                                            <CheckCircle2 className="w-3 h-3" />
                                            Amazing! Your resume is ATS optimized.
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Resume Preview */}
            <div className="flex-1 overflow-auto py-12 flex justify-center">
                <div id="resume-preview">
                    <ResumeView className="shadow-lg print:shadow-none" />
                </div>
            </div>

            {/* Toast */}
            {showToast && (
                <Toast
                    message="PDF export ready! Check your downloads."
                    onClose={() => setShowToast(false)}
                />
            )}
        </div>
    );
}
