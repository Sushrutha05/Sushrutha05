import React from 'react';
import { Link } from 'react-router-dom';

export const ProjectsCta = () => {
    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-10 md:py-14 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
            <div className="max-w-3xl space-y-3">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111111] dark:text-[#E8E6DF] leading-tight">
                    Interested in low-level systems or collaborating?
                </h2>
                <p className="font-sans text-sm md:text-base text-[#5E5E5A] dark:text-[#A09D94]">
                    Available for systems engineering, C/C++ backend infrastructure, and computational tooling roles.
                </p>
                <div className="pt-2">
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#6B705C] dark:hover:bg-[#8F967D] transition-colors group"
                    >
                        <span>GET IN TOUCH</span>
                        <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                            arrow_forward
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectsCta;
