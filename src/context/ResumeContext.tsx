import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';

// Types
export type TemplateType = 'classic' | 'modern' | 'minimal';
export type SkillCategory = 'technical' | 'soft' | 'tools';

export interface ResumeState {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        location: string;
        title: string;
    };
    summary: string;
    experience: Array<{
        id: string;
        role: string;
        company: string;
        duration: string;
        description: string;
    }>;
    education: Array<{
        id: string;
        degree: string;
        school: string;
        year: string;
    }>;
    projects: Array<{
        id: string;
        name: string;
        description: string;
        techStack: string[];
        liveUrl: string;
        githubUrl: string;
    }>;
    skills: {
        technical: string[];
        soft: string[];
        tools: string[];
    };
    links: {
        github: string;
        linkedin: string;
        portfolio: string;
    };
}

interface ResumeContextType {
    resume: ResumeState;
    score: number;
    suggestions: string[];
    template: TemplateType;
    setTemplate: (template: TemplateType) => void;
    color: string;
    setColor: (color: string) => void;
    updatePersonalInfo: (field: keyof ResumeState['personalInfo'], value: string) => void;
    updateSummary: (value: string) => void;
    updateLinks: (field: keyof ResumeState['links'], value: string) => void;
    addSkill: (category: SkillCategory, skill: string) => void;
    removeSkill: (category: SkillCategory, skill: string) => void;
    suggestSkills: () => void;
    addExperience: () => void;
    updateExperience: (id: string, field: string, value: string) => void;
    removeExperience: (id: string) => void;
    addEducation: () => void;
    updateEducation: (id: string, field: string, value: string) => void;
    removeEducation: (id: string) => void;
    addProject: () => void;
    updateProject: (id: string, field: string, value: string | string[]) => void;
    removeProject: (id: string) => void;
    addProjectTech: (id: string, tech: string) => void;
    removeProjectTech: (id: string, tech: string) => void;
    loadSampleData: () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const STORAGE_KEY = 'resumeBuilderData';
const TEMPLATE_KEY = 'resumeBuilderTemplate';
const COLOR_KEY = 'resumeBuilderColor';
const DEFAULT_COLOR = 'hsl(168, 60%, 40%)'; // Teal

const INITIAL_STATE: ResumeState = {
    personalInfo: { fullName: '', email: '', phone: '', location: '', title: '' },
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: { technical: [], soft: [], tools: [] },
    links: { github: '', linkedin: '', portfolio: '' }
};

// Migration helper to convert old string-based skills to new structure
function migrateResumeData(data: any): ResumeState {
    // If skills is a string, convert to categorized structure
    if (typeof data.skills === 'string') {
        const skillsArray = data.skills.split(',').map((s: string) => s.trim()).filter((s: string) => s);
        data.skills = {
            technical: skillsArray,
            soft: [],
            tools: []
        };
    }

    // Ensure skills has all categories
    if (!data.skills.technical) data.skills.technical = [];
    if (!data.skills.soft) data.skills.soft = [];
    if (!data.skills.tools) data.skills.tools = [];

    // Migrate projects to new structure
    if (data.projects) {
        data.projects = data.projects.map((proj: any) => ({
            ...proj,
            techStack: proj.techStack || [],
            liveUrl: proj.liveUrl || proj.link || '',
            githubUrl: proj.githubUrl || ''
        }));
    }

    return data;
}

export function ResumeProvider({ children }: { children: ReactNode }) {
    const [resume, setResume] = useState<ResumeState>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            const parsed = saved ? JSON.parse(saved) : INITIAL_STATE;
            return migrateResumeData(parsed);
        } catch (e) {
            console.error("Failed to load resume data", e);
            return INITIAL_STATE;
        }
    });

    const [template, setTemplate] = useState<TemplateType>(() => {
        try {
            const saved = localStorage.getItem(TEMPLATE_KEY);
            return (saved as TemplateType) || 'classic';
        } catch (e) {
            return 'classic';
        }
    });

    const [color, setColor] = useState<string>(() => {
        try {
            const saved = localStorage.getItem(COLOR_KEY);
            return saved || DEFAULT_COLOR;
        } catch (e) {
            return DEFAULT_COLOR;
        }
    });

    // Auto-save Resume Data
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
        } catch (e) {
            console.error("Failed to save resume data", e);
        }
    }, [resume]);

    // Auto-save Template Choice
    useEffect(() => {
        try {
            localStorage.setItem(TEMPLATE_KEY, template);
        } catch (e) {
            console.error("Failed to save template choice", e);
        }
    }, [template]);

    // Auto-save Color Choice
    useEffect(() => {
        try {
            localStorage.setItem(COLOR_KEY, color);
        } catch (e) {
            console.error("Failed to save color choice", e);
        }
    }, [color]);

    // Scoring & Suggestions
    const { score, suggestions } = useMemo(() => {
        let currentScore = 0;
        const improvements: string[] = [];

        const ACTION_VERBS = ['built', 'led', 'designed', 'improved', 'developed', 'implemented', 'created', 'optimized', 'managed', 'engineered'];

        // 1. Name (+10)
        if (resume.personalInfo.fullName.trim()) {
            currentScore += 10;
        } else {
            improvements.push("Add your full name (+10 points)");
        }

        // 2. Email (+10)
        if (resume.personalInfo.email.trim()) {
            currentScore += 10;
        } else {
            improvements.push("Add your email address (+10 points)");
        }

        // 3. Summary Length (+10)
        if (resume.summary.trim().length > 50) {
            currentScore += 10;
        } else {
            improvements.push("Add a professional summary > 50 chars (+10 points)");
        }

        // 4. Experience (+15)
        if (resume.experience.length > 0) {
            currentScore += 15;
        } else {
            improvements.push("Add at least 1 experience entry (+15 points)");
        }

        // 5. Education (+10)
        if (resume.education.length > 0) {
            currentScore += 10;
        } else {
            improvements.push("Add your education details (+10 points)");
        }

        // 6. Skills (+10)
        const totalSkills = resume.skills.technical.length + resume.skills.soft.length + resume.skills.tools.length;
        if (totalSkills >= 5) {
            currentScore += 10;
        } else {
            improvements.push(`Add at least 5 skills (current: ${totalSkills}) (+10 points)`);
        }

        // 7. Projects (+10)
        if (resume.projects.length > 0) {
            currentScore += 10;
        } else {
            improvements.push("Add at least 1 project (+10 points)");
        }

        // 8. Phone (+5)
        if (resume.personalInfo.phone.trim()) {
            currentScore += 5;
        } else {
            improvements.push("Add your phone number (+5 points)");
        }

        // 9. LinkedIn (+5)
        if (resume.links.linkedin.trim()) {
            currentScore += 5;
        } else {
            improvements.push("Add your LinkedIn profile (+5 points)");
        }

        // 10. GitHub (+5)
        if (resume.links.github.trim()) {
            currentScore += 5;
        } else {
            improvements.push("Add your GitHub profile (+5 points)");
        }

        // 11. Action Verbs (+10)
        const hasActionVerbs = ACTION_VERBS.some(verb =>
            resume.summary.toLowerCase().includes(verb)
        );
        if (hasActionVerbs) {
            currentScore += 10;
        } else {
            improvements.push("Use action verbs (built, led, etc.) in summary (+10 points)");
        }

        return {
            score: Math.min(100, currentScore),
            suggestions: improvements.slice(0, 3)
        };
    }, [resume]);

    const updatePersonalInfo = (field: keyof ResumeState['personalInfo'], value: string) => {
        setResume((prev) => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
    };

    const updateSummary = (value: string) => setResume((prev) => ({ ...prev, summary: value }));

    const updateLinks = (field: keyof ResumeState['links'], value: string) => {
        setResume((prev) => ({ ...prev, links: { ...prev.links, [field]: value } }));
    };

    // Skills Management
    const addSkill = (category: SkillCategory, skill: string) => {
        setResume((prev) => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: [...prev.skills[category], skill]
            }
        }));
    };

    const removeSkill = (category: SkillCategory, skill: string) => {
        setResume((prev) => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: prev.skills[category].filter(s => s !== skill)
            }
        }));
    };

    const suggestSkills = () => {
        setResume((prev) => {
            const newSkills = { ...prev.skills };

            // Technical skills
            const techSuggestions = ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"];
            techSuggestions.forEach(skill => {
                if (!newSkills.technical.includes(skill)) {
                    newSkills.technical.push(skill);
                }
            });

            // Soft skills
            const softSuggestions = ["Team Leadership", "Problem Solving"];
            softSuggestions.forEach(skill => {
                if (!newSkills.soft.includes(skill)) {
                    newSkills.soft.push(skill);
                }
            });

            // Tools
            const toolSuggestions = ["Git", "Docker", "AWS"];
            toolSuggestions.forEach(skill => {
                if (!newSkills.tools.includes(skill)) {
                    newSkills.tools.push(skill);
                }
            });

            return { ...prev, skills: newSkills };
        });
    };

    // Helper to generate ID
    const generateId = () => Math.random().toString(36).substr(2, 9);

    const addExperience = () => {
        setResume((prev) => ({
            ...prev,
            experience: [...prev.experience, { id: generateId(), role: '', company: '', duration: '', description: '' }]
        }));
    };

    const updateExperience = (id: string, field: string, value: string) => {
        setResume((prev) => ({
            ...prev,
            experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
        }));
    };

    const removeExperience = (id: string) => {
        setResume((prev) => ({ ...prev, experience: prev.experience.filter(exp => exp.id !== id) }));
    };

    const addEducation = () => {
        setResume((prev) => ({
            ...prev,
            education: [...prev.education, { id: generateId(), degree: '', school: '', year: '' }]
        }));
    };

    const updateEducation = (id: string, field: string, value: string) => {
        setResume((prev) => ({
            ...prev,
            education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
        }));
    };

    const removeEducation = (id: string) => {
        setResume((prev) => ({ ...prev, education: prev.education.filter(edu => edu.id !== id) }));
    };

    const addProject = () => {
        setResume((prev) => ({
            ...prev,
            projects: [...prev.projects, { id: generateId(), name: '', description: '', techStack: [], liveUrl: '', githubUrl: '' }]
        }));
    };

    const updateProject = (id: string, field: string, value: string | string[]) => {
        setResume((prev) => ({
            ...prev,
            projects: prev.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
        }));
    };

    const removeProject = (id: string) => {
        setResume((prev) => ({ ...prev, projects: prev.projects.filter(proj => proj.id !== id) }));
    };

    const addProjectTech = (id: string, tech: string) => {
        setResume((prev) => ({
            ...prev,
            projects: prev.projects.map(proj =>
                proj.id === id ? { ...proj, techStack: [...proj.techStack, tech] } : proj
            )
        }));
    };

    const removeProjectTech = (id: string, tech: string) => {
        setResume((prev) => ({
            ...prev,
            projects: prev.projects.map(proj =>
                proj.id === id ? { ...proj, techStack: proj.techStack.filter(t => t !== tech) } : proj
            )
        }));
    };

    const loadSampleData = () => {
        setResume({
            personalInfo: {
                fullName: 'Alex Morgan',
                email: 'alex.morgan@example.com',
                phone: '+1 (555) 0123-4567',
                location: 'San Francisco, CA',
                title: 'Senior Frontend Engineer'
            },
            summary: 'Experienced frontend developer with a passion for building scalable web applications. Proficient in React, TypeScript, and modern CSS frameworks. Committed to writing clean, maintainable code and mentoring junior developers. I have a proven track record of delivering high-quality projects on time and within budget. This summary is slightly longer to meet the 40 word count requirement.',
            experience: [
                {
                    id: '1',
                    role: 'Senior Frontend Engineer',
                    company: 'TechCorp Inc.',
                    duration: '2021 - Present',
                    description: 'Led the migration of the core product to React 18. Improved performance by 40% using code splitting and lazy loading. Managed a team of 4 developers.'
                },
                {
                    id: '2',
                    role: 'Software Developer',
                    company: 'StartupX',
                    duration: '2019 - 2021',
                    description: 'Developed key features for the MVP. Integrated payment gateways (Stripe) and real-time notifications. Increased user retention by 25%.'
                }
            ],
            education: [
                {
                    id: '1',
                    degree: 'BS in Computer Science',
                    school: 'University of Technology',
                    year: '2019'
                }
            ],
            projects: [
                {
                    id: '1',
                    name: 'AI Resume Builder',
                    description: 'A React-based tool for generating premium resumes. Used by 10k+ users.',
                    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
                    liveUrl: 'https://ai-resume-builder.com',
                    githubUrl: 'https://github.com/alex/resume-builder'
                },
                {
                    id: '2',
                    name: 'E-commerce Dashboard',
                    description: 'Analytics dashboard helping store owners track sales. Processed $50k in monthly transactions.',
                    techStack: ['Next.js', 'PostgreSQL', 'Chart.js'],
                    liveUrl: 'https://demo.dashboard.com',
                    githubUrl: ''
                }
            ],
            skills: {
                technical: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
                soft: ['Team Leadership', 'Problem Solving'],
                tools: ['Git', 'Docker', 'AWS', 'CI/CD']
            },
            links: {
                github: 'https://github.com/alexmorgan',
                linkedin: 'https://linkedin.com/in/alexmorgan',
                portfolio: 'https://alexmorgan.dev'
            }
        });
    };

    return (
        <ResumeContext.Provider value={{
            resume,
            score,
            suggestions,
            template,
            setTemplate,
            color,
            setColor,
            updatePersonalInfo,
            updateSummary,
            updateLinks,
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
            loadSampleData
        }}>
            {children}
        </ResumeContext.Provider>
    );
}

export function useResume() {
    const context = useContext(ResumeContext);
    if (context === undefined) {
        throw new Error('useResume must be used within a ResumeProvider');
    }
    return context;
}
