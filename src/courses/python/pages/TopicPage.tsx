"use client";

import { WorkedExample } from './WorkedExample';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { PanelLeftClose, PanelLeftOpen, Maximize, Minimize, ChevronLeft, ChevronRight, Languages } from 'lucide-react';
import { useLayoutContext } from '../../../components/CourseLayout';
import { SketchyButton } from '../../../components/Controls/SketchyComponents';
import { TopicHeadingBar } from '../../../components/TopicHeadingBar';
import { ConceptDefinitionSection } from '../../../components/ConceptDefinitionSection';
import { AnimationRenderer } from '../animations/AnimationRenderer';
import { PYTHON_COURSE_MODULES } from '../data';
import type { PythonLesson } from '../types';

const BASE_PATH = '/python-visual-series';
const ALL_LESSONS = PYTHON_COURSE_MODULES.flatMap(module => module.topics as PythonLesson[]);
const FIRST_LESSON = ALL_LESSONS[0];

const PyodideMonacoEditor = dynamic(
    () => import('../editor/PyodideMonacoEditor').then(m => ({ default: m.PyodideMonacoEditor })),
    {
        ssr: false,
        loading: () => (
            <div className="rounded-lg border border-slate-200 bg-slate-100 p-8 text-center text-slate-500 text-sm">
                Loading editor...
            </div>
        ),
    }
);

export const PythonTopicPage = () => {
    const params = useParams();
    const topicSlug = params?.topicSlug as string | undefined;
    const router = useRouter();
    const { isSidebarCollapsed, setIsSidebarCollapsed, sidebarOpen, setSidebarOpen } = useLayoutContext();

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isTranslated, setIsTranslated] = useState(false);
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
                Python course data is missing.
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
    const moduleTitle = PYTHON_COURSE_MODULES.find(module => module.topics.some(topic => topic.id === currentLesson.id))?.title;

    const telugu = currentLesson.telugu;
    const displayExplanation = isTranslated && telugu?.explanation ? telugu.explanation : currentLesson.explanation;
    const displayKeyPoints = isTranslated && telugu?.keyPoints ? telugu.keyPoints : currentLesson.keyPoints;

    const navigateToLesson = (slug: string) => {
        router.push(`${BASE_PATH}/${slug}`);
        window.scrollTo(0, 0);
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
                            {moduleTitle || 'Python Visual Series'}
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
                    {telugu && (
                        <button
                            onClick={(e) => { e.stopPropagation(); setIsTranslated(!isTranslated); }}
                            className={`p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95 ${isTranslated ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white/10 md:bg-black/80 hover:bg-black text-white'}`}
                            title="Toggle Translation"
                        >
                            <Languages size={24} />
                        </button>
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
                    className="space-y-6"
                >
                    <TopicHeadingBar
                        moduleLabel={moduleTitle || 'Python Visual Series'}
                        title={currentLesson.title}
                        metaLabel="INTERACTIVE CHEAT SHEET"
                        rightControls={telugu && (
                            <SketchyButton
                                onClick={() => setIsTranslated(!isTranslated)}
                                className={`flex items-center gap-1.5 md:gap-2 text-[10px] md:text-sm w-full md:w-auto justify-center !py-1.5 md:!py-2 !px-3 md:!px-4 ${isTranslated ? '!bg-blue-100' : ''}`}
                            >
                                <Languages size={14} className="md:w-4 md:h-4" />
                                <span className="hidden sm:inline">{isTranslated ? 'English Mode' : 'Romanized Telugu Mode'}</span>
                                <span className="sm:hidden">{isTranslated ? 'English' : 'Telugu'}</span>
                            </SketchyButton>
                        )}
                    />
                    {currentLesson.animationType !== 'bitwise-lab-interactive' && currentLesson.animationType !== 'logical-lab-interactive' && currentLesson.animationType !== 'logic-flow-lab-interactive' && (
                        <>
                            <ConceptDefinitionSection>
                                {displayExplanation}
                            </ConceptDefinitionSection>
                            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-blue-500">
                                    Key Points
                                </h2>
                                <ul className="list-disc space-y-2 pl-5 text-slate-700">
                                    {displayKeyPoints.map((point, idx) => (
                                        <li key={idx}>{point}</li>
                                    ))}
                                </ul>
                            </section>
                        </>
                    )}

                    <WorkedExample lessonId={currentLesson.id} translated={isTranslated} />

                    {currentLesson.animationType && (
                        <AnimationRenderer animationType={currentLesson.animationType} />
                    )}

                    {currentLesson.hasEditor && (
                        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                                Try it
                            </h2>
                            <PyodideMonacoEditor
                                starterCode={currentLesson.starterCode ?? '# Starter code not provided'}
                                expectedOutput={currentLesson.expectedOutput}
                            />
                        </section>
                    )}

                    {currentLesson.practice && (
                        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                                {currentLesson.practice.title}
                            </h2>
                            <p className="mt-2 text-sm text-slate-600">{currentLesson.practice.instructions}</p>
                            <div className="mt-4 space-y-4">
                                {currentLesson.practice.exercises.map(exercise => (
                                    <div key={exercise.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
                                        <p className="text-sm font-semibold text-slate-800">{exercise.prompt}</p>
                                        <PyodideMonacoEditor
                                            starterCode={exercise.starterCode}
                                            expectedOutput={exercise.expectedOutput}
                                        />
                                        <details className="text-sm text-slate-700">
                                            <summary className="cursor-pointer font-semibold text-blue-800">Show worked solution</summary>
                                            <pre className="my-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-white">{exercise.solution}</pre>
                                            <p>{exercise.explanation}</p>
                                        </details>
                                        {exercise.hint && (
                                            <p className="text-xs text-blue-600">Hint: {exercise.hint}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    <nav className="flex items-center justify-between gap-3 flex-wrap">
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
