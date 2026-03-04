import React from 'react';

interface TopicHeadingBarProps {
    moduleLabel: string;
    title: React.ReactNode;
    metaLabel?: string;
    rightControls?: React.ReactNode;
}

export const TopicHeadingBar: React.FC<TopicHeadingBarProps> = ({
    moduleLabel,
    title,
    metaLabel,
    rightControls,
}) => {
    return (
        <div className="mb-6 md:mb-10 border-b-4 border-black/10 pb-4 md:pb-6 pr-0 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
            <div className="flex-1 min-w-0">
                <div className="mb-1.5 md:mb-2">
                    <span className="inline-block bg-black text-white text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded font-bold">
                        {moduleLabel}
                    </span>
                </div>
                <h1 className="text-xl md:text-3xl lg:text-5xl font-bold text-slate-800 font-sans mb-1.5 md:mb-3 leading-tight transition-all break-words">
                    {title}
                </h1>
                {metaLabel && (
                    <div className="flex flex-wrap items-center gap-1.5 md:gap-3 text-slate-600 font-mono text-[9px] md:text-sm">
                        <span className="tracking-widest opacity-70">{metaLabel}</span>
                    </div>
                )}
            </div>

            {rightControls && (
                <div className="flex-shrink-0">
                    {rightControls}
                </div>
            )}
        </div>
    );
};

