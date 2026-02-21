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
    Lightbulb, AlertTriangle, CheckCircle2, Languages
} from 'lucide-react';

// Helper to slugify text (must match dsaMeta.ts logic)
const slugify = (text: string) => {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

export const DSATopicPage = () => {
    const { topicSlug } = useParams();
    const navigate = useNavigate();
    const { isSidebarCollapsed, setIsSidebarCollapsed, sidebarOpen, setSidebarOpen } = useOutletContext<LayoutContextType>();
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    // Update mobile state on resize
    React.useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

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

    const [isTranslated, setIsTranslated] = useState(false);

    const telugu = (currentSection as any)?.telugu;
    const displayDefinition = isTranslated && telugu?.definition ? telugu.definition : currentSection?.definition;
    const displayWhy = isTranslated && telugu?.why ? telugu.why : currentSection?.why;
    const displayExample = isTranslated && telugu?.example ? telugu.example : currentSection?.example;
    const displayStory = isTranslated && telugu?.story ? telugu.story : currentSection?.story;
    const displayRevisionHook = isTranslated && telugu?.revisionHook ? telugu.revisionHook : currentSection?.revisionHook;
    const displayBelAngle = isTranslated && telugu?.belAngle ? telugu.belAngle : currentSection?.belAngle;

    const componentRef = React.useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = React.useState(false);
    const previousSidebarState = React.useRef(isSidebarCollapsed);

    const toggleFullscreen = () => {
        const el = componentRef.current;
        if (!el) return;

        // iOS Safari doesn't support the Fullscreen API — use CSS fallback
        const supportsFullscreen = !!(document.fullscreenEnabled ||
            (document as any).webkitFullscreenEnabled);

        if (!isFullscreen) {
            previousSidebarState.current = isSidebarCollapsed;
            setIsSidebarCollapsed(true);

            if (supportsFullscreen) {
                const req = el.requestFullscreen?.() ??
                    (el as any).webkitRequestFullscreen?.();
                if (req) {
                    req.catch(() => {
                        // Fallback to CSS if native fails
                        setIsFullscreen(true);
                    });
                    return;
                }
            }
            // CSS fallback (iOS)
            setIsFullscreen(true);
        } else {
            if (document.fullscreenElement || (document as any).webkitFullscreenElement) {
                (document.exitFullscreen?.() ??
                    (document as any).webkitExitFullscreen?.());
            } else {
                // CSS fallback exit
                setIsFullscreen(false);
                setIsSidebarCollapsed(previousSidebarState.current);
            }
        }
    };

    React.useEffect(() => {
        const handleFullscreenChange = () => {
            const isNowFullscreen = !!(document.fullscreenElement ||
                (document as any).webkitFullscreenElement);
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
            className={isFullscreen ? 'bg-white overflow-y-auto fixed inset-0 z-[9999] h-screen w-screen' : ''}
        >
            {/* Focus Mode Header */}
            {isFullscreen && (
                <div className="bg-white/90 backdrop-blur-sm border-b border-slate-100 p-4 sticky top-0 z-50 shadow-sm">
                    <div className="max-w-7xl mx-auto pr-4 md:pr-48 text-center md:text-left">
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
                            {currentSection.module}
                        </div>
                        <h1 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
                            {isTranslated && telugu?.title ? telugu.title : currentSection.title}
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

                    {telugu && (
                        <button
                            onClick={(e) => { e.stopPropagation(); setIsTranslated(!isTranslated); }}
                            className={`p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95 ${isTranslated ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white/10 md:bg-black/80 hover:bg-black text-white'}`}
                            title="Toggle Translation"
                        >
                            <Languages size={24} />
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
                className={`max-w-7xl mx-auto p-3 md:p-8 lg:p-12 ${isFullscreen ? 'max-w-none pb-24 md:pb-12' : ''}`}
            >

                {/* Top Navigation - Hidden in Focus Mode */}
                {!isFullscreen && (
                    <div className="flex justify-between items-center mb-4 md:mb-6 flex-wrap gap-2">
                        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                            <SketchyButton
                                onClick={() => {
                                    // On mobile: toggle sidebar visibility
                                    // On desktop: toggle sidebar collapse
                                    if (isMobile) {
                                        setSidebarOpen?.(!sidebarOpen);
                                    } else {
                                        setIsSidebarCollapsed(!isSidebarCollapsed);
                                    }
                                }}
                                className={`text-xs md:text-sm px-2 md:px-3 py-1.5 md:py-2 flex items-center gap-1 md:gap-2 ${(isMobile ? sidebarOpen : isSidebarCollapsed) ? '!bg-blue-100' : ''}`}
                            >
                                {(isMobile ? sidebarOpen : isSidebarCollapsed) ? <PanelLeftOpen size={14} className="md:w-4 md:h-4" /> : <PanelLeftClose size={14} className="md:w-4 md:h-4" />}
                                <span className="hidden sm:inline">{(isMobile ? (sidebarOpen ? "Hide Contents" : "Show Contents") : (isSidebarCollapsed ? "Show Contents" : "Collapse Contents"))}</span>
                            </SketchyButton>

                            <SketchyButton
                                onClick={toggleFullscreen}
                                className={`text-xs md:text-sm px-2 md:px-3 py-1.5 md:py-2 flex items-center gap-1 md:gap-2 ${isFullscreen ? '!bg-blue-100' : ''}`}
                            >
                                {isFullscreen ? <Minimize size={14} className="md:w-4 md:h-4" /> : <Maximize size={14} className="md:w-4 md:h-4" />}
                                <span className="hidden sm:inline">{isFullscreen ? "Exit Focus" : "Focus Mode"}</span>
                            </SketchyButton>

                            {prevSection && (
                                <SketchyButton onClick={() => navigateToSection(prevSection)} className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2">
                                    <span className="hidden sm:inline">&lt;- Prev Topic</span>
                                    <span className="sm:hidden">&lt;-</span>
                                </SketchyButton>
                            )}
                        </div>
                        <div>
                            {nextSection ? (
                                <SketchyButton onClick={() => navigateToSection(nextSection)} className="text-xs md:text-sm px-2 md:px-4 py-1.5 md:py-2">
                                    <span className="hidden sm:inline">Next Topic -&gt;</span>
                                    <span className="sm:hidden">-&gt;</span>
                                </SketchyButton>
                            ) : <div />}
                        </div>
                    </div>
                )}


                {/* Title Header - Hidden in Focus Mode */}
                {!isFullscreen && (
                    <div className="mb-6 md:mb-10 border-b-4 border-black/10 pb-4 md:pb-6 pr-0 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
                        <div className="flex-1 min-w-0">
                            <div className="mb-1.5 md:mb-2">
                                <span className="inline-block bg-black text-white text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded font-bold">{currentSection.module}</span>
                            </div>
                            <h1 className="text-xl md:text-3xl lg:text-5xl font-bold text-slate-800 font-sans mb-1.5 md:mb-3 leading-tight transition-all break-words">
                                {isTranslated && telugu?.title ? telugu.title : currentSection.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-1.5 md:gap-3 text-slate-600 font-mono text-[9px] md:text-sm">
                                <span className="tracking-widest opacity-70">INTERACTIVE CHEAT SHEET</span>
                            </div>
                        </div>

                        {telugu && (
                            <SketchyButton
                                onClick={() => setIsTranslated(!isTranslated)}
                                className={`flex items-center gap-1.5 md:gap-2 text-[10px] md:text-sm w-full md:w-auto justify-center !py-1.5 md:!py-2 !px-3 md:!px-4 ${isTranslated ? '!bg-blue-100' : ''}`}
                            >
                                <Languages size={14} className="md:w-4 md:h-4" />
                                <span className="hidden sm:inline">{isTranslated ? 'English Mode' : 'Romanized Telugu Mode'}</span>
                                <span className="sm:hidden">{isTranslated ? 'EN' : 'TE'}</span>
                            </SketchyButton>
                        )}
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
                    /* Single-Column Sequential Study Flow
                       Order: Definition → Example → Whiteboard → Deep Dive → Why → Breakdown → Confusion → Exam → Hook → Quiz
                       Rationale: visual before theory creates curiosity; deep dive then fills the gaps with full understanding */
                    <div className="max-w-4xl mx-auto space-y-6 md:space-y-10 lg:space-y-14">

                        {/* ── 1. The Concept (Definition) ── */}
                        {displayDefinition && (
                            <section className="bg-white p-4 md:p-5 lg:p-8 rounded-xl md:rounded-2xl border-2 border-slate-100 shadow-sm">
                                <h3 className="text-[10px] md:text-xs font-black uppercase text-blue-500 mb-3 md:mb-4 tracking-[0.2em]">The Concept</h3>
                                <p className="text-base md:text-lg lg:text-xl font-bold leading-relaxed text-slate-800">
                                    {displayDefinition}
                                </p>
                            </section>
                        )}

                        {/* ── 2. Quick Example ── */}
                        {displayExample && (
                            <section className="flex items-start gap-2 md:gap-3 bg-green-50 p-4 md:p-5 lg:p-6 rounded-lg md:rounded-xl border-2 border-dashed border-green-200">
                                <Lightbulb className="text-green-600 shrink-0 mt-0.5 w-4 h-4 md:w-5 md:h-5" size={18} />
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-[10px] md:text-xs font-black uppercase text-green-600 mb-1.5 md:mb-2 tracking-[0.2em]">Quick Example</h3>
                                    <p className="text-slate-700 text-sm md:text-base lg:text-lg leading-relaxed italic">{displayExample}</p>
                                </div>
                            </section>
                        )}

                        {/* ── 3. Interactive Whiteboard (visuals, animations, code) ── */}
                        {currentSection.content && (
                            <section>
                                <div className="flex justify-between items-center mb-3 md:mb-5 flex-wrap gap-2">
                                    <h3 className="text-[10px] md:text-xs font-black uppercase text-slate-500 tracking-[0.3em]">Interactive Whiteboard</h3>
                                    <span className="hidden md:inline text-[10px] font-mono text-slate-400 uppercase tracking-tighter">Visual Learning Mode</span>
                                </div>
                                <div className="text-sm md:text-base lg:text-lg leading-relaxed text-slate-800">
                                    {currentSection.content}
                                </div>
                            </section>
                        )}

                        {/* ── 4. Deep Dive / Story ── */}
                        {displayStory && (() => {
                            // Parse story content: code blocks, inline code, bold, italic, bullet lists
                            const renderInline = (text: string) => {
                                // Split by inline code, bold, italic — order matters
                                return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((seg, j) => {
                                    if (seg.startsWith('`') && seg.endsWith('`')) {
                                        return <code key={j} className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-sm font-mono">{seg.slice(1, -1)}</code>;
                                    } else if (seg.startsWith('**') && seg.endsWith('**')) {
                                        return <strong key={j} className="font-black text-blue-600">{seg.slice(2, -2)}</strong>;
                                    } else if (seg.startsWith('*') && seg.endsWith('*')) {
                                        return <em key={j} className="font-semibold text-blue-600 not-italic">{seg.slice(1, -1)}</em>;
                                    }
                                    return <span key={j}>{seg}</span>;
                                });
                            };

                            // Split by code blocks first
                            const blocks = displayStory.split(/(```[\s\S]*?```)/g);

                            return (
                                <section className="bg-blue-50 p-4 md:p-5 lg:p-8 rounded-xl md:rounded-2xl border-l-4 border-blue-400">
                                    <h3 className="text-[10px] md:text-xs font-black uppercase text-blue-500 mb-3 md:mb-4 tracking-[0.2em]">Deep Dive</h3>
                                    <div className="text-slate-700 text-sm md:text-base lg:text-lg leading-relaxed font-medium space-y-2 md:space-y-3">
                                        {blocks.map((block, bi) => {
                                            // Code block
                                            if (block.startsWith('```') && block.endsWith('```')) {
                                                const code = block.slice(3, -3).replace(/^\n/, '');
                                                return (
                                                    <pre key={bi} className="bg-slate-800 text-green-300 p-4 rounded-xl text-sm font-mono overflow-x-auto leading-relaxed my-3 shadow-inner">
                                                        <code>{code}</code>
                                                    </pre>
                                                );
                                            }
                                            // Regular text: split into lines and handle bullets + markdown tables
                                            const lines = block.split('\n');
                                            const elements: React.ReactNode[] = [];
                                            let bulletBuffer: string[] = [];
                                            let tableBuffer: string[] = [];

                                            const flushBullets = () => {
                                                if (bulletBuffer.length > 0) {
                                                    elements.push(
                                                        <ul key={`ul-${elements.length}`} className="list-disc pl-6 space-y-1.5 my-2">
                                                            {bulletBuffer.map((item, li) => (
                                                                <li key={li} className="leading-relaxed">{renderInline(item)}</li>
                                                            ))}
                                                        </ul>
                                                    );
                                                    bulletBuffer = [];
                                                }
                                            };

                                            const flushTable = () => {
                                                if (tableBuffer.length < 2) {
                                                    tableBuffer.forEach(l => elements.push(
                                                        <p key={`t-${elements.length}`} className="leading-loose">{renderInline(l.trim())}</p>
                                                    ));
                                                    tableBuffer = [];
                                                    return;
                                                }
                                                const parseRow = (row: string) => row.split('|').map(c => c.trim()).filter(c => c !== '');
                                                const rows = tableBuffer.map(parseRow);
                                                const isSeparator = (cells: string[]) => cells.every(c => /^-+$/.test(c));
                                                const headerRow = rows[0];
                                                const dataRows = rows.slice(1).filter(r => !isSeparator(r));
                                                elements.push(
                                                    <div key={`table-${bi}-${elements.length}`} className="overflow-x-auto my-3 sm:my-4 -mx-1 sm:mx-0">
                                                        <table className="w-full min-w-[280px] border border-slate-300 border-collapse bg-white rounded-lg overflow-hidden text-left text-sm shadow-sm">
                                                            <thead>
                                                                <tr className="bg-slate-100 border-b border-slate-300">
                                                                    {headerRow.map((cell, ci) => (
                                                                        <th key={ci} className="px-3 py-2 sm:px-4 sm:py-2.5 font-bold text-slate-800">{renderInline(cell)}</th>
                                                                    ))}
                                                                </tr>
                                                            </thead>
                                                            <tbody className="text-slate-700">
                                                                {dataRows.map((row, ri) => (
                                                                    <tr key={ri} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50">
                                                                        {row.map((cell, ci) => (
                                                                            <td key={ci} className="px-3 py-2 sm:px-4 sm:py-2.5 align-top">{renderInline(cell)}</td>
                                                                        ))}
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                );
                                                tableBuffer = [];
                                            };

                                            lines.forEach((line, li) => {
                                                const trimmed = line.trim();
                                                const looksLikeTableRow = trimmed.startsWith('|') && trimmed.endsWith('|');
                                                if (looksLikeTableRow) {
                                                    flushBullets();
                                                    tableBuffer.push(trimmed);
                                                    return;
                                                }
                                                if (tableBuffer.length > 0) {
                                                    flushTable();
                                                }
                                                if (trimmed.startsWith('- ')) {
                                                    bulletBuffer.push(trimmed.slice(2));
                                                } else {
                                                    flushBullets();
                                                    if (trimmed === '') {
                                                        elements.push(<div key={`br-${bi}-${li}`} className="h-2" />);
                                                    } else {
                                                        elements.push(
                                                            <p key={`p-${bi}-${li}`} className="leading-loose">
                                                                {renderInline(trimmed)}
                                                            </p>
                                                        );
                                                    }
                                                }
                                            });
                                            flushBullets();
                                            if (tableBuffer.length > 0) flushTable();

                                            return <React.Fragment key={bi}>{elements}</React.Fragment>;
                                        })}
                                    </div>
                                </section>
                            );
                        })()}

                        {/* ── 5. Why It Matters ── */}
                        {displayWhy && (
                            <section className="bg-slate-50 p-4 md:p-5 lg:p-6 rounded-lg md:rounded-xl border border-slate-200">
                                <h3 className="text-[10px] md:text-xs font-black uppercase text-slate-400 mb-2 md:mb-3 tracking-[0.2em]">Why It Matters</h3>
                                <p className="text-slate-700 text-sm md:text-base lg:text-lg leading-relaxed">{displayWhy}</p>
                            </section>
                        )}

                        {/* ── 6. Breakdown (if any) ── */}
                        {currentSection.breakdown && (
                            <section>
                                <h3 className="text-[10px] md:text-xs font-black uppercase text-slate-400 mb-3 md:mb-4 tracking-[0.2em]">Breakdown</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                    {currentSection.breakdown.map((item, idx) => (
                                        <div key={idx} className="bg-white p-4 md:p-5 rounded-lg md:rounded-xl border border-slate-200 shadow-sm">
                                            <div className="font-bold text-slate-800 mb-1 text-sm md:text-base">{item.label}</div>
                                            <div className="text-slate-600 text-sm md:text-base leading-relaxed">{item.text}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* ── 7. Don't Get Confused ── */}
                        {displayBelAngle && displayBelAngle.confusion && (
                            <TeacherNote>
                                <div className="flex items-start gap-2 md:gap-4">
                                    <AlertTriangle className="w-5 h-5 md:w-7 md:h-7 text-blue-400 shrink-0 mt-0.5" />
                                    <div className="text-sm md:text-base lg:text-lg min-w-0 flex-1">
                                        <span className="font-black block text-[10px] md:text-xs uppercase mb-1 tracking-widest opacity-60">Don't Get Confused!</span>
                                        {displayBelAngle.confusion}
                                    </div>
                                </div>
                            </TeacherNote>
                        )}

                        {/* ── 8. Exam Angle ── */}
                        {displayBelAngle && displayBelAngle.questionStyle && (
                            <SketchyBox className="!bg-yellow-50 !border-yellow-600 !p-4 md:!p-5 lg:!p-8">
                                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-5 border-b-2 border-yellow-200 pb-2 md:pb-3">
                                    <CheckCircle2 className="text-yellow-700 w-5 h-5 md:w-7 md:h-7" size={20} />
                                    <h3 className="text-lg md:text-xl lg:text-2xl font-black text-yellow-900 tracking-tight">Critical Exam Angle</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    <div>
                                        <div className="text-[9px] md:text-[10px] font-black text-yellow-800 uppercase mb-1.5 md:mb-2 tracking-widest">Typical Question:</div>
                                        <p className="font-serif text-sm md:text-base lg:text-lg italic text-slate-800 leading-snug">"{displayBelAngle.questionStyle}"</p>
                                    </div>
                                    <div className="bg-white/60 p-3 md:p-4 rounded-lg border border-yellow-200 shadow-sm">
                                        <div className="text-[9px] md:text-[10px] font-black text-green-800 uppercase mb-1.5 md:mb-2 tracking-widest">Winning Answer:</div>
                                        <p className="font-black text-sm md:text-base lg:text-xl text-green-700">{displayBelAngle.answer}</p>
                                    </div>
                                </div>
                            </SketchyBox>
                        )}

                        {/* ── 9. Revision Hook ── */}
                        {displayRevisionHook && (
                            <div className="text-center px-2">
                                <div className="inline-block border-2 border-dashed border-slate-300 p-4 md:p-5 lg:p-8 rounded-xl md:rounded-2xl bg-slate-50 shadow-inner max-w-full w-full">
                                    <div className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase mb-2 md:mb-3 tracking-[0.3em]">Remember This</div>
                                    <div className="font-mono text-base md:text-lg lg:text-2xl font-black tracking-tight text-slate-800 px-1 md:px-2 break-words">
                                        {displayRevisionHook}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── 10. Quiz ── */}
                        {currentSection.mcqs && currentSection.mcqs.length > 0 && (
                            <div className="pt-6 md:pt-8 border-t-4 border-black/10">
                                <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6 flex-wrap">
                                    <span className="bg-black text-white px-2 md:px-3 py-0.5 md:py-1 text-[10px] md:text-sm font-bold transform -rotate-2">CHECK YOUR KNOWLEDGE</span>
                                    <h3 className="text-xl md:text-2xl lg:text-3xl font-black text-slate-800">Topic Quiz</h3>
                                </div>
                                <div className="bg-white p-0.5 md:p-1 rounded-lg md:rounded-xl shadow-lg border-2 border-slate-100">
                                    <QuizComponent mcqs={currentSection.mcqs} onComplete={handleQuizComplete} />
                                </div>
                            </div>
                        )}

                    </div>
                )}
            </motion.div>
        </div>
    );
};
