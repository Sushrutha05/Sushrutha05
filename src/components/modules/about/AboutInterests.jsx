import React from 'react';
import { profileData } from '../../../data/profile';

export const AboutInterests = () => {
    const { outsideInterests } = profileData;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-8 pb-10 md:pt-10 md:pb-14 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                    <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#E8E6DF] uppercase">
                        OUTSIDE SOFTWARE
                    </h2>
                    <p className="font-sans text-sm sm:text-base text-[#5E5E5A] dark:text-[#A09D94] mt-2 leading-relaxed">
                        When I step away from code and terminals, my time goes into a few quiet, tactile interests that reset my focus.
                    </p>
                </div>
                <div className="lg:col-span-8 divide-y divide-[#D0CFC8] dark:divide-[#2D2D29] border-t lg:border-t-0 border-b border-[#D0CFC8] dark:border-[#2D2D29]">
                    {outsideInterests.map((interest) => (
                        <div key={interest.title} className="py-3.5 space-y-1">
                            <h3 className="font-serif text-xl sm:text-2xl text-[#111111] dark:text-[#E8E6DF]">
                                {interest.title}
                            </h3>
                            <p className="font-sans text-xs sm:text-sm text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                                {interest.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutInterests;
