import React from 'react';
import { Link } from 'react-router-dom';

export const AboutCta = () => {
    return (
        <section className="w-full bg-[#111111] dark:bg-[#1C1C19] text-[#F5F4EF] dark:text-[#E8E6DF] py-12 md:py-16 border-t dark:border-[#2D2D29]">
            <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16">
                <div className="max-w-4xl space-y-6">
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-[#F5F4EF] dark:text-[#E8E6DF] leading-[1.08]">
                        There’s more to understand.
                    </h2>
                    <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[#858383] dark:text-[#A09D94] font-light leading-relaxed">
                        Every layer stripped away reveals another set of mechanics worth investigating.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center gap-5">
                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-[#F5F4EF] dark:bg-[#E8E6DF] text-[#111111] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#ECEBE5] dark:hover:bg-[#8F967D] transition-colors group"
                        >
                            <span>EXPLORE PROJECTS</span>
                            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                                arrow_forward
                            </span>
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-3 px-8 py-4 border border-[#5E5E5A] dark:border-[#2D2D29] text-[#F5F4EF] dark:text-[#E8E6DF] font-sans text-xs font-bold uppercase tracking-widest hover:border-[#F5F4EF] dark:hover:border-[#E8E6DF] hover:bg-[#1C1B1B] dark:hover:bg-[#22221F] transition-colors group"
                        >
                            <span>GET IN TOUCH</span>
                            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                                arrow_forward
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutCta;
