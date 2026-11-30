import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { siteConfig } from '../../data/siteConfig';

const SiteHeader = () => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    const { navLinks, profile } = siteConfig;

    const isCurrent = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-[#F5F4EF]/95 dark:bg-[#131311]/95 backdrop-blur-md border-b border-[#D0CFC8] dark:border-[#2D2D29] transition-colors">
            <div className="h-16 max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 flex items-center justify-between gap-6">
                
                {/* Brand Identifier */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/"
                        className="font-mono text-xs md:text-sm font-semibold tracking-wider text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors uppercase"
                    >
                        {profile.brandName}
                    </Link>
                </div>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider uppercase font-sans">
                    {navLinks.map((link) => {
                        const active = isCurrent(link.path);
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`transition-colors ${
                                    active
                                        ? 'text-[#111111] dark:text-[#E8E6DF] border-b-2 border-[#111111] dark:border-[#E8E6DF] pb-1'
                                        : 'text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF]'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Availability Status, Theme Toggle & Mobile Toggle */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#1C1C19]">
                        <span className="w-2 h-2 rounded-full bg-[#6B705C] dark:bg-[#8F967D] animate-pulse"></span>
                        <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-wide uppercase text-[#111111] dark:text-[#E8E6DF] whitespace-nowrap">
                            {profile.availabilityStatus}
                        </span>
                    </div>

                    {/* Dark/Light Theme Toggle Button */}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="p-1.5 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#1C1C19] text-[#111111] dark:text-[#E8E6DF] hover:bg-[#ECEBE5] dark:hover:bg-[#282824] transition-colors cursor-pointer flex items-center justify-center"
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDark ? <Sun size={16} /> : <Moon size={16} />}
                    </button>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-1.5 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#1C1C19] text-[#111111] dark:text-[#E8E6DF] hover:bg-[#ECEBE5] dark:hover:bg-[#282824] transition-colors"
                        aria-label="Toggle Navigation Menu"
                    >
                        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-[#F5F4EF] dark:bg-[#131311] border-b border-[#D0CFC8] dark:border-[#2D2D29] px-6 py-4 flex flex-col gap-3 shadow-sm animate-fade-in">
                    {navLinks.map((link) => {
                        const active = isCurrent(link.path);
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`text-xs font-semibold tracking-widest uppercase font-mono py-2 border-b border-[#D0CFC8]/50 dark:border-[#2D2D29]/60 ${
                                    active ? 'text-[#111111] dark:text-[#E8E6DF] font-bold' : 'text-[#5E5E5A] dark:text-[#A09D94]'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                    <div className="pt-2 flex items-center justify-between font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94]">
                        <span>THEME</span>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="inline-flex items-center gap-2 px-3 py-1 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#1C1C19] text-[#111111] dark:text-[#E8E6DF]"
                        >
                            {isDark ? <Sun size={14} /> : <Moon size={14} />}
                            <span>{isDark ? 'LIGHT MODE' : 'DARK MODE'}</span>
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default SiteHeader;
