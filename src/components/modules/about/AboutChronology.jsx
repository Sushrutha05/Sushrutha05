import React from 'react';
import { profileData } from '../../../data/profile';
import SectionHeader from '../../ui/SectionHeader';

export const AboutChronology = () => {
    const { chronology } = profileData;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-8 pb-10 md:pt-10 md:pb-14 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
            <SectionHeader
                title="CHRONOLOGY"
                subtitle="EDUCATION & EXPERIENCE"
            />

            <div className="divide-y divide-[#D0CFC8] dark:divide-[#2D2D29]">
                {chronology.map((entry) => (
                    <article key={entry.organization} className="py-5 md:py-6">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                            <div className="lg:col-span-3 font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] tracking-wider uppercase">
                                {entry.period}
                            </div>
                            <div className="lg:col-span-4">
                                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#111111] dark:text-[#E8E6DF] tracking-tight">
                                    {entry.organization}
                                </h3>
                                <p className="font-sans text-sm text-[#5E5E5A] dark:text-[#A09D94] mt-1">
                                    {entry.organizationFull}
                                </p>
                            </div>
                            <div className="lg:col-span-5 space-y-2">
                                <div className="font-sans font-semibold text-[#111111] dark:text-[#E8E6DF] text-base">
                                    {entry.role}
                                </div>
                                <p className="font-sans text-sm text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                    {entry.description}
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default AboutChronology;
