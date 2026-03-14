'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Menu, Code, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { COURSES } from '../../courses/registry';

interface NavbarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    isSidebarCollapsed?: boolean;
    setIsSidebarCollapsed?: (collapsed: boolean) => void;
}

interface SearchResult {
    courseId: string;
    courseName: string;
    courseColor: string;
    courseBasePath: string;
    moduleId: string;
    moduleTitle: string;
    topicId: string;
    topicTitle: string;
    topicSlug: string;
}

export const Navbar: React.FC<NavbarProps> = ({
    sidebarOpen,
    setSidebarOpen,
    isSidebarCollapsed = false,
    setIsSidebarCollapsed
}) => {
    const [searchOpen, setSearchOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const pathname = usePathname() ?? '/';
    const router = useRouter();

    // Flatten courses to a searchable list
    const searchIndex = useMemo(() => {
        const index: SearchResult[] = [];
        COURSES.forEach(course => {
            course.modules.forEach(module => {
                module.topics.forEach(topic => {
                    index.push({
                        courseId: course.id,
                        courseName: course.name,
                        courseColor: course.color,
                        courseBasePath: course.basePath,
                        moduleId: module.id,
                        moduleTitle: module.title,
                        topicId: topic.id,
                        topicTitle: topic.title,
                        topicSlug: topic.slug || ''
                    });
                });
            });
        });
        return index;
    }, []);

    // Filter results
    const results = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const query = searchQuery.toLowerCase();
        return searchIndex.filter(item => 
            item.topicTitle.toLowerCase().includes(query) ||
            item.moduleTitle.toLowerCase().includes(query) ||
            item.courseName.toLowerCase().includes(query)
        ).slice(0, 8); // Limit to 8 results for better UX
    }, [searchQuery, searchIndex]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!isDropdownOpen || results.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && selectedIndex < results.length) {
                handleSelectResult(results[selectedIndex]);
            } else if (results.length > 0) {
                handleSelectResult(results[0]);
            }
        } else if (e.key === 'Escape') {
            setIsDropdownOpen(false);
            searchInputRef.current?.blur();
        }
    };

    const handleSelectResult = (result: SearchResult) => {
        setSearchQuery('');
        setIsDropdownOpen(false);
        setSearchOpen(false);
        setSelectedIndex(-1);
        if (result.topicSlug) {
            router.push(`${result.courseBasePath}/${result.topicSlug}`);
        } else {
            router.push(result.courseBasePath);
        }
    };

    return (
        <div className="flex flex-col w-full z-50 sticky top-0">
            {/* Top Bar - Global Navigation */}
            <div className="flex items-center justify-between bg-[#0b1a2b] h-[60px] px-4 text-white relative border-b border-white/15">
                <div className="flex items-center gap-4">

                    <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                        {/* Logo Placeholder */}
                        <div className="bg-gradient-to-br from-[#04AA6D] to-[#028A58] p-2 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Code size={28} className="text-white" />
                        </div>
                        <span className="font-extrabold text-2xl tracking-wide hidden sm:block bg-gradient-to-r from-[#04AA6D] via-[#2ecc71] to-[#04AA6D] bg-clip-text text-transparent group-hover:from-[#00cba9] group-hover:to-[#5ce69a] transition-all duration-300 font-sans">
                            Study The Skill
                        </span>
                        <span className="font-extrabold text-2xl tracking-wide sm:hidden bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent font-sans">
                            STS
                        </span>
                    </Link>

                    <nav className="hidden md:flex gap-1 ml-4 h-full items-center">
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    {/* Mobile Search Toggle */}
                    <button
                        onClick={() => setSearchOpen(!searchOpen)}
                        className="sm:hidden p-2 hover:bg-white/10 rounded"
                    >
                        <Search size={20} />
                    </button>

                    <div className={`
                        absolute sm:relative top-full left-0 w-full sm:w-auto bg-[#0b1a2b] sm:bg-transparent p-4 sm:p-0
                        ${searchOpen ? 'block' : 'hidden'} sm:block z-50 shadow-lg sm:shadow-none
                    `}>
                        <div className="relative" ref={dropdownRef}>
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Search modules, topics..."
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setIsDropdownOpen(true);
                                    setSelectedIndex(-1);
                                }}
                                onFocus={() => setIsDropdownOpen(true)}
                                onKeyDown={handleKeyDown}
                                className="bg-white/90 text-black px-4 py-1.5 rounded-full w-full sm:w-48 xl:w-60 focus:w-full sm:focus:w-56 xl:focus:w-80 transition-all outline-none text-sm placeholder:text-gray-500 shadow-inner"
                            />
                            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            
                            {/* Search Results Dropdown */}
                            {isDropdownOpen && searchQuery.trim() && (
                                <div className="absolute top-full right-0 mt-2 w-full sm:w-80 lg:w-96 max-h-[70vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden text-left z-50 flex flex-col font-sans">
                                    {results.length > 0 ? (
                                        <div className="flex flex-col py-2">
                                            {results.map((result, index) => (
                                                <button
                                                    key={`${result.courseId}-${result.topicId}-${index}`}
                                                    onClick={() => handleSelectResult(result)}
                                                    onMouseEnter={() => setSelectedIndex(index)}
                                                    className={`
                                                        flex flex-col px-4 py-2 hover:bg-gray-50 text-left w-full transition-colors border-l-4
                                                        ${selectedIndex === index ? 'bg-gray-100' : ''}
                                                    `}
                                                    style={{ borderLeftColor: result.courseColor }}
                                                >
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <span 
                                                            className="text-[10px] font-bold px-1.5 py-0.5 rounded text-white shadow-sm tracking-wider uppercase"
                                                            style={{ backgroundColor: result.courseColor }}
                                                        >
                                                            {result.courseName}
                                                        </span>
                                                        <span className="text-xs text-gray-400 font-medium truncate">
                                                            {result.moduleTitle}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center w-full mt-1">
                                                        <span className="text-sm font-semibold text-gray-800 truncate">
                                                            {result.topicTitle}
                                                        </span>
                                                        <ChevronRight size={14} className="text-gray-400 shrink-0 ml-2" />
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-8 px-4 text-center text-gray-500 flex flex-col items-center font-sans">
                                            <Search size={24} className="text-gray-300 mb-2" />
                                            <p className="text-sm font-medium text-gray-800">No topics found</p>
                                            <p className="text-xs text-gray-400 mt-1">Try searching for something else</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary Bar - Dynamic Course Links from Registry */}
            <div className="bg-[#0b1a2b] text-white overflow-x-auto whitespace-nowrap scrollbar-hide border-b border-white/15">
                <div className="flex px-2 items-center">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className={`md:hidden p-2 mr-1 hover:bg-white/10 rounded shrink-0 transition-colors ${sidebarOpen ? 'bg-white/20' : ''}`}
                    >
                        <Menu size={24} />
                    </button>
                    {COURSES.map((course) => {
                        const isActive = pathname.startsWith(course.basePath);
                        return (
                            <Link
                                href={course.basePath}
                                key={course.id}
                                className={`px-4 py-3 text-sm transition-colors font-bold block !text-white`}
                                style={{
                                    backgroundColor: isActive ? course.color : 'transparent',
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) e.currentTarget.style.backgroundColor = course.color + '80';
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                {course.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
