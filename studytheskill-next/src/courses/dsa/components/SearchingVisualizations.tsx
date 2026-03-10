"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowDown, Search, ArrowUp, AlertTriangle, ChevronsRight, Check, X, Layers } from 'lucide-react';

// Common Box Component for Arrays
const ArrayBox: React.FC<{ 
    val: number; 
    idx: number; 
    state: 'default' | 'checking' | 'found' | 'eliminated';
    label?: string;
    labelColor?: string;
}> = ({ val, idx, state, label, labelColor = 'text-black' }) => {
    const bgColors = {
        default: 'bg-white',
        checking: 'bg-yellow-100',
        found: 'bg-green-200',
        eliminated: 'bg-gray-200 opacity-50'
    };
    
    const borderColors = {
        default: 'border-black',
        checking: 'border-blue-500',
        found: 'border-green-600',
        eliminated: 'border-gray-400'
    };

    return (
        <div className="flex flex-col items-center relative">
            <AnimatePresence>
                {label && (
                    <motion.div
                        key={label}
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        className={`absolute -top-6 sm:-top-8 text-[10px] sm:text-xs font-bold ${labelColor} flex flex-col items-center`}
                    >
                        {label}
                        <ArrowDown size={12} className="sm:w-4 sm:h-4" />
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                layout
                initial={{ scale: 0.92, opacity: 0.9 }}
                animate={{
                    backgroundColor: state === 'checking' ? '#fef9c3' : (state === 'found' ? '#bbf7d0' : (state === 'eliminated' ? '#e5e7eb' : '#ffffff')),
                    scale: state === 'found' ? [1, 1.15, 1] : (state === 'checking' ? 1.1 : 1),
                    opacity: 1
                }}
                transition={{
                    backgroundColor: { duration: 0.25 },
                    scale: state === 'found' ? { duration: 0.5 } : { type: 'spring', stiffness: 400, damping: 25 }
                }}
                className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-2 ${borderColors[state]} flex items-center justify-center font-bold text-sm sm:text-base md:text-lg shadow-sm rounded-sm z-10 shrink-0`}
            >
                {val}
            </motion.div>

            <span className="text-[9px] sm:text-[10px] font-mono text-gray-500 mt-0.5 sm:mt-1">{idx}</span>
        </div>
    );
};

// 1. Linear Search Visualizer
export const LinearSearchDemo: React.FC = () => {
    const [arr] = useState([15, 42, 8, 99, 23, 4, 16]);
    const [target, setTarget] = useState(23);
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [foundIdx, setFoundIdx] = useState<number | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [msg, setMsg] = useState("Ready to search.");

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const search = async () => {
        if(isSearching) return;
        setIsSearching(true);
        setFoundIdx(null);
        setCurrentIndex(null);
        setMsg(`Starting Linear Search for ${target}...`);

        for(let i=0; i<arr.length; i++) {
            setCurrentIndex(i);
            setMsg(`Checking index ${i}: Is ${arr[i]} == ${target}?`);
            await sleep(800);

            if(arr[i] === target) {
                setMsg(`Found ${target} at index ${i}! 🎉`);
                setFoundIdx(i);
                setIsSearching(false);
                return;
            }
        }

        setMsg(`${target} not found in array.`);
        setCurrentIndex(null);
        setIsSearching(false);
    };

    return (
        <motion.div
            className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-full bg-white p-3 sm:p-4 border-2 border-black rounded shadow-sketch min-w-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex gap-2 sm:gap-4 items-center flex-wrap justify-center bg-gray-50 p-2 rounded w-full">
                <span className="font-bold text-sm sm:text-base">Find:</span>
                <input
                    type="number"
                    value={target}
                    onChange={e => setTarget(Number(e.target.value))}
                    className="w-14 sm:w-16 p-1.5 sm:p-2 border-2 border-black rounded font-bold text-sm sm:text-base"
                />
                <SketchButton onClick={search} disabled={isSearching}><Search size={14} className="mr-1 inline sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">Linear Search</span></SketchButton>
            </div>

            <motion.div
                className="min-h-[1.5rem] text-xs sm:text-sm font-bold text-blue-600 font-hand text-center px-1"
                key={msg}
                initial={{ opacity: 0.6, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
            >
                {msg}
            </motion.div>

            <motion.div
                className="flex gap-1 sm:gap-2 overflow-x-auto p-2 sm:p-4 w-full justify-center min-w-0"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.04 } }, hidden: {} }}
            >
                {arr.map((val, i) => (
                    <motion.div key={i} variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }} className="shrink-0">
                        <ArrayBox
                            val={val}
                            idx={i}
                            state={foundIdx === i ? 'found' : (currentIndex === i ? 'checking' : 'default')}
                            label={currentIndex === i ? 'Curr' : undefined}
                            labelColor="text-blue-600"
                        />
                    </motion.div>
                ))}
            </motion.div>
            <p className="text-[10px] sm:text-xs text-gray-500">Checking one by one. O(n).</p>
        </motion.div>
    );
};

// 2. Binary Search Visualizer
export const BinarySearchDemo: React.FC = () => {
    // Must be sorted
    const [arr] = useState([2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91]);
    const [target, setTarget] = useState(23);
    const [low, setLow] = useState<number | null>(null);
    const [high, setHigh] = useState<number | null>(null);
    const [mid, setMid] = useState<number | null>(null);
    const [foundIdx, setFoundIdx] = useState<number | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [msg, setMsg] = useState("Array must be SORTED.");

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const search = async () => {
        if(isSearching) return;
        setIsSearching(true);
        setFoundIdx(null);
        setLow(0);
        setHigh(arr.length - 1);
        setMid(null);
        setMsg(`Looking for ${target}...`);

        let l = 0;
        let h = arr.length - 1;

        while (l <= h) {
            setLow(l);
            setHigh(h);
            await sleep(800);

            let m = Math.floor((l + h) / 2);
            setMid(m);
            setMsg(`Mid index is ${m} (Value: ${arr[m]})`);
            await sleep(1000);

            if (arr[m] === target) {
                setMsg(`Found ${target} at index ${m}! 🎉`);
                setFoundIdx(m);
                setIsSearching(false);
                return;
            } else if (arr[m] < target) {
                setMsg(`${arr[m]} < ${target}. Ignore Left Half.`);
                l = m + 1;
            } else {
                setMsg(`${arr[m]} > ${target}. Ignore Right Half.`);
                h = m - 1;
            }
            await sleep(1000);
        }

        setMsg("Not found.");
        setIsSearching(false);
        setLow(null);
        setHigh(null);
        setMid(null);
    };

    return (
        <motion.div
            className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-full bg-white p-3 sm:p-4 border-2 border-black rounded shadow-sketch min-w-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className="flex gap-2 sm:gap-4 items-center flex-wrap justify-center bg-gray-50 p-2 rounded w-full">
                <span className="font-bold text-sm sm:text-base">Find:</span>
                <input
                    type="number"
                    value={target}
                    onChange={e => setTarget(Number(e.target.value))}
                    className="w-14 sm:w-16 p-1.5 sm:p-2 border-2 border-black rounded font-bold text-sm sm:text-base"
                />
                <SketchButton onClick={search} disabled={isSearching} variant="neutral"><Search size={14} className="mr-1 inline sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">Binary Search</span></SketchButton>
            </div>

            <motion.div
                className="min-h-[1.5rem] text-xs sm:text-sm font-bold text-blue-600 font-hand text-center px-1"
                key={msg}
                initial={{ opacity: 0.6, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
            >
                {msg}
            </motion.div>

            <motion.div
                className="flex gap-0.5 sm:gap-1 overflow-x-auto p-2 sm:p-4 w-full justify-center min-w-0"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.03 } }, hidden: {} }}
            >
                {arr.map((val, i) => {
                    let state: 'default' | 'checking' | 'found' | 'eliminated' = 'default';
                    if (foundIdx === i) state = 'found';
                    else if (mid === i) state = 'checking';
                    else if (low !== null && high !== null && (i < low || i > high)) state = 'eliminated';

                    let label: string | undefined = undefined;
                    let labelColor: string | undefined = undefined;
                    if (i === mid) { label = 'Mid'; labelColor = 'text-purple-600'; }
                    else if (i === low) { label = 'L'; labelColor = 'text-green-600'; }
                    else if (i === high) { label = 'H'; labelColor = 'text-red-600'; }

                    return (
                        <motion.div
                            key={i}
                            className="shrink-0"
                            variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
                            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                        >
                            <ArrayBox
                                val={val}
                                idx={i}
                                state={state}
                                label={label}
                                labelColor={labelColor}
                            />
                        </motion.div>
                    );
                })}
            </motion.div>
            <p className="text-[10px] sm:text-xs text-gray-500">Halving search space. O(log n).</p>
        </motion.div>
    );
};

// 3. Complexity Visualization (Shrinking)
export const SearchComplexityVisual: React.FC = () => {
    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <motion.div
                className="border-2 border-black p-3 sm:p-4 bg-gray-50 flex flex-col items-center rounded min-w-0"
                initial={{ x: -12, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
            >
                <h4 className="font-bold mb-1.5 sm:mb-2 text-sm sm:text-base">Linear Search O(n)</h4>
                <div className="w-full space-y-0.5 sm:space-y-1">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-full h-3 sm:h-4 bg-blue-500 rounded-sm"
                            style={{ transformOrigin: 'left' }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                        />
                    ))}
                </div>
                <p className="text-[10px] sm:text-xs mt-1.5 sm:mt-2 text-center">Steps depend linearly on input.</p>
            </motion.div>

            <motion.div
                className="border-2 border-black p-3 sm:p-4 bg-gray-50 flex flex-col items-center rounded min-w-0"
                initial={{ x: 12, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 300 }}
            >
                <h4 className="font-bold mb-1.5 sm:mb-2 text-sm sm:text-base">Binary Search O(log n)</h4>
                <div className="w-full space-y-0.5 sm:space-y-1 flex flex-col items-end">
                    {[100, 50, 25, 6].map((pct, i) => (
                        <motion.div
                            key={i}
                            className="h-3 sm:h-4 bg-green-500 rounded-sm w-full"
                            style={{ width: `${pct}%`, transformOrigin: 'left' }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.3 + i * 0.15, duration: 0.35 }}
                        />
                    ))}
                </div>
                <p className="text-[10px] sm:text-xs mt-1.5 sm:mt-2 text-center">Input gets cut in half each time.</p>
            </motion.div>
        </motion.div>
    );
};

// 4. Space Complexity Comparison
export const SpaceComparison: React.FC = () => {
    return (
        <motion.div
            className="flex flex-col gap-3 sm:gap-4 w-full min-w-0"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } }, hidden: {} }}
        >
            <motion.div
                className="flex items-center gap-3 sm:gap-4 border-2 border-black p-3 sm:p-4 bg-white rounded"
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
                <div className="bg-blue-100 p-1.5 sm:p-2 rounded-full shrink-0"><ChevronsRight size={20} className="sm:w-6 sm:h-6" /></div>
                <div className="min-w-0">
                    <h4 className="font-bold text-sm sm:text-base">Iterative Binary Search</h4>
                    <p className="text-xs sm:text-sm">Uses a loop. Only stores variables <code className="text-[10px] sm:text-xs">low, high, mid</code>.</p>
                    <span className="bg-green-100 text-green-800 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded font-bold mt-1 inline-block">Space: O(1)</span>
                </div>
            </motion.div>
            <motion.div
                className="flex items-center gap-3 sm:gap-4 border-2 border-black p-3 sm:p-4 bg-white rounded"
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
                <div className="bg-orange-100 p-1.5 sm:p-2 rounded-full shrink-0"><Layers size={20} className="sm:w-6 sm:h-6" /></div>
                <div className="min-w-0">
                    <h4 className="font-bold text-sm sm:text-base">Recursive Binary Search</h4>
                    <p className="text-xs sm:text-sm">Uses function calls. Creates a stack frame for each split.</p>
                    <span className="bg-yellow-100 text-yellow-800 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded font-bold mt-1 inline-block">Space: O(log n)</span>
                </div>
            </motion.div>
        </motion.div>
    );
};

// 5. Linear vs Binary Table
const tableRows = [
    { feature: 'Pre-requisite', linear: 'None (Unsorted OK)', binary: 'Must be Sorted', linearGreen: true, binaryRed: true },
    { feature: 'Time Complexity', linear: 'O(n)', binary: 'O(log n)', binaryGreen: true },
    { feature: 'Speed', linear: 'Slow for large data', binary: 'Extremely Fast' },
    { feature: 'Implementation', linear: 'Simple Loop', binary: 'Divide & Conquer' },
];

export const SearchComparisonTable: React.FC = () => {
    return (
        <motion.div
            className="overflow-x-auto w-full -mx-1 sm:mx-0 min-w-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <table className="w-full min-w-[280px] border-2 border-black text-center bg-white shadow-sketch text-xs sm:text-sm">
                <thead>
                    <motion.tr
                        className="bg-gray-50 border-b-2 border-black text-ink font-bold"
                        initial={{ y: -8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.25 }}
                    >
                        <th className="p-2 sm:p-3">Feature</th>
                        <th className="p-2 sm:p-3">Linear Search</th>
                        <th className="p-2 sm:p-3">Binary Search</th>
                    </motion.tr>
                </thead>
                <tbody>
                    {tableRows.map((row, i) => (
                        <motion.tr
                            key={row.feature}
                            className={i < tableRows.length - 1 ? 'border-b border-gray-300' : ''}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.05 * (i + 1), duration: 0.3 }}
                        >
                            <td className="p-2 sm:p-3 font-bold text-left">{row.feature}</td>
                            <td className={`p-2 sm:p-3 ${row.linearGreen ? 'text-green-600 font-bold' : ''}`}>{row.linear}</td>
                            <td className={`p-2 sm:p-3 ${row.binaryGreen ? 'font-bold text-green-600' : ''} ${row.binaryRed ? 'text-red-600 font-bold' : ''}`}>{row.binary}</td>
                        </motion.tr>
                    ))}
                </tbody>
            </table>
        </motion.div>
    );
};