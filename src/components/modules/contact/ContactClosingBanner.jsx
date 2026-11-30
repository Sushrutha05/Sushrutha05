import React from 'react';
import { siteConfig } from '../../../data/siteConfig';

export const ContactClosingBanner = () => {
    const { contact } = siteConfig;

    return (
        <section className="w-full bg-[#111111] dark:bg-[#1C1C19] text-[#F5F4EF] dark:text-[#E8E6DF] py-12 md:py-16 border-t dark:border-[#2D2D29]">
            <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8 space-y-3">
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F5F4EF] dark:text-[#E8E6DF] tracking-tight leading-tight">
                            Have a problem worth solving?
                        </h2>
                        <div className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider pt-1">
                            AVAILABLE FOR INTERNSHIPS &amp; FULL-TIME ROLES · 2026 / 2027
                        </div>
                    </div>
                    <div className="lg:col-span-4 lg:flex lg:justify-end">
                        <a
                            className="group inline-flex items-center gap-3 bg-[#F5F4EF] dark:bg-[#E8E6DF] text-[#111111] dark:text-[#131311] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#ECEBE5] dark:hover:bg-[#8F967D] transition-all"
                            href={`mailto:${contact.email}`}
                        >
                            <span>WRITE AN EMAIL</span>
                            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                                arrow_forward
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactClosingBanner;
