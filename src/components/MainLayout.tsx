import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './Layout/Navbar';
import { Sidebar } from './Sidebar/Sidebar';
import { Outlet, useLocation } from 'react-router-dom';
import { COURSES } from '../courses/registry';

const DEFAULT_HEADER_HEIGHT = 110;

export const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [headerHeight, setHeaderHeight] = useState(DEFAULT_HEADER_HEIGHT);
    const location = useLocation();
    const headerRef = useRef<HTMLDivElement>(null);
    const mainRef = useRef<HTMLElement>(null);

    // Find the current course from URL
    const currentCourse = COURSES.find(c => location.pathname.startsWith(c.basePath)) || COURSES[0];

    // Measure header height so mobile sidebar aligns below it (no gap/overlap)
    useEffect(() => {
        const el = headerRef.current;
        if (!el) return;
        const ro = new ResizeObserver((entries) => {
            const { height } = entries[0]?.contentRect ?? { height: DEFAULT_HEADER_HEIGHT };
            setHeaderHeight(height);
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // Scroll back to top when navigating to a new topic
    useEffect(() => {
        if (mainRef.current) {
            mainRef.current.scrollTo(0, 0);
        }
    }, [location.pathname]);

    return (
        <div className="flex flex-col h-screen bg-[#f8f9fa] text-slate-800 font-sans overflow-hidden">
            <div ref={headerRef} className="shrink-0">
                <Navbar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    isSidebarCollapsed={isSidebarCollapsed}
                    setIsSidebarCollapsed={setIsSidebarCollapsed}
                />
            </div>

            <div
                className="flex flex-1 overflow-hidden relative"
                style={{ ['--header-height' as string]: `${headerHeight}px` }}
            >
                <Sidebar
                    isOpen={sidebarOpen}
                    onToggle={() => setSidebarOpen(!sidebarOpen)}
                    isCollapsed={isSidebarCollapsed}
                    modules={currentCourse.modules}
                    title={currentCourse.sidebarTitle}
                    basePath={currentCourse.basePath}
                    revisionPath={currentCourse.revisionPath}
                />

                <main ref={mainRef} className="flex-1 overflow-y-auto w-full relative">
                    {/* Paper texture overlay for the content area */}
                    <div className="min-h-full pb-20 md:p-0">
                        <Outlet context={{ isSidebarCollapsed, setIsSidebarCollapsed, sidebarOpen, setSidebarOpen }} />
                    </div>

                    {/* Footer Credit */}
                    <div className="w-full text-center py-4 text-xs text-slate-400 font-mono border-t border-slate-200 bg-white/50 backdrop-blur-sm z-10 relative">
                        Core Concept Mastery • {currentCourse.name} Module
                    </div>
                </main>
            </div>
        </div>
    );
};
