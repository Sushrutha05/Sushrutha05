import React from 'react';
import { siteConfig } from '../../../data/siteConfig';
import DocumentLinks from '../../ui/DocumentLinks';

export const HomeHero = () => {
    const { profile } = siteConfig;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-10 pb-8 md:pt-14 md:pb-10">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-12">
                {/* Dominant Left Headline + Lead Narrative */}
                <div className="flex-1 max-w-4xl">
                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] font-normal text-[#111111] dark:text-[#E8E6DF] tracking-tight leading-[1.04]">
                        Building software.<br />
                        Understanding systems.
                    </h1>
                    <p className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] font-normal leading-relaxed mt-4 max-w-2xl">
                        {profile.summary}
                    </p>
                </div>

                {/* Offset Right Identity Block + Direct Action */}
                <div className="w-full lg:w-72 xl:w-80 shrink-0 lg:pt-1 flex flex-col justify-between space-y-4">
                    <div className="w-36 sm:w-40 aspect-[4/5] border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5] dark:bg-[#1C1C19] overflow-hidden">
                        <img
                            alt={`${profile.name} portrait`}
                            className="w-full h-full object-cover object-center grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-700"
                            src={profile.portrait}
                            onError={(e) => { e.currentTarget.src = '/headshot_wide.png'; }}
                        />
                    </div>
                    <div className="space-y-1.5">
                        <div className="font-sans text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#E8E6DF]">
                            {profile.name}
                        </div>
                        <div className="font-sans text-xs sm:text-sm text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                            {profile.role} · {profile.institutionShort}
                        </div>
                        <div className="font-mono text-[11px] text-[#111111] dark:text-[#E8E6DF] font-medium tracking-wider pt-1.5 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
                            C/C++ · Linux · Systems · CUDA
                        </div>
                    </div>
                    <div className="pt-1 space-y-3">
                        <a
                            href="#selected-work"
                            className="group inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors uppercase"
                        >
                            <span>EXPLORE PROJECTS</span>
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                                arrow_forward
                            </span>
                        </a>
                        <DocumentLinks
                            variant="inline"
                            className="pt-2.5 border-t border-[#D0CFC8] dark:border-[#2D2D29]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeHero;
