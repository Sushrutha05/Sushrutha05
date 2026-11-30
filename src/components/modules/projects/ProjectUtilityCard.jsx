import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Clean card for secondary systems, utilities, and developer tools.
 */
export const ProjectUtilityCard = ({ project }) => {
    return (
        <article className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#6B705C] dark:text-[#8F967D] font-semibold tracking-wider">
                        {project.number} / {project.domain}
                    </span>
                    <span className="text-[#5E5E5A] dark:text-[#A09D94]">{project.year}</span>
                </div>
                <Link to={project.link || `/projects/${project.id}`} className="block group">
                    <h3 className="font-sans text-2xl lg:text-3xl font-bold text-[#111111] dark:text-[#E8E6DF] tracking-tight group-hover:text-[#6B705C] dark:group-hover:text-[#8F967D] transition-colors">
                        {project.title}
                    </h3>
                </Link>
                <p className="font-sans text-sm sm:text-base text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed pt-0.5">
                    {project.description}
                </p>
            </div>
            <div className="pt-4 pb-1 flex items-center justify-between font-mono text-xs border-t border-[#D0CFC8]/70 dark:border-[#2D2D29]">
                <span className="text-[#5E5E5A] dark:text-[#A09D94] tracking-wide">{project.stack}</span>
                <div className="flex items-center gap-4">
                    {project.isExternal ? (
                        <a
                            className="font-semibold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors uppercase tracking-wider"
                            href={project.link}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            {project.linkText || 'GITHUB →'}
                        </a>
                    ) : (
                        <Link
                            to={project.link || `/projects/${project.id}`}
                            className="font-semibold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors uppercase tracking-wider"
                        >
                            {project.linkText || 'CASE STUDY →'}
                        </Link>
                    )}
                </div>
            </div>
        </article>
    );
};

export default ProjectUtilityCard;
