import React from 'react';

export const ContactHero = () => {
    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 pt-12 pb-10 md:pt-16 md:pb-12 border-b border-[#D0CFC8] dark:border-[#2D2D29]">
            <div className="max-w-4xl">
                <div className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] tracking-wider uppercase mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6B705C] dark:bg-[#8F967D] rounded-full"></span>
                    <span>CONTACT &amp; AVAILABILITY</span>
                </div>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#111111] dark:text-[#E8E6DF] tracking-tight leading-[1.05]">
                    Have something worth building?
                </h1>
                <p className="font-sans text-lg sm:text-xl text-[#5E5E5A] dark:text-[#A09D94] max-w-3xl font-normal leading-relaxed mt-4">
                    I'm interested in software engineering, systems, infrastructure, C/C++, and interesting technical problems.
                </p>
            </div>
        </section>
    );
};

export default ContactHero;
