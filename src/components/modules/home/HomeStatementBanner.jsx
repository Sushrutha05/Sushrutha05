import React from 'react';

export const HomeStatementBanner = () => {
    const focusItems = ['C / C++', 'LINUX', 'SYSTEMS', 'CUDA'];

    return (
        <section className="w-full bg-[#111111] dark:bg-[#1C1C19] border-y dark:border-y dark:border-[#2D2D29] text-[#F5F4EF] dark:text-[#E8E6DF] py-14 md:py-20 my-6 md:my-8 transition-colors">
            <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div className="lg:col-span-8">
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-[#F5F4EF] dark:text-[#E8E6DF] leading-[1.1] uppercase">
                            I BUILD THINGS<br />
                            TO UNDERSTAND<br />
                            HOW THEY WORK.
                        </h2>
                    </div>
                    <div className="lg:col-span-4 lg:border-l lg:border-[#5E5E5A]/40 dark:lg:border-[#2D2D29] lg:pl-10">
                        <div className="space-y-3 font-mono text-sm tracking-widest uppercase">
                            {focusItems.map((item) => (
                                <div
                                    key={item}
                                    className="text-[#F5F4EF] dark:text-[#E8E6DF] font-semibold text-base hover:text-[#6B705C] dark:hover:text-[#8F967D] transition-colors"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeStatementBanner;
