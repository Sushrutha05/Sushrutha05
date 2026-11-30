import React from 'react';
import { Link } from 'react-router-dom';
import { normalizeImagePath } from '../../../data/projects';

/**
 * Editorial horizontal project card with specs grid, dynamic links, and alternating layout.
 */
export const ProjectFeaturedCard = ({ project, index = 0 }) => {
    // Alternating layout: even index = image left, odd index = image right
    const isImageRight = index % 2 !== 0;

    const mainImg = normalizeImagePath(project.image);
    const fallbackImg = normalizeImagePath(project.imageFallback);

    const imageElement = (
        <div className="lg:col-span-6">
            <Link to={`/projects/${project.id}`} className="block">
                <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5] dark:bg-[#1C1C19] overflow-hidden group">
                    <img
                        alt={project.imageCaption || project.title}
                        className="w-full h-auto aspect-[4/3] object-cover object-center grayscale contrast-[1.05] group-hover:grayscale-0 transition-all duration-700"
                        src={mainImg}
                        onError={(e) => {
                            if (fallbackImg && e.currentTarget.src !== fallbackImg) {
                                e.currentTarget.src = fallbackImg;
                            }
                        }}
                    />
                </div>
            </Link>
            {(project.imageCaption || project.imageBadge) && (
                <div className="flex items-center justify-between pt-3 font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94]">
                    <span className="text-[#111111] dark:text-[#E8E6DF] font-medium tracking-wide">
                        {project.imageCaption}
                    </span>
                    {project.imageBadge && <span>{project.imageBadge}</span>}
                </div>
            )}
        </div>
    );

    const narrativeElement = (
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
                <div className="font-mono text-sm text-[#6B705C] dark:text-[#8F967D] font-semibold tracking-wider">
                    {project.number} /
                </div>
                <Link to={`/projects/${project.id}`} className="block">
                    <h3 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] dark:text-[#E8E6DF] tracking-tight hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors">
                        {project.title}
                    </h3>
                </Link>
                <div className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] tracking-wider uppercase pt-1">
                    {project.tags.join(' · ')}
                </div>
            </div>

            <p className="font-sans text-base text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                {project.description}
            </p>

            {project.specs && project.specs.length > 0 && (
                <div className="border-t border-b border-[#D0CFC8] dark:border-[#2D2D29] py-4 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
                    {project.specs.map((spec) => (
                        <div key={spec.label}>
                            <span className="block text-[#5E5E5A] dark:text-[#A09D94] text-[10px] uppercase tracking-wider">
                                {spec.label}
                            </span>
                            <span className="text-[#111111] dark:text-[#E8E6DF] font-medium">
                                {spec.value}
                            </span>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex items-center gap-6">
                <Link
                    to={`/projects/${project.id}`}
                    className="group inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#111111] dark:text-[#E8E6DF] uppercase hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors"
                >
                    <span>Read Case Study</span>
                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                        arrow_forward
                    </span>
                </Link>

                {project.links?.github && (
                    <a
                        className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] transition-colors uppercase tracking-wider"
                        href={project.links.github}
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        GitHub ↗
                    </a>
                )}
            </div>
        </div>
    );

    return (
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {isImageRight ? (
                <>
                    <div className="lg:col-span-6 order-2 lg:order-1">
                        {narrativeElement}
                    </div>
                    <div className="lg:col-span-6 order-1 lg:order-2">
                        {imageElement}
                    </div>
                </>
            ) : (
                <>
                    {imageElement}
                    {narrativeElement}
                </>
            )}
        </article>
    );
};

export default ProjectFeaturedCard;
