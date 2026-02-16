import React from 'react';
import { useParams, Navigate, useNavigate, useOutletContext } from 'react-router-dom';
import { contentData } from '../data/data';
import { SectionType } from '../types';
import { LayoutContextType } from '../../../types';
import { QuizComponent } from '../components/Quiz';
import { motion } from 'framer-motion';
import { SketchyButton } from '../../../components/Controls/SketchyComponents';
import { useSEO } from '../../../hooks/useSEO';
import { PanelLeftClose, PanelLeftOpen, Maximize, Minimize, ChevronLeft, ChevronRight } from 'lucide-react';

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

    return (
        <div
            ref={componentRef}
            className={isFullscreen ? 'bg-white overflow-y-auto h-screen w-full' : ''}
        >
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

            {/* Focus Mode Header */}
            {isFullscreen && currentSection && (
                <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200 p-4 sticky top-0 z-40 shadow-sm">
                    <div className="max-w-4xl mx-auto pr-4 md:pr-48 text-center md:text-left">
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                            {currentSection.module}
                        </div>
                        <h1 className="text-xl md:text-3xl font-black text-slate-800 leading-tight">
                            {currentSection.title}
                        </h1>
                    </div>
                </div>
            )}

            {!currentSection ? (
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
            ) : (
                <motion.div
                    key={currentSection.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className={`space-y-8 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto ${isFullscreen ? 'max-w-none pb-24 md:pb-12' : ''}`}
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
                        <div className="border-b-2 border-black pb-4">
                            <div className="mb-2">
                                <span className="inline-block bg-black text-white text-xs px-2 py-1 rounded font-bold">{currentSection.module}</span>
                            </div>
                            <h2 className="text-4xl font-bold mb-2">{currentSection.title}</h2>
                            <div className="flex gap-2">
                                {currentSection.type === SectionType.VISUALIZATION && <span className="px-2 py-1 bg-blue-200 text-xs font-bold border border-black rounded">Interactive</span>}
                            </div>
                        </div>
                    )}

                    {/* Educational Content */}
                    <div className="text-xl leading-relaxed text-slate-800">
                        {currentSection.content}
                    </div>

                    {/* Section Quiz (if any) */}
                    {currentSection.mcqs && currentSection.mcqs.length > 0 && (
                        <div className="mt-12 pt-8 border-t-2 border-dashed border-gray-400">
                            <h3 className="text-2xl font-bold mb-6 flex items-center">
                                <span className="bg-black text-white px-2 py-1 mr-2 text-sm transform -rotate-3">Quick Check</span>
                                Concept Quiz
                            </h3>
                            <QuizComponent mcqs={currentSection.mcqs} onComplete={handleQuizComplete} />
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
};
