import React from 'react';
import { Link } from 'react-router-dom';

export const HomeCta = () => {
    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-12 md:py-16">
            <div className="max-w-3xl">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111111] dark:text-[#E8E6DF] leading-tight mb-4">
                    Have something worth building?
                </h2>
                <div>
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#6B705C] dark:hover:bg-[#8F967D] dark:hover:text-[#131311] transition-colors group"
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

export default HomeCta;
