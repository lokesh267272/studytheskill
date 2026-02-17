import React, { useState } from 'react';
import { useParams, Navigate, useNavigate, useOutletContext } from 'react-router-dom';
import { contentData } from '../data/data';
import { SectionType } from '../types';
import { LayoutContextType } from '../../../types';
import { QuizComponent } from '../components/Quiz';
import { motion } from 'framer-motion';
import { SketchyButton, SketchyBox, TeacherNote } from '../../../components/Controls/SketchyComponents';
import { useSEO } from '../../../hooks/useSEO';
import {
    PanelLeftClose, PanelLeftOpen, Maximize, Minimize, ChevronLeft, ChevronRight,
    Lightbulb, AlertTriangle, CheckCircle2
} from 'lucide-react';

// Helper to slugify text (must match dsaMeta.ts logic)
const slugify = (text: string) => {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

export const DSATopicPage = () => {
    const { topicSlug } = useParams();
    const navigate = useNavigate();
    const { isSidebarCollapsed, setIsSidebarCollapsed } = useOutletContext<LayoutContextType>();

    // Find section index by slug
    const currentSectionIndex = contentData.findIndex(section =>
        slugify(section.module + '-' + (section.shortTitle || section.title)) === topicSlug
    );
    const currentSection = contentData[currentSectionIndex];

    // Dynamic SEO
    const currentSlug = currentSection
        ? slugify(currentSection.module + '-' + (currentSection.shortTitle || currentSection.title))
        : '';
    useSEO(currentSection ? {
        title: `${currentSection.title} – ${currentSection.module}`,
        description: `Learn ${currentSection.title} in ${currentSection.module}. Interactive visuals, code examples, and quizzes on StudyTheSkill.`,
        path: `/dsa/${currentSlug}/`,
    } : {});

    if (!currentSection && !topicSlug) {
        const firstSection = contentData[0];
        const firstSlug = slugify(firstSection.module + '-' + (firstSection.shortTitle || firstSection.title));
        return <Navigate to={`/dsa/${firstSlug}`} replace />;
    }

    const prevSection = currentSectionIndex > 0 ? contentData[currentSectionIndex - 1] : null;
    const nextSection = currentSectionIndex < contentData.length - 1 ? contentData[currentSectionIndex + 1] : null;

    const navigateToSection = (section: typeof contentData[0]) => {
        const slug = slugify(section.module + '-' + (section.shortTitle || section.title));
        navigate(`/dsa/${slug}`);
        window.scrollTo(0, 0);
    };

    const handleQuizComplete = () => {
        if (nextSection) {
            navigateToSection(nextSection);
        } else {
            alert("Congratulations! You have completed the entire DSA course!");
            navigate('/dsa');
        }
    };

    const componentRef = React.useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = React.useState(false);
    const previousSidebarState = React.useRef(isSidebarCollapsed);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement && componentRef.current) {
            previousSidebarState.current = isSidebarCollapsed; // Save current state
            componentRef.current.requestFullscreen().catch((err) => {
                console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
            setIsSidebarCollapsed(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    React.useEffect(() => {
        const handleFullscreenChange = () => {
            const isNowFullscreen = !!document.fullscreenElement;
            setIsFullscreen(isNowFullscreen);
            if (!isNowFullscreen) {
                // Restore sidebar state when exiting focus mode
                setIsSidebarCollapsed(previousSidebarState.current);
            }
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // Scroll to top when section changes while in Focus Mode
    React.useEffect(() => {
        if (isFullscreen && componentRef.current) {
            componentRef.current.scrollTo(0, 0);
        }
    }, [currentSection?.id, isFullscreen]);

    // Render 404
    if (!currentSection) {
        return (
            <div className="p-8 text-center">
                Topic not found.
                {isFullscreen && (
                    <div className="mt-4">
                        <button onClick={toggleFullscreen} className="bg-blue-500 text-white px-4 py-2 rounded">
                            Exit Focus Mode
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div
            ref={componentRef}
            className={isFullscreen ? 'bg-white overflow-y-auto h-screen w-full' : ''}
        >
            {/* Focus Mode Header */}
            {isFullscreen && (
                <div className="bg-white/90 backdrop-blur-sm border-b border-slate-100 p-4 sticky top-0 z-50 shadow-sm">
                    <div className="max-w-7xl mx-auto pr-4 md:pr-48 text-center md:text-left">
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                            {currentSection.module}
                        </div>
                        <h1 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
                            {currentSection.title}
                        </h1>
                    </div>
                </div>
            )}

            {/* Floating Focus Mode Controls - Direct child of fullscreen element */}
            {isFullscreen && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:top-6 md:right-6 md:left-auto md:translate-x-0 md:bottom-auto z-[100] flex items-center gap-3 bg-black/90 md:bg-white/10 p-2 rounded-full backdrop-blur-md border border-white/20 shadow-2xl animate-in fade-in zoom-in duration-300">

                    {/* Previous Topic Button */}
                    {prevSection && (
                        <button
                            onClick={(e) => { e.stopPropagation(); navigateToSection(prevSection); }}
                            className="bg-white/10 md:bg-black/80 hover:bg-black text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
                            title="Previous Topic"
                        >
                            <ChevronLeft size={24} />
                        </button>
                    )}

                    {/* Next Topic Button */}
                    {nextSection && (
                        <button
                            onClick={(e) => { e.stopPropagation(); navigateToSection(nextSection); }}
                            className="bg-white/10 md:bg-black/80 hover:bg-black text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
                            title="Next Topic"
                        >
                            <ChevronRight size={24} />
                        </button>
                    )}

                    <div className="w-px h-8 bg-white/20 mx-1"></div>

                    <button
                        onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
                        className="bg-red-500/90 hover:bg-red-600 text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
                        title="Exit Focus Mode"
                    >
                        <Minimize size={24} />
                    </button>
                </div>
            )}

            <motion.div
                key={currentSection.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`max-w-7xl mx-auto p-4 md:p-8 lg:p-12 ${isFullscreen ? 'max-w-none pb-24 md:pb-12' : ''}`}
            >

                {/* Top Navigation - Hidden in Focus Mode */}
                {!isFullscreen && (
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <SketchyButton
                                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                                className={`text-sm px-3 py-2 flex items-center gap-2 ${isSidebarCollapsed ? '!bg-blue-100' : ''}`}
                            >
                                {isSidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
                                <span className="hidden sm:inline">{isSidebarCollapsed ? "Show Contents" : "Collapse Contents"}</span>
                            </SketchyButton>

                            <SketchyButton
                                onClick={toggleFullscreen}
                                className={`text-sm px-3 py-2 flex items-center gap-2 ${isFullscreen ? '!bg-blue-100' : ''}`}
                            >
                                {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                                <span className="hidden sm:inline">{isFullscreen ? "Exit Focus" : "Focus Mode"}</span>
                            </SketchyButton>

                            {prevSection && (
                                <SketchyButton onClick={() => navigateToSection(prevSection)} className="text-sm px-4 py-2">
                                    &lt;- Prev Topic
                                </SketchyButton>
                            )}
                        </div>
                        <div>
                            {nextSection ? (
                                <SketchyButton onClick={() => navigateToSection(nextSection)} className="text-sm px-4 py-2">
                                    Next Topic -&gt;
                                </SketchyButton>
                            ) : <div />}
                        </div>
                    </div>
                )}


                {/* Title Header - Hidden in Focus Mode */}
                {!isFullscreen && (
                    <div className="mb-10 border-b-4 border-black/10 pb-6 pr-12 md:pr-0 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="mb-2">
                                <span className="inline-block bg-black text-white text-xs px-2 py-1 rounded font-bold">{currentSection.module}</span>
                            </div>
                            <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-slate-800 font-sans mb-2 md:mb-3 leading-tight transition-all">
                                {currentSection.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-2 md:gap-3 text-slate-600 font-mono text-[10px] md:text-sm">
                                <span className="tracking-widest opacity-70">INTERACTIVE CHEAT SHEET</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                {(!currentSection.definition && !currentSection.story) ? (
                    /* Legacy / Simple Layout for old modules */
                    <div className="text-xl leading-relaxed text-slate-800 space-y-6">
                        {currentSection.content}

                        {/* Legacy Quiz Render */}
                        {currentSection.mcqs && currentSection.mcqs.length > 0 && (
                            <div className="mt-12 pt-8 border-t-2 border-dashed border-gray-400">
                                <h3 className="text-2xl font-bold mb-6 flex items-center">
                                    <span className="bg-black text-white px-2 py-1 mr-2 text-sm transform -rotate-3">Quick Check</span>
                                    Concept Quiz
                                </h3>
                                <QuizComponent mcqs={currentSection.mcqs} onComplete={handleQuizComplete} />
                            </div>
                        )}
                    </div>
                ) : (
                    /* New Structured 2-Column Layout */
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-8 md:gap-12 items-start">

                        {/* Left Col: Theory - Sticky on large screens */}
                        <div className="space-y-6 md:space-y-8 lg:sticky lg:top-8">

                            {/* 1. Definition / The Concept */}
                            {currentSection.definition && (
                                <section className="bg-white p-4 md:p-6 rounded-xl border-2 border-slate-100 shadow-sm">
                                    <h3 className="text-sm font-black uppercase text-blue-500 mb-3 tracking-[0.2em]">The Concept</h3>
                                    <div className="text-xl md:text-xl font-bold leading-relaxed text-slate-800">
                                        <span className="relative inline-block">
                                            {currentSection.definition}
                                            <div className="absolute -bottom-1 left-0 w-full h-1 bg-yellow-300 opacity-50"></div>
                                        </span>
                                    </div>
                                </section>
                            )}

                            {/* 2. Deep Dive / Story */}
                            {currentSection.story && (
                                <section className="bg-blue-50 p-4 md:p-6 rounded-xl border-l-4 border-blue-400">
                                    <h3 className="text-xs font-black uppercase text-blue-500 mb-2 tracking-[0.2em]">Deep Dive</h3>
                                    <div className="text-slate-700 text-sm md:text-base leading-relaxed whitespace-pre-line font-medium">
                                        {currentSection.story.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, i) => {
                                            if (part.startsWith('**') && part.endsWith('**')) {
                                                return <strong key={i} className="font-black text-blue-500">{part.slice(2, -2)}</strong>;
                                            } else if (part.startsWith('*') && part.endsWith('*')) {
                                                return <em key={i} className="font-semibold text-blue-500 not-italic">{part.slice(1, -1)}</em>;
                                            }
                                            return <span key={i}>{part}</span>;
                                        })}
                                    </div>
                                </section>
                            )}

                            {/* 3. Why It Matters */}
                            {currentSection.why && (
                                <section>
                                    <h3 className="text-xs font-black uppercase text-slate-400 mb-2 tracking-[0.2em]">Why it matters?</h3>
                                    <p className="text-slate-600 text-sm md:text-lg leading-relaxed">{currentSection.why}</p>
                                </section>
                            )}

                            {/* 4. Example */}
                            {currentSection.example && (
                                <section>
                                    <div className="flex items-start gap-4 bg-green-50/50 p-5 rounded-xl border-2 border-dashed border-green-200 transition-all">
                                        <Lightbulb className="text-green-600 shrink-0 mt-1" size={24} />
                                        <p className="text-slate-700 font-medium italic text-sm md:text-lg leading-snug">{currentSection.example}</p>
                                    </div>
                                </section>
                            )}

                            {/* Breakdown */}
                            {currentSection.breakdown && (
                                <section>
                                    <h3 className="text-xs font-black uppercase text-slate-400 mb-2 tracking-[0.2em]">Breakdown</h3>
                                    <div className="grid grid-cols-1 gap-3">
                                        {currentSection.breakdown.map((item, idx) => (
                                            <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                                <div className="font-bold text-slate-800 mb-1">{item.label}</div>
                                                <div className="text-slate-600 text-sm leading-snug">{item.text}</div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Right Col: Whiteboard / Visuals */}
                        <div className="space-y-4 w-full min-w-0">
                            <div className="flex justify-between items-center px-2">
                                {/* Only show header if there is content */}
                                {currentSection.content ? (
                                    <>
                                        <h3 className="text-xs font-black uppercase text-slate-500 tracking-[0.3em]">Interactive Whiteboard</h3>
                                        <span className="hidden md:inline text-[10px] font-mono text-slate-400 uppercase tracking-tighter">Visual Learning Mode</span>
                                    </>
                                ) : (
                                    <div className="h-4"></div>
                                )}
                            </div>

                            {/* The Actual Visualization Content */}
                            <div className="text-xl leading-relaxed text-slate-800">
                                {currentSection.content}
                            </div>

                            {/* Confusion / Alerts */}
                            {currentSection.belAngle && currentSection.belAngle.confusion && (
                                <TeacherNote>
                                    <div className="flex items-start gap-4">
                                        <AlertTriangle className="w-8 h-8 text-blue-400 shrink-0" />
                                        <div className="text-sm md:text-lg">
                                            <span className="font-black block text-xs uppercase mb-1 tracking-widest opacity-60">Don't Get Confused!</span>
                                            {currentSection.belAngle.confusion}
                                        </div>
                                    </div>
                                </TeacherNote>
                            )}

                            {/* Exam Angle */}
                            {currentSection.belAngle && currentSection.belAngle.questionStyle && (
                                <SketchyBox className="!bg-yellow-50 !border-yellow-600 !p-6 md:!p-10 mt-8">
                                    <div className="flex items-center gap-3 mb-6 border-b-2 border-yellow-200 pb-4">
                                        <CheckCircle2 className="text-yellow-700" size={32} />
                                        <h3 className="text-2xl md:text-3xl font-black text-yellow-900 tracking-tight">Critical Exam Angle</h3>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div>
                                            <div className="text-[10px] font-black text-yellow-800 uppercase mb-2 tracking-widest">Typical Question Pattern:</div>
                                            <p className="font-serif text-lg md:text-xl italic text-slate-800 leading-tight">"{currentSection.belAngle.questionStyle}"</p>
                                        </div>
                                        <div className="bg-white/60 p-5 rounded-lg border border-yellow-200 shadow-sm">
                                            <div className="text-[10px] font-black text-green-800 uppercase mb-2 tracking-widest">The Winning Answer:</div>
                                            <p className="font-black text-lg md:text-2xl text-green-700">{currentSection.belAngle.answer}</p>
                                        </div>
                                    </div>
                                </SketchyBox>
                            )}

                            {/* Revision Hook */}
                            {currentSection.revisionHook && (
                                <div className="text-center mt-12">
                                    <div className="inline-block border-2 border-dashed border-slate-300 p-6 md:p-8 rounded-2xl bg-slate-50 shadow-inner max-w-full">
                                        <div className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-[0.3em]">Revision Hook</div>
                                        <div className="font-mono text-lg md:text-3xl font-black tracking-tighter text-slate-800 px-4">
                                            {currentSection.revisionHook}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Section Quiz (if any) */}
                            {currentSection.mcqs && currentSection.mcqs.length > 0 && (
                                <div className="mt-16 pt-8 border-t-4 border-black/10">
                                    <div className="flex items-center gap-3 mb-8">
                                        <span className="bg-black text-white px-3 py-1 text-sm font-bold transform -rotate-2">CHECK YOUR KNOWLEDGE</span>
                                        <h3 className="text-3xl font-black text-slate-800">Topic Quiz</h3>
                                    </div>
                                    <div className="bg-white p-1 rounded-xl shadow-lg border-2 border-slate-100">
                                        <QuizComponent mcqs={currentSection.mcqs} onComplete={handleQuizComplete} />
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};
