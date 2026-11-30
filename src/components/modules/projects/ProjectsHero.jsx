import React from 'react';

export const ProjectsHero = () => {
    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-12 pb-10 md:pt-16 md:pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-8">
                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal text-[#111111] dark:text-[#E8E6DF] tracking-tight leading-[1.04]">
                        Systems, Engines &amp; Compute
                    </h1>
                    <p className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] mt-4 leading-relaxed max-w-2xl">
                        Software, infrastructure, experiments, and systems work.
                    </p>
                </div>
                <div className="lg:col-span-4 lg:pt-2 flex flex-col justify-end">
                    <div className="p-4 border-l border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/40 dark:bg-[#1C1C19]/60 space-y-2">
                        <div className="font-mono text-xs text-[#111111] dark:text-[#E8E6DF] font-semibold tracking-wider uppercase">
                            Selected Systems &amp; Software
                        </div>
                        <p className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                            Sushrutha Nayak · Technical archive
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsHero;
