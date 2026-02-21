import React, { useState } from 'react';
import { Navbar } from './Layout/Navbar';
import { Sidebar } from './Sidebar/Sidebar';
import { Outlet, useLocation } from 'react-router-dom';
import { COURSES } from '../courses/registry';

export const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const location = useLocation();

    // Find the current course from URL
    const currentCourse = COURSES.find(c => location.pathname.startsWith(c.basePath)) || COURSES[0];

    const mainRef = React.useRef<HTMLElement>(null);

    // Scroll back to top when navigating to a new topic
    React.useEffect(() => {
        if (mainRef.current) {
            mainRef.current.scrollTo(0, 0);
        }
    }, [location.pathname]);

    return (
        <div className="flex flex-col h-screen bg-[#f8f9fa] text-slate-800 font-sans overflow-hidden">
            <Navbar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                isSidebarCollapsed={isSidebarCollapsed}
                setIsSidebarCollapsed={setIsSidebarCollapsed}
            />

            <div className="flex flex-1 overflow-hidden relative">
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
