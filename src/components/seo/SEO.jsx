import React from 'react';
import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../data/siteConfig';

const SEO = ({
    title,
    description,
    keywords,
    image,
    url,
    type = 'website',
    noindex = false,
}) => {
    const baseUrl = siteConfig.metadata.siteUrl.replace(/\/$/, '');
    const siteTitle = siteConfig.metadata.title;
    const metaTitle = title || siteTitle;
    const metaDescription = description || siteConfig.metadata.description;
    const metaKeywords = keywords || 'systems programmer, software engineer, developer, C, C++, Linux, CUDA, systems, infrastructure, portfolio';

    const ogImage = image || siteConfig.metadata.ogImage || '/headshot_wide.png';
    const cleanImage = ogImage.startsWith('/') ? ogImage : `/${ogImage}`;
    const metaImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${cleanImage}`;

    const cleanPath = url ? (url.startsWith('/') ? url : `/${url}`) : '/';
    const metaUrl = cleanPath === '/' ? `${baseUrl}/` : `${baseUrl}${cleanPath}`;

    return (
        <Helmet>
            <title>{metaTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={metaKeywords} />
            <meta name="author" content={siteConfig.metadata.author} />
            {noindex ? (
                <meta name="robots" content="noindex, nofollow" />
            ) : (
                <link rel="canonical" href={metaUrl} />
            )}

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={siteConfig.metadata.author} />
            <meta property="og:url" content={metaUrl} />
            <meta property="og:title" content={metaTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={metaImage} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={metaUrl} />
            <meta name="twitter:title" content={metaTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />

            <script type="application/ld+json">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'Person',
                    name: siteConfig.metadata.author,
                    url: `${baseUrl}/`,
                    image: `${baseUrl}${siteConfig.metadata.ogImage || '/headshot_wide.png'}`,
                    sameAs: [
                        siteConfig.social.github,
                        siteConfig.social.linkedin,
                    ],
                    jobTitle: siteConfig.profile.title,
                    knowsAbout: [
                        'C', 'C++', 'Linux', 'CUDA', 'Systems Programming',
                        'Operating Systems', 'Computer Architecture', 'SIMD',
                        'Samba', 'Docker', 'Tailscale', 'Python',
                    ],
                })}
            </script>
        </Helmet>
    );
};

export default SEO;
