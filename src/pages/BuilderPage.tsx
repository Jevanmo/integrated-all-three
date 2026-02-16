import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import type { ResumeState, TemplateType } from '../context/ResumeContext';
import { ResumeView } from '../components/resume/ResumeView';
import { TagInput } from '../components/ui/TagInput';
import { cn } from '../lib/utils';
import { Sparkles, ChevronDown, ChevronRight } from 'lucide-react';

export function BuilderPage() {
    const {
        resume,
        updatePersonalInfo,
        updateSummary,
        updateLinks,
        loadSampleData,
        addSkill,
        removeSkill,
        suggestSkills,
        addExperience,
        updateExperience,
        removeExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addProject,
        updateProject,
        removeProject,
        addProjectTech,
        removeProjectTech,
        score,
        suggestions,
        template,
        setTemplate
    } = useResume();

    const [suggestingSkills, setSuggestingSkills] = useState(false);
    const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-green-600';
        if (score >= 50) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getProgressColor = (score: number) => {
        if (score >= 80) return 'bg-green-600';
        if (score >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    // Guidance Helpers
    const ACTION_VERBS = ["Built", "Developed", "Designed", "Implemented", "Led", "Improved", "Created", "Optimized", "Automated", "Managed", "Engineered"];

    const analyzeBullet = (text: string): string | null => {
        if (!text || text.length < 10) return null;

        const firstWord = text.trim().split(' ')[0];
        const hasStrongVerb = ACTION_VERBS.some(verb => firstWord.toLowerCase() === verb.toLowerCase());
        const hasMetrics = /[0-9]+%|\$[0-9]+|[0-9]+k|x[0-9]+/i.test(text);

        if (!hasStrongVerb) return "Start with a strong action verb (e.g., Built, Led).";
        if (!hasMetrics) return "Add measurable impact (numbers like %, $, k).";
        return null;
    };

    const handleSuggestSkills = () => {
        setSuggestingSkills(true);
        setTimeout(() => {
            suggestSkills();
            setSuggestingSkills(false);
        }, 1000);
    };

    const toggleProject = (id: string) => {
        setExpandedProjects(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    return (
        <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden">
            {/* LEFT: Editor Panel */}
            <div className="w-1/2 overflow-y-auto border-r p-6 bg-secondary/10">
                <div className="max-w-xl mx-auto space-y-8 pb-20">
                    {/* Score & Suggestions */}
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-border mt-1">
                        <div className="flex justify-between items-end mb-2">
                            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">ATS Readiness Score</h2>
                            <span className={`text-2xl font-bold ${getScoreColor(score)}`}>{score}/100</span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mb-4">
                            <div
                                className={`h-full transition-all duration-500 ease-out ${getProgressColor(score)}`}
                                style={{ width: `${score}%` }}
                            />
                        </div>

                        {suggestions.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-xs font-medium text-muted-foreground">Top 3 Improvements:</p>
                                <ul className="space-y-1">
                                    {suggestions.map((suggestion: string, idx: number) => (
                                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                            <span className="text-yellow-500 mt-0.5">💡</span>
                                            {suggestion}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Template Selector */}
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold">Editor</h1>
                        <div className="flex bg-gray-100 p-1 rounded-md">
                            {(['classic', 'modern', 'minimal'] as TemplateType[]).map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTemplate(t)}
                                    className={cn(
                                        "px-3 py-1 text-xs font-medium rounded capitalize transition-all",
                                        template === t ? "bg-white shadow text-black" : "text-gray-500 hover:text-gray-900"
                                    )}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={loadSampleData}
                            className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition-colors"
                        >
                            Load Sample Data
                        </button>
                    </div>

                    {/* Personal Info */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold border-b pb-2">Personal Information</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={resume.personalInfo.fullName}
                                onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                            <input
                                type="text"
                                placeholder="Job Title"
                                value={resume.personalInfo.title}
                                onChange={(e) => updatePersonalInfo('title', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={resume.personalInfo.email}
                                onChange={(e) => updatePersonalInfo('email', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                            <input
                                type="text"
                                placeholder="Phone"
                                value={resume.personalInfo.phone}
                                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                            <input
                                type="text"
                                placeholder="Location"
                                value={resume.personalInfo.location}
                                onChange={(e) => updatePersonalInfo('location', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                        </div>
                    </section>

                    {/* Links */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold border-b pb-2">Links</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="GitHub"
                                value={resume.links.github}
                                onChange={(e) => updateLinks('github', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                            <input
                                type="text"
                                placeholder="LinkedIn"
                                value={resume.links.linkedin}
                                onChange={(e) => updateLinks('linkedin', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                            <input
                                type="text"
                                placeholder="Portfolio"
                                value={resume.links.portfolio}
                                onChange={(e) => updateLinks('portfolio', e.target.value)}
                                className="p-2 border rounded text-sm bg-background"
                            />
                        </div>
                    </section>

                    {/* Summary */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold border-b pb-2">Summary</h2>
                        <textarea
                            placeholder="Professional Summary"
                            value={resume.summary}
                            onChange={(e) => updateSummary(e.target.value)}
                            className="w-full p-2 border rounded text-sm bg-background min-h-[100px]"
                        />
                    </section>

                    {/* Experience */}
                    <section className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                            <h2 className="text-lg font-semibold">Experience</h2>
                            <button onClick={addExperience} className="text-sm text-primary">+ Add</button>
                        </div>
                        <div className="space-y-4">
                            {resume.experience.map((exp: ResumeState['experience'][0]) => (
                                <div key={exp.id} className="p-4 border rounded bg-background relative space-y-2">
                                    <button
                                        onClick={() => removeExperience(exp.id)}
                                        className="absolute top-2 right-2 text-xs text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                    <div className="grid grid-cols-2 gap-2">
                                        <input
                                            placeholder="Role"
                                            value={exp.role}
                                            onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                                            className="p-2 border rounded text-sm"
                                        />
                                        <input
                                            placeholder="Company"
                                            value={exp.company}
                                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                            className="p-2 border rounded text-sm"
                                        />
                                        <input
                                            placeholder="Duration"
                                            value={exp.duration}
                                            onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                                            className="p-2 border rounded text-sm"
                                        />
                                    </div>
                                    <textarea
                                        placeholder="Description (Start with an action verb!)"
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                        className="w-full p-2 border rounded text-sm min-h-[60px]"
                                    />
                                    {analyzeBullet(exp.description) && (
                                        <p className="text-xs text-orange-500 font-medium flex items-center gap-1">
                                            <span>💡</span> {analyzeBullet(exp.description)}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                            <h2 className="text-lg font-semibold">Education</h2>
                            <button onClick={addEducation} className="text-sm text-primary">+ Add</button>
                        </div>
                        <div className="space-y-4">
                            {resume.education.map((edu: ResumeState['education'][0]) => (
                                <div key={edu.id} className="p-4 border rounded bg-background relative space-y-2">
                                    <button
                                        onClick={() => removeEducation(edu.id)}
                                        className="absolute top-2 right-2 text-xs text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                    <div className="grid grid-cols-2 gap-2">
                                        <input
                                            placeholder="School"
                                            value={edu.school}
                                            onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                            className="p-2 border rounded text-sm"
                                        />
                                        <input
                                            placeholder="Degree"
                                            value={edu.degree}
                                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                            className="p-2 border rounded text-sm"
                                        />
                                        <input
                                            placeholder="Year"
                                            value={edu.year}
                                            onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                                            className="p-2 border rounded text-sm"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projects - Enhanced with Accordion */}
                    <section className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                            <h2 className="text-lg font-semibold">Projects</h2>
                            <button onClick={addProject} className="text-sm text-primary">+ Add Project</button>
                        </div>
                        <div className="space-y-3">
                            {resume.projects.map((proj: ResumeState['projects'][0]) => {
                                const isExpanded = expandedProjects.has(proj.id);
                                return (
                                    <div key={proj.id} className="border rounded bg-background overflow-hidden">
                                        {/* Header */}
                                        <div
                                            className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                                            onClick={() => toggleProject(proj.id)}
                                        >
                                            <div className="flex items-center gap-2 flex-1">
                                                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                                                <span className="font-medium text-sm">{proj.name || 'Untitled Project'}</span>
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeProject(proj.id);
                                                }}
                                                className="text-xs text-red-500 hover:text-red-700"
                                            >
                                                Delete
                                            </button>
                                        </div>

                                        {/* Body */}
                                        {isExpanded && (
                                            <div className="p-4 pt-0 space-y-3 border-t">
                                                <input
                                                    placeholder="Project Title"
                                                    value={proj.name}
                                                    onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                                                    className="w-full p-2 border rounded text-sm"
                                                />

                                                <div>
                                                    <textarea
                                                        placeholder="Description (max 200 characters)"
                                                        value={proj.description}
                                                        onChange={(e) => {
                                                            if (e.target.value.length <= 200) {
                                                                updateProject(proj.id, 'description', e.target.value);
                                                            }
                                                        }}
                                                        className="w-full p-2 border rounded text-sm min-h-[60px]"
                                                        maxLength={200}
                                                    />
                                                    <p className="text-xs text-gray-500 mt-1 text-right">
                                                        {proj.description.length}/200
                                                    </p>
                                                </div>

                                                <div>
                                                    <label className="text-xs font-medium text-gray-600 mb-1 block">Tech Stack</label>
                                                    <TagInput
                                                        tags={proj.techStack}
                                                        onAdd={(tech) => addProjectTech(proj.id, tech)}
                                                        onRemove={(tech) => removeProjectTech(proj.id, tech)}
                                                        placeholder="Type tech and press Enter"
                                                    />
                                                </div>

                                                <div className="grid grid-cols-2 gap-2">
                                                    <input
                                                        type="url"
                                                        placeholder="Live URL (optional)"
                                                        value={proj.liveUrl}
                                                        onChange={(e) => updateProject(proj.id, 'liveUrl', e.target.value)}
                                                        className="p-2 border rounded text-sm"
                                                    />
                                                    <input
                                                        type="url"
                                                        placeholder="GitHub URL (optional)"
                                                        value={proj.githubUrl}
                                                        onChange={(e) => updateProject(proj.id, 'githubUrl', e.target.value)}
                                                        className="p-2 border rounded text-sm"
                                                    />
                                                </div>

                                                {analyzeBullet(proj.description) && (
                                                    <p className="text-xs text-orange-500 font-medium flex items-center gap-1">
                                                        <span>💡</span> {analyzeBullet(proj.description)}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Skills - Enhanced with Categories */}
                    <section className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                            <h2 className="text-lg font-semibold">Skills</h2>
                            <button
                                onClick={handleSuggestSkills}
                                disabled={suggestingSkills}
                                className="flex items-center gap-1 text-xs bg-purple-50 text-purple-600 px-3 py-1.5 rounded-full hover:bg-purple-100 transition-colors disabled:opacity-50"
                            >
                                <Sparkles className="w-3 h-3" />
                                {suggestingSkills ? 'Suggesting...' : '✨ Suggest Skills'}
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Technical Skills */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Technical Skills ({resume.skills.technical.length})
                                </label>
                                <TagInput
                                    tags={resume.skills.technical}
                                    onAdd={(skill) => addSkill('technical', skill)}
                                    onRemove={(skill) => removeSkill('technical', skill)}
                                    placeholder="e.g. React, TypeScript, Node.js"
                                />
                            </div>

                            {/* Soft Skills */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Soft Skills ({resume.skills.soft.length})
                                </label>
                                <TagInput
                                    tags={resume.skills.soft}
                                    onAdd={(skill) => addSkill('soft', skill)}
                                    onRemove={(skill) => removeSkill('soft', skill)}
                                    placeholder="e.g. Team Leadership, Problem Solving"
                                />
                            </div>

                            {/* Tools & Technologies */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Tools & Technologies ({resume.skills.tools.length})
                                </label>
                                <TagInput
                                    tags={resume.skills.tools}
                                    onAdd={(skill) => addSkill('tools', skill)}
                                    onRemove={(skill) => removeSkill('tools', skill)}
                                    placeholder="e.g. Git, Docker, AWS"
                                />
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* RIGHT: Preview Panel */}
            <div className="w-1/2 bg-gray-100 p-8 overflow-y-auto flex justify-center">
                <div className="scale-[0.8] origin-top">
                    <ResumeView />
                </div>
            </div>
        </div>
    );
}
