import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import ProjectDetailHeader from '../components/modules/project-detail/ProjectDetailHeader';
import ProjectDetailHeroImage from '../components/modules/project-detail/ProjectDetailHeroImage';
import ProjectDetailSpecs from '../components/modules/project-detail/ProjectDetailSpecs';
import ProjectDetailNarrative from '../components/modules/project-detail/ProjectDetailNarrative';
import ProjectDetailNav from '../components/modules/project-detail/ProjectDetailNav';
import { getProjectById, normalizeImagePath } from '../data/projects';

const ProjectDetailPage = () => {
    const { id } = useParams();
    const project = getProjectById(id);

    // Scroll to top on project switch
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return (
            <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF]">
                <SEO
                    title="Project Not Found — Sushrutha Nayak"
                    description="The requested engineering case file does not exist or has been relocated."
                    url={`/projects/${id}`}
                    noindex
                />
                <SiteHeader />
                <main className="flex-1 flex items-center justify-center px-6 py-24 text-center">
                    <div className="max-w-md space-y-4">
                        <div className="font-mono text-sm text-[#6B705C] dark:text-[#8F967D] font-bold">
                            404 / CASE FILE NOT FOUND
                        </div>
                        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111] dark:text-[#E8E6DF]">
                            No project found with ID "{id}"
                        </h1>
                        <p className="font-sans text-sm text-[#5E5E5A] dark:text-[#A09D94]">
                            The requested engineering case file does not exist or has been relocated.
                        </p>
                        <div className="pt-4">
                            <Link
                                to="/projects"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-wider hover:bg-[#6B705C] dark:hover:bg-[#8F967D] transition-colors"
                            >
                                <span>Return to Projects</span>
                            </Link>
                        </div>
                    </div>
                </main>
                <SiteFooter />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
            <SEO
                title={`${project.title} — Sushrutha Nayak`}
                description={project.description || project.oneLiner || `${project.title} case study by Sushrutha Nayak`}
                keywords={project.tags?.join(', ')}
                image={normalizeImagePath(project.image) || undefined}
                url={`/projects/${project.id}`}
                type="article"
            />

            <SiteHeader />

            <main className="w-full pt-16 bg-[#F5F4EF] dark:bg-[#131311] flex-1 transition-colors duration-250">
                <article className="flex flex-col w-full">
                    {/* 1. Header & Breadcrumbs */}
                    <ProjectDetailHeader project={project} />

                    {/* 2. Hero Visualizer / Image */}
                    {project.image && <ProjectDetailHeroImage project={project} />}

                    {/* 3. Benchmarks & Specifications */}
                    <ProjectDetailSpecs specs={project.specs} />

                    {/* 4. Deep-dive Narrative Sections */}
                    <ProjectDetailNarrative project={project} />

                    {/* 5. Next / Prev Project Navigation */}
                    <ProjectDetailNav currentId={project.id} />
                </article>
            </main>

            <SiteFooter />
        </div>
    );
};

export default ProjectDetailPage;
