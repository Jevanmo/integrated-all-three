import { useResume } from '../../context/ResumeContext';
import type { ResumeState } from '../../context/ResumeContext';
import { cn } from '../../lib/utils';
import { ExternalLink, Github, Mail, Phone, MapPin } from 'lucide-react';

export function ResumeView({ className }: { className?: string }) {
    const { resume, template, color } = useResume();
    const { personalInfo, summary, experience, education, projects, skills, links } = resume;

    // Combine all skills for display
    const allSkills = [...skills.technical, ...skills.soft, ...skills.tools];
    const hasSkills = allSkills.length > 0;

    // Modern Template - Two Column Layout
    if (template === 'modern') {
        return (
            <div
                className={cn("bg-white text-black max-w-[210mm] mx-auto min-h-[297mm] shadow-sm flex font-sans", className)}
                style={{ '--theme-color': color } as React.CSSProperties}
            >
                {/* Left Sidebar - 30% */}
                <div className="w-[30%] p-8 text-white" style={{ backgroundColor: color }}>
                    {/* Contact Info */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold mb-1">{personalInfo.fullName || 'Your Name'}</h1>
                        <p className="text-sm opacity-90 mb-4">{personalInfo.title || 'Professional Title'}</p>

                        <div className="space-y-2 text-xs">
                            {personalInfo.email && (
                                <div className="flex items-center gap-2">
                                    <Mail className="w-3 h-3" />
                                    <span className="break-all">{personalInfo.email}</span>
                                </div>
                            )}
                            {personalInfo.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone className="w-3 h-3" />
                                    <span>{personalInfo.phone}</span>
                                </div>
                            )}
                            {personalInfo.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-3 h-3" />
                                    <span>{personalInfo.location}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Skills */}
                    {hasSkills && (
                        <div className="mb-8">
                            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-2 border-b border-white/30">Skills</h2>

                            {skills.technical.length > 0 && (
                                <div className="mb-4">
                                    <h3 className="text-xs font-semibold mb-2 opacity-90">Technical</h3>
                                    <div className="flex flex-wrap gap-1">
                                        {skills.technical.map((skill) => (
                                            <span key={skill} className="text-xs bg-white/20 px-2 py-0.5 rounded">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {skills.soft.length > 0 && (
                                <div className="mb-4">
                                    <h3 className="text-xs font-semibold mb-2 opacity-90">Soft Skills</h3>
                                    <div className="flex flex-wrap gap-1">
                                        {skills.soft.map((skill) => (
                                            <span key={skill} className="text-xs bg-white/20 px-2 py-0.5 rounded">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {skills.tools.length > 0 && (
                                <div>
                                    <h3 className="text-xs font-semibold mb-2 opacity-90">Tools</h3>
                                    <div className="flex flex-wrap gap-1">
                                        {skills.tools.map((skill) => (
                                            <span key={skill} className="text-xs bg-white/20 px-2 py-0.5 rounded">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Links */}
                    {(links.github || links.linkedin || links.portfolio) && (
                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-2 border-b border-white/30">Links</h2>
                            <div className="space-y-2 text-xs">
                                {links.linkedin && <div className="break-all">LinkedIn</div>}
                                {links.github && <div className="break-all">GitHub</div>}
                                {links.portfolio && <div className="break-all">Portfolio</div>}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Main Content - 70% */}
                <div className="w-[70%] p-12">
                    {/* Summary */}
                    {summary && (
                        <section className="mb-8">
                            <h2 className="text-base font-bold uppercase tracking-wider mb-3 pb-2" style={{ borderBottomColor: color, borderBottomWidth: '2px' }}>
                                Professional Summary
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-800">{summary}</p>
                        </section>
                    )}

                    {/* Experience */}
                    {experience.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-base font-bold uppercase tracking-wider mb-3 pb-2" style={{ borderBottomColor: color, borderBottomWidth: '2px' }}>
                                Experience
                            </h2>
                            <div className="space-y-5">
                                {experience.map((exp: ResumeState['experience'][0]) => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-base">{exp.role}</h3>
                                            <span className="text-sm text-gray-600 font-medium">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm font-medium text-gray-700 mb-2">{exp.company}</div>
                                        <p className="text-sm text-gray-800 whitespace-pre-line leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {projects.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-base font-bold uppercase tracking-wider mb-3 pb-2" style={{ borderBottomColor: color, borderBottomWidth: '2px' }}>
                                Projects
                            </h2>
                            <div className="space-y-5">
                                {projects.map((proj: ResumeState['projects'][0]) => (
                                    <div key={proj.id}>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-base">{proj.name}</h3>
                                            <div className="flex gap-2 items-center">
                                                {proj.liveUrl && (
                                                    <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={{ color }}>
                                                        <ExternalLink className="w-4 h-4" />
                                                    </a>
                                                )}
                                                {proj.githubUrl && (
                                                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-gray-700">
                                                        <Github className="w-4 h-4" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-800 leading-relaxed mb-2">{proj.description}</p>
                                        {proj.techStack.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mt-2">
                                                {proj.techStack.map((tech) => (
                                                    <span key={tech} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium border border-gray-200">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education */}
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-base font-bold uppercase tracking-wider mb-3 pb-2" style={{ borderBottomColor: color, borderBottomWidth: '2px' }}>
                                Education
                            </h2>
                            <div className="space-y-3">
                                {education.map((edu: ResumeState['education'][0]) => (
                                    <div key={edu.id} className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-sm">{edu.school}</h3>
                                            <p className="text-sm text-gray-700">{edu.degree}</p>
                                        </div>
                                        <span className="text-sm text-gray-600 font-medium">{edu.year}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        );
    }

    // Classic & Minimal Templates (Single Column)
    const containerClasses = cn(
        "bg-white text-black p-12 max-w-[210mm] mx-auto min-h-[297mm] shadow-sm",
        template === 'minimal' && "font-sans p-16",
        template === 'classic' && "font-serif",
        className
    );

    const headerClasses = cn(
        "mb-6",
        template === 'classic' && "pb-6 text-center",
        template === 'minimal' && "flex justify-between items-start border-b pb-4"
    );

    const sectionTitleClasses = cn(
        "text-sm font-bold uppercase tracking-wider mb-4",
        template === 'classic' && "pb-1",
        template === 'minimal' && "text-gray-500 font-normal tracking-widest text-xs mb-6"
    );

    return (
        <div className={containerClasses} style={{ '--theme-color': color } as React.CSSProperties}>
            {/* Header */}
            <header className={headerClasses}>
                <div>
                    <h1 className={cn("text-4xl font-bold uppercase tracking-tight mb-2", template === 'minimal' && "text-3xl normal-case")}>
                        {personalInfo.fullName || 'Your Name'}
                    </h1>
                    {template === 'classic' && (
                        <div className="h-0.5 w-32 mx-auto mb-2" style={{ backgroundColor: color }}></div>
                    )}
                    <p className="text-lg font-medium text-gray-700">{personalInfo.title || 'Professional Title'}</p>
                </div>

                <div className={cn("flex flex-wrap gap-4 mt-4 text-sm text-gray-600", template === 'minimal' && "flex-col items-end mt-0 gap-1")}>
                    {personalInfo.email && <span className="flex items-center gap-1">{template !== 'minimal' && "✉"} {personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-1">{template !== 'minimal' && "📞"} {personalInfo.phone}</span>}
                    {personalInfo.location && <span className="flex items-center gap-1">{template !== 'minimal' && "📍"} {personalInfo.location}</span>}
                    {template !== 'minimal' && (
                        <>
                            {links.linkedin && <span>🔗 {links.linkedin}</span>}
                            {links.github && <span>💻 {links.github}</span>}
                            {links.portfolio && <span>🌐 {links.portfolio}</span>}
                        </>
                    )}
                </div>
                {template === 'minimal' && (
                    <div className="flex gap-4 text-xs text-gray-400 mt-2 justify-end w-full">
                        {links.linkedin && <span>LinkedIn</span>}
                        {links.github && <span>GitHub</span>}
                        {links.portfolio && <span>Portfolio</span>}
                    </div>
                )}
            </header>

            {/* Summary */}
            {summary && (
                <section className="mb-8">
                    <h2 className={sectionTitleClasses} style={template === 'classic' ? { borderBottomColor: color, borderBottomWidth: '1px' } : {}}>
                        Professional Summary
                    </h2>
                    <p className="text-sm leading-relaxed text-gray-800">{summary}</p>
                </section>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <section className="mb-8">
                    <h2 className={sectionTitleClasses} style={template === 'classic' ? { borderBottomColor: color, borderBottomWidth: '1px' } : {}}>
                        Experience
                    </h2>
                    <div className="space-y-6">
                        {experience.map((exp: ResumeState['experience'][0]) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-base">{exp.role}</h3>
                                    <span className="text-sm text-gray-600 font-medium">{exp.duration}</span>
                                </div>
                                <div className="text-sm font-medium text-gray-700 mb-2">{exp.company}</div>
                                <p className="text-sm text-gray-800 whitespace-pre-line leading-relaxed">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section className="mb-8">
                    <h2 className={sectionTitleClasses} style={template === 'classic' ? { borderBottomColor: color, borderBottomWidth: '1px' } : {}}>
                        Projects
                    </h2>
                    <div className="space-y-5">
                        {projects.map((proj: ResumeState['projects'][0]) => (
                            <div key={proj.id} className="border-l-2 border-gray-200 pl-4">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-base">{proj.name}</h3>
                                    <div className="flex gap-2 items-center">
                                        {proj.liveUrl && (
                                            <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={{ color }}>
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        )}
                                        {proj.githubUrl && (
                                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-gray-700">
                                                <Github className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-800 leading-relaxed mb-2">{proj.description}</p>
                                {proj.techStack.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 mt-2">
                                        {proj.techStack.map((tech) => (
                                            <span key={tech} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium border border-gray-200">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education.length > 0 && (
                <section className="mb-8">
                    <h2 className={sectionTitleClasses} style={template === 'classic' ? { borderBottomColor: color, borderBottomWidth: '1px' } : {}}>
                        Education
                    </h2>
                    <div className="space-y-3">
                        {education.map((edu: ResumeState['education'][0]) => (
                            <div key={edu.id} className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-sm">{edu.school}</h3>
                                    <p className="text-sm text-gray-700">{edu.degree}</p>
                                </div>
                                <span className="text-sm text-gray-600 font-medium">{edu.year}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {hasSkills && (
                <section className="mb-8">
                    <h2 className={sectionTitleClasses} style={template === 'classic' ? { borderBottomColor: color, borderBottomWidth: '1px' } : {}}>
                        Skills
                    </h2>
                    <div className="space-y-3">
                        {skills.technical.length > 0 && (
                            <div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1.5">Technical Skills</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {skills.technical.map((skill) => (
                                        <span key={skill} className="px-2 py-1 bg-blue-50 text-blue-800 rounded-full text-xs font-medium border border-blue-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {skills.soft.length > 0 && (
                            <div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1.5">Soft Skills</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {skills.soft.map((skill) => (
                                        <span key={skill} className="px-2 py-1 bg-green-50 text-green-800 rounded-full text-xs font-medium border border-green-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {skills.tools.length > 0 && (
                            <div>
                                <h3 className="text-xs font-semibold text-gray-600 mb-1.5">Tools & Technologies</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {skills.tools.map((skill) => (
                                        <span key={skill} className="px-2 py-1 bg-purple-50 text-purple-800 rounded-full text-xs font-medium border border-purple-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
}
