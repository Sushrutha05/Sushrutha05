import React from 'react';

export const HomeTransitionStatement = () => {
    const focusPillars = ['C / C++', 'Linux', 'Systems', 'CUDA', 'Infrastructure'];

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-8 md:py-10">
            <div className="max-w-4xl">
                <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#111111] dark:text-[#E8E6DF] leading-tight mb-3">
                    I like understanding what happens underneath.
                </p>
                <div className="font-mono text-xs sm:text-sm text-[#5E5E5A] dark:text-[#A09D94] tracking-wider uppercase flex flex-wrap items-center gap-x-4 gap-y-2">
                    {focusPillars.map((pillar, idx) => (
                        <React.Fragment key={pillar}>
                            {idx > 0 && <span className="text-[#D0CFC8] dark:text-[#2D2D29]">·</span>}
                            <span className="text-[#111111] dark:text-[#E8E6DF] font-medium">{pillar}</span>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomeTransitionStatement;
