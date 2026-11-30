/**
 * Centralized Profile & Narrative Data
 * Single source of truth for:
 * - Bio statements & philosophical quote
 * - "Currently" study & engineering topics
 * - Chronological history (Education & Experience)
 * - Tactile interests outside software
 */

export const profileData = {
    bio: {
        heading: "About Sushrutha.",
        subheading: "I’m a Computer Science Engineering student interested in understanding how software works underneath the abstractions.",
        locationInfo: "Karnataka, India · Computer Science Engineering",
        paragraphs: [
            "I started with higher-level software development and explored Python, web development, machine learning, mobile development, and backend systems. Over time I became increasingly interested in C, C++, Linux, CUDA, systems programming, and infrastructure.",
            "I now enjoy building things partly because building them forces me to understand how they work.",
            "Writing routines from scratch, examining compiler output, and observing how code interacts with the underlying operating system and hardware gives me clarity that high-level abstractions often obscure."
        ],
        quote: "“Understand by building. Validate with measurements.”",
        image: "/headshot_wide.png",
        imageCaption: "Sushrutha Nayak · Computer Science Engineering, MITE",
    },

    currently: [
        {
            topic: "C / C++",
            description: "Standard C++20 and pure ISO C99 primitives. Memory layout, pointer mechanics, and explicit resource management.",
        },
        {
            topic: "Systems Programming",
            description: "Custom memory allocators, virtual memory translation, cache-aware layout, and bare-metal interaction.",
        },
        {
            topic: "Linux Primitives",
            description: "POSIX system calls, file descriptors, event loops, process scheduling, and operating system observability.",
        },
        {
            topic: "CUDA & Compute",
            description: "GPU execution hierarchies, warp-level primitives, shared memory banking, and profiling with Nsight tools.",
        },
        {
            topic: "Data Structures & Algorithms",
            description: "Algorithmic problem solving, cache-friendly indexing, and verifying asymptotic guarantees on real hardware.",
        },
    ],

    chronology: [
        {
            period: "2022 — PRESENT",
            organization: "MITE",
            organizationFull: "Mangalore Institute of Technology & Engineering",
            role: "B.E. in Computer Science & Engineering",
            description: "Focus on core foundations: operating systems, computer architecture, and systems programming. Exploring memory models, bare-metal hardware interactions, and low-level performance characteristics.",
        },
        {
            period: "2024 — 2025",
            organization: "LazyStudents",
            organizationFull: "Student Utility Platform",
            role: "Software Engineering Intern (Backend)",
            description: "Engineered a high-throughput timetable schedule parser daemon and lightweight SQLite caching layer. Built automated student documentation pipelines serving concurrent requests under high campus latency.",
        },
        {
            period: "2026",
            organization: "Systems & Homelab Engineering",
            organizationFull: "Independent Engineering Work",
            role: "Bare-Metal Infrastructure & Systems Programming",
            description: "Repurposed bare-metal hardware into an unattended headless Ubuntu server node with Tailscale mesh networking, Samba storage, and CloudPC tooling. Authored zero-dependency machine learning primitives in strict ISO C99.",
        },
    ],

    outsideInterests: [
        {
            title: "Music & Bansuri",
            description: "Studying and playing the North Indian transverse bamboo flute (Bansuri). Exploring traditional Ragas, microtonal tuning, breath control, and daily acoustic riyaaz.",
        },
        {
            title: "Volleyball & Basketball",
            description: "Competitive weekend games on the court. Fast defensive positioning, teamwork, and kinetic motion that provide a clean physical counterweight to seated engineering work.",
        },
        {
            title: "Postcards & Postal Stamps",
            description: "Collecting physical correspondence, postal artifacts, and cancellation postmarks from different routes and years. An appreciation for ink, paper grain, and slow transit.",
        },
    ],
};

export default profileData;
