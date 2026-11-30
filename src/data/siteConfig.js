export const siteConfig = {
    metadata: {
        title: "Sushrutha Nayak — Systems & Software Engineering",
        description: "Engineering portfolio of Sushrutha Nayak. Focus on C/C++, Linux, systems programming, and infrastructure.",
        author: "Sushrutha Nayak",
        siteUrl: "https://sushrutha05.vercel.app",
        ogImage: "/headshot_wide.png",
    },

    profile: {
        name: "Sushrutha Nayak",
        shortName: "Sushrutha",
        brandName: "SUSHRUTHA.DEV",
        title: "Systems & Software Engineer",
        role: "Undergraduate Computer Science Engineer",
        institution: "Mangalore Institute of Technology & Engineering (MITE)",
        institutionShort: "MITE",
        location: "Karnataka, India (IST / UTC+5:30)",
        relocationNote: "Open to global remote & relocation",
        availabilityStatus: "OPEN TO ROLES 2026/2027",
        tagline: "Building software. Understanding systems.",
        summary: "Undergraduate Computer Science engineer focused on systems programming, Linux internals, C/C++, and hardware-conscious software design.",
        portrait: "/headshot_wide.png",
        cv: "/Sushrutha-CV.pdf",
        resume: "/Sushrutha-Resume.pdf",
    },

    contact: {
        email: "sushruthavn@gmail.com",
        responseExpectation: "Direct inbox · Typically responds within 24 hours",
    },

    social: {
        github: "https://github.com/Sushrutha05",
        linkedin: "https://linkedin.com/in/sushruthanayak",
        email: "mailto:sushruthavn@gmail.com",
    },

    navLinks: [
        { path: '/', label: 'HOME' },
        { path: '/projects', label: 'PROJECTS' },
        { path: '/about', label: 'ABOUT' },
        { path: '/contact', label: 'CONTACT' },
    ],

    openToRoles: [
        {
            number: "01",
            category: "ROLES",
            title: "Software Engineering",
            description: "Generalist & backend engineering roles working on complex, data-intensive software products.",
        },
        {
            number: "02",
            category: "INFRA",
            title: "Systems / Infrastructure",
            description: "Distributed storage, Linux service daemons, network infrastructure, and homelab / edge clusters.",
        },
        {
            number: "03",
            category: "CODE",
            title: "C / C++",
            description: "Performance-sensitive codebases, custom allocators, POSIX systems programming, and modern C++20.",
        },
        {
            number: "04",
            category: "COMPUTE",
            title: "Low-Level Software & Compute",
            description: "GPU kernels, SIMD vectorization, cache-conscious algorithms, and compiler / hardware interaction.",
        },
    ],
};

// Aliased export for backwards compatibility
export const SiteConfig = siteConfig;
export default siteConfig;
