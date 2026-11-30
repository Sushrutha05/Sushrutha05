import React from 'react';
import SEO from '../components/seo/SEO';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import ContactHero from '../components/modules/contact/ContactHero';
import ContactDirectInfo from '../components/modules/contact/ContactDirectInfo';
import ContactForm from '../components/modules/contact/ContactForm';
import ContactOpenTo from '../components/modules/contact/ContactOpenTo';
import ContactClosingBanner from '../components/modules/contact/ContactClosingBanner';

const ContactPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
            <SEO
                title="Contact — Sushrutha Nayak"
                description="Get in touch with Sushrutha Nayak regarding software engineering, systems infrastructure, and technical projects."
                keywords="contact Sushrutha Nayak, software engineering internship, systems engineer, C++, Linux infrastructure"
                url="/contact"
            />

            <SiteHeader />

            <main className="w-full pt-16 bg-[#F5F4EF] dark:bg-[#131311] flex-1 transition-colors duration-250">
                <div className="flex flex-col w-full">
                    {/* 1. HERO / OPENING */}
                    <ContactHero />

                    {/* 2. MAIN CONTACT SECTION */}
                    <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-12 md:py-16 border-b border-[#D0CFC8] dark:border-[#2D2D29]">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                            {/* Direct Channels */}
                            <ContactDirectInfo />

                            {/* Message Form */}
                            <ContactForm />
                        </div>
                    </section>

                    {/* 3. SECONDARY INFORMATION ("OPEN TO") */}
                    <ContactOpenTo />

                    {/* 4. DARK CLOSING STATEMENT SECTION */}
                    <ContactClosingBanner />
                </div>
            </main>

            <SiteFooter />
        </div>
    );
};

export default ContactPage;
