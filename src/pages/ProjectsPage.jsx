import React from 'react';
import SEO from '../components/seo/SEO';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectsHero from '../components/modules/projects/ProjectsHero';
import ProjectFeaturedCard from '../components/modules/projects/ProjectFeaturedCard';
import ProjectUtilityCard from '../components/modules/projects/ProjectUtilityCard';
import ProjectsCta from '../components/modules/projects/ProjectsCta';
import { featuredProjects, utilityProjects } from '../data/projects';

const ProjectsPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
            <SEO
                title="Systems, Engines & Compute — Sushrutha Nayak"
                description="Selected systems, infrastructure, low-level software, and computational experiments by Sushrutha Nayak."
                keywords="HomeCloud, ML-C-Library, NaadSwar, FingerSense, C99, C++20, Linux, systems projects"
                url="/projects"
            />

            <SiteHeader />

            <main className="w-full pt-16 bg-[#F5F4EF] dark:bg-[#131311] flex-1 transition-colors duration-250">
                <div className="flex flex-col w-full">
                    {/* 1. OPENING SECTION */}
                    <ProjectsHero />

                    {/* 2. SELECTED ARCHIVE */}
                    <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-6 pb-10 md:pt-8 md:pb-12" id="selected-archive">
                        <SectionHeader
                            title="Selected Projects"
                            subtitle="Major Works · 2024–2026"
                        />

                        <div className="space-y-16 md:space-y-24 lg:space-y-28">
                            {featuredProjects.map((project, index) => (
                                <ProjectFeaturedCard
                                    key={project.id}
                                    project={project}
                                    index={index}
                                    priority={index < 2}
                                />
                            ))}
                        </div>
                    </section>

                    {/* 3. SECONDARY SYSTEMS & UTILITIES */}
                    <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-12 pb-16 md:pt-16 md:pb-24">
                        <SectionHeader
                            title="Other Projects"
                            subtitle="Utilities & Tools"
                            borderClassName="border-b border-[#D0CFC8] dark:border-[#2D2D29]"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-14 md:gap-y-16 lg:gap-y-20 pt-8 md:pt-10">
                            {utilityProjects.map((project) => (
                                <ProjectUtilityCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                        </div>
                    </section>

                    {/* 4. CLOSING / INVITATION */}
                    <ProjectsCta />
                </div>
            </main>

            <SiteFooter />
        </div>
    );
};

export default ProjectsPage;
