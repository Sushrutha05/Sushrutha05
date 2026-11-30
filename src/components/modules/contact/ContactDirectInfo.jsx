import React from 'react';
import { siteConfig } from '../../../data/siteConfig';
import DocumentLinks from '../../ui/DocumentLinks';

export const ContactDirectInfo = () => {
    const { contact, social, profile } = siteConfig;

    return (
        <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="pb-3 border-b border-[#D0CFC8] dark:border-[#2D2D29]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#5E5E5A] dark:text-[#A09D94]">
                    DIRECT CHANNELS
                </span>
            </div>

            {/* Email Block */}
            <div className="space-y-1.5">
                <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider block">
                    EMAIL
                </span>
                <div>
                    <a
                        className="font-sans text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors break-all"
                        href={`mailto:${contact.email}`}
                    >
                        {contact.email}
                    </a>
                </div>
                <p className="font-sans text-xs text-[#5E5E5A] dark:text-[#A09D94] pt-0.5">
                    {contact.responseExpectation}
                </p>
            </div>

            {/* GitHub Block */}
            <div className="space-y-1.5 border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-5">
                <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider block">
                    GITHUB
                </span>
                <div>
                    <a
                        className="inline-flex items-center gap-2 font-sans text-lg font-bold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors"
                        href={social.github}
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        <span>github.com/Sushrutha05</span>
                        <span className="material-symbols-outlined text-base">arrow_outward</span>
                    </a>
                </div>
                <p className="font-sans text-xs text-[#5E5E5A] dark:text-[#A09D94] pt-0.5">
                    Public repositories, systems experiments, and commit logs
                </p>
            </div>

            {/* LinkedIn Block */}
            <div className="space-y-1.5 border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-5">
                <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider block">
                    LINKEDIN
                </span>
                <div>
                    <a
                        className="inline-flex items-center gap-2 font-sans text-lg font-bold text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors"
                        href={social.linkedin}
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        <span>in/sushruthanayak</span>
                        <span className="material-symbols-outlined text-base">arrow_outward</span>
                    </a>
                </div>
                <p className="font-sans text-xs text-[#5E5E5A] dark:text-[#A09D94] pt-0.5">
                    Professional background and university coursework
                </p>
            </div>

            {/* Resume & CV Block */}
            {(profile.resume || profile.cv) && (
                <div className="space-y-2 border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-5">
                    <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider block">
                        DOCUMENTS
                    </span>
                    <DocumentLinks variant="inline" className="pt-0.5" />
                    <p className="font-sans text-xs text-[#5E5E5A] dark:text-[#A09D94] pt-0.5">
                        One-page Resume and full academic / engineering CV (PDF)
                    </p>
                </div>
            )}

            {/* Location Note */}
            <div className="border-t border-[#D0CFC8] dark:border-[#2D2D29] pt-5">
                <div className="p-3.5 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#1C1C19]">
                    <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-wider block mb-1">
                        LOCATION
                    </span>
                    <p className="font-mono text-xs text-[#111111] dark:text-[#E8E6DF] leading-relaxed">
                        {profile.location} · {profile.relocationNote}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ContactDirectInfo;
