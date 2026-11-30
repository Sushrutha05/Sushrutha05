import React from 'react';
import { featuredProjects, normalizeImagePath } from '../../../data/projects';

export const HomeFeaturedImage = () => {
    const homeCloud = featuredProjects.find((p) => p.id === 'homecloud') || featuredProjects[0];
    const mainImg = normalizeImagePath(homeCloud.image);
    const fallbackImg = normalizeImagePath(homeCloud.imageFallback);

    if (!mainImg) return null;

    return (
        <section className="max-w-[1560px] mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-6 md:py-8">
            <div className="w-full">
                <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5] dark:bg-[#1C1C19] overflow-hidden">
                    <img
                        alt="HomeCloud hardware testbed and bare-metal personal infrastructure"
                        className="w-full h-auto aspect-[16/9] md:aspect-[21/9] object-cover object-center grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-700"
                        src={mainImg}
                        onError={(e) => {
                            if (fallbackImg && e.currentTarget.src !== fallbackImg) {
                                e.currentTarget.src = fallbackImg;
                            } else {
                                e.currentTarget.style.display = 'none';
                            }
                        }}
                    />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2.5 gap-2 font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94]">
                    <span className="tracking-widest uppercase text-[#111111] dark:text-[#E8E6DF] font-medium">
                        HOMECLOUD / PERSONAL INFRASTRUCTURE
                    </span>
                    <span className="tracking-wide">
                        Linux · Docker · Tailscale · Samba
                    </span>
                </div>
            </div>
        </section>
    );
};

export default HomeFeaturedImage;
