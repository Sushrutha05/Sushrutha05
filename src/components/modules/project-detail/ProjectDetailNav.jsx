import React from 'react';
import { Link } from 'react-router-dom';
import { getAllProjects } from '../../../data/projects';

export const ProjectDetailNav = ({ currentId }) => {
    const all = getAllProjects();
    const cleanId = currentId?.toLowerCase();
    const currentIndex = all.findIndex((p) => p.id.toLowerCase() === cleanId || (p.aliases && p.aliases.some(a => a.toLowerCase() === cleanId)));

    const prevProject = currentIndex > 0 ? all[currentIndex - 1] : null;
    const nextProject = currentIndex >= 0 && currentIndex < all.length - 1 ? all[currentIndex + 1] : null;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-12 md:py-16 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Previous Project */}
                {prevProject ? (
                    <Link
                        to={`/projects/${prevProject.id}`}
                        className="group p-6 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/30 dark:bg-[#1C1C19]/40 hover:bg-[#ECEBE5] dark:hover:bg-[#1C1C19] transition-all"
                    >
                        <div className="font-mono text-[11px] text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider mb-2 flex items-center gap-1">
                            <span>← PREVIOUS PROJECT</span>
                        </div>
                        <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#E8E6DF] group-hover:text-[#6B705C] dark:group-hover:text-[#8F967D] transition-colors">
                            {prevProject.title}
                        </h3>
                        <p className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] mt-1 line-clamp-1">
                            {prevProject.subtitle || prevProject.category}
                        </p>
                    </Link>
                ) : (
                    <div className="hidden md:block" />
                )}

                {/* Next Project */}
                {nextProject && (
                    <Link
                        to={`/projects/${nextProject.id}`}
                        className="group p-6 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/30 dark:bg-[#1C1C19]/40 hover:bg-[#ECEBE5] dark:hover:bg-[#1C1C19] transition-all text-left md:text-right"
                    >
                        <div className="font-mono text-[11px] text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider mb-2 flex items-center justify-start md:justify-end gap-1">
                            <span>NEXT PROJECT →</span>
                        </div>
                        <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#E8E6DF] group-hover:text-[#6B705C] dark:group-hover:text-[#8F967D] transition-colors">
                            {nextProject.title}
                        </h3>
                        <p className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] mt-1 line-clamp-1">
                            {nextProject.subtitle || nextProject.category}
                        </p>
                    </Link>
                )}
            </div>

            {/* Back to Projects Index */}
            <div className="mt-8 text-center">
                <Link
                    to="/projects"
                    className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] uppercase tracking-widest transition-colors"
                >
                    [ RETURN TO SELECTED ARCHIVE ]
                </Link>
            </div>
        </section>
    );
};

export default ProjectDetailNav;
