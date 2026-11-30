import React from 'react';
import LiveSwaraDemo from './LiveSwaraDemo';
import ProjectCodeSnippet from './ProjectCodeSnippet';

export const ProjectDetailNarrative = ({ project }) => {
    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-10 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                {/* Left Narrative Column */}
                <div className="lg:col-span-8 space-y-12">

                    {/* Section 01: The Problem */}
                    {project.problem && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-[#6B705C] dark:text-[#8F967D] font-bold">01 /</span>
                                <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-[#111111] dark:text-[#E8E6DF]">
                                    THE PROBLEM &amp; MOTIVATION
                                </h2>
                            </div>
                            <p className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                {project.problem}
                            </p>
                        </div>
                    )}

                    {/* Section 02: Idea & Approach */}
                    {project.idea && (
                        <div className="space-y-4 border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-10">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-[#6B705C] dark:text-[#8F967D] font-bold">02 /</span>
                                <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-[#111111] dark:text-[#E8E6DF]">
                                    ARCHITECTURAL APPROACH
                                </h2>
                            </div>
                            <p className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                {project.idea}
                            </p>
                        </div>
                    )}

                    {/* Interactive Widget if NaadSwar */}
                    {project.id === 'naadswar' && <LiveSwaraDemo />}

                    {/* Section 03: Engineering Implementation */}
                    {(project.engineering || project.codeSnippet) && (
                        <div className="space-y-4 border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-10">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-[#6B705C] dark:text-[#8F967D] font-bold">03 /</span>
                                <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-[#111111] dark:text-[#E8E6DF]">
                                    ENGINEERING &amp; INTERNALS
                                </h2>
                            </div>
                            {project.engineering && (
                                <div className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed space-y-4">
                                    {project.engineering.split('\n\n').map((paragraph, idx) => (
                                        <p key={idx}>{paragraph}</p>
                                    ))}
                                </div>
                            )}
                            {project.codeSnippet && (
                                <ProjectCodeSnippet key={project.id} code={project.codeSnippet} />
                            )}
                        </div>
                    )}

                    {/* Section 04: Result & Measurements */}
                    {project.result && !project.result.startsWith('[PLACEHOLDER') && (
                        <div className="space-y-4 border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-10">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-[#6B705C] dark:text-[#8F967D] font-bold">04 /</span>
                                <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-[#111111] dark:text-[#E8E6DF]">
                                    OUTCOMES &amp; MEASUREMENT
                                </h2>
                            </div>
                            <p className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                {project.result}
                            </p>
                        </div>
                    )}


                </div>

                {/* Right Column: Key Features & Metadata Sticky Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Key Features */}
                    {project.features && project.features.length > 0 && (
                        <div className="p-6 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/30 dark:bg-[#1C1C19]/50 space-y-4">
                            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-[#E8E6DF]">
                                KEY CAPABILITIES
                            </div>
                            <ul className="space-y-3 font-sans text-sm text-[#5E5E5A] dark:text-[#A09D94]">
                                {project.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <span className="text-[#6B705C] dark:text-[#8F967D] font-mono text-xs pt-0.5">▪</span>
                                        <span className="leading-snug">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Repository / Links Card */}
                    <div className="p-6 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#1C1C19] space-y-3 font-mono text-xs">
                        <div className="font-bold text-[#111111] dark:text-[#E8E6DF] uppercase tracking-wider">
                            PROJECT FILE &amp; ARTIFACTS
                        </div>
                        <div className="divide-y divide-[#D0CFC8] dark:divide-[#2D2D29] pt-2">
                            {project.links?.github && !project.links.github.startsWith('[PLACEHOLDER') && (
                                <div className="py-2.5 flex items-center justify-between">
                                    <span className="text-[#5E5E5A] dark:text-[#A09D94]">Repository</span>
                                    <a
                                        href={project.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-bold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors uppercase"
                                    >
                                        GitHub ↗
                                    </a>
                                </div>
                            )}
                            {project.links?.download && (
                                <div className="py-2.5 flex items-center justify-between">
                                    <span className="text-[#5E5E5A] dark:text-[#A09D94]">Binary / APK</span>
                                    <a
                                        href={project.links.download}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-bold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors uppercase"
                                    >
                                        Download ↗
                                    </a>
                                </div>
                            )}
                            <div className="py-2.5 flex items-center justify-between">
                                <span className="text-[#5E5E5A] dark:text-[#A09D94]">Maintained by</span>
                                <span className="font-bold text-[#111111] dark:text-[#E8E6DF]">Sushrutha Nayak</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ProjectDetailNarrative;
