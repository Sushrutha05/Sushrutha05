import React from 'react';
import { profileData } from '../../../data/profile';

export const AboutCurrently = () => {
    const { currently } = profileData;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-8 pb-10 md:pt-10 md:pb-14 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-2.5 mb-5 gap-3 border-b-2 border-[#111111] dark:border-[#E8E6DF]">
                <div>
                    <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-[#111111] dark:text-[#E8E6DF] uppercase leading-none">
                        CURRENTLY
                    </h2>
                </div>
                <p className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] md:text-right max-w-md">
                    Current focus areas and topics occupying my notebook and evening projects.
                </p>
            </div>

            <div className="divide-y divide-[#D0CFC8] dark:divide-[#2D2D29] border-b border-[#D0CFC8] dark:border-[#2D2D29]">
                {currently.map((item) => (
                    <div
                        key={item.topic}
                        className="py-3 md:py-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline group hover:bg-[#ECEBE5]/30 dark:hover:bg-[#1C1C19]/60 px-2 transition-colors"
                    >
                        <div className="md:col-span-5">
                            <span className="font-serif text-2xl sm:text-3xl text-[#111111] dark:text-[#E8E6DF] tracking-tight group-hover:text-[#6B705C] dark:group-hover:text-[#8F967D] transition-colors">
                                {item.topic}
                            </span>
                        </div>
                        <div className="md:col-span-7">
                            <p className="font-sans text-xs sm:text-sm text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AboutCurrently;
