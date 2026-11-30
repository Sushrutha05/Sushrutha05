/**
 * Centralized Projects Data
 * Single source of truth for:
 * - featuredProjects: Major systems, compute, and infrastructure works
 * - utilityProjects: Full engineering case studies for tools, extensions, and engines
 * - labProjects: Experiments and research utilities
 */

/**
 * Utility to normalize image paths so they work in both Vite dev & production,
 * regardless of whether the path starts with "public/", "/images", or "images".
 */
export const normalizeImagePath = (src) => {
    if (!src) return null;
    if (src.startsWith('http://') || src.startsWith('https://')) return src;
    let clean = src.replace(/^(\.\/)?public\//, '/');
    if (!clean.startsWith('/')) clean = '/' + clean;
    return clean;
};

export const featuredProjects = [
    {
        id: "homecloud",
        number: "01",
        title: "HomeCloud",
        subtitle: "Repurposed Bare-Metal Headless Server & CloudPC Node",
        category: "Systems / Infrastructure",
        status: "in-progress",
        statusLabel: "Active Testbed",
        tags: ["Ubuntu Server", "Tailscale", "Samba", "Docker", "C++20", "Hardware Repurposing"],
        shortTags: "Ubuntu Server · Tailscale · Samba · C++20",
        year: "2026",
        image: "/images/projects/home-cloud.png",
        imageFallback: null,
        imageCaption: "Repurposed Lenovo G50 running headless Ubuntu Server with Tailscale mesh & Samba NAS",
        imageBadge: "Ubuntu Server",
        homeDescription: "Repurposed Lenovo G50 laptop running headless Ubuntu Server—providing local network Samba storage, Tailscale mesh access, and foundation infrastructure for CloudPC.",
        description: "Personal cloud and server infrastructure engineered by repurposing a Lenovo G50 laptop into a dedicated 24/7 headless node. Configured with Ubuntu Server, systemd power inhibition, Samba-backed network storage, zero-port-forwarding Tailscale mesh networking, and custom C++20 CloudPC CLI tooling.",
        specs: [
            { label: "Hardware Node", value: "Lenovo G50 (i3-4030U · 4GB)" },
            { label: "Storage Allocation", value: "1 TB (~800GB NAS / ~100GB PC)" },
            { label: "Mesh Networking", value: "Tailscale + MagicDNS" },
            { label: "Orchestration", value: "Samba · Docker · CloudPC (C++20)" },
        ],
        problem: "Commercial cloud storage subscriptions are expensive, privacy-invasive, and lock user data behind proprietary ecosystems, while consumer NAS appliances are costly and inflexible. I needed an always-on personal server built by repurposing hardware I already owned: a Lenovo G50 laptop with an Intel Core i3-4030U (2 cores, 4 threads), 4 GB RAM, and a 1 TB HDD (~931 GB usable). The challenge was converting a consumer laptop designed for interactive GUI desktop use into an unattended, headless Linux server node that stays online with the lid closed, serves local storage over Samba, and allows secure remote access without opening public router ports.",
        idea: "The architecture is organized into three layers: host adaptation, networked storage pools, and developer compute infrastructure. At the host layer, Ubuntu Server runs in headless mode with systemd-logind power management configured to ignore lid-close events, allowing the laptop to run continuously with its display disabled and low idle draw. The 1 TB drive (~931 GB usable) is partitioned to separate concerns: ~800 GB is allocated to /srv/nas for high-capacity local file sharing over Samba, and ~100 GB is dedicated to experimental Browser Computer and containerized environments. Networking is managed through a private Tailscale mesh using MagicDNS and private node IPs, eliminating the need for port forwarding or exposed WAN interfaces.",
        engineering: "1. Headless Laptop Server Adaptation: Repurposing consumer laptop hardware into a server node requires suppressing default ACPI power events. In /etc/systemd/logind.conf, HandleLidSwitch and HandleLidSwitchExternalPower were configured to ignore, allowing the laptop lid to remain completely closed without triggering system suspend or shutdown. The headless Ubuntu Server installation ensures zero GPU/display overhead.\n\n2. Network-Attached Storage & Samba Pool: A dedicated storage tree was initialized at /srv/nas on the 1 TB filesystem. Samba was installed and configured to broadcast authenticated SMB shares across the local area network, providing native file storage integration for personal machines across different operating systems. A dedicated ~100 GB volume is allocated for Browser Computer experimentation and scratch workloads.\n\n3. Zero-Port-Forwarding Tailscale Mesh: Remote management and out-of-home access are handled through a peer-to-peer Tailscale mesh. By leveraging Tailscale MagicDNS and node-specific IP routing, the server can be managed securely over SSH from any network without opening ports on the local home router, avoiding dynamic DNS and firewall attack surfaces.\n\n4. Containerization & CloudPC Development (C++20): The server hosts a Docker environment alongside active development on CloudPC—a custom systems CLI written in modern C++20 and managed with CMake. CloudPC uses an argv command dispatcher in main.cpp (handling subcommands such as 'cloudpc.exe login <TOKEN>') designed to orchestrate individual user sessions, SSH tunnels, and remote browser/computer functionality.",
        result: "An active, reliable personal testbed running continuously in a compact form factor. The repurposed Lenovo G50 provides fast, authenticated local network storage via Samba, seamless out-of-home administration via Tailscale MagicDNS, and an always-on host environment for developing and testing CloudPC C++20 orchestration tooling.",
        features: [
            "Repurposed Lenovo G50 laptop (Intel Core i3-4030U, 4 GB RAM) running headless Ubuntu Server",
            "Configured systemd-logind lid-switch inhibition for unattended 24/7 server operation",
            "Dedicated ~800 GB Samba network-attached storage pool at /srv/nas for local file sharing",
            "~100 GB partitioned allocation reserved for Browser Computer project experimentation",
            "Encrypted zero-port-forwarding remote mesh access via Tailscale and MagicDNS",
            "Docker runtime environment for isolated service deployments and containers",
            "CloudPC integration: Custom C++20 / CMake CLI command dispatcher for session orchestration",
        ],
        links: {
            github: "https://github.com/Sushrutha05",
            primary: { label: "Read Case Study", url: "/projects/homecloud", isExternal: false },
        },
    },
    {
        id: "ml-c-library",
        aliases: ["ml-lib"],
        number: "02",
        title: "ML-C-Library",
        subtitle: "Lightweight Modular Machine Learning Library in Pure C – Linear & Logistic Regression Engine",
        category: "Systems / ML",
        status: "released",
        statusLabel: "Released",
        tags: ["C99", "Gradient Descent", "Machine Learning", "Batch Processing"],
        shortTags: "C99 · Gradient Descent · ML · Memory-Safe",
        year: "2024",
        image: "/images/projects/ml-c-lib.png",
        imageFallback: null,
        imageCaption: "ML-C-Library batch gradient descent & polymorphic dispatch architecture",
        imageBadge: "Pure C99",
        homeDescription: "A pure-C machine learning library implementing linear and logistic regression with polymorphic abstraction, batch gradient descent, and zero external dependencies—designed for systems that demand low-level efficiency and portability.",
        description: "ML-C-Library is a modular, zero-dependency machine learning framework written in standard C. It implements fundamental regression algorithms (linear and logistic) through a carefully abstracted interface using opaque types and explicit memory management. The library decouples algorithm implementations into self-contained translation units while exposing a unified MLModel polymorphic wrapper. Training leverages batch gradient descent with configurable learning rate, iteration limits, and early stopping based on relative loss improvement. All data is represented as flattened row-major arrays for cache efficiency and seamless interoperability with external systems. The design prioritizes minimalism, transparency, and portability—no external math libraries, no complex tensor abstractions, and full user control over object lifecycle.",
        specs: [
            { label: "Memory Model", value: "Explicit lifecycle; zero-copy training data" },
            { label: "Data Layout", value: "Row-major flattened matrices; O(1) feature access" },
            { label: "Training Algorithm", value: "Batch Gradient Descent (MSE & Cross-Entropy)" },
            { label: "Early Stopping", value: "Adaptive iteration termination on relative loss" },
            { label: "Dependencies", value: "Pure C stdlib (math.h, stdlib.h, stdio.h)" },
        ],
        problem: "Existing ML frameworks like NumPy, TensorFlow, and PyTorch introduce heavyweight dependencies unsuitable for embedded systems, real-time environments, or bare-metal applications. Developers working on systems constrained by memory, binary size, or build complexity need transparent, low-level ML primitives they can audit, modify, and embed directly. This library addresses that gap by providing a minimal, self-contained implementation of core regression algorithms.",
        idea: "The architecture separates algorithm implementations (linear_reg.c, logistic_reg.c) into independent translation units while exposing them through a unified, polymorphic MLModel interface. This dual-layer design enables extensibility—new algorithms can be added by following the established pattern—while maintaining a clean public API. Batch gradient descent with early stopping reduces computation without sacrificing accuracy. Row-major data layout and explicit memory management eliminate hidden allocations and enable precise performance tuning.",
        engineering: "The library's core design employs two architectural layers. At the lower level, each algorithm (linear and logistic regression) implements the same Entity-Action pattern: a RegressionModel struct holding weights (dynamically allocated double array), bias, and training state, paired with _create, _train, _predict, and _free functions. At the upper level, mllib.c wraps these via an opaque MLModel struct containing a void* pointer to the specific model instance and a switch statement dispatching to the appropriate algorithm functions—a manual vtable without function pointers.\n\nTraining uses batch gradient descent, iterating over all samples per epoch: computing forward pass (linear hypothesis or sigmoid-gated), aggregating gradients, averaging across samples, and updating weights and bias by learning_rate * gradient. Loss is computed iteratively (MSE for linear, binary cross-entropy for logistic) and checked against a previous value to trigger early stopping when relative improvement drops below a configurable threshold. Memory is stack-allocated for small gradient buffers (dw array) and heap-allocated for model parameters (weights vector); the user owns training data and must ensure validity across the train call. Data indexing assumes row-major layout: feature j of sample i is accessed as X[i * num_features + j], enabling predictable cache behavior and eliminating indirection.",
        codeSnippet: `// From linear_reg.c: Core batch gradient descent training loop
for (size_t iter = 0; iter < config->num_iterations; iter++) {
    memset(dw, 0, model->num_features * sizeof(double));
    double db = 0.0;
    double curr_loss = 0.0;

    // Forward pass and gradient accumulation over all samples
    for (size_t i = 0; i < num_samples; i++) {
        double y_pred = model->bias;
        for (size_t j = 0; j < model->num_features; j++)
            y_pred += model->weights[j] * x[i * model->num_features + j];
        
        double error = y_pred - y[i];
        for (size_t j = 0; j < model->num_features; j++)
            dw[j] += error * x[i * model->num_features + j];
        
        db += error;
        curr_loss += error * error;
    }
    curr_loss /= (2 * num_samples);

    // Early stopping: check relative loss improvement
    if (prev_loss > 0 && fabs(prev_loss - curr_loss) / prev_loss 
        < config->early_stopping_threshold) {
        model->stopping_iteration = iter;
        break;
    }

    // Update weights and bias
    for (size_t j = 0; j < model->num_features; j++)
        model->weights[j] -= config->learning_rate * (dw[j] / num_samples);
    model->bias -= config->learning_rate * (db / num_samples);
    prev_loss = curr_loss;
}`,
        result: "The library successfully trains linear regression on the canonical y=2x dataset, converging to weight ≈ 2.0 within 2000 iterations at learning_rate=0.01. Logistic regression achieves binary classification on synthetic data with well-separated classes. Early stopping reliably terminates training when loss plateaus, reducing unnecessary iterations. Static library build yields minimal binary footprint (~50KB unoptimized) with zero runtime dependencies. All implementations pass basic regression and classification validation tests.",
        features: [
            "Opaque type abstraction with polymorphic model dispatch without function pointers",
            "Batch gradient descent with configurable learning rate, iteration limit, and early stopping",
            "Zero external dependencies—pure C standard library (math.h, stdlib.h, stdio.h)",
            "Explicit memory management; user owns training data and controls model lifecycle",
            "Row-major flattened matrix layout for predictable cache behavior and seamless integration",
            "Binary cross-entropy loss for logistic regression with numerical stability (epsilon-clamped sigmoid)",
            "Modular architecture: independent translation units per algorithm, simple to extend",
        ],
        links: {
            github: "https://github.com/Sushrutha05/ML-C-Library",
            primary: { label: "Read Case Study", url: "/projects/ml-c-library", isExternal: false },
        },
    },
    {
        id: "naadswar",
        aliases: ["NaadSwar"],
        number: "03",
        domain: "AUDIO DSP",
        category: "Audio / Mobile",
        year: "2025",
        status: "released",
        statusLabel: "Released",
        title: "NaadSwar",
        subtitle: "Real-Time Pitch Tracking & Harmonic Microtone Estimator for Indian Classical Music",
        tags: ["Flutter", "Dart", "Audio DSP", "FFT", "Indian Classical"],
        shortTags: "Flutter · Dart · Audio DSP · FFT",
        image: "/naadswar/image.png",
        imageFallback: null,
        imageCaption: "NaadSwar harmonic pitch tracking visualizer and shruti deviation dial",
        imageBadge: "Flutter DSP",
        homeDescription: "Real-time pitch tracking and harmonic frequency estimator for Indian classical music using YIN autocorrelation and 22-shruti microtone cent-deviation quantization.",
        description: "NaadSwar is a low-latency acoustic pitch extraction and harmonic frequency estimator tailored specifically for Indian classical music. Built in Flutter and Dart, it replaces standard 12-TET chromatic scales with a comprehensive 22-shruti microtone lookup table across Mandra, Madhya, and Taar saptaks, calculating instantaneous cent deviations against an instrument-calibrated Sa root.",
        specs: [
            { label: "Platform", value: "Flutter & Dart Engine" },
            { label: "Detection Core", value: "YIN / FFT Autocorrelation" },
            { label: "Tuning Model", value: "22 Shrutis across 3 Saptaks" },
            { label: "Latency", value: "< 25ms microphone to swara display" },
        ],
        problem: "Every pitch-detection tool in existence is built around the Western chromatic scale — 12 equal-tempered semitones. Indian classical music doesn't work that way. It uses a system of 22 shrutis (microtones) across three octaves (Mandra, Madhya, Taar), and the relationship between notes depends on the raga context, not just fixed frequency intervals. A standard chromatic tuner will tell you you're \"between B and C.\" NaadSwar tells you you're on Dha komal, slightly high.",
        idea: "I play the Bansuri — an Indian classical flute. I wanted a tool that spoke the language of Indian classical music, not one that translated it awkwardly into Western notation. If I'm adjusting intonation while practicing, I need to see swaras, not Hz values or chromatic note names.",
        engineering: "Built in Flutter for cross-platform deployment. The audio pipeline captures microphone input and runs FFT analysis to extract the fundamental pitch frequency. The core of the project is the mapping layer: a lookup table that maps detected frequency to the nearest swara, with configurable Sa frequency (the root note, which is not fixed in Indian classical music — it's instrument-specific). The display updates in real-time, showing the swara name, octave (saptak), and deviation from center.",
        codeSnippet: `// Core frequency to Indian Classical Swara cents mapping routine
class SwaraMapper {
  static const List<String> swaraNames = [
    'Sa', 'Re (Komal)', 'Re', 'Ga (Komal)', 'Ga', 'Ma',
    'Ma (Teevra)', 'Pa', 'Dha (Komal)', 'Dha', 'Ni (Komal)', 'Ni'
  ];

  static SwaraResult mapFrequencyToSwara(double freq, double saFreq) {
    if (freq <= 0 || saFreq <= 0) return SwaraResult.silence();
    
    // Calculate cents deviation relative to root Sa frequency
    final double cents = 1200 * (math.log(freq / saFreq) / math.ln2);
    final int semiToneOffset = (cents / 100).round();
    final double centDeviation = cents - (semiToneOffset * 100);
    
    final int octave = (semiToneOffset / 12).floor(); // Mandra, Madhya, Taar
    final int swaraIndex = ((semiToneOffset % 12) + 12) % 12;
    
    return SwaraResult(
      swara: swaraNames[swaraIndex],
      saptak: _getSaptakName(octave),
      deviationCents: centDeviation,
    );
  }
}`,
        result: "A functional, low-latency pitch tool that works for Bansuri, voice, and string instruments. Downloaded and actively used for acoustic riyaaz.",
        features: [
            "Real-time FFT pitch extraction from device microphone",
            "Swara mapping across three classical octaves (Mandra, Madhya, Taar)",
            "Configurable Sa frequency for instrument-specific calibration",
            "Visual swara feedback with deviation indicator",
            "Reference table of swaras and saptaks",
            "Debug mode for gain and buffer size tuning",
        ],
        link: "/projects/naadswar",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            download: "https://drive.google.com/uc?export=download&id=1VkXRROFYG7HVIse-xmvWeDH5XDb_vsbq",
            github: "https://github.com/Sushrutha05/NaadSwar",
            primary: { label: "Read Case Study", url: "/projects/naadswar", isExternal: false },
        },
    },
    {
        id: "fingersense",
        aliases: ["middle-finger-blur", "FingerSense"],
        number: "04",
        domain: "COMPUTER VISION",
        category: "Computer Vision",
        year: "2025",
        status: "released",
        statusLabel: "Released",
        title: "FingerSense",
        subtitle: "Real-Time Webcam Gesture Censorship Filter via MediaPipe & OpenCV",
        tags: ["Python", "OpenCV", "MediaPipe", "Real-Time", "Gesture Recognition"],
        shortTags: "Python · OpenCV · MediaPipe",
        image: "/fingersense/FingerSenseDemo.png",
        imageFallback: null,
        imageCaption: "FingerSense temporal gesture voting and real-time Gaussian ROI blur mask",
        imageBadge: "OpenCV + MediaPipe",
        homeDescription: "Real-time webcam filter that detects the middle finger gesture using 21 3D hand landmarks and applies temporal history voting to smoothly censor the region with Gaussian blur.",
        description: "FingerSense uses OpenCV and MediaPipe 3D hand tracking to detect when a middle finger gesture is presented to a live video stream. It incorporates a rolling gesture-history voting algorithm to eliminate single-frame detection flicker, then computes an adaptive localized region-of-interest mask to apply an in-frame Gaussian blur without cloud processing.",
        specs: [
            { label: "Frameworks", value: "OpenCV & MediaPipe (Python)" },
            { label: "Tracking", value: "21 3D Hand Landmarks" },
            { label: "Stabilization", value: "Rolling Temporal History Voting" },
            { label: "Latency", value: "< 30ms per frame at 720p" },
        ],
        problem: "Manual censorship of offensive gestures during live video streams or video calls is error-prone, distracting, and impossible in real time. Naive single-frame computer vision detectors suffer from frequent flicker and false positives during normal hand transitions, creating jarring video artifacts.",
        idea: "Leverage MediaPipe's high-speed 21-point hand landmark model to evaluate relative joint geometry (middle finger TIP relative to PIP while adjacent fingers remain curled). Combine this with a rolling temporal gesture-history voting window to stabilize detection across frames, generating a localized convex bounding mask for smooth in-frame Gaussian blur via OpenCV.",
        engineering: "Pipeline: captures raw webcam frames, extracts 3D landmark coordinates, and checks finger extension criteria (tip Y-coordinate lower than PIP joint while index, ring, and pinky tips remain below their respective joints). A deque history buffer of N frames smooths confidence scores before toggling the blur state. When active, an adaptive bounding region around the detected middle finger is extracted with dynamic margin padding, blurred via cv2.GaussianBlur with kernel proportional to hand distance, and blended back into the output frame buffer.",
        codeSnippet: `# Real-time middle finger gesture classifier with temporal history smoothing
import cv2
import mediapipe as mp
from collections import deque

class GestureFilter:
    def __init__(self, history_len=7, threshold=0.7):
        self.history = deque(maxlen=history_len)
        self.threshold = threshold
        self.mp_hands = mp.solutions.hands.Hands(
            max_num_hands=2, min_detection_confidence=0.7
        )

    def is_middle_finger_extended(self, landmarks):
        # Finger is extended if TIP is above PIP joint (lower Y coordinate)
        middle_extended = landmarks[12].y < landmarks[10].y
        index_curled = landmarks[8].y > landmarks[6].y
        ring_curled = landmarks[16].y > landmarks[14].y
        pinky_curled = landmarks[20].y > landmarks[18].y
        return middle_extended and index_curled and ring_curled and pinky_curled

    def apply_censorship(self, frame, x1, y1, x2, y2):
        roi = frame[y1:y2, x1:x2]
        if roi.size == 0:
            return frame
        # Adaptive kernel size for smooth real-time Gaussian blur
        ksize = (max(15, (x2 - x1) // 3 | 1), max(15, (y2 - y1) // 3 | 1))
        blurred = cv2.GaussianBlur(roi, ksize, 30)
        frame[y1:y2, x1:x2] = blurred
        return frame`,
        result: "Reliably eliminates detection flicker during rapid hand gestures, maintaining 30+ FPS at 720p stream resolution with zero cloud dependencies.",
        features: [
            "21-point 3D hand landmark extraction via MediaPipe Hands",
            "Temporal gesture history voting buffer eliminating single-frame flicker",
            "Adaptive ROI Gaussian blur proportional to hand depth and distance",
            "Resilient to partial occlusion, hand rotation, and changing lighting",
            "Completely local processing with zero telemetry or cloud transmission",
        ],
        link: "/projects/fingersense",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            github: "https://github.com/Sushrutha05/FingerSense",
            primary: { label: "Read Case Study", url: "/projects/fingersense", isExternal: false },
        },
    },
];

export const utilityProjects = [
    {
        id: "tabkeep",
        aliases: ["TabKeep"],
        number: "05",
        domain: "BROWSER EXTENSION",
        category: "Browser Extension / Productivity",
        year: "2024",
        status: "released",
        statusLabel: "Released",
        title: "TabKeep",
        subtitle: "Lightweight Browser Extension for Saving, Organizing, and Restoring Tab Sessions",
        description: "Turn browser chaos into calm — save, organize, and restore tabs across devices with a lightweight JavaScript Manifest V3 browser extension.",
        stack: "JavaScript · Chrome API · Tab Management",
        tags: ["JavaScript", "Browser Extension", "Chrome Storage API", "Tab Management"],
        shortTags: "JavaScript · Extension · Tabs",
        image: "/tabkeep/screenshot.png",
        imageFallback: null,
        imageCaption: "TabKeep Manifest V3 session snapshot and local storage restore manager",
        imageBadge: "Chrome Extension",
        specs: [
            { label: "Runtime", value: "Manifest V3 Service Worker" },
            { label: "Storage", value: "chrome.storage.local (Zero Telemetry)" },
            { label: "Interaction", value: "Fuzzy Filter Popup & Keyboard Triggers" },
            { label: "Memory Idle", value: "0 MB RAM (Service Worker unloads)" },
        ],
        problem: "Developers and researchers frequently keep dozens or hundreds of browser tabs open across multiple windows to avoid losing context. Commercial session managers are bloated with telemetry, track user browsing history, or enforce proprietary cloud logins just to save a local tab list.",
        idea: "Build a clean, transparent JavaScript Manifest V3 browser extension that serializes open browser tabs into structured JSON session records, persisting them locally via chrome.storage.local with instant one-click restoration and keyboard shortcuts.",
        engineering: "Designed around Manifest V3 event-driven service workers. When a session save is triggered, the background worker invokes chrome.tabs.query({ currentWindow: true }), extracting titles, URLs, pinned states, and favicons into a compressed snapshot. Snapshots are indexed and persisted in chrome.storage.local. The extension popup provides sub-millisecond filtering across saved workspaces, with one-click restoration via chrome.windows.create, recreating the complete tab layout without leaking browsing history.",
        codeSnippet: `// background.js — Manifest V3 session snapshot & serialization
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'SAVE_SESSION') {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const sessionData = {
        id: crypto.randomUUID(),
        name: request.sessionName || \`Session \${new Date().toLocaleTimeString()}\`,
        timestamp: Date.now(),
        tabCount: tabs.length,
        tabs: tabs.map(t => ({
          title: t.title,
          url: t.url,
          favIconUrl: t.favIconUrl || '',
          pinned: t.pinned
        }))
      };

      chrome.storage.local.get(['savedSessions'], (res) => {
        const sessions = res.savedSessions || [];
        sessions.unshift(sessionData);
        chrome.storage.local.set({ savedSessions: sessions }, () => {
          sendResponse({ success: true, count: tabs.length });
        });
      });
    });
    return true; // Keep message channel open for async response
  }
});`,
        result: "Eliminates browser memory hogging during deep research workflows, allowing instant archiving and recovery of complex multi-tab workspaces.",
        features: [
            "Manifest V3 compliant event-driven architecture with zero idle memory consumption",
            "Local storage persistence with zero analytics, tracking, or remote network calls",
            "One-click complete window restoration preserving pinned tab state",
            "Instant keyword and title search across all archived browsing sessions",
            "Keyboard shortcuts for lightning-fast tab archiving without opening menus",
        ],
        link: "/projects/tabkeep",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            github: "https://github.com/Sushrutha05/TabKeep",
            primary: { label: "Read Case Study", url: "/projects/tabkeep", isExternal: false },
        },
    },
    {
        id: "leetgit-bot",
        aliases: ["LeetGit-Bot"],
        number: "06",
        domain: "DISCORD AUTOMATION",
        category: "Bots / Productivity",
        year: "2024",
        status: "released",
        statusLabel: "Released",
        title: "LeetGit-Bot",
        subtitle: "Discord Automation Bot Tracking LeetCode Milestones & GitHub Commits",
        description: "A Discord bot that tracks LeetCode progress and monitors GitHub repositories for new commits, built with discord.py, AsyncIO, and SQLite.",
        stack: "Python · discord.py · SQLite · AsyncIO",
        tags: ["Python", "discord.py", "SQLite", "AsyncIO", "Automation"],
        shortTags: "Python · discord.py · SQLite",
        image: "/leetgitbot/image.png",
        imageFallback: null,
        imageCaption: "LeetGit-Bot async polling pipeline and embed digest generator",
        imageBadge: "Python AsyncIO",
        specs: [
            { label: "Platform", value: "Discord (discord.py)" },
            { label: "Storage", value: "Local SQLite with connection caching" },
            { label: "Scheduler", value: "discord.ext.tasks async event loop" },
            { label: "Integrations", value: "LeetCode public telemetry & GitHub API" },
        ],
        problem: "Peer coding groups and competitive programming cohorts often struggle with daily accountability. Checking individual LeetCode profiles or following GitHub commits manually across team members is tedious and inconsistent.",
        idea: "Provide a unified, self-hosted Discord automation bot that monitors configured user profiles and repositories on an asynchronous cron loop, posting automated achievement alerts, streak milestones, and commit digests directly to Discord channels.",
        engineering: "Developed with Python and discord.py utilizing asynchronous background workers (discord.ext.tasks.loop). Queries LeetCode's public GraphQL endpoint for total solved problems, difficulty breakdowns (Easy/Medium/Hard), and daily streak updates. Concurrently watches GitHub repository event feeds for new commits. State is persisted in an indexed SQLite database to ensure idempotency and prevent duplicate alerts upon bot restarts.",
        codeSnippet: `# bot.py — Async background task polling LeetCode submission progress
from discord.ext import tasks, commands
import aiohttp
import aiosqlite

class TrackerCog(commands.Cog):
    def __init__(self, bot):
        self.bot = bot
        self.check_submissions.start()

    @tasks.loop(minutes=30)
    async def check_submissions(self):
        async with aiosqlite.connect("tracker.db") as db:
            async with db.execute("SELECT user_id, leetcode_user, last_count FROM users") as cursor:
                async for uid, username, last_count in cursor:
                    stats = await self.fetch_leetcode_stats(username)
                    if stats and stats['totalSolved'] > last_count:
                        diff = stats['totalSolved'] - last_count
                        channel = self.bot.get_channel(ANNOUNCE_CHANNEL_ID)
                        await channel.send(
                            f"🎉 <@{uid}> just solved **{diff}** new LeetCode problem(s)! "
                            f"(Total: {stats['totalSolved']} | Streak: {stats['streak']} days)"
                        )
                        await db.execute(
                            "UPDATE users SET last_count = ? WHERE user_id = ?",
                            (stats['totalSolved'], uid)
                        )
                        await db.commit()`,
        result: "Provides reliable, hands-off peer accountability for coding cohorts with automated progress digests and real-time commit broadcasting.",
        features: [
            "Automated background polling with configurable interval schedules",
            "Discord rich embed notifications with difficulty breakdowns and streak counters",
            "GitHub commit monitoring with direct commit URL links and author tags",
            "Zero-maintenance SQLite database with automatic schema migrations",
            "Error-resilient async HTTP connection pooling with rate-limit backoff",
        ],
        link: "/projects/leetgit-bot",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            github: "https://github.com/Sushrutha05/LeetGit-Bot",
            primary: { label: "Read Case Study", url: "/projects/leetgit-bot", isExternal: false },
        },
    },
    {
        id: "book-search",
        aliases: ["Book-Search"],
        number: "07",
        domain: "SYSTEMS CLI",
        category: "Systems / Utilities",
        year: "2024",
        status: "released",
        statusLabel: "Released",
        title: "Book-Search",
        subtitle: "High-Performance C++ Utility for Indexing & Searching Local Book Libraries",
        description: "A lightweight C++ project providing a personal book cataloging and search tool with an in-memory inverted index, file-based persistence, and rapid text querying.",
        stack: "C++ · STL · Inverted Index · File I/O",
        tags: ["C++", "CLI", "File I/O", "Indexing", "Search"],
        shortTags: "C++ · CLI · File I/O",
        image: null,
        imageFallback: null,
        imageCaption: "Book-Search C++ inverted index lookup and catalog serialization",
        imageBadge: "C++ STL",
        specs: [
            { label: "Language", value: "Standard C++ (STL only)" },
            { label: "Indexing", value: "In-memory token inverted index" },
            { label: "Storage", value: "Delimited flat-file serialization" },
            { label: "Memory", value: "< 5 MB resident memory" },
        ],
        problem: "Users who maintain personal reading lists, technical books, and digital document references often don't want heavy desktop software or Electron apps that consume hundreds of megabytes of RAM just to search local text metadata.",
        idea: "Build a minimal, zero-dependency C++ CLI utility that indexes book metadata into an in-memory inverted index for sub-millisecond keyword queries, backed by simple flat-file on-disk persistence.",
        engineering: "Implemented in standard C++ utilizing STL containers (std::unordered_map, std::vector, std::string) and custom string tokenization routines. Metadata is stored in a clean delimiter-separated on-disk format, loaded directly into an indexed hash structure upon execution for O(1) keyword and author lookups. Provides simple CLI commands for adding entries, listing collections, and executing instant multi-term search queries.",
        codeSnippet: `// book_index.cpp — In-memory token inverted indexing and keyword search
#include <iostream>
#include <fstream>
#include <sstream>
#include <vector>
#include <unordered_map>
#include <string>

struct Book {
    int id;
    std::string title;
    std::string author;
    std::string isbn;
};

class BookIndex {
private:
    std::vector<Book> library;
    std::unordered_map<std::string, std::vector<int>> keywordIndex;

public:
    void indexBook(const Book& book) {
        int bookId = library.size();
        library.push_back(book);
        
        // Tokenize title and author for fast O(1) keyword indexing
        std::stringstream ss(book.title + " " + book.author);
        std::string token;
        while (ss >> token) {
            std::string clean = toLower(token);
            keywordIndex[clean].push_back(bookId);
        }
    }

    std::vector<Book> search(const std::string& query) {
        std::string cleanQuery = toLower(query);
        std::vector<Book> results;
        if (keywordIndex.count(cleanQuery)) {
            for (int id : keywordIndex[cleanQuery]) {
                results.push_back(library[id]);
            }
        }
        return results;
    }
};`,
        result: "Instantaneous CLI keyword searches across local collections with sub-millisecond query latency and zero external dependencies.",
        features: [
            "Pure C++ implementation with zero external runtime dependencies",
            "Inverted index data structure providing sub-millisecond keyword lookups",
            "Simple flat-file on-disk persistence for portable library backups",
            "Clean CLI interface for searching, adding, and reviewing catalog entries",
            "Tiny memory footprint (< 5 MB resident RAM) suitable for any terminal workflow",
        ],
        link: "/projects/book-search",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            github: "https://github.com/Sushrutha05/Book-Search",
            primary: { label: "Read Case Study", url: "/projects/book-search", isExternal: false },
        },
    },
    {
        id: "timer",
        aliases: ["Timer"],
        number: "08",
        domain: "SYSTEMS UTILITY",
        category: "Systems / Utilities",
        year: "2024",
        status: "released",
        statusLabel: "Released",
        title: "Timer",
        subtitle: "Nanosecond-Precision Monotonic Timing & Benchmark Helper in C",
        description: "A compact C project providing timing utilities, high-resolution interval measurements, and micro-benchmarking helpers with zero runtime overhead.",
        stack: "C · POSIX · High-Resolution Clocks",
        tags: ["C", "POSIX", "Benchmarking", "System Calls", "Timing"],
        shortTags: "C · POSIX · Timer",
        image: null,
        imageFallback: null,
        imageCaption: "Timer high-resolution POSIX clock_gettime interval benchmarking routine",
        imageBadge: "Pure C",
        specs: [
            { label: "Standard", value: "ISO C99 / POSIX.1-2001" },
            { label: "Clock Source", value: "CLOCK_MONOTONIC_RAW" },
            { label: "Resolution", value: "Sub-microsecond (Nanosecond scale)" },
            { label: "Overhead", value: "< 25 CPU cycles per call" },
        ],
        problem: "Developers evaluating algorithms, cache-miss penalties, or inner loop optimizations need precise, monotonic time intervals. High-level language timers introduce garbage collector jitter and wall-clock skew that corrupt benchmark measurements.",
        idea: "Provide a minimal, header-and-implementation C timing library wrapping high-resolution monotonic operating system timers for measuring elapsed intervals with nanosecond precision.",
        engineering: "Wraps POSIX clock_gettime(CLOCK_MONOTONIC_RAW) on Linux/Unix systems to measure true hardware time unaffected by NTP frequency adjustments. Computes precise elapsed nanoseconds across start/stop boundaries with normalization for nanosecond carry-over. Provides lightweight lap and delta accumulators designed to measure inner loops without inducing cache eviction.",
        codeSnippet: `// timer.c — High-resolution monotonic timing benchmark utilities
#define _POSIX_C_SOURCE 199309L
#include <time.h>
#include <stdint.h>

typedef struct {
    struct timespec start_ts;
    struct timespec stop_ts;
    uint64_t elapsed_ns;
} BenchmarkTimer;

void timer_start(BenchmarkTimer* timer) {
    clock_gettime(CLOCK_MONOTONIC_RAW, &timer->start_ts);
}

uint64_t timer_stop(BenchmarkTimer* timer) {
    clock_gettime(CLOCK_MONOTONIC_RAW, &timer->stop_ts);
    uint64_t sec = timer->stop_ts.tv_sec - timer->start_ts.tv_sec;
    int64_t nsec = timer->stop_ts.tv_nsec - timer->start_ts.tv_nsec;
    if (nsec < 0) {
        sec -= 1;
        nsec += 1000000000L;
    }
    timer->elapsed_ns = (sec * 1000000000ULL) + nsec;
    return timer->elapsed_ns;
}`,
        result: "Provides micro-benchmark telemetry with nanosecond precision and minimal measurement overhead across systems programming projects.",
        features: [
            "CLOCK_MONOTONIC_RAW clock source immunity to NTP clock skew",
            "Nanosecond-level resolution for profiling performance-critical inner loops",
            "Single header-and-source structure with zero external dependencies",
            "Lightweight lap accumulators for multiple benchmark iterations",
            "Clean C API compatible with both C99 and modern C++ projects",
        ],
        link: "/projects/timer",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            github: "https://github.com/Sushrutha05/Timer",
            primary: { label: "Read Case Study", url: "/projects/timer", isExternal: false },
        },
    },
    {
        id: "intent",
        number: "09",
        domain: "PERSISTENCE",
        category: "Product / Mobile",
        year: "2025",
        status: "in-development",
        statusLabel: "In Development",
        title: "InTent",
        subtitle: "Offline-First Student Network with Progressive Profile Unlock Mechanics",
        description: "Offline-first student network with deliberate intent-driven matchmaking. Profiles unlock progressively after 5 substantive exchanges.",
        stack: "Flutter · Supabase · Dart",
        tags: ["Flutter", "Supabase", "Dart", "Realtime", "Mobile"],
        shortTags: "Flutter · Supabase · Dart",
        image: null,
        imageFallback: null,
        imageCaption: "InTent progressive unlock architecture and verified student matchmaking",
        imageBadge: "Flutter WIP",
        specs: [
            { label: "Frontend", value: "Flutter & Dart" },
            { label: "Backend", value: "Supabase Auth & Realtime" },
            { label: "Unlock Threshold", value: "5 substantive message exchanges" },
            { label: "Security", value: "Row-Level Security (RLS) policies" },
        ],
        problem: "Every existing student network and social app defaults to the same mechanic: browse profiles, tap like or connect, match (or don't). The profile — photo, name, interests — is always the first thing you see. This creates a filtering dynamic based on presentation rather than actual compatibility. You filter before you talk.",
        idea: "Reverse the order. The \"intent\" — what you're looking for, what you're working on — is visible. The person's full profile isn't, until you've actually had a conversation. Five meaningful exchanges is the threshold. After that, the profile unlocks. Connection is earned by talking, not by looking right.",
        engineering: "Solo-built Flutter frontend with Supabase backend (auth, realtime messaging, database). The unlock mechanic is tracked server-side: a conversation's message count is evaluated against the threshold before the profile visibility flag flips. The intent-setting UI is deliberately the onboarding centrepiece — it's the first thing you publish, not your profile photo.",
        codeSnippet: `// Server-side evaluation of progressive profile unlock threshold
Future<bool> checkConversationUnlock(String conversationId) async {
  final countResponse = await supabase
      .from('messages')
      .select('sender_id')
      .eq('conversation_id', conversationId);
      
  final userAExchanges = countResponse.where((m) => m['sender_id'] == userAId).length;
  final userBExchanges = countResponse.where((m) => m['sender_id'] == userBId).length;

  // Both participants must contribute at least 5 meaningful exchanges
  if (userAExchanges >= 5 && userBExchanges >= 5) {
    await supabase
        .from('conversations')
        .update({'is_profile_unlocked': true})
        .eq('id', conversationId);
    return true;
  }
  return false;
}`,
        result: "Currently in active development. The core conversation mechanic and intent system are built; profile unlock flow is in progress.",
        features: [
            "Intent-first onboarding — what you're here for, before who you are",
            "Profile hidden until 5 conversation exchanges complete",
            "Student-only access (verified enrollment)",
            "Realtime messaging via Supabase",
            "Intent browsing and matching",
        ],
        link: "/projects/intent",
        isExternal: false,
        linkText: "CASE STUDY →",
        links: {
            github: "https://github.com/Sushrutha05",
            primary: { label: "Read Case Study", url: "/projects/intent", isExternal: false },
        },
    },
];

export const labProjects = [
    {
        id: 'cuda-experiments',
        title: 'CUDA Experiments',
        oneLiner: 'Micro-benchmarking GPU kernels, warp divergence, and shared memory bank conflicts on Ampere architecture.',
        tags: ['CUDA', 'C++20', 'Nsight Compute', 'PTX'],
        link: null,
        github: 'https://github.com/Sushrutha05',
        status: 'complete',
    },
    {
        id: 'spottosd',
        title: 'SpottoSD',
        oneLiner: 'Custom music downloader automating track retrieval, audio conversion, and metadata organization in Python.',
        tags: ['Python', 'Audio', 'Automation', 'CLI'],
        link: null,
        github: 'https://github.com/Sushrutha05/SpottoSD',
        status: 'complete',
    },
    {
        id: 'personal-book-library',
        title: 'Personal Book Library',
        oneLiner: 'C++ reading progress and cataloging manager storing reading status, tags, and notes locally.',
        tags: ['C++', 'Data', 'CLI', 'Storage'],
        link: null,
        github: 'https://github.com/Sushrutha05/Personal-Book-Library',
        status: 'complete',
    },
    {
        id: 'timetable_management',
        title: 'Timetable Management System',
        oneLiner: 'Java scheduling system providing timetable generation, schedule constraint checking, and conflict resolution.',
        tags: ['Java', 'Scheduling', 'Algorithms'],
        link: null,
        github: 'https://github.com/Sushrutha05/timetable_management',
        status: 'complete',
    },
    {
        id: 'pdf-app',
        title: 'PDF-APP',
        oneLiner: 'Python document utility converting multiple file formats into standardized PDF documents.',
        tags: ['Python', 'PDF', 'File Conversion'],
        link: null,
        github: 'https://github.com/Sushrutha05/PDF-APP',
        status: 'complete',
    },
    {
        id: 'iris-ml-comparision',
        title: 'Iris ML Model Comparison',
        oneLiner: 'Notebook evaluating decision boundaries, ROC curves, and cross-validation across classical classifiers.',
        tags: ['Jupyter', 'scikit-learn', 'Classification'],
        link: null,
        github: 'https://github.com/Sushrutha05/Iris-ML-Model-Comparision',
        status: 'complete',
    },
    {
        id: 'telco-churn',
        title: 'Telco Customer Churn Analysis',
        oneLiner: 'Exploratory data analysis, feature engineering, and predictive churn modeling on tabular telecommunications data.',
        tags: ['Python', 'Pandas', 'EDA', 'Data Science'],
        link: null,
        github: 'https://github.com/Sushrutha05/Telco-Customer-Churn',
        status: 'complete',
    },
    {
        id: 'esp32-mp3',
        title: 'ESP32 MP3 Player',
        oneLiner: 'Hardware MP3 player — ESP32 + I2S + Helix decoder. PCM stream over I2S to an external amplifier.',
        tags: ['C++', 'ESP32', 'I2S', 'Embedded', 'Audio'],
        link: null,
        github: 'https://github.com/Sushrutha05/ESP32-Audio-Player',
        status: 'complete',
    },
    {
        id: 'modcon',
        title: 'ModCon System',
        oneLiner: 'Modular game controller with hot-swappable hardware input blocks and custom I2C/SPI firmware.',
        tags: ['C++', 'Embedded', 'I2C', 'SPI', 'RP2040'],
        link: '/nexus-modular',
        github: null,
        status: 'complete',
    },
];

/**
 * Returns complete combined project list in canonical display order.
 */
export const getAllProjects = () => {
    return [
        ...featuredProjects,
        ...utilityProjects,
    ];
};

/**
 * Looks up any project by its unique slug ID or alias, merging all available fields.
 */
export const getProjectById = (id) => {
    if (!id) return null;
    const all = getAllProjects();
    const cleanId = id.toLowerCase();
    const found = all.find((p) => p.id.toLowerCase() === cleanId || (p.aliases && p.aliases.some(a => a.toLowerCase() === cleanId)));
    if (found) return found;

    // Check lab projects fallback
    const lab = labProjects.find((p) => p.id.toLowerCase() === cleanId);
    if (lab) {
        return {
            ...lab,
            description: lab.oneLiner,
            problem: lab.oneLiner,
            features: [],
            specs: [],
            links: { github: lab.github }
        };
    }
    return null;
};

export default {
    featuredProjects,
    utilityProjects,
    labProjects,
    getAllProjects,
    getProjectById,
    normalizeImagePath,
};
