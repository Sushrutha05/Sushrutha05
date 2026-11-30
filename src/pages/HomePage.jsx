import React from 'react';
import SEO from '../components/seo/SEO';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import HomeHero from '../components/modules/home/HomeHero';
import HomeFeaturedImage from '../components/modules/home/HomeFeaturedImage';
import HomeTransitionStatement from '../components/modules/home/HomeTransitionStatement';
import HomeSelectedWork from '../components/modules/home/HomeSelectedWork';
import HomeStatementBanner from '../components/modules/home/HomeStatementBanner';
import HomeCta from '../components/modules/home/HomeCta';

const HomePage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
            <SEO
                title="Sushrutha Nayak — Systems & Software Engineering"
                description="Engineering portfolio of Sushrutha Nayak. Focus on C/C++, Linux, systems programming, and infrastructure."
                keywords="Sushrutha Nayak, systems programming, C, C++, Linux, CUDA, homelab, infrastructure, software engineering portfolio"
                url="/"
            />

            <SiteHeader />

            <main className="w-full pt-16 bg-[#F5F4EF] dark:bg-[#131311] flex-1 transition-colors duration-250">
                <div className="flex flex-col w-full">
                    {/* 1. HERO SECTION */}
                    <HomeHero />

                    {/* 2. OVERSIZED HERO IMAGE */}
                    <HomeFeaturedImage />

                    {/* 3. TYPOGRAPHIC TRANSITION STATEMENT */}
                    <HomeTransitionStatement />

                    {/* 4. SELECTED WORK */}
                    <HomeSelectedWork />

                    {/* 5. BOLD DARK STATEMENT SECTION */}
                    <HomeStatementBanner />

                    {/* 6. FINAL CTA */}
                    <HomeCta />
                </div>
            </main>

            <SiteFooter />
        </div>
    );
};

export default HomePage;
