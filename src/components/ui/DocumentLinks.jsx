import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

const VARIANT_CLASSES = {
    inline: 'inline-flex items-center gap-1 font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] transition-colors uppercase tracking-wider',
    primaryButton: 'inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#6B705C] dark:hover:bg-[#8F967D] transition-colors',
    secondaryButton: 'inline-flex items-center gap-2 px-5 py-2.5 border border-[#D0CFC8] dark:border-[#2D2D29] text-[#111111] dark:text-[#E8E6DF] font-mono text-xs font-semibold uppercase tracking-wider hover:border-[#111111] dark:hover:border-[#E8E6DF] hover:bg-[#ECEBE5]/60 dark:hover:bg-[#1C1C19] transition-colors',
};

/**
 * Renders Resume and CV PDF links sourced from siteConfig.profile.
 */
export const DocumentLinks = ({ variant = 'inline', className = '' }) => {
    const { profile } = siteConfig;
    const documents = [
        { label: 'Resume', buttonLabel: 'View Resume', href: profile.resume, primary: true },
        { label: 'CV', buttonLabel: 'View CV', href: profile.cv, primary: false },
    ].filter((doc) => doc.href);

    if (documents.length === 0) return null;

    const isButtons = variant === 'buttons';

    return (
        <div className={`flex flex-wrap items-center ${isButtons ? 'gap-3' : 'gap-x-5 gap-y-2'} ${className}`}>
            {documents.map((doc) => (
                <a
                    key={doc.label}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                        isButtons
                            ? (doc.primary ? VARIANT_CLASSES.primaryButton : VARIANT_CLASSES.secondaryButton)
                            : VARIANT_CLASSES.inline
                    }
                >
                    <span>{isButtons ? doc.buttonLabel : doc.label}</span>
                    <ArrowUpRight size={isButtons ? 14 : 13} aria-hidden="true" />
                </a>
            ))}
        </div>
    );
};

export default DocumentLinks;
