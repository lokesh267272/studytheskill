'use client';

import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Layout/Navbar';
import { Sidebar } from './Sidebar/Sidebar';
import { CourseConfig } from '../types';

const DEFAULT_HEADER_HEIGHT = 110;

export interface LayoutContextType {
    isSidebarCollapsed: boolean;
    setIsSidebarCollapsed: (collapsed: boolean) => void;
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const LayoutContext = createContext<LayoutContextType>({
    isSidebarCollapsed: false,
    setIsSidebarCollapsed: () => {},
    sidebarOpen: false,
    setSidebarOpen: () => {},
});

export function useLayoutContext() {
    return useContext(LayoutContext);
}

interface CourseLayoutProps {
    course: CourseConfig;
    children: React.ReactNode;
}

export function CourseLayout({ course, children }: CourseLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [headerHeight, setHeaderHeight] = useState(DEFAULT_HEADER_HEIGHT);
    const pathname = usePathname();
    const headerRef = useRef<HTMLDivElement>(null);
    const mainRef = useRef<HTMLElement>(null);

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

    useEffect(() => {
        if (mainRef.current) {
            mainRef.current.scrollTo(0, 0);
        }
    }, [pathname]);

    return (
        <LayoutContext.Provider value={{ isSidebarCollapsed, setIsSidebarCollapsed, sidebarOpen, setSidebarOpen }}>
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
                        modules={course.modules}
                        title={course.sidebarTitle}
                        basePath={course.basePath}
                        revisionPath={course.revisionPath}
                    />

                    <main ref={mainRef} className="flex-1 overflow-y-auto w-full relative">
                        <div className="min-h-full pb-20 md:p-0">
                            {children}
                        </div>

                        <div className="w-full text-center py-4 text-xs text-slate-400 font-mono border-t border-slate-200 bg-white/50 backdrop-blur-sm z-10 relative">
                            Core Concept Mastery • {course.name} Module
                        </div>
                    </main>
                </div>
            </div>
        </LayoutContext.Provider>
    );
}
