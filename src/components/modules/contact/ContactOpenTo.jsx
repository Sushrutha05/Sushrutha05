import React from 'react';
import { siteConfig } from '../../../data/siteConfig';

export const ContactOpenTo = () => {
    const { openToRoles } = siteConfig;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-12 md:py-16">
            <div className="mb-6 pb-3 border-b border-[#D0CFC8] dark:border-[#2D2D29]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#5E5E5A] dark:text-[#A09D94]">
                    OPEN TO
                </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-[#D0CFC8] dark:divide-[#2D2D29]">
                {openToRoles.map((role, idx) => (
                    <div
                        key={role.title}
                        className={`pt-4 lg:pt-0 space-y-2 ${
                            idx === 0
                                ? 'lg:pr-5'
                                : idx === openToRoles.length - 1
                                ? 'lg:pl-5'
                                : 'lg:px-5'
                        }`}
                    >
                        <span className="font-mono text-xs text-[#6B705C] dark:text-[#8F967D] font-semibold">
                            {role.number} / {role.category}
                        </span>
                        <h3 className="font-sans text-lg font-bold text-[#111111] dark:text-[#E8E6DF] tracking-tight">
                            {role.title}
                        </h3>
                        <p className="font-sans text-xs sm:text-sm text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed">
                            {role.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ContactOpenTo;
