import React from 'react';

interface ConceptDefinitionSectionProps {
    title?: string;
    children: React.ReactNode;
}

export const ConceptDefinitionSection: React.FC<ConceptDefinitionSectionProps> = ({
    title = 'The Concept',
    children,
}) => {
    return (
        <section className="bg-white p-4 md:p-5 lg:p-8 rounded-xl md:rounded-2xl border-2 border-slate-100 shadow-sm">
            <h3 className="text-[10px] md:text-xs font-black uppercase text-blue-500 mb-3 md:mb-4 tracking-[0.2em]">
                {title}
            </h3>
            <p className="text-base md:text-lg lg:text-xl font-bold leading-relaxed text-slate-800">
                {children}
            </p>
        </section>
    );
};

