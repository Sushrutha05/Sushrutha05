import React from 'react';
import { profileData } from '../../../data/profile';

export const AboutHero = () => {
    const { bio } = profileData;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-12 pb-10 md:pt-16 md:pb-12">
            <div className="max-w-4xl">
                <div className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] tracking-wider uppercase mb-3">
                    {bio.locationInfo}
                </div>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] font-normal text-[#111111] dark:text-[#E8E6DF] tracking-tight leading-[1.04] mb-4">
                    {bio.heading}
                </h1>
                <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#5E5E5A] dark:text-[#A09D94] font-light leading-snug">
                    {bio.subheading}
                </p>
            </div>
        </section>
    );
};

export default AboutHero;
