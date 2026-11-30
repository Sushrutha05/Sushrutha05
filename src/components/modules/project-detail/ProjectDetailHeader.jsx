import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Construction } from 'lucide-react';

export const ProjectDetailHeader = ({ project }) => {
    const isWip = project.status === 'in-development';

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-10 pb-6 md:pt-14 md:pb-8">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 mb-8 font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider">
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-1 hover:text-[#111111] dark:hover:text-[#E8E6DF] transition-colors"
                >
                    <ChevronLeft size={14} />
                    <span>Projects</span>
                </Link>
                <span>/</span>
                <span className="text-[#111111] dark:text-[#E8E6DF] font-medium">
                    {project.title}
                </span>
            </div>

            {/* WIP Banner if in development */}
            {isWip && (
                <div className="mb-6 p-4 border border-[#F59E0B]/30 bg-[#F59E0B]/10 flex items-center gap-3">
                    <Construction size={18} className="text-[#F59E0B] shrink-0" />
                    <p className="font-mono text-xs text-[#F59E0B] leading-relaxed">
                        <strong className="uppercase">In Development:</strong> This case study documents active engineering in progress. The core mechanic is built; the deployment is underway.
                    </p>
                </div>
            )}

            {/* Metadata Pills */}
            <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
                {project.number && (
                    <span className="text-[#6B705C] dark:text-[#8F967D] font-bold">
                        {project.number} /
                    </span>
                )}
                {project.category && (
                    <span className="uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94]">
                        {project.category}
                    </span>
                )}
                {project.year && (
                    <>
                        <span className="text-[#D0CFC8] dark:text-[#2D2D29]">·</span>
                        <span className="text-[#5E5E5A] dark:text-[#A09D94]">{project.year}</span>
                    </>
                )}
                {project.statusLabel && (
                    <>
                        <span className="text-[#D0CFC8] dark:text-[#2D2D29]">·</span>
                        <span className="px-2 py-0.5 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/60 dark:bg-[#1C1C19] text-[10px] uppercase tracking-wider text-[#111111] dark:text-[#E8E6DF]">
                            {project.statusLabel}
                        </span>
                    </>
                )}
            </div>

            {/* Main Title & Subtitle */}
            <div className="max-w-5xl">
                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-normal text-[#111111] dark:text-[#E8E6DF] tracking-tight leading-[1.04] mb-4">
                    {project.title}
                </h1>
                <p className="font-sans text-lg sm:text-xl lg:text-2xl text-[#5E5E5A] dark:text-[#A09D94] font-light leading-relaxed max-w-3xl">
                    {project.subtitle || project.oneLiner || project.description}
                </p>
            </div>

            {/* Tags & Action Links Bar */}
            <div className="mt-8 pt-6 border-t border-[#D0CFC8] dark:border-[#2D2D29] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-2">
                    {(project.tags || (project.stack ? project.stack.split('·') : [])).map((tag) => (
                        <span
                            key={tag}
                            className="font-mono text-xs px-2.5 py-1 bg-[#ECEBE5] dark:bg-[#1C1C19] border border-[#D0CFC8] dark:border-[#2D2D29] text-[#111111] dark:text-[#E8E6DF]"
                        >
                            {tag.trim()}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    {project.links?.download && (
                        <a
                            href={project.links.download}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-6 py-2.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#6B705C] dark:hover:bg-[#8F967D] transition-colors"
                        >
                            <span>Download App</span>
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">
                                download
                            </span>
                        </a>
                    )}
                    {project.links?.demo && !project.links.demo.startsWith('[PLACEHOLDER') && (
                        <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-6 py-2.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#6B705C] dark:hover:bg-[#8F967D] transition-colors"
                        >
                            <span>Live Demo</span>
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">
                                open_in_new
                            </span>
                        </a>
                    )}
                    {project.links?.github && !project.links.github.startsWith('[PLACEHOLDER') && (
                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] transition-colors"
                        >
                            <span>GitHub</span>
                            <span className="material-symbols-outlined text-sm">arrow_outward</span>
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProjectDetailHeader;
