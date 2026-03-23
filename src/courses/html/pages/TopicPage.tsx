"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PanelLeftClose, PanelLeftOpen, Maximize, Minimize, ChevronLeft, ChevronRight, Languages, Lightbulb } from 'lucide-react';
import { useLayoutContext } from '../../../components/CourseLayout';
import { SketchyButton } from '../../../components/Controls/SketchyComponents';
import { TopicHeadingBar } from '../../../components/TopicHeadingBar';
import { ConceptDefinitionSection } from '../../../components/ConceptDefinitionSection';
import { QuizComponent } from '../../dsa/components/Quiz';
import { HTML_SIDEBAR_MODULES } from '../sidebarMeta';
import { HTML_MODULE1 } from '../data/data_module1';
import { Topic } from '../../../types';

const HTML_COURSE_MODULES = [HTML_MODULE1];
const BASE_PATH = '/html';
const ALL_LESSONS = HTML_COURSE_MODULES.flatMap(module => module.topics as Topic[]);
const FIRST_LESSON = ALL_LESSONS[0];

export const HTMLTopicPage = () => {
    const params = useParams();
    const topicSlug = params?.topicSlug as string | undefined;
    const router = useRouter();
    const { isSidebarCollapsed, setIsSidebarCollapsed, sidebarOpen, setSidebarOpen } = useLayoutContext();

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const componentRef = React.useRef<HTMLDivElement>(null);
    const previousSidebarState = React.useRef(isSidebarCollapsed);

    useEffect(() => {
        setIsMobile(window.innerWidth < 768);
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleFullscreen = () => {
        const el = componentRef.current;
        if (!el) return;

        const supportsFullscreen = !!(document.fullscreenEnabled ?? (document as any).webkitFullscreenEnabled);

        if (!isFullscreen) {
            previousSidebarState.current = isSidebarCollapsed;
            setIsSidebarCollapsed(true);

            if (supportsFullscreen) {
                const req = el.requestFullscreen?.() ?? (el as any).webkitRequestFullscreen?.();
                if (req) {
                    req.catch(() => setIsFullscreen(true));
                    return;
                }
            }
            setIsFullscreen(true);
        } else {
            if (document.fullscreenElement ?? (document as any).webkitFullscreenElement) {
                document.exitFullscreen?.() ?? (document as any).webkitExitFullscreen?.();
            } else {
                setIsFullscreen(false);
                setIsSidebarCollapsed(previousSidebarState.current);
            }
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            const isNowFullscreen = !!(document.fullscreenElement ?? (document as any).webkitFullscreenElement);
            setIsFullscreen(isNowFullscreen);
            if (!isNowFullscreen) {
                setIsSidebarCollapsed(previousSidebarState.current);
            }
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
        };
    }, []);

    useEffect(() => {
        if (isFullscreen && componentRef.current) {
            componentRef.current.scrollTo(0, 0);
        }
    }, [topicSlug, isFullscreen]);

    if (!FIRST_LESSON) {
        return (
            <div className="p-8 text-center text-red-600">
                HTML course data is missing.
            </div>
        );
    }

    if (!topicSlug) {
        if (typeof window !== 'undefined') {
            window.location.href = `${BASE_PATH}/${FIRST_LESSON.slug}`;
        }
        return null;
    }

    const currentLessonIndex = ALL_LESSONS.findIndex(lesson => lesson.slug === topicSlug);
    const currentLesson = currentLessonIndex >= 0 ? ALL_LESSONS[currentLessonIndex] : undefined;

    if (!currentLesson) {
        if (typeof window !== 'undefined') {
            window.location.href = `${BASE_PATH}/${FIRST_LESSON.slug}`;
        }
        return null;
    }

    const previousLesson = currentLessonIndex > 0 ? ALL_LESSONS[currentLessonIndex - 1] : undefined;
    const nextLesson = currentLessonIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentLessonIndex + 1] : undefined;
    const moduleTitle = HTML_SIDEBAR_MODULES.find(module => module.topics.some(topic => topic.id === currentLesson.id))?.title;

    const navigateToLesson = (slug: string) => {
        router.push(`${BASE_PATH}/${slug}`);
        window.scrollTo(0, 0);
    };

    const handleQuizComplete = () => {
        if (nextLesson) {
            navigateToLesson(nextLesson.slug!);
        } else {
            alert("Congratulations! You have completed the HTML course!");
            router.push(BASE_PATH);
        }
    };

    return (
        <div
            ref={componentRef}
            className={isFullscreen ? 'bg-white overflow-y-auto fixed inset-0 z-[9999] h-screen w-screen' : ''}
        >
            {isFullscreen && (
                <div className="bg-white/90 backdrop-blur-sm border-b border-slate-100 p-4 sticky top-0 z-50 shadow-sm">
                    <div className="max-w-5xl mx-auto pr-4 md:pr-48 text-center md:text-left">
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                            {moduleTitle || 'HTML Visual Series'}
                        </div>
                        <h1 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
                            {currentLesson.title}
                        </h1>
                    </div>
                </div>
            )}

            {isFullscreen && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:top-6 md:right-6 md:left-auto md:translate-x-0 md:bottom-auto z-[100] flex items-center gap-3 bg-black/90 md:bg-white/10 p-2 rounded-full backdrop-blur-md border border-white/20 shadow-2xl animate-in fade-in zoom-in duration-300">
                    {previousLesson && (
                        <Link
                            onClick={(e) => { e.stopPropagation(); }}
                            href={`${BASE_PATH}/${previousLesson.slug}`}
                            className="bg-white/10 md:bg-black/80 hover:bg-black text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
                            title="Previous Topic"
                        >
                            <ChevronLeft size={24} />
                        </Link>
                    )}
                    {nextLesson && (
                        <Link
                            onClick={(e) => { e.stopPropagation(); }}
                            href={`${BASE_PATH}/${nextLesson.slug}`}
                            className="bg-white/10 md:bg-black/80 hover:bg-black text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
                            title="Next Topic"
                        >
                            <ChevronRight size={24} />
                        </Link>
                    )}
                    <div className="w-px h-8 bg-white/20 mx-1" />
                    <button
                        onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
                        className="bg-red-500/90 hover:bg-red-600 text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
                        title="Exit Focus Mode"
                    >
                        <Minimize size={24} />
                    </button>
                </div>
            )}

            <div className={`mx-auto max-w-5xl space-y-6 p-4 md:p-8 lg:p-10 ${isFullscreen ? 'pb-24 md:pb-12' : ''}`}>
                {!isFullscreen && (
                    <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                            <SketchyButton
                                onClick={() => {
                                    if (isMobile) {
                                        setSidebarOpen?.(!sidebarOpen);
                                    } else {
                                        setIsSidebarCollapsed(!isSidebarCollapsed);
                                    }
                                }}
                                className={`text-xs md:text-sm px-2 md:px-3 py-1.5 md:py-2 !inline-flex flex-row items-center whitespace-nowrap gap-1 md:gap-2 ${(isMobile ? sidebarOpen : isSidebarCollapsed) ? '!bg-blue-100' : ''}`}
                            >
                                {(isMobile ? sidebarOpen : isSidebarCollapsed) ? <PanelLeftOpen size={14} className="md:w-4 md:h-4" /> : <PanelLeftClose size={14} className="md:w-4 md:h-4" />}
                                <span className="hidden sm:inline">{(isMobile ? (sidebarOpen ? 'Hide Contents' : 'Show Contents') : (isSidebarCollapsed ? 'Show Contents' : 'Collapse Contents'))}</span>
                            </SketchyButton>
                            <SketchyButton
                                onClick={toggleFullscreen}
                                className={`text-xs md:text-sm px-2 md:px-3 py-1.5 md:py-2 !inline-flex flex-row items-center whitespace-nowrap gap-1 md:gap-2 ${isFullscreen ? '!bg-blue-100' : ''}`}
                            >
                                {isFullscreen ? <Minimize size={14} className="md:w-4 md:h-4" /> : <Maximize size={14} className="md:w-4 md:h-4" />}
                                <span className="hidden sm:inline">{isFullscreen ? 'Exit Focus' : 'Focus Mode'}</span>
                            </SketchyButton>
                            {previousLesson && (
                                <SketchyButton href={`${BASE_PATH}/${previousLesson.slug}`} className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2">
                                    &lt;- Prev Topic
                                </SketchyButton>
                            )}
                        </div>
                        <div>
                            {nextLesson ? (
                                <SketchyButton href={`${BASE_PATH}/${nextLesson.slug}`} className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2">
                                    <span className="hidden sm:inline">Next Topic -&gt;</span>
                                    <span className="sm:hidden">Next -&gt;</span>
                                </SketchyButton>
                            ) : (
                                <div />
                            )}
                        </div>
                    </div>
                )}

                <motion.div
                    key={currentLesson.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    className="space-y-6 md:space-y-8"
                >
                    <TopicHeadingBar
                        moduleLabel={moduleTitle || 'HTML Visual Series'}
                        title={currentLesson.title}
                        metaLabel="INTERACTIVE CHEAT SHEET"
                    />

                    {currentLesson.definition && (
                        <ConceptDefinitionSection>
                            {currentLesson.definition}
                        </ConceptDefinitionSection>
                    )}

                    {currentLesson.story && (
                        <section className="bg-blue-50/80 p-5 md:p-8 rounded-2xl border-l-4 border-blue-400">
                            <h3 className="text-xs font-black uppercase text-blue-500 mb-3 tracking-[0.2em]">The Analogy</h3>
                            <p className="text-slate-700 text-base md:text-lg leading-relaxed font-medium">
                                {currentLesson.story}
                            </p>
                        </section>
                    )}

                    {currentLesson.why && (
                        <section className="px-2">
                            <h3 className="text-xs font-black uppercase text-slate-400 mb-2 tracking-[0.2em]">Why it matters?</h3>
                            <p className="text-slate-600 text-sm md:text-lg leading-relaxed">{currentLesson.why}</p>
                        </section>
                    )}

                    {currentLesson.example && (
                        <section>
                            <div className="flex items-start gap-4 bg-green-50/50 p-6 md:p-8 rounded-2xl border-2 border-dashed border-green-200 transition-all">
                                <Lightbulb className="text-green-600 shrink-0 mt-1" size={28} />
                                <pre className="text-slate-700 font-mono text-sm md:text-base leading-snug whitespace-pre-wrap">
                                    {currentLesson.example}
                                </pre>
                            </div>
                        </section>
                    )}

                    {currentLesson.breakdown && (
                        <section className="px-2">
                            <h3 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-[0.2em]">Breakdown</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {currentLesson.breakdown.map((item: { label: string; text: string }, idx: number) => (
                                    <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                                        <div className="font-bold text-slate-800 text-lg mb-2">{item.label}</div>
                                        <div className="text-slate-600 text-sm leading-relaxed">{item.text}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {currentLesson.revisionHook && (
                        <div className="text-center mt-12 mb-8">
                            <div className="inline-block border-2 border-dashed border-slate-300 p-6 md:p-8 rounded-2xl bg-slate-50 shadow-inner max-w-full">
                                <div className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-[0.3em]">Revision Hook</div>
                                <div className="font-mono text-lg md:text-2xl font-black tracking-tighter text-slate-800 px-4">
                                    {currentLesson.revisionHook}
                                </div>
                            </div>
                        </div>
                    )}

                    {currentLesson.mcqs && currentLesson.mcqs.length > 0 && (
                        <div className="mt-16 pt-8 border-t-4 border-black/10">
                            <div className="flex items-center gap-3 mb-8">
                                <span className="bg-black text-white px-3 py-1 text-sm font-bold transform -rotate-2">CHECK YOUR KNOWLEDGE</span>
                                <h3 className="text-3xl font-black text-slate-800">Topic Quiz</h3>
                            </div>
                            <QuizComponent key={currentLesson.id} mcqs={currentLesson.mcqs} onComplete={handleQuizComplete} />
                        </div>
                    )}

                    <nav className="flex items-center justify-between gap-3 flex-wrap pt-8 border-t border-slate-100">
                        <div>
                            {previousLesson && (
                                <SketchyButton
                                    href={`${BASE_PATH}/${previousLesson.slug}`}
                                    className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2"
                                >
                                    &lt;- Prev Topic
                                </SketchyButton>
                            )}
                        </div>
                        <div>
                            {nextLesson && (
                                <SketchyButton
                                    href={`${BASE_PATH}/${nextLesson.slug}`}
                                    className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2"
                                >
                                    <span className="hidden sm:inline">Next Topic -&gt;</span>
                                    <span className="sm:hidden">Next -&gt;</span>
                                </SketchyButton>
                            )}
                        </div>
                    </nav>
                </motion.div>
            </div>
        </div>
    );
};
