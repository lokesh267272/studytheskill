"use client";

import { motion } from 'framer-motion';

const CARDS = [
    { title: 'Python', lines: ['Readable syntax', 'Less boilerplate', 'Beginner friendly'], tone: 'emerald' },
    { title: 'Typical Low-Level Style', lines: ['More setup code', 'Steeper learning curve', 'Focus on details'], tone: 'slate' }
];

export const LanguageComparisonAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Python vs Verbose Style
            </h4>
            <div className="grid gap-4 md:grid-cols-2">
                {CARDS.map((card, index) => (
                    <motion.div
                        key={card.title}
                        className={`rounded-lg border p-4 ${
                            card.tone === 'emerald'
                                ? 'border-emerald-200 bg-emerald-50'
                                : 'border-slate-200 bg-slate-50'
                        }`}
                        initial={{ opacity: 0, x: index === 0 ? -18 : 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.12 }}
                    >
                        <p className="mb-3 text-sm font-bold text-slate-800">{card.title}</p>
                        <ul className="space-y-2">
                            {card.lines.map((line, itemIndex) => (
                                <motion.li
                                    key={line}
                                    className="rounded bg-white/80 px-2 py-1 text-xs text-slate-700"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.18 + itemIndex * 0.1 + index * 0.08 }}
                                >
                                    {line}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
