import React from 'react';

export const ProjectDetailSpecs = ({ specs = [] }) => {
    if (!specs || specs.length === 0) return null;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-6">
            <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/40 dark:bg-[#1C1C19]/60 p-6 md:p-8">
                <div className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-widest mb-6">
                    ENGINEERING BENCHMARKS &amp; SPECIFICATIONS
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
                    {specs.map((spec) => (
                        <div key={spec.label} className="space-y-1">
                            <span className="block text-[#5E5E5A] dark:text-[#A09D94] text-[11px] uppercase tracking-wider">
                                {spec.label}
                            </span>
                            <span className="text-[#111111] dark:text-[#E8E6DF] text-sm md:text-base font-bold">
                                {spec.value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectDetailSpecs;
