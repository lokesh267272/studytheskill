"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowRight, ArrowDown, Hash, AlertCircle, Search, Database } from 'lucide-react';

// 1. Basic Hash Function Demo
export const HashFunctionDemo: React.FC = () => {
    const [input, setInput] = useState<number | ''>('');
    const [table, setTable] = useState<(number | null)[]>(Array(10).fill(null));
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
    const [lastFilledIndex, setLastFilledIndex] = useState<number | null>(null);

    const insert = () => {
        if (input === '') return;
        const val = Number(input);
        const index = val % 10;

        setHighlightIndex(index);
        const newTable = [...table];
        newTable[index] = val;
        setTable(newTable);
        setLastFilledIndex(index);
        setInput('');
        setTimeout(() => setHighlightIndex(null), 1200);
        setTimeout(() => setLastFilledIndex(null), 800);
    };

    return (
        <motion.div
            className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-full px-1 sm:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex gap-2 sm:gap-4 items-center bg-gray-50 p-3 sm:p-4 border-2 border-black rounded shadow-sketch flex-wrap justify-center w-full">
                <div className="flex flex-col min-w-0">
                    <label className="font-bold text-xs sm:text-sm">Key (Number)</label>
                    <input
                        type="number"
                        value={input}
                        onChange={(e) => setInput(Number(e.target.value))}
                        className="border-2 border-black p-1.5 sm:p-2 w-20 sm:w-24 font-bold rounded text-sm sm:text-base"
                        placeholder="e.g. 25"
                    />
                </div>
                <motion.div className="text-xl sm:text-2xl font-bold shrink-0" animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                    →
                </motion.div>
                <div className="flex flex-col items-center p-1.5 sm:p-2 border-2 border-dashed border-gray-400 rounded bg-white shrink-0">
                    <span className="text-[10px] sm:text-xs text-gray-500 font-bold">HASH FUNCTION</span>
                    <span className="font-mono font-bold text-blue-600 text-sm sm:text-base">Key % 10</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold shrink-0">→</div>
                <SketchButton onClick={insert}>Hash It!</SketchButton>
            </div>

            {/* The Table */}
            <div className="flex gap-0.5 sm:gap-1 overflow-x-auto w-full justify-center p-1 sm:p-2 min-w-0">
                {table.map((val, i) => (
                    <div key={i} className="flex flex-col items-center relative shrink-0">
                        <AnimatePresence>
                            {highlightIndex === i && (
                                <motion.div
                                    layoutId="hash-arrow"
                                    className="absolute -top-6 sm:-top-8 text-blue-600 font-bold"
                                    initial={{ y: -12, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                >
                                    <ArrowDown size={20} className="sm:w-6 sm:h-6" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <motion.div
                            className={`w-8 h-10 sm:w-10 sm:h-12 border-2 border-black flex items-center justify-center font-bold text-xs sm:text-sm bg-white ${val !== null ? 'bg-yellow-100' : ''} ${lastFilledIndex === i ? 'ring-2 ring-blue-500 ring-offset-1' : ''}`}
                            initial={false}
                            animate={lastFilledIndex === i ? { scale: [1, 1.15, 1], transition: { duration: 0.4 } } : {}}
                        >
                            <AnimatePresence mode="wait">
                                {val !== null ? (
                                    <motion.span
                                        key={val}
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        {val}
                                    </motion.span>
                                ) : null}
                            </AnimatePresence>
                        </motion.div>
                        <span className="text-[10px] sm:text-xs font-mono text-gray-500 mt-0.5 sm:mt-1">{i}</span>
                    </div>
                ))}
            </div>
            <p className="text-xs sm:text-sm font-hand text-gray-600 px-1 text-center">Calculates index instantly based on value. O(1).</p>
        </motion.div>
    );
};

// 2. Collision Visualizer (The Problem)
export const CollisionDemo: React.FC = () => {
    const [step, setStep] = useState(0);

    return (
        <motion.div
            className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-full px-1 sm:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex gap-2 sm:gap-4 flex-wrap justify-center">
                <SketchButton onClick={() => setStep(1)} disabled={step >= 1}>Insert 12</SketchButton>
                <SketchButton onClick={() => setStep(2)} disabled={step !== 1} variant="danger">Insert 22</SketchButton>
                <SketchButton onClick={() => setStep(0)} variant="neutral">Reset</SketchButton>
            </div>

            <div className="flex gap-1 sm:gap-2 items-end justify-center overflow-x-auto w-full min-w-0 pb-1">
                <motion.div
                    className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-black flex items-center justify-center bg-gray-100 font-bold text-gray-400 text-xs sm:text-base shrink-0"
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: 1 }}
                >
                    Index 1
                </motion.div>
                <div className="w-14 sm:w-20 min-h-[4rem] sm:min-h-[5rem] border-2 sm:border-4 border-black flex flex-col items-center justify-end relative bg-white pb-1 shrink-0">
                    <span className="absolute -top-5 sm:-top-6 font-bold text-xs sm:text-sm">Index 2</span>
                    <div className="flex flex-col items-center gap-0.5 sm:gap-1">
                        <AnimatePresence mode="popLayout">
                            {step >= 1 && (
                                <motion.div
                                    key="12"
                                    initial={{ y: -40, opacity: 0, scale: 0.5 }}
                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                                    className="w-9 h-9 sm:w-12 sm:h-12 bg-green-100 border-2 border-green-700 rounded-full flex items-center justify-center font-bold text-sm sm:text-base z-10 shadow-md"
                                >
                                    12
                                </motion.div>
                            )}
                            {step >= 2 && (
                                <motion.div
                                    key="22"
                                    initial={{ y: -40, opacity: 0, scale: 0.5 }}
                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.1 }}
                                    className="w-9 h-9 sm:w-12 sm:h-12 bg-red-200 border-2 border-red-600 text-red-800 rounded-full flex items-center justify-center font-bold text-sm sm:text-base z-20 shadow-xl"
                                >
                                    22
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
                <motion.div
                    className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-black flex items-center justify-center bg-gray-100 font-bold text-gray-400 text-xs sm:text-base shrink-0"
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: 1 }}
                >
                    Index 3
                </motion.div>
            </div>

            <AnimatePresence>
                {step === 2 && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, x: [0, -3, 3, -2, 2, 0] }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ scale: { type: "spring", stiffness: 400 }, x: { duration: 0.4 } }}
                        className="flex items-center gap-1.5 sm:gap-2 bg-red-100 p-2 sm:p-3 border-2 border-red-500 rounded text-red-700 font-bold shadow-lg text-xs sm:text-sm text-center mx-2"
                    >
                        <AlertCircle size={18} className="shrink-0 sm:w-5 sm:h-5" /> COLLISION! Both keys want Index 2.
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// 3. Chaining (Linked List Resolution)
export const ChainingDemo: React.FC = () => {
    const [table, setTable] = useState<number[][]>([[], [], [], [], []]);
    const [input, setInput] = useState(10);
    const [highlightRow, setHighlightRow] = useState<number | null>(null);

    const insert = () => {
        const val = input;
        const index = val % 5;
        const newTable = [...table];
        newTable[index] = [...newTable[index], val];
        setTable(newTable);
        setHighlightRow(index);
        setInput(prev => prev + 5);
        setTimeout(() => setHighlightRow(null), 600);
    };

    return (
        <motion.div
            className="flex flex-col items-center gap-3 sm:gap-4 w-full max-w-full bg-white p-3 sm:p-4 border border-black rounded shadow-inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex gap-1.5 sm:gap-2 items-center flex-wrap w-full justify-center sm:justify-start">
                <input
                    type="number" value={input} onChange={e => setInput(Number(e.target.value))}
                    className="border-2 border-black p-1.5 sm:p-2 w-16 sm:w-20 rounded font-bold text-sm sm:text-base"
                />
                <span className="font-bold text-gray-500 text-sm sm:text-base">% 5</span>
                <SketchButton onClick={insert}>Insert</SketchButton>
            </div>

            <div className="flex flex-col gap-1.5 sm:gap-2 w-full max-w-md min-w-0">
                {table.map((chain, i) => (
                    <motion.div
                        key={i}
                        className="flex items-center min-h-10 sm:min-h-12 border-b border-gray-200 pb-1.5 sm:pb-2 rounded px-0.5 sm:px-1"
                        initial={false}
                        animate={{
                            backgroundColor: highlightRow === i ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-black bg-gray-100 flex items-center justify-center font-bold shrink-0 mr-1.5 sm:mr-2 relative text-sm sm:text-base">
                            {i}
                            <div className="absolute right-0 top-1/2 w-2 h-[2px] bg-black"></div>
                        </div>
                        <div className="flex gap-0.5 items-center overflow-x-auto p-0.5 sm:p-1 min-w-0 flex-1">
                            <AnimatePresence mode="popLayout">
                                {chain.map((val, j) => (
                                    <React.Fragment key={`${val}-${j}`}>
                                        {j > 0 && <ArrowRight size={12} className="text-gray-400 shrink-0 sm:w-3.5 sm:h-3.5" />}
                                        <motion.div
                                            layout
                                            initial={{ scale: 0, x: 24, opacity: 0 }}
                                            animate={{ scale: 1, x: 0, opacity: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ type: "spring", stiffness: 320, damping: 24, delay: j * 0.05 }}
                                            className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black bg-blue-100 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold shrink-0 shadow-sm"
                                        >
                                            {val}
                                        </motion.div>
                                    </React.Fragment>
                                ))}
                            </AnimatePresence>
                            <motion.div
                                className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center text-[7px] sm:text-[8px] text-gray-400 shrink-0"
                                initial={{ opacity: 0.5 }}
                                animate={{ opacity: 1 }}
                            >
                                NULL
                            </motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

// 4. Linear Probing Demo
import { AlgorithmStepWalker } from './AlgorithmStepWalker';

export const LinearProbingDemo: React.FC = () => {
    const size = 10;
    const [table, setTable] = useState<(number | null)[]>(Array(size).fill(null));
    const [input, setInput] = useState(12);
    const [msg, setMsg] = useState("Ready");
    const [activeIdx, setActiveIdx] = useState<number | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    // Algo Walker State
    const [algoSteps, setAlgoSteps] = useState<string[]>([]);
    const [activeStep, setActiveStep] = useState<number | null>(null);

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const insert = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setAlgoSteps([
            "index = hash(key)",
            "while (table[index] != null)",
            "  index = (index + 1) % size",
            "table[index] = key"
        ]);
        setMsg("Hashing...");

        let idx = input % size;
        setActiveIdx(idx);
        setActiveStep(0); // Calculate Hash
        await sleep(600);

        let attempts = 0;

        // Loop check
        setActiveStep(1);
        while (table[idx] !== null && attempts < size) {
            setMsg(`Index ${idx} occupied! Collision!`);
            // Visualize collision check
            await sleep(500);

            // Advance
            setActiveStep(2);
            setMsg(`Probing next (Index ${idx}+1)...`);
            idx = (idx + 1) % size;
            setActiveIdx(idx);
            await sleep(600);

            attempts++;
            setActiveStep(1); // Back to check condition
        }

        if (attempts === size) {
            setMsg("Table Full!");
        } else {
            setActiveStep(3); // Insertion
            const newTable = [...table];
            newTable[idx] = input;
            setTable(newTable);
            setMsg(`Inserted at ${idx}`);
        }

        await sleep(500);
        setActiveIdx(null);
        setActiveStep(null);
        setIsAnimating(false);
        setInput(prev => prev + 10);
    };

    return (
        <div className="flex flex-col md:flex-row items-start gap-4 sm:gap-6 w-full max-w-full bg-white p-3 sm:p-4 border border-black rounded shadow-inner">
            <div className="flex-1 w-full min-w-0 flex flex-col items-center">
                <div className="flex gap-1.5 sm:gap-2 flex-wrap justify-center">
                    <input type="number" value={input} onChange={e => setInput(Number(e.target.value))} className="border-2 border-black p-1 sm:p-1.5 w-16 sm:w-20 rounded font-bold text-sm sm:text-base" />
                    <SketchButton onClick={insert} disabled={isAnimating}>Insert</SketchButton>
                </div>
                <div className="h-5 sm:h-6 font-bold text-purple-600 mt-1.5 sm:mt-2 text-xs sm:text-sm min-h-[1.5rem] flex items-center">{msg}</div>

                <div className="flex gap-0.5 sm:gap-1 overflow-x-auto w-full justify-center p-2 sm:p-4 min-w-0">
                    {table.map((val, i) => (
                        <div key={i} className="flex flex-col items-center relative shrink-0">
                            <AnimatePresence>
                                {activeIdx === i && (
                                    <motion.div
                                        layoutId="probe-arrow"
                                        className="absolute -top-6 sm:-top-8 text-purple-500"
                                        initial={{ y: -8, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    >
                                        <ArrowDown size={20} className="sm:w-6 sm:h-6" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            <motion.div
                                className={`w-7 h-9 sm:w-8 sm:h-10 md:w-10 md:h-12 border-2 border-black flex items-center justify-center font-bold text-xs sm:text-sm transition-colors ${val !== null ? 'bg-purple-100' : 'bg-white'} ${activeIdx === i ? 'border-purple-500 ring-2 ring-purple-200' : ''}`}
                                initial={false}
                                animate={activeIdx === i ? { scale: [1, 1.08, 1], transition: { duration: 0.25 } } : {}}
                            >
                                <AnimatePresence mode="wait">
                                    {val !== null ? (
                                        <motion.span
                                            key={val}
                                            initial={{ scale: 0.6, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 22 }}
                                        >
                                            {val}
                                        </motion.span>
                                    ) : null}
                                </AnimatePresence>
                            </motion.div>
                            <span className="text-[9px] sm:text-[10px] mt-0.5 sm:mt-1">{i}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Algorithm Walker */}
            <div className="w-full md:w-64 shrink-0 min-w-0">
                <AlgorithmStepWalker
                    title="Linear Probing Insert"
                    steps={algoSteps.length > 0 ? algoSteps : ["Ready to Hash..."]}
                    activeStep={activeStep}
                />
            </div>
        </div>
    );
};

// 5. Quadratic Probing Demo
export const QuadraticProbingDemo: React.FC = () => {
    const size = 10;
    const [table, setTable] = useState<(number | null)[]>(Array(size).fill(null));
    const [input, setInput] = useState(12);
    const [msg, setMsg] = useState("Ready");
    const [activeIdx, setActiveIdx] = useState<number | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const insert = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setMsg("Hashing...");

        let hash = input % size;
        let idx = hash;
        setActiveIdx(idx);
        await sleep(600);

        let i = 0;
        let attempts = 0;

        // Quadratic Probing: (hash + i*i) % size
        while (table[idx] !== null && attempts < size) {
            i++;
            let step = i * i;
            setMsg(`Collision at ${idx}! Jumping ${step} (i=${i}²)...`);
            await sleep(800);

            idx = (hash + step) % size;
            setActiveIdx(idx);
            attempts++;
        }

        if (table[idx] !== null) {
            setMsg("Table Full / Limit Reached!");
        } else {
            const newTable = [...table];
            newTable[idx] = input;
            setTable(newTable);
            setMsg(`Inserted at ${idx}`);
        }

        await sleep(500);
        setActiveIdx(null);
        setIsAnimating(false);
        setInput(prev => prev + 10);
    };

    return (
        <div className="flex flex-col items-center gap-4 w-full bg-white p-4 border border-black rounded shadow-inner">
            <div className="flex gap-2">
                <input type="number" value={input} onChange={e => setInput(Number(e.target.value))} className="border-2 border-black p-1 w-20 rounded font-bold" />
                <SketchButton onClick={insert} disabled={isAnimating}>Insert</SketchButton>
            </div>
            <div className="h-6 font-bold text-orange-600">{msg}</div>

            <div className="flex gap-1 overflow-x-auto w-full justify-center p-4">
                {table.map((val, i) => (
                    <div key={i} className="flex flex-col items-center relative">
                        {activeIdx === i && (
                            <motion.div layoutId="q-probe-arrow" className="absolute -top-8 text-orange-500">
                                <ArrowDown size={24} />
                            </motion.div>
                        )}
                        <div className={`w-8 h-10 md:w-10 md:h-12 border-2 border-black flex items-center justify-center font-bold text-sm transition-colors ${val !== null ? 'bg-orange-100' : 'bg-white'}`}>
                            {val}
                        </div>
                        <span className="text-[10px] mt-1">{i}</span>
                    </div>
                ))}
            </div>
            <div className="text-xs text-gray-500 mt-1 font-mono bg-gray-100 px-2 py-1 rounded">
                Idx = (Hash + i²) % Size
            </div>
        </div>
    );
};

// 6. Comparison Chart
const comparisonRows: { label: string; avg: string; worst: string; bg: string; border: string; icon?: typeof Hash; highlight?: boolean }[] = [
    { label: 'Array', avg: 'O(n)', worst: 'O(n)', bg: 'bg-red-50', border: 'border-red-500' },
    { label: 'BST', avg: 'O(log n)', worst: 'O(n)', bg: 'bg-yellow-50', border: 'border-yellow-500' },
    { label: 'Hash Table', avg: 'O(1)', worst: 'O(n)', bg: 'bg-green-50', border: 'border-green-500', icon: Hash, highlight: true },
];

export const HashingComparison: React.FC = () => {
    return (
        <motion.div
            className="flex flex-col gap-0 w-full max-w-full min-w-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <motion.div
                className="flex items-center justify-between p-2 sm:p-3 border-b-2 border-black text-xs sm:text-sm"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0 }}
            >
                <span className="font-bold w-1/3 min-w-0 truncate pr-1">Data Structure</span>
                <span className="font-bold w-1/3 text-center shrink-0">Avg Search</span>
                <span className="font-bold w-1/3 text-right shrink-0">Worst Search</span>
            </motion.div>

            {comparisonRows.map((row, index) => (
                <motion.div
                    key={row.label}
                    className={`flex items-center justify-between p-2 sm:p-3 border-l-4 text-xs sm:text-sm ${row.bg} ${row.border} ${row.highlight ? 'shadow-md' : ''}`}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.05 * (index + 1), duration: 0.35 }}
                >
                    <span className="w-1/3 font-bold flex items-center gap-1 min-w-0">
                        {row.icon && <Hash size={14} className="shrink-0 sm:w-4 sm:h-4" />}
                        <span className="truncate">{row.label}</span>
                    </span>
                    <span className={`w-1/3 text-center shrink-0 ${row.highlight ? 'font-bold text-green-700' : ''}`}>
                        {row.avg}{row.highlight ? ' ⚡' : ''}
                    </span>
                    <span className="w-1/3 text-right text-red-600 shrink-0">{row.worst}</span>
                </motion.div>
            ))}

            <motion.p
                className="text-[10px] sm:text-xs text-center text-gray-500 mt-1.5 sm:mt-2 px-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
            >
                *O(1) assumes a good hash function and low load factor.
            </motion.p>
        </motion.div>
    );
};
