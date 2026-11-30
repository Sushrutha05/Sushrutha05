import React from 'react';
import { siteConfig } from '../../data/siteConfig';

const SiteFooter = () => {
    const { profile, social } = siteConfig;

    const footerLinks = [
        { label: 'GitHub', href: social.github, external: true },
        { label: 'LinkedIn', href: social.linkedin, external: true },
        { label: 'Email', href: social.email, external: false },
        { label: 'Resume', href: profile.resume, external: true },
        { label: 'CV', href: profile.cv, external: true },
    ].filter((link) => link.href);

    return (
        <footer className="w-full border-t border-[#D0CFC8] dark:border-[#2D2D29] bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors">
            <div className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-8 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <div className="font-mono text-xs text-[#111111] dark:text-[#E8E6DF]">
                        © 2026 {profile.name} — Systems &amp; Software Engineering
                    </div>
                    <div className="font-mono text-[11px] text-[#5E5E5A] dark:text-[#A09D94]">
                        Engineered with deliberate restraint
                    </div>
                </div>
                <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wider">
                    {footerLinks.map((link, index) => (
                        <React.Fragment key={link.label}>
                            {index > 0 && (
                                <span className="text-[#D0CFC8] dark:text-[#2D2D29]">/</span>
                            )}
                            <a
                                className="text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] transition-colors"
                                href={link.href}
                                {...(link.external
                                    ? { rel: 'noopener noreferrer', target: '_blank' }
                                    : {})}
                            >
                                {link.label}
                            </a>
                        </React.Fragment>
                    ))}
                </nav>
            </div>
        </footer>
    );
};

export default SiteFooter;
