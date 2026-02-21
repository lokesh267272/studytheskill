import React, { useState, useEffect } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { Topic, LayoutContextType } from '../../../types';
import { AnimationCanvas } from '../components/AnimationEngine/AnimationCanvas';
import { TeacherNote, SketchyHighlight, SketchyBox, SketchyButton } from '../../../components/Controls/SketchyComponents';
import { Lightbulb, AlertTriangle, CheckCircle2, Languages, PanelLeftClose, PanelLeftOpen, Maximize, Minimize, ChevronLeft, ChevronRight } from 'lucide-react';
import { QuizComponent } from '../../dsa/components/Quiz';
import { COURSE_MODULES } from '../data';

interface Props {
  topic: Topic;
}

export const TopicViewer: React.FC<Props> = ({ topic }) => {
  const componentRef = React.useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { isSidebarCollapsed, setIsSidebarCollapsed, sidebarOpen, setSidebarOpen } = useOutletContext<LayoutContextType>();
  const [isTranslated, setIsTranslated] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const isModule1 = topic.id.startsWith('t1-');
  const isModule2 = topic.id.startsWith('t2-');

  // Update mobile state on resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset translation when topic changes
  useEffect(() => {
    setIsTranslated(false);
  }, [topic.id]);

  const [isFullscreen, setIsFullscreen] = useState(false);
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

  useEffect(() => {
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

  // Scroll to top when topic changes while in Focus Mode
  useEffect(() => {
    if (isFullscreen && componentRef.current) {
      componentRef.current.scrollTo(0, 0);
    }
  }, [topic.id, isFullscreen]);

  const handleQuizComplete = () => {
    // Find current topic index
    const allTopics = COURSE_MODULES.flatMap(m => m.topics);
    const currentIndex = allTopics.findIndex(t => t.id === topic.id);

    // Navigate to next topic if exists
    if (currentIndex < allTopics.length - 1) {
      const nextTopic = allTopics[currentIndex + 1];
      navigate(`/dbms/${nextTopic.slug}`);
      window.scrollTo(0, 0);
    } else {
      // End of course - maybe go back to home or show completion
      alert("Congratulations! You have completed the entire DBMS course!");
      navigate('/dbms');
    }
  };

  // Calculate Next/Prev Topics
  const allTopics = COURSE_MODULES.flatMap(m => m.topics);
  const currentIndex = allTopics.findIndex(t => t.id === topic.id);
  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null;

  const navigateToTopic = (slug: string) => {
    navigate(`/dbms/${slug}`);
    window.scrollTo(0, 0);
  };

  const displayTitle = isTranslated && topic.telugu ? topic.telugu.title : topic.title;

  const displayDefinition = isTranslated && topic.telugu ? topic.telugu.definition : topic.definition;
  const displayWhy = isTranslated && topic.telugu ? topic.telugu.why : topic.why;
  const displayExample = isTranslated && topic.telugu ? topic.telugu.example : topic.example;
  const displayRevisionHook = isTranslated && topic.telugu ? topic.telugu.revisionHook : topic.revisionHook;
  const displayStory = isTranslated && topic.telugu && topic.telugu.story ? topic.telugu.story : topic.story;

  const currentModule = COURSE_MODULES.find(m => m.topics.some(t => t.id === topic.id));
  const moduleTitle = currentModule ? currentModule.title : 'DBMS Module';

  return (
    <div ref={componentRef} className={isFullscreen ? 'bg-white overflow-y-auto fixed inset-0 z-[9999] h-screen w-screen' : ''}>

      {/* Focus Mode Header */}
      {isFullscreen && (
        <div className="bg-white/90 backdrop-blur-sm border-b border-slate-100 p-4 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto pr-4 md:pr-48 text-center md:text-left">
            <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
              {moduleTitle}
            </div>
            <h1 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
              {displayTitle}
            </h1>
          </div>
        </div>
      )}
      {/* Floating Focus Mode Controls - Direct child of fullscreen element */}
      {isFullscreen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:top-6 md:right-6 md:left-auto md:translate-x-0 md:bottom-auto z-[100] flex items-center gap-3 bg-black/90 md:bg-white/10 p-2 rounded-full backdrop-blur-md border border-white/20 shadow-2xl animate-in fade-in zoom-in duration-300">

          {/* Previous Topic Button */}
          {prevTopic && (
            <button
              onClick={(e) => { e.stopPropagation(); navigateToTopic(prevTopic.slug); }}
              className="bg-white/10 md:bg-black/80 hover:bg-black text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
              title="Previous Topic"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Next Topic Button */}
          {nextTopic && (
            <button
              onClick={(e) => { e.stopPropagation(); navigateToTopic(nextTopic.slug); }}
              className="bg-white/10 md:bg-black/80 hover:bg-black text-white p-3 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110 active:scale-95"
              title="Next Topic"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Translate Button */}
          {topic.telugu && (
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

      {/* Add padding bottom on mobile fullscreen to prevent content hidden behind controls */}
      <div className={`max-w-7xl mx-auto p-4 md:p-8 lg:p-12 ${isFullscreen ? 'max-w-none pb-24 md:pb-12' : ''}`}>

        {/* Top Navigation - Hidden in Focus Mode */}
        {!isFullscreen && (
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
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
                className={`text-sm px-3 py-2 flex items-center gap-2 ${(isMobile ? sidebarOpen : isSidebarCollapsed) ? '!bg-blue-100' : ''}`}
              >
                {(isMobile ? sidebarOpen : isSidebarCollapsed) ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
                <span className="hidden sm:inline">{(isMobile ? (sidebarOpen ? "Hide Contents" : "Show Contents") : (isSidebarCollapsed ? "Show Contents" : "Collapse Contents"))}</span>
              </SketchyButton>

              <SketchyButton
                onClick={toggleFullscreen}
                className={`text-sm px-3 py-2 flex items-center gap-2 ${isFullscreen ? '!bg-blue-100' : ''}`}
              >
                {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                <span className="hidden sm:inline">{isFullscreen ? "Exit Focus" : "Focus Mode"}</span>
              </SketchyButton>

              {prevTopic && (
                <SketchyButton onClick={() => navigateToTopic(prevTopic.slug)} className="text-sm px-4 py-2">
                  &lt;- Prev Topic
                </SketchyButton>
              )}
            </div>
            <div>
              {nextTopic ? (
                <SketchyButton onClick={() => navigateToTopic(nextTopic.slug)} className="text-sm px-4 py-2">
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
              <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-slate-800 font-sans mb-2 md:mb-3 leading-tight transition-all">
                {displayTitle}
              </h1>
              <div className="flex flex-wrap items-center gap-2 md:gap-3 text-slate-600 font-mono text-[10px] md:text-sm">
                {!isModule1 && !isModule2 && (
                  <>
                    <span className="bg-slate-200 px-2 py-1 md:px-3 rounded-full">EXAM FOCUS</span>
                    <span className="hidden md:inline text-slate-300">|</span>
                  </>
                )}
                <span className="tracking-widest opacity-70">INTERACTIVE THEORY MODULE</span>
              </div>
            </div>

            {/* Translate Button for Module 1, 2, 3, 4, 5, 6 */}
            {topic.telugu && (
              <SketchyButton
                onClick={() => setIsTranslated(!isTranslated)}
                active={isTranslated}
                className="flex items-center gap-2 text-xs md:text-sm w-full md:w-auto justify-center !py-2 !px-4"
              >
                <Languages size={16} />
                {isTranslated ? 'English Mode' : 'Romanized Telugu Mode'}
              </SketchyButton>
            )}
          </div>
        )}

        {/* Main Grid - Asymmetrical on Large Screens */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-8 md:gap-12 items-start">

          {/* Left Col: Theory - Sticky on large screens */}
          <div className="space-y-6 md:space-y-8 lg:sticky lg:top-8">
            <section className="bg-white p-4 md:p-6 rounded-xl border-2 border-slate-100 shadow-sm">
              <h3 className="text-sm font-black uppercase text-blue-500 mb-3 tracking-[0.2em]">The Concept</h3>
              <div className="text-xl md:text-xl font-bold leading-relaxed text-slate-800">
                <span className="relative inline-block">
                  {displayDefinition}
                  <div className="absolute -bottom-1 left-0 w-full h-1 bg-yellow-300 opacity-50"></div>
                </span>
              </div>
            </section>

            {/* NEW: Story/Theory Section */}
            {displayStory && (() => {
              // Parse story content: code blocks, inline code, bold, italic, bullet lists
              const renderInline = (text: string) => {
                return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((seg, j) => {
                  if (seg.startsWith('`') && seg.endsWith('`')) {
                    return <code key={j} className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-sm font-mono">{seg.slice(1, -1)}</code>;
                  } else if (seg.startsWith('**') && seg.endsWith('**')) {
                    return <strong key={j} className="font-black text-blue-500">{seg.slice(2, -2)}</strong>;
                  } else if (seg.startsWith('*') && seg.endsWith('*')) {
                    return <em key={j} className="font-semibold text-blue-500 not-italic">{seg.slice(1, -1)}</em>;
                  }
                  return <span key={j}>{seg}</span>;
                });
              };

              const blocks = displayStory.split(/(```[\s\S]*?```)/g);

              return (
                <section className="bg-blue-50 p-4 md:p-6 rounded-xl border-l-4 border-blue-400">
                  <h3 className="text-xs font-black uppercase text-blue-500 mb-2 tracking-[0.2em]">Deep Dive</h3>
                  <div className="text-slate-700 text-sm md:text-base leading-relaxed font-medium space-y-2">
                    {blocks.map((block, bi) => {
                      if (block.startsWith('```') && block.endsWith('```')) {
                        const code = block.slice(3, -3).replace(/^\n/, '');
                        return (
                          <pre key={bi} className="bg-slate-800 text-green-300 p-3 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed my-2 shadow-inner">
                            <code>{code}</code>
                          </pre>
                        );
                      }
                      const lines = block.split('\n');
                      const elements: React.ReactNode[] = [];
                      let bulletBuffer: string[] = [];

                      const flushBullets = () => {
                        if (bulletBuffer.length > 0) {
                          elements.push(
                            <ul key={`ul-${elements.length}`} className="list-disc pl-5 space-y-1 my-1">
                              {bulletBuffer.map((item, li) => (
                                <li key={li} className="leading-relaxed">{renderInline(item)}</li>
                              ))}
                            </ul>
                          );
                          bulletBuffer = [];
                        }
                      };

                      lines.forEach((line, li) => {
                        const trimmed = line.trim();
                        if (trimmed.startsWith('- ')) {
                          bulletBuffer.push(trimmed.slice(2));
                        } else {
                          flushBullets();
                          if (trimmed === '') {
                            elements.push(<div key={`br-${bi}-${li}`} className="h-1.5" />);
                          } else {
                            elements.push(
                              <p key={`p-${bi}-${li}`} className="leading-relaxed">
                                {renderInline(trimmed)}
                              </p>
                            );
                          }
                        }
                      });
                      flushBullets();

                      return <React.Fragment key={bi}>{elements}</React.Fragment>;
                    })}
                  </div>
                </section>
              );
            })()}

            <section>
              <h3 className="text-xs font-black uppercase text-slate-400 mb-2 tracking-[0.2em]">Why it matters?</h3>
              <p className="text-slate-600 text-sm md:text-lg leading-relaxed">{displayWhy}</p>
            </section>

            <section>
              <div className="flex items-start gap-4 bg-green-50/50 p-5 rounded-xl border-2 border-dashed border-green-200 transition-all">
                <Lightbulb className="text-green-600 shrink-0 mt-1" size={24} />
                <p className="text-slate-700 font-medium italic text-sm md:text-lg leading-snug">{displayExample}</p>
              </div>
            </section>

            {/* Breakdown Section (for ACID etc) */}
            {topic.breakdown && (
              <section>
                <h3 className="text-xs font-black uppercase text-slate-400 mb-2 tracking-[0.2em]">Breakdown</h3>
                <div className="grid grid-cols-1 gap-3">
                  {topic.breakdown.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <div className="font-bold text-slate-800 mb-1">{item.label}</div>
                      <div className="text-slate-600 text-sm leading-snug">{item.text}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Col: Whiteboard - THE FOCUS AREA */}
          <div className="space-y-4 w-full min-w-0">
            <div className="flex justify-between items-center px-2">
              <h3 className="text-xs font-black uppercase text-slate-500 tracking-[0.3em]">Interactive Whiteboard</h3>
              <span className="hidden md:inline text-[10px] font-mono text-slate-400 uppercase tracking-tighter">Click "Next" to build the model</span>
            </div>
            <AnimationCanvas type={topic.animationType} />
          </div>
        </div>

        {/* Exam Section */}
        <div className="mt-16 space-y-10">

          {/* Hide Exam Angle specifically for Module 1 topics */}
          {!isModule1 && (
            <SketchyBox className="!bg-yellow-50 !border-yellow-600 !p-6 md:!p-10">
              <div className="flex items-center gap-3 mb-6 border-b-2 border-yellow-200 pb-4">
                <CheckCircle2 className="text-yellow-700" size={32} />
                <h3 className="text-2xl md:text-3xl font-black text-yellow-900 tracking-tight">Critical Exam Angle</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <div className="text-[10px] font-black text-yellow-800 uppercase mb-2 tracking-widest">Typical Question Pattern:</div>
                  <p className="font-serif text-lg md:text-xl italic text-slate-800 leading-tight">"{topic.belAngle.questionStyle}"</p>
                </div>
                <div className="bg-white/60 p-5 rounded-lg border border-yellow-200 shadow-sm">
                  <div className="text-[10px] font-black text-green-800 uppercase mb-2 tracking-widest">The Winning Answer:</div>
                  <p className="font-black text-lg md:text-2xl text-green-700">{topic.belAngle.answer}</p>
                </div>
              </div>
            </SketchyBox>
          )}

          <TeacherNote>
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-8 h-8 text-blue-400 shrink-0" />
              <div className="text-sm md:text-lg">
                <span className="font-black block text-xs uppercase mb-1 tracking-widest opacity-60">Don't Get Confused!</span>
                {topic.belAngle.confusion}
              </div>
            </div>
          </TeacherNote>

          <div className="text-center mt-12">
            <div className="inline-block border-2 border-dashed border-slate-300 p-6 md:p-8 rounded-2xl bg-slate-50 shadow-inner max-w-full">
              <div className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-[0.3em]">Revision Hook</div>
              <div className="font-mono text-lg md:text-3xl font-black tracking-tighter text-slate-800 px-4">
                {displayRevisionHook}
              </div>
            </div>
          </div>

          {/* Topic Quiz Section */}
          {topic.mcqs && topic.mcqs.length > 0 && (
            <div className="mt-16 pt-8 border-t-4 border-black/10">
              <div className="flex items-center gap-3 mb-8">
                <span className="bg-black text-white px-3 py-1 text-sm font-bold transform -rotate-2">CHECK YOUR KNOWLEDGE</span>
                <h3 className="text-3xl font-black text-slate-800">Topic Quiz</h3>
              </div>
              <QuizComponent key={topic.id} mcqs={topic.mcqs} onComplete={handleQuizComplete} />
            </div>
          )}

        </div>
      </div>
    </div>
  );
};