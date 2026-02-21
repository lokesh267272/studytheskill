import React from 'react';
import DSARoadmapJSX from './dsaroadmap.tsx';

export const DSARoadmapSVG: React.FC = () => (
    <div className="w-full overflow-auto rounded-xl border-2 border-slate-200 bg-slate-50 shadow-inner">
        <div className="min-h-[400px] md:min-h-[75vh] w-full" style={{ aspectRatio: '2000/2300' }}>
            <DSARoadmapJSX className="h-full w-full object-contain" />
        </div>
    </div>
);
