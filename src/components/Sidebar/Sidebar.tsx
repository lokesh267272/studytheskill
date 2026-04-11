'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Module, Topic } from '../../types';
import { CheckSquare } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onToggle: () => void;
    isCollapsed?: boolean;
    modules: Module[];
    title: React.ReactNode;
    subtitle?: string;
    basePath: string;
    revisionPath?: string;
}

export const Sidebar: React.FC<Props> = ({
    isOpen,
    onToggle,
    isCollapsed = false,
    modules,
    title,
    subtitle = "Core Concepts Mastery",
    basePath,
    revisionPath
}) => {
    const params = useParams();
    const topicSlug = params?.topicSlug as string | undefined;

    return (
        <>
            {/* Sidebar Container — on mobile use --header-height so no gap/overlap with header */}
            <div
                className={`
                    fixed left-0 z-40 bg-[#fdfdfd] border-black transform transition-all duration-300 ease-in-out overflow-y-auto overflow-x-hidden shadow-2xl md:shadow-none
                    top-[var(--header-height,110px)] sidebar-mobile-viewport
                    md:translate-x-0 md:relative md:top-0 md:h-[calc(100vh-110px)]
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    w-72 border-r-2
                    ${isCollapsed ? 'md:w-0 md:border-r-0 md:opacity-0 md:overflow-hidden' : 'md:opacity-100'}
                `}
            >
                <div className="p-6 border-b-2 border-black bg-yellow-300 sticky top-0 z-10">
                    <div className="text-2xl font-bold font-sans tracking-tight uppercase">{title}</div>
                    <p className="text-xs font-mono mt-2">{subtitle}</p>
                </div>

                <div className="p-4 pb-8 space-y-6">
                    {modules.map((module: Module) => (
                        <div key={module.id}>
                            <h3 className="font-bold text-xs uppercase text-slate-500 tracking-wider mb-3 flex items-center gap-2">
                                {module.priority === 1 && <span className="text-red-500">🔥</span>}
                                {module.title}
                            </h3>
                            <ul className="space-y-2 border-l-2 border-slate-200 ml-1 pl-2">
                                {module.topics.map((topic: Topic) => (
                                    <li key={topic.id}>
                                        <Link
                                            href={`${basePath}/${topic.slug}`}
                                            onClick={() => {
                                                if (window.innerWidth < 768) onToggle();
                                            }}
                                            className={`
                        text-left w-full text-sm py-2 px-2 rounded transition-colors block
                        ${topicSlug === topic.slug
                                                    ? 'bg-[#dbeafe] text-[#1e3a8a] font-bold border-l-4 border-blue-600'
                                                    : 'text-[#1e3a8a] hover:bg-slate-100 hover:text-black'}
                      `}
                                        >
                                            {topic.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {revisionPath && (
                        <div className="pt-4 border-t-2 border-dashed border-slate-300">
                            <Link
                                href={revisionPath}
                                onClick={() => {
                                    if (window.innerWidth < 768) onToggle();
                                }}
                                className={`w-full text-left font-bold flex items-center gap-2 p-3 rounded transition-all ${topicSlug === 'revision' ? 'bg-green-100 text-green-800 border-l-4 border-green-600' : 'hover:bg-gray-100'}`}
                            >
                                <CheckSquare size={18} />
                                Final Revision Checklist
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Backdrop for mobile — starts below header to match sidebar */}
            {isOpen && (
                <div
                    className="fixed inset-x-0 bottom-0 bg-black/20 backdrop-blur-sm z-30 md:hidden top-[var(--header-height,110px)]"
                    onClick={onToggle}
                    aria-hidden
                />
            )}
        </>
    );
};
