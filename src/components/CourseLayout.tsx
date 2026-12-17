'use client';

import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import Link from 'next/link';
import { AdSense } from './AdSense';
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
            {pathname?.startsWith(course.basePath + '/') && pathname !== course.revisionPath && <AdSense />}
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

                    <main ref={mainRef} className="min-w-0 flex-1 overflow-y-auto w-full relative">
                        <div className="min-h-full pb-20 md:p-0">
                            {children}
                        </div>

                        <footer className="flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-slate-200 bg-white px-4 py-5 text-sm text-slate-600">
                            <Link className="hover:underline" href="/about">About StudyTheSkill</Link>
                            <Link className="hover:underline" href="/privacy">Privacy Policy</Link>
                            <Link className="hover:underline" href="/about#corrections">Report a correction</Link>
                        </footer>
                    </main>
                </div>
            </div>
        </LayoutContext.Provider>
    );
}
