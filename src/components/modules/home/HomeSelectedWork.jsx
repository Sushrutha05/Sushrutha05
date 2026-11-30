import React from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../../../data/projects';
import SectionHeader from '../../ui/SectionHeader';

export const HomeSelectedWork = () => {
    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-8 pb-10 md:pt-10 md:pb-14" id="selected-work">
            <SectionHeader title="SELECTED WORK" />

            <div className="divide-y divide-[#D0CFC8] dark:divide-[#2D2D29]">
                {featuredProjects.map((project) => (
                    <article key={project.id} className="py-7 md:py-9 group">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                            <div className="lg:col-span-1 font-mono text-sm text-[#5E5E5A] dark:text-[#A09D94]">
                                {project.number}/
                            </div>
                            <div className="lg:col-span-4">
                                <Link to={`/projects/${project.id}`} className="block">
                                    <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#E8E6DF] group-hover:text-[#6B705C] dark:group-hover:text-[#8F967D] transition-colors">
                                        {project.title}
                                    </h3>
                                </Link>
                                <div className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] tracking-wider uppercase mt-1.5">
                                    {project.shortTags}
                                </div>
                            </div>
                            <div className="lg:col-span-5">
                                <p className="font-sans text-sm sm:text-base text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                    {project.homeDescription || project.description}
                                </p>
                            </div>
                            <div className="lg:col-span-2 flex lg:flex-col lg:items-end justify-between items-center gap-2 font-mono text-xs">
                                <span className="text-[#5E5E5A] dark:text-[#A09D94]">{project.year}</span>
                                <Link
                                    to={`/projects/${project.id}`}
                                    className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase tracking-wider text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors pt-1"
                                >
                                    <span>View Case File</span>
                                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                                        arrow_forward
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default HomeSelectedWork;
