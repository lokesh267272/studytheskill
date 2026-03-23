'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { COURSES } from '../courses/registry';
import {
    Code, Search, ChevronRight, BookOpen, Languages, Zap,
    FlaskConical, MonitorPlay, Database, Binary, ArrowRight,
    GraduationCap, Layers, BrainCircuit, Trophy, FileText, Cpu, Clock,
    Menu, X
} from 'lucide-react';

const MODULE_COLORS = [
    'bg-emerald-100', 'bg-sky-100', 'bg-amber-100', 'bg-rose-100',
    'bg-violet-100', 'bg-teal-100', 'bg-orange-100', 'bg-cyan-100',
    'bg-lime-100', 'bg-pink-100',
];

export default function LandingPage() {
    const router = useRouter();
    const pathname = usePathname() ?? '/';
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFocused, setSearchFocused] = useState(false);
    const [activeCourseTab, setActiveCourseTab] = useState<'dbms' | 'dsa' | 'python' | 'html'>('dbms');
    const [menuOpen, setMenuOpen] = useState(false);

    const allTopics = useMemo(() => {
        const topics: { title: string; slug: string; courseName: string; basePath: string; moduleName: string }[] = [];
        COURSES.forEach(course => {
            course.modules.forEach(mod => {
                mod.topics.forEach(topic => {
                    topics.push({
                        title: topic.title,
                        slug: topic.slug || '',
                        courseName: course.name,
                        basePath: course.basePath,
                        moduleName: mod.title,
                    });
                });
            });
        });
        return topics;
    }, []);

    const searchResults = useMemo(() => {
        if (searchQuery.length < 2) return [];
        const q = searchQuery.toLowerCase();
        return allTopics.filter(t =>
            t.title.toLowerCase().includes(q) || t.moduleName.toLowerCase().includes(q)
        ).slice(0, 8);
    }, [searchQuery, allTopics]);

    const activeCourse = COURSES.find(c => c.id === activeCourseTab) || COURSES[0];

    const [showBelowFold, setShowBelowFold] = useState(false);
    useEffect(() => {
        const id = requestAnimationFrame(() => setShowBelowFold(true));
        return () => cancelAnimationFrame(id);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchResults.length > 0) {
            router.push(`${searchResults[0].basePath}/${searchResults[0].slug}`);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa]">
            {/* ══════════════ STICKY NAVBAR ══════════════ */}
            <div className="sticky top-0 z-50">
                {/* Navbar */}
                <nav className="bg-[#0b1a2b] backdrop-blur-md border-b border-white/15 text-white">
                    <div className="flex items-center justify-between h-[60px] max-w-5xl mx-auto px-6 sm:px-8">
                        <Link href="/" className="flex items-center gap-2 group">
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
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                aria-label="Toggle menu"
                            >
                                {menuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                            <Link href="/about" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">
                                About us
                            </Link>
                            <Link href="/privacy" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">
                                Privacy Policy
                            </Link>
                        </div>
                    </div>

                    {/* Hamburger Dropdown */}
                    {menuOpen && (
                        <div className="absolute top-[60px] left-0 right-0 bg-[#0b1a2b] border-t border-white/5 shadow-2xl z-40">
                            <div className="max-w-5xl mx-auto px-6 py-4 space-y-1">
                                <Link
                                    href="/about"
                                    onClick={() => setMenuOpen(false)}
                                    className="sm:hidden flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group mb-2"
                                >
                                    <div className="w-3 h-3 rounded-full shrink-0 bg-slate-400" />
                                    <span className="text-sm font-bold text-white group-hover:text-slate-200 transition-colors">About us</span>
                                    <ChevronRight size={14} className="text-slate-500 ml-auto group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Available Courses</p>
                                {COURSES.map((course) => (
                                    <Link
                                        href={course.basePath}
                                        key={course.id}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group"
                                    >
                                        <div
                                            className="w-3 h-3 rounded-full shrink-0"
                                            style={{ backgroundColor: course.color }}
                                        />
                                        <span className="text-sm font-bold text-white group-hover:text-[#2ecc71] transition-colors">
                                            {course.name}
                                        </span>
                                        <ChevronRight size={14} className="text-slate-500 ml-auto group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </nav>

                {/* Secondary Bar - Course Links */}
                <div className="bg-[#0b1a2b] text-white overflow-x-auto whitespace-nowrap scrollbar-hide border-b border-white/15">
                    <div className="flex px-2 max-w-5xl mx-auto">
                        {COURSES.map((course) => {
                            const isActive = pathname.startsWith(course.basePath);
                            return (
                                <Link
                                    href={course.basePath}
                                    key={course.id}
                                    className="px-4 py-3 text-sm transition-colors font-bold block !text-white"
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
            </div>{/* end sticky wrapper */}

            <main>
                {/* ══════════════ HERO (dark section) ══════════════ */}
                <div className="bg-[#0b1a2b] text-white">
                    <section className="relative overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                        <div className="relative max-w-4xl mx-auto text-center px-4 pt-16 pb-24 md:pt-24 md:pb-32">
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-4">
                                Learn <span className="bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent">CS</span> Visually
                            </h1>
                            <p className="text-lg sm:text-xl text-green-300 font-semibold mb-8 max-w-2xl mx-auto">
                                Free interactive DBMS & DSA tutorials with hand-drawn visuals, step-by-step animations, and quizzes.
                            </p>

                            {/* Search */}
                            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto mb-6">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setSearchFocused(true)}
                                    onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                                    placeholder="Search topics... e.g. Normalization, Linked Lists"
                                    className="w-full px-5 py-3.5 pr-14 rounded-full bg-white text-slate-800 text-base outline-none shadow-lg border-2 border-transparent focus:border-[#04AA6D] transition-colors"
                                />
                                <button type="submit" aria-label="Search" className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#047857] hover:bg-[#065f46] text-white p-2.5 rounded-full transition-colors">
                                    <Search size={20} />
                                </button>

                                {searchFocused && searchResults.length > 0 && (
                                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                                        {searchResults.map((r, i) => (
                                            <Link
                                                key={i}
                                                href={`${r.basePath}/${r.slug}`}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-left transition-colors border-b border-slate-100 last:border-0"
                                            >
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${r.courseName === 'DBMS' ? 'bg-[#047857]' : 'bg-[#c2410c]'}`}>
                                                    {r.courseName}
                                                </span>
                                                <div className="min-w-0">
                                                    <div className="text-sm font-semibold text-slate-800 truncate">{r.title}</div>
                                                    <div className="text-xs text-slate-400 truncate">{r.moduleName}</div>
                                                </div>
                                                <ChevronRight size={14} className="text-slate-300 ml-auto shrink-0" />
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </form>

                            <Link href="/dbms/what-is-dbms" className="text-green-300 hover:text-white underline underline-offset-4 text-sm font-medium transition-colors">
                                Not sure where to begin? Start with DBMS Basics →
                            </Link>
                        </div>

                        {/* Wave divider */}
                        <div className="absolute bottom-0 left-0 right-0">
                            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
                                <path d="M0 60L48 53.3C96 46.7 192 33.3 288 28.3C384 23.3 480 26.7 576 33.3C672 40 768 50 864 50C960 50 1056 40 1152 33.3C1248 26.7 1344 23.3 1392 21.7L1440 20V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z" fill="#f0fdf9" />
                            </svg>
                        </div>
                    </section>
                </div>{/* end hero dark section */}
            </main>

            {showBelowFold && (<>
                {/* ══════════════ DBMS COURSE SHOWCASE ══════════════ */}
                <section className="bg-[#f0fdf9] py-16 md:py-24" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 700px' }}>
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-block bg-[#047857] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
                                    Course 1
                                </div>
                                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 mb-3">DBMS</h2>
                                <p className="text-xl text-slate-600 font-medium mb-2">Database Management Systems</p>
                                <p className="text-slate-500 mb-6 max-w-md mx-auto lg:mx-0">
                                    Master ER diagrams, normalization (1NF–5NF), SQL, ACID properties, indexing, and more through interactive whiteboard animations.
                                </p>
                                <div className="flex items-center gap-3 text-sm text-slate-500 mb-8 justify-center lg:justify-start">
                                    <span className="flex items-center gap-1"><BookOpen size={14} /> 10 Modules</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="flex items-center gap-1"><Layers size={14} /> 26 Topics</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="flex items-center gap-1"><MonitorPlay size={14} /> Animations</span>
                                </div>
                                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                    <Link href="/dbms/what-is-dbms" className="px-6 py-3 bg-[#047857] hover:bg-[#065f46] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2">
                                        Start Learning <ArrowRight size={16} />
                                    </Link>
                                    <Link href="/dbms/dbms-learning-roadmap" className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 transition-all">
                                        View Roadmap
                                    </Link>
                                    <Link href="/dbms/revision" className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 transition-all">
                                        Flashcards
                                    </Link>
                                </div>
                            </div>

                            {/* DBMS Preview Card */}
                            <div className="flex-1 max-w-lg w-full">
                                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                                    <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-2">
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-400" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                            <div className="w-3 h-3 rounded-full bg-green-400" />
                                        </div>
                                        <span className="text-xs text-slate-400 ml-2 font-mono">Interactive Whiteboard</span>
                                    </div>
                                    <div className="p-6">
                                        <div className="text-center mb-4">
                                            <div className="text-sm font-bold text-slate-500 mb-1">Legacy: File System Mode</div>
                                            <div className="text-xs text-slate-600">Goal: Find &apos;Student: John&apos; in the pile.</div>
                                        </div>
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-200">
                                                <div className="grid grid-cols-4 gap-2">
                                                    {[...Array(8)].map((_, i) => (
                                                        <div key={i} className="flex flex-col items-center justify-center gap-0.5 w-10 h-12 bg-white rounded-md border border-slate-200 shadow-sm">
                                                            <FileText size={18} className="text-slate-400" strokeWidth={2} />
                                                            <span className="text-[9px] text-slate-400 font-medium">{i + 1}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg overflow-hidden shadow-sm min-w-[100px]">
                                                <div className="bg-emerald-100/80 px-2 py-1.5 flex items-center justify-center gap-1.5">
                                                    <Cpu size={12} className="text-emerald-700" />
                                                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide">System</span>
                                                </div>
                                                <div className="p-2.5 space-y-2">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="text-[10px] text-emerald-700 font-medium">Status</span>
                                                        <span className="text-[10px] font-bold text-amber-800 font-mono">IDLE</span>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-2">
                                                        <Clock size={10} className="text-emerald-600 shrink-0" />
                                                        <span className="text-[10px] font-mono text-emerald-700">0ms</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex justify-center gap-3">
                                            <Link href="/dbms/what-is-dbms" className="px-4 py-2 bg-[#047857] text-white text-sm font-bold rounded-lg hover:bg-[#065f46] transition-colors">
                                                Try Interactive Demo →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════ DSA COURSE SHOWCASE ══════════════ */}
                <section className="bg-[#fff7ed] py-16 md:py-24" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 700px' }}>
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-16">
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-block bg-[#c2410c] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
                                    Course 2
                                </div>
                                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 mb-3">DSA</h2>
                                <p className="text-xl text-slate-600 font-medium mb-2">Data Structures & Algorithms</p>
                                <p className="text-slate-600 mb-6 max-w-md mx-auto lg:mx-0">
                                    Visual guides to arrays, linked lists, stacks, queues, trees, hashing, and searching with interactive code visualizations and quizzes.
                                </p>
                                <div className="flex items-center gap-3 text-sm text-slate-600 mb-8 justify-center lg:justify-start">
                                    <span className="flex items-center gap-1"><BookOpen size={14} /> 9 Modules</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="flex items-center gap-1"><Layers size={14} /> 60 Topics</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="flex items-center gap-1"><Binary size={14} /> Code Visuals</span>
                                </div>
                                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                    <Link href="/dsa/module-1-time-space-complexity-1-time-complexity" className="px-6 py-3 bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2">
                                        Start Learning <ArrowRight size={16} />
                                    </Link>
                                    <Link href="/dsa/roadmap-learning-path-learning-roadmap" className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 transition-all">
                                        View Roadmap
                                    </Link>
                                </div>
                            </div>

                            {/* DSA Preview Card */}
                            <div className="flex-1 max-w-lg w-full">
                                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                                    <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-2">
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-400" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                            <div className="w-3 h-3 rounded-full bg-green-400" />
                                        </div>
                                        <span className="text-xs text-slate-400 ml-2 font-mono">Stack Visualization</span>
                                    </div>
                                    <div className="p-6">
                                        <div className="text-center font-bold text-lg text-slate-800 mb-4">Stack Data Structure</div>
                                        <div className="flex items-end justify-center gap-8">
                                            {/* Stack visualization */}
                                            <div className="flex flex-col items-center gap-1">
                                                <div className="text-xs font-bold text-green-800 mb-1">PUSH(50)</div>
                                                <div className="w-24 h-9 bg-green-100 border-2 border-green-400 rounded flex items-center justify-center text-sm font-bold text-green-700">50</div>
                                                <div className="text-green-500 text-lg">↓</div>
                                            </div>
                                            <div className="flex flex-col items-center gap-0.5">
                                                <div className="w-28 h-9 bg-teal-700 rounded flex items-center justify-center text-sm font-bold text-white">Element 40</div>
                                                <div className="w-28 h-9 bg-teal-700 rounded flex items-center justify-center text-sm font-bold text-white">Element 30</div>
                                                <div className="w-28 h-9 bg-teal-700 rounded flex items-center justify-center text-sm font-bold text-white">Element 20</div>
                                                <div className="w-28 h-2 bg-slate-300 rounded-b mt-1" />
                                                <div className="text-[10px] text-slate-600 mt-1">LIFO: Last-In, First-Out</div>
                                            </div>
                                            <div className="flex flex-col items-center gap-1">
                                                <div className="text-xs font-bold text-red-700 mb-1">POP() → 40</div>
                                                <div className="w-24 h-9 bg-red-100 border-2 border-red-300 rounded flex items-center justify-center text-sm font-bold text-red-800">40</div>
                                                <div className="text-red-400 text-lg">↑</div>
                                            </div>
                                        </div>
                                        <div className="mt-5 flex justify-center">
                                            <Link href="/dsa/module-5-stacks-1-intro-terms" className="px-4 py-2 bg-[#c2410c] text-white text-sm font-bold rounded-lg hover:bg-[#9a3412] transition-colors">
                                                Try Interactive Demo →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════ PYTHON COURSE SHOWCASE ══════════════ */}
                <section className="bg-[#f0f4ff] py-16 md:py-24" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 700px' }}>
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-block bg-[#3776AB] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
                                    Course 3
                                </div>
                                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 mb-3">Python</h2>
                                <p className="text-xl text-slate-600 font-medium mb-2">Python Visual Series</p>
                                <p className="text-slate-600 mb-6 max-w-md mx-auto lg:mx-0">
                                    Learn Python from scratch with interactive code editors, step-by-step visual animations, and hands-on practice exercises for every lesson.
                                </p>
                                <div className="flex items-center gap-3 text-sm text-slate-600 mb-8 justify-center lg:justify-start">
                                    <span className="flex items-center gap-1"><BookOpen size={14} /> 9 Modules</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="flex items-center gap-1"><Code size={14} /> Live Editor</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="flex items-center gap-1"><MonitorPlay size={14} /> Animations</span>
                                </div>
                                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                    <Link href="/python-visual-series/what-is-programming" className="px-6 py-3 bg-[#3776AB] hover:bg-[#2b5f8e] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2">
                                        Start Learning <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>

                            {/* Python Preview Card */}
                            <div className="flex-1 max-w-lg w-full">
                                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                                    <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-2">
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-400" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                            <div className="w-3 h-3 rounded-full bg-green-400" />
                                        </div>
                                        <span className="text-xs text-slate-400 ml-2 font-mono">Python Live Editor</span>
                                    </div>
                                    <div className="p-6">
                                        <div className="text-center font-bold text-lg text-slate-800 mb-4">Interactive Code Editor</div>
                                        <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm mb-4">
                                            <div className="text-slate-500 text-xs mb-2"># Your first Python program</div>
                                            <div><span className="text-blue-400">name</span><span className="text-white"> = </span><span className="text-green-400">&quot;World&quot;</span></div>
                                            <div><span className="text-yellow-400">print</span><span className="text-white">(</span><span className="text-green-400">f&quot;Hello, </span><span className="text-blue-300">{'{name}'}</span><span className="text-green-400">!&quot;</span><span className="text-white">)</span></div>
                                            <div className="mt-3 pt-3 border-t border-slate-700 text-slate-400 text-xs">Output:</div>
                                            <div className="text-green-400">Hello, World!</div>
                                        </div>
                                        <div className="mt-2 flex justify-center">
                                            <Link href="/python-visual-series/what-is-programming" className="px-4 py-2 bg-[#3776AB] text-white text-sm font-bold rounded-lg hover:bg-[#2b5f8e] transition-colors">
                                                Try Interactive Demo →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════ WHY STUDY THE SKILL ══════════════ */}
                <section className="bg-[#282A35] text-white py-16 md:py-20" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 500px' }}>
                    <div className="max-w-6xl mx-auto px-4">
                        <h2 className="text-3xl md:text-4xl font-black text-center mb-3">Why StudyTheSkill?</h2>
                        <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto">Built for CS students who learn better with visuals, not just text.</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: <MonitorPlay size={28} />, color: 'from-emerald-500 to-teal-500', title: 'Interactive Whiteboard', desc: 'Step-by-step animations. Click "Next Action" to build concepts at your pace.' },
                                { icon: <GraduationCap size={28} />, color: 'from-amber-500 to-orange-500', title: 'Exam-Focused', desc: '"Critical Exam Angle" sections show exactly how topics appear in university exams.' },
                                { icon: <Languages size={28} />, color: 'from-blue-500 to-indigo-500', title: 'Telugu Support', desc: 'Romanized Telugu mode for understanding concepts in your native language.' },
                                { icon: <BrainCircuit size={28} />, color: 'from-pink-500 to-rose-500', title: 'Revision Hooks', desc: 'Memorable mnemonics like "DBMS = The Smart Librarian" for exam day recall.' },
                            ].map((card, i) => (
                                <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all group">
                                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        {card.icon}
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════ EXPLORE TOPICS ══════════════ */}
                <section className="py-16 md:py-20 bg-white" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 800px' }}>
                    <div className="max-w-6xl mx-auto px-4">
                        <h2 className="text-3xl md:text-4xl font-black text-center text-slate-900 mb-3">Explore All Topics</h2>
                        <p className="text-slate-500 text-center mb-8">Pick a module and start learning</p>

                        {/* Tab toggle */}
                        <div className="flex justify-center mb-10">
                            <div className="inline-flex bg-slate-100 rounded-lg p-1">
                                <button
                                    onClick={() => setActiveCourseTab('dbms')}
                                    className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeCourseTab === 'dbms' ? 'bg-[#047857] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
                                >
                                    <Database size={14} className="inline mr-1.5 -mt-0.5" /> DBMS
                                </button>
                                <button
                                    onClick={() => setActiveCourseTab('dsa')}
                                    className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeCourseTab === 'dsa' ? 'bg-[#c2410c] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
                                >
                                    <Binary size={14} className="inline mr-1.5 -mt-0.5" /> DSA
                                </button>
                                <button
                                    onClick={() => setActiveCourseTab('python')}
                                    className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeCourseTab === 'python' ? 'bg-[#3776AB] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
                                >
                                    <Code size={14} className="inline mr-1.5 -mt-0.5" /> Python
                                </button>
                                <button
                                    onClick={() => setActiveCourseTab('html')}
                                    className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeCourseTab === 'html' ? 'bg-[#E34F26] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`}
                                >
                                    <Code size={14} className="inline mr-1.5 -mt-0.5" /> HTML
                                </button>
                            </div>
                        </div>

                        {/* Module Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {activeCourse.modules
                                .filter(m => !m.title.toLowerCase().includes('roadmap'))
                                .map((mod, i) => {
                                    const firstTopic = mod.topics[0];
                                    const colorClass = MODULE_COLORS[i % MODULE_COLORS.length];
                                    return (
                                        <Link
                                            key={mod.id}
                                            href={`${activeCourse.basePath}/${firstTopic.slug}`}
                                            className={`${colorClass} rounded-xl p-5 border-2 border-transparent hover:border-slate-300 hover:shadow-lg transition-all group`}
                                        >
                                            <div className="flex items-start justify-between mb-3">
                                                <h3 className="font-black text-slate-800 text-lg leading-tight">{mod.title}</h3>
                                                <ChevronRight size={18} className="text-slate-400 group-hover:translate-x-1 transition-transform mt-1 shrink-0" />
                                            </div>
                                            <div className="text-xs text-slate-700 font-medium mb-3">
                                                {mod.topics.length} {mod.topics.length === 1 ? 'topic' : 'topics'}
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {mod.topics.slice(0, 3).map(t => (
                                                    <span key={t.id} className="text-[11px] bg-white/70 text-slate-600 px-2 py-0.5 rounded-full">{t.title}</span>
                                                ))}
                                                {mod.topics.length > 3 && (
                                                    <span className="text-[11px] text-slate-600 px-2 py-0.5">+{mod.topics.length - 3} more</span>
                                                )}
                                            </div>
                                        </Link>
                                    );
                                })}
                        </div>
                    </div>
                </section>

                {/* ══════════════ STATS ══════════════ */}
                <section className="bg-slate-50 border-y border-slate-200 py-12">
                    <div className="max-w-5xl mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { value: '87', label: 'Interactive Lessons', icon: <BookOpen size={20} className="text-emerald-500" /> },
                                { value: '19', label: 'Course Modules', icon: <Layers size={20} className="text-blue-500" /> },
                                { value: '40+', label: 'Animations', icon: <Zap size={20} className="text-amber-500" /> },
                                { value: '100%', label: 'Free Forever', icon: <Trophy size={20} className="text-rose-500" /> },
                            ].map((stat, i) => (
                                <div key={i} className="flex flex-col items-center">
                                    {stat.icon}
                                    <div className="text-3xl md:text-4xl font-black text-slate-900 mt-2">{stat.value}</div>
                                    <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ══════════════ CTA ══════════════ */}
                <section className="py-16 md:py-20 bg-white text-center">
                    <div className="max-w-2xl mx-auto px-4">
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Ready to Start?</h2>
                        <p className="text-slate-500 mb-8">Pick a course and begin your journey. No sign-up required.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/dbms/what-is-dbms" className="px-8 py-4 bg-[#047857] hover:bg-[#065f46] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg flex items-center justify-center gap-2">
                                <Database size={20} /> Start DBMS Course
                            </Link>
                            <Link href="/dsa/module-1-time-space-complexity-1-time-complexity" className="px-8 py-4 bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg flex items-center justify-center gap-2">
                                <Binary size={20} /> Start DSA Course
                            </Link>
                            <Link href="/python-visual-series/what-is-programming" className="px-8 py-4 bg-[#3776AB] hover:bg-[#2b5f8e] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg flex items-center justify-center gap-2">
                                <Code size={20} /> Start Python Course
                            </Link>
                            <Link href="/html/introduction-to-html" className="px-8 py-4 bg-[#E34F26] hover:bg-[#c23a1a] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg flex items-center justify-center gap-2">
                                <Code size={20} /> Start HTML Course
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ══════════════ FOOTER ══════════════ */}
                <footer className="bg-[#282A35] text-white">
                    <div className="max-w-6xl mx-auto px-4 py-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
                            <div className="lg:col-span-2">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="bg-gradient-to-br from-[#04AA6D] to-[#028A58] p-1.5 rounded-lg">
                                        <Code size={18} className="text-white" />
                                    </div>
                                    <span className="font-bold text-lg">StudyTheSkill</span>
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed">Free, interactive CS learning platform. Master DBMS & DSA through visual animations and quizzes.</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300 mb-4">DBMS Topics</h3>
                                <ul className="space-y-2 text-sm text-slate-400">
                                    {[
                                        { t: 'What is DBMS?', s: 'what-is-dbms' },
                                        { t: 'Keys & ER Model', s: 'primary-foreign-keys' },
                                        { t: 'Normalization', s: '1nf-atomicity' },
                                        { t: 'ACID Properties', s: 'acid-properties' },
                                        { t: 'SQL Basics', s: 'sql-select-where' },
                                        { t: 'Joins', s: 'joins-types' },
                                    ].map(link => (
                                        <li key={link.s}><Link href={`/dbms/${link.s}`} className="hover:text-white transition-colors">{link.t}</Link></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300 mb-4">DSA Topics</h3>
                                <ul className="space-y-2 text-sm text-slate-400">
                                    {[
                                        { t: 'Time Complexity', s: 'module-1-time-space-complexity-1-time-complexity' },
                                        { t: 'Arrays', s: 'module-2-arrays-1-what-is-an-array' },
                                        { t: 'Linked Lists', s: 'module-4-linked-lists-1-introduction-node-structure' },
                                        { t: 'Stacks', s: 'module-5-stacks-1-intro-terms' },
                                        { t: 'Trees & BST', s: 'module-7-trees-1-intro-definition' },
                                        { t: 'Hashing', s: 'module-8-hashing-1-introduction' },
                                    ].map(link => (
                                        <li key={link.s}><Link href={`/dsa/${link.s}`} className="hover:text-white transition-colors">{link.t}</Link></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300 mb-4">Python Topics</h3>
                                <ul className="space-y-2 text-sm text-slate-400">
                                    {[
                                        { t: 'What is Programming?', s: 'what-is-programming' },
                                        { t: 'What is Python?', s: 'what-is-python' },
                                        { t: 'Variables & Memory', s: 'variables-and-memory' },
                                        { t: 'Functions', s: 'functions-defining-calling' },
                                        { t: 'Lists & Indexing', s: 'lists-and-indexing' },
                                    ].map(link => (
                                        <li key={link.s}><Link href={`/python-visual-series/${link.s}`} className="hover:text-white transition-colors">{link.t}</Link></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300 mb-4">HTML Topics</h3>
                                <ul className="space-y-2 text-sm text-slate-400">
                                    {[
                                        { t: 'Introduction to HTML', s: 'introduction-to-html' },
                                        { t: 'The Skeleton: Mandatory Tags', s: 'the-skeleton-mandatory-tags' },
                                        { t: 'Tags & Attributes', s: 'tags-and-attributes' },
                                    ].map(link => (
                                        <li key={link.s}><Link href={`/html/${link.s}`} className="hover:text-white transition-colors">{link.t}</Link></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300 mb-4">Resources</h3>
                                <ul className="space-y-2 text-sm text-slate-400">
                                    <li><Link href="/dbms/dbms-learning-roadmap" className="hover:text-white transition-colors">DBMS Roadmap</Link></li>
                                    <li><Link href="/dsa/roadmap-learning-path-learning-roadmap" className="hover:text-white transition-colors">DSA Roadmap</Link></li>
                                    <li><Link href="/dbms/revision" className="hover:text-white transition-colors">Revision Flashcards</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                            <div>
                                © {new Date().getFullYear()} StudyTheSkill — Free CS Learning Platform. All rights reserved.
                            </div>
                            <div className="flex gap-6">
                                <Link href="/about" className="hover:text-white transition-colors uppercase tracking-wider font-semibold">About Us</Link>
                                <Link href="/privacy" className="hover:text-white transition-colors uppercase tracking-wider font-semibold">Privacy Policy</Link>
                            </div>
                        </div>
                    </div>
                </footer>
            </>)}
        </div>
    );
}
