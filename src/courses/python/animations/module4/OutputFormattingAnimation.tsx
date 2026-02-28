import { useState } from 'react';
import { motion } from 'framer-motion';

type ExampleKey = 'default' | 'sep' | 'end';

const examples: Record<
    ExampleKey,
    {
        label: string;
        code: string;
        outputLines: string[];
        explanation: string;
    }
> = {
    default: {
        label: 'Default spacing',
        code: 'print("A", "B", "C")',
        outputLines: ['A B C'],
        explanation: 'By default, print() puts a single space between each value and ends with a new line.',
    },
    sep: {
        label: 'Custom separator (sep)',
        code: 'print("A", "B", "C", sep="-")',
        outputLines: ['A-B-C'],
        explanation: 'sep controls what appears BETWEEN values. Here, "-" replaces the default space.',
    },
    end: {
        label: 'No new line (end)',
        code: 'print("Hello", end="...")\nprint("World")',
        outputLines: ['Hello...World'],
        explanation: 'end controls what comes AFTER the line instead of the default "\\n" (new line).',
    },
};

export const OutputFormattingAnimation = () => {
    const [active, setActive] = useState<ExampleKey>('default');
    const activeExample = examples[active];

    return (
        <motion.div
            className="w-full max-w-5xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 text-slate-100 p-4 md:p-6 lg:p-8 shadow-2xl mt-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        >
            <div className="mb-4 md:mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                        print() Formatting
                    </p>
                    <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white mt-1">
                        How <code className="text-emerald-300">sep</code> and{' '}
                        <code className="text-emerald-300">end</code> change output
                    </h2>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
                {/* Example selector */}
                <div className="w-full lg:w-2/5 bg-slate-950/80 border border-slate-800 rounded-xl p-3 md:p-4 flex flex-col">
                    <p className="text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-500 mb-3">
                        Choose a recipe
                    </p>
                    <div className="flex flex-col gap-2">
                        {(Object.keys(examples) as ExampleKey[]).map((key) => {
                            const ex = examples[key];
                            const isActive = key === active;
                            return (
                                <button
                                    key={key}
                                    onClick={() => setActive(key)}
                                    className={`text-left px-3 py-2 rounded-lg border text-xs md:text-sm transition-colors ${
                                        isActive
                                            ? 'border-emerald-500/70 bg-emerald-500/10 text-emerald-100'
                                            : 'border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-slate-500'
                                    }`}
                                >
                                    <div className="font-semibold">{ex.label}</div>
                                    <div className="mt-0.5 font-mono text-[11px] opacity-80">
                                        {ex.code.split('\n')[0]}
                                        {ex.code.includes('\n') && '  ·  +1 line'}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-4 text-[11px] md:text-xs text-slate-400 space-y-1">
                        <p>
                            <span className="font-semibold text-slate-200">sep</span> = what goes{' '}
                            <span className="underline underline-offset-2">between</span> values.
                        </p>
                        <p>
                            <span className="font-semibold text-slate-200">end</span> = what goes{' '}
                            <span className="underline underline-offset-2">after</span> the line.
                        </p>
                    </div>
                </div>

                {/* Code + terminal */}
                <div className="flex-1 flex flex-col gap-3">
                    {/* Code card */}
                    <motion.div
                        key={active}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-3 md:p-4 font-mono text-sm"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                        <div className="flex items-center gap-2 mb-2 text-[11px] text-slate-500">
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="ml-2">formatting.py</span>
                        </div>
                        <pre className="whitespace-pre-wrap leading-relaxed">
                            {activeExample.code.split('\n').map((line, idx) => (
                                <div key={idx} className="text-slate-100">
                                    {idx === 0 && (
                                        <>
                                            <span className="text-emerald-300">print</span>
                                            <span className="text-slate-300">(</span>
                                        </>
                                    )}
                                    {idx === 0 ? (
                                        <>
                                            {line.replace(/^print\(/, '').replace(/\)$/, '')}
                                            <span className="text-slate-300">)</span>
                                        </>
                                    ) : (
                                        line
                                    )}
                                </div>
                            ))}
                        </pre>
                    </motion.div>

                    {/* Terminal */}
                    <motion.div
                        key={`${active}-terminal`}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-3 md:p-4 font-mono text-sm"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut', delay: 0.05 }}
                    >
                        <div className="flex items-center justify-between mb-2 text-[11px] text-slate-500">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-lime-400" />
                                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                                <span className="w-2 h-2 rounded-full bg-red-400" />
                                <span className="ml-1">Terminal</span>
                            </div>
                            <span className="uppercase tracking-[0.2em]">output</span>
                        </div>
                        <div className="bg-slate-900/90 rounded-lg border border-slate-800 px-3 py-2 space-y-1">
                            {activeExample.outputLines.map((line, idx) => (
                                <div key={idx} className="text-sky-300">
                                    {line}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Explanation */}
                    <p className="text-[11px] md:text-xs text-slate-300 bg-slate-950/70 border border-slate-800 rounded-xl px-3 py-2">
                        {activeExample.explanation}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default OutputFormattingAnimation;

