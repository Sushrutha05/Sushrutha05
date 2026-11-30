import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '../components/seo/SEO';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import { siteConfig } from '../data/siteConfig';

const NotFoundPage = () => {
    const location = useLocation();
    const { navLinks } = siteConfig;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
            <SEO
                title="404 — Page Not Found — Sushrutha Nayak"
                description="The requested page could not be found on Sushrutha Nayak's engineering portfolio."
                url={location.pathname}
                noindex
            />

            <SiteHeader />

            <main className="w-full pt-16 bg-[#F5F4EF] dark:bg-[#131311] flex-1 flex items-center transition-colors duration-250">
                <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-16 md:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Primary 404 Message & Actions */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="font-mono text-xs text-[#6B705C] dark:text-[#8F967D] font-bold uppercase tracking-widest">
                                404 / ROUTE NOT FOUND
                            </div>

                            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-normal text-[#111111] dark:text-[#E8E6DF] tracking-tight leading-[1.04]">
                                Page not found.
                            </h1>

                            <p className="font-sans text-base sm:text-lg text-[#5E5E5A] dark:text-[#A09D94] leading-relaxed max-w-2xl">
                                Nothing is mapped at{' '}
                                <code className="font-mono text-xs sm:text-sm px-2 py-0.5 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/60 dark:bg-[#1C1C19] text-[#111111] dark:text-[#E8E6DF] break-all">
                                    {location.pathname}
                                </code>
                                . The route may have moved during a site update or does not exist.
                            </p>

                            <div className="pt-2 flex flex-wrap items-center gap-4">
                                <Link
                                    to="/"
                                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#6B705C] dark:hover:bg-[#8F967D] dark:hover:text-[#131311] transition-colors"
                                >
                                    <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
                                    <span>Return Home</span>
                                </Link>

                                <Link
                                    to="/projects"
                                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#D0CFC8] dark:border-[#2D2D29] text-[#111111] dark:text-[#E8E6DF] font-sans text-xs font-bold uppercase tracking-widest hover:border-[#111111] dark:hover:border-[#E8E6DF] hover:bg-[#ECEBE5]/60 dark:hover:bg-[#1C1C19] transition-colors"
                                >
                                    <span>Explore Projects</span>
                                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>

                        {/* Secondary Route Index */}
                        <div className="lg:col-span-4 lg:pt-2">
                            <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/40 dark:bg-[#1C1C19]/60 p-6 space-y-4">
                                <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5E5E5A] dark:text-[#A09D94]">
                                    AVAILABLE ROUTES
                                </div>
                                <nav aria-label="Available portfolio routes" className="divide-y divide-[#D0CFC8] dark:divide-[#2D2D29]">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            className="py-3 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors group"
                                        >
                                            <span>{link.label}</span>
                                            <span className="text-[#5E5E5A] dark:text-[#A09D94] group-hover:translate-x-0.5 transition-transform">
                                                {link.path} →
                                            </span>
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    );
};

export default NotFoundPage;
