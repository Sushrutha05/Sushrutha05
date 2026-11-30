import React from 'react';

/**
 * Editorial typographic section header with clean border rule.
 */
export const SectionHeader = ({
    title,
    subtitle,
    className = '',
    borderClassName = 'border-b-2 border-[#111111] dark:border-[#E8E6DF]',
}) => {
    return (
        <div className={`mb-6 pb-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 ${borderClassName} ${className}`}>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-[#111111] dark:text-[#E8E6DF] uppercase leading-none">
                {title}
            </h2>
            {subtitle && (
                <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-widest">
                    {subtitle}
                </span>
            )}
        </div>
    );
};

export default SectionHeader;
