import React from 'react';
import SEO from '../components/seo/SEO';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import AboutHero from '../components/modules/about/AboutHero';
import AboutIntro from '../components/modules/about/AboutIntro';
import AboutCurrently from '../components/modules/about/AboutCurrently';
import AboutChronology from '../components/modules/about/AboutChronology';
import AboutInterests from '../components/modules/about/AboutInterests';
import AboutCta from '../components/modules/about/AboutCta';

const AboutPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
            <SEO
                title="About — Sushrutha Nayak"
                description="Background, technical perspective, education, and interests of Sushrutha Nayak, Computer Science Engineering student."
                keywords="Sushrutha Nayak, MITE, Computer Science Engineering, systems programming, Linux, CUDA, C++"
                url="/about"
            />

            <SiteHeader />

            <main className="w-full pt-16 bg-[#F5F4EF] dark:bg-[#131311] flex-1 transition-colors duration-250">
                <div className="flex flex-col w-full">
                    {/* 1. OPENING HERO */}
                    <AboutHero />

                    {/* 2. INTRODUCTION / PORTRAIT */}
                    <AboutIntro />

                    {/* 3. CURRENTLY */}
                    <AboutCurrently />

                    {/* 4. CHRONOLOGY */}
                    <AboutChronology />

                    {/* 5. OUTSIDE SOFTWARE */}
                    <AboutInterests />

                    {/* 6. ENDING STATEMENT & DARK ANCHOR */}
                    <AboutCta />
                </div>
            </main>

            <SiteFooter />
        </div>
    );
};

export default AboutPage;
