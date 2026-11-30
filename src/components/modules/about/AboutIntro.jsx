import React from 'react';
import { profileData } from '../../../data/profile';
import DocumentLinks from '../../ui/DocumentLinks';

export const AboutIntro = () => {
    const { bio } = profileData;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-12 md:py-16 border-t border-[#D0CFC8] dark:border-[#2D2D29]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                {/* Left: Documentary Portrait Photo */}
                <div className="lg:col-span-6">
                    <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5] dark:bg-[#1C1C19] overflow-hidden group">
                        <img
                            alt="Sushrutha Nayak portrait"
                            className="w-full h-auto aspect-[16/10] sm:aspect-[16/9] object-cover object-center grayscale contrast-[1.05] group-hover:grayscale-0 transition-all duration-700"
                            src={bio.image}
                            onError={(e) => { e.currentTarget.src = '/headshot_wide.png'; }}
                        />
                    </div>
                    <div className="flex items-center justify-between pt-2.5 font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94]">
                        <span>{bio.imageCaption}</span>
                    </div>
                </div>

                {/* Right: Personal Introduction */}
                <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pt-1">
                    <div className="space-y-4 font-sans text-sm sm:text-base text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                        {bio.paragraphs.slice(0, 2).map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </div>
                    {bio.quote && (
                        <div className="border-l-2 border-[#111111] dark:border-[#E8E6DF] pl-5 py-1.5 my-1">
                            <p className="font-serif text-xl sm:text-2xl text-[#111111] dark:text-[#E8E6DF] italic font-normal leading-snug">
                                {bio.quote}
                            </p>
                        </div>
                    )}
                    {bio.paragraphs[2] && (
                        <p className="font-sans text-xs sm:text-sm text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                            {bio.paragraphs[2]}
                        </p>
                    )}
                    <DocumentLinks variant="buttons" className="pt-2" />
                </div>
            </div>
        </section>
    );
};

export default AboutIntro;
