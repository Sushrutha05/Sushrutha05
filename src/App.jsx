import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';

// Primary pages
import HomePage from './pages/HomePage';
const ProjectsPage      = React.lazy(() => import('./pages/ProjectsPage'));
const AboutPage         = React.lazy(() => import('./pages/AboutPage'));
const ContactPage       = React.lazy(() => import('./pages/ContactPage'));

// Dedicated dynamic project detail page
const ProjectDetailPage = React.lazy(() => import('./pages/ProjectDetailPage'));

// Legacy full-page experiences (self-contained, no shared chrome)
const NaadSwarPremium   = React.lazy(() => import('./pages/NaadSwarPremium'));
const NexusModular      = React.lazy(() => import('./pages/NexusModular'));

// Fallback 404 page
const NotFoundPage      = React.lazy(() => import('./pages/NotFoundPage'));

import { ThemeProvider } from './context/ThemeContext';

const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF] dark:bg-[#131311] text-[#5E5E5A] dark:text-[#A09D94] font-mono text-xs uppercase tracking-wider">
        Loading...
    </div>
);

const MainContent = () => (
    <div className="min-h-screen bg-[#F5F4EF] dark:bg-[#131311] text-[#111111] dark:text-[#E8E6DF] transition-colors duration-250">
        <Suspense fallback={<PageLoader />}>
            <Routes>
                {/* Primary navigation routes */}
                <Route path="/"                      element={<HomePage />} />
                <Route path="/projects"              element={<ProjectsPage />} />
                <Route path="/about"                 element={<AboutPage />} />
                <Route path="/contact"               element={<ContactPage />} />

                {/* Dedicated case study page for individual projects */}
                <Route path="/projects/:id"          element={<ProjectDetailPage />} />

                {/* Legacy full-page experiences */}
                <Route path="/naadswar-premium"      element={<NaadSwarPremium />} />
                <Route path="/nexus-modular"         element={<NexusModular />} />

                {/* 404 catch-all */}
                <Route path="*"                      element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    </div>
);

function App() {
    return (
        <ThemeProvider>
            <Router>
                <LazyMotion features={domAnimation} strict>
                    <MainContent />
                </LazyMotion>
            </Router>
        </ThemeProvider>
    );
}

export default App;
