"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowRight, Trash2, Plus, Search, MousePointer, Copy, RefreshCw, ChevronsRight, ArrowDown, Zap } from 'lucide-react';

// Stagger config for entrance animations
const staggerContainer = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
        opacity: 1,
        transition: { staggerChildren: 0.06, delayChildren: 0.03 * i },
    }),
};
const staggerItem = {
    hidden: { opacity: 0, y: 12, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
};

// 1. Array Memory View (Interactive Address Calculation)
export const ArrayMemoryView: React.FC = () => {
    const [highlightIndex, setHighlightIndex] = useState(0);
    const data = [10, 20, 30, 40, 50];
    const baseAddress = 1000;
    const size = 4; // 4 bytes for integer
    const computedAddr = baseAddress + (highlightIndex * size);

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 w-full px-1">
            {/* Memory Strip — staggered entrance */}
            <motion.div
                className="flex items-end gap-0 border-b-4 border-black pb-1 px-2 md:px-4 max-w-full overflow-x-auto overflow-y-visible"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                {data.map((val, idx) => (
                    <motion.div
                        key={idx}
                        variants={staggerItem}
                        transition={{ type: "spring", stiffness: 400, damping: 24 }}
                        className="flex flex-col items-center gap-0.5 md:gap-1 group cursor-pointer relative px-0.5 md:px-1 shrink-0"
                        onClick={() => setHighlightIndex(idx)}
                    >
                        <span className="text-[9px] md:text-[10px] font-mono text-gray-500 mb-0.5 md:mb-1">
                            {baseAddress + (idx * size)}
                        </span>
                        <div className="relative">
                            <motion.div
                                className="w-10 h-10 md:w-14 md:h-14 border-2 border-black flex items-center justify-center text-base md:text-xl font-bold shadow-sketch z-10 bg-white relative"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {val}
                            </motion.div>
                            {idx === highlightIndex && (
                                <motion.div
                                    layoutId="mem-highlight"
                                    className="absolute inset-0 bg-highlight -z-0"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                                />
                            )}
                        </div>
                        <motion.span
                            animate={{ color: idx === highlightIndex ? '#2563eb' : '#9ca3af' }}
                            className="text-xs md:text-sm font-bold font-mono mt-0.5 md:mt-1"
                        >
                            [{idx}]
                        </motion.span>
                    </motion.div>
                ))}
            </motion.div>

            {/* Address Calculator — animated formula result */}
            <motion.div
                className="bg-white border-2 border-black p-3 md:p-4 rounded-lg shadow-sketch w-full max-w-md"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
            >
                <div className="flex flex-col gap-3 md:gap-4">
                    <label className="font-bold flex justify-between text-sm md:text-base">
                        <span>Select Index (i): <span className="text-blue-600 text-lg md:text-xl font-hand">{highlightIndex}</span></span>
                    </label>
                    <input
                        type="range"
                        min="0"
                        max={data.length - 1}
                        value={highlightIndex}
                        onChange={(e) => setHighlightIndex(Number(e.target.value))}
                        className="w-full accent-black cursor-pointer"
                    />
                    <div className="bg-gray-100 p-2 md:p-3 rounded border-2 border-dashed border-gray-400 font-mono text-xs md:text-sm lg:text-base">
                        <p className="text-gray-500 mb-1 text-[10px] md:text-xs">// Formula</p>
                        <p className="break-words">
                            Address = <span className="text-purple-600">Base</span> + (<span className="text-blue-600">Index</span> × <span className="text-red-600">Size</span>)
                        </p>
                        <motion.p
                            key={computedAddr}
                            initial={{ opacity: 0.5, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-2 font-bold text-sm md:text-base lg:text-lg border-t border-gray-300 pt-2 break-words"
                        >
                            {computedAddr} = <span className="text-purple-600">{baseAddress}</span> + (<span className="text-blue-600">{highlightIndex}</span> × <span className="text-red-600">{size}</span>)
                        </motion.p>
                    </div>
                    <div className="text-right text-[10px] md:text-xs font-bold text-green-600">
                        ⚡ O(1) Time Calculation
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

// 1b. O(1) Access vs O(n) Search — Teleport vs Walk
export const AccessVsSearchDemo: React.FC = () => {
    const arr = [14, 22, 7, 99, 31];
    const [mode, setMode] = useState<'access' | 'search'>('access');
    const [targetIndex, setTargetIndex] = useState(3);
    const [currentPos, setCurrentPos] = useState(-1);
    const [found, setFound] = useState(false);
    const [running, setRunning] = useState(false);

    const runAccess = () => {
        setRunning(true);
        setCurrentPos(-1);
        setFound(false);
        setTimeout(() => {
            setCurrentPos(targetIndex);
            setFound(true);
            setTimeout(() => setRunning(false), 600);
        }, 300);
    };

    const runSearch = async () => {
        setRunning(true);
        setCurrentPos(-1);
        setFound(false);
        const targetVal = arr[targetIndex];
        for (let i = 0; i <= targetIndex; i++) {
            setCurrentPos(i);
            await new Promise(r => setTimeout(r, 400));
        }
        setFound(true);
        setRunning(false);
    };

    return (
        <div className="flex flex-col gap-3 md:gap-4 w-full px-1">
            <div className="flex gap-2 justify-center flex-wrap">
                <button
                    onClick={() => { setMode('access'); setCurrentPos(-1); setFound(false); }}
                    className={`px-2 md:px-3 py-1 md:py-1.5 font-bold text-xs md:text-sm border-2 rounded shadow-sm transition-all ${mode === 'access' ? 'bg-green-600 text-white border-green-700' : 'bg-white border-black hover:bg-gray-100'}`}
                >
                    <Zap size={12} className="md:w-3.5 md:h-3.5 inline mr-1" /> <span className="hidden sm:inline">O(1) Access</span><span className="sm:hidden">Access</span>
                </button>
                <button
                    onClick={() => { setMode('search'); setCurrentPos(-1); setFound(false); }}
                    className={`px-2 md:px-3 py-1 md:py-1.5 font-bold text-xs md:text-sm border-2 rounded shadow-sm transition-all ${mode === 'search' ? 'bg-amber-500 text-white border-amber-600' : 'bg-white border-black hover:bg-gray-100'}`}
                >
                    <Search size={12} className="md:w-3.5 md:h-3.5 inline mr-1" /> <span className="hidden sm:inline">O(n) Search</span><span className="sm:hidden">Search</span>
                </button>
            </div>
            <div className="flex gap-2 items-center justify-center flex-wrap">
                <span className="text-xs md:text-sm font-bold">Target index:</span>
                <input
                    type="range"
                    min={0}
                    max={4}
                    value={targetIndex}
                    onChange={(e) => { setTargetIndex(Number(e.target.value)); setCurrentPos(-1); setFound(false); }}
                    className="accent-black w-20 md:w-24"
                />
                <span className="font-mono font-bold w-5 md:w-6 text-xs md:text-sm">{targetIndex}</span>
                <SketchButton onClick={mode === 'access' ? runAccess : runSearch} disabled={running} className="text-xs md:text-sm px-2 md:px-3 py-1 md:py-1.5">
                    {running ? 'Running...' : 'Run'}
                </SketchButton>
            </div>
            <div className="flex justify-center gap-0.5 md:gap-1 p-2 md:p-3 pb-5 md:pb-6 bg-gray-50 rounded-lg overflow-hidden flex-wrap">
                {arr.map((val, idx) => (
                    <motion.div
                        key={idx}
                        layout
                        animate={{
                            scale: currentPos === idx ? 1.15 : 1,
                            backgroundColor: found && currentPos === idx ? '#86efac' : currentPos === idx ? '#bfdbfe' : '#e5e7eb',
                            borderColor: found && currentPos === idx ? '#22c55e' : currentPos === idx ? '#3b82f6' : '#d1d5db',
                            boxShadow: currentPos === idx ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="relative w-10 h-10 md:w-12 md:h-12 border-2 flex items-center justify-center font-bold rounded text-sm md:text-base"
                    >
                        {val}
                        <span className="absolute -bottom-4 md:-bottom-5 text-[9px] md:text-[10px] font-mono text-gray-500">[{idx}]</span>
                    </motion.div>
                ))}
            </div>
            <p className="text-center text-[10px] md:text-xs text-gray-600 px-2">
                {mode === 'access' ? 'Access: Jump directly to index — 1 step! O(1)' : 'Search: Step through until found — up to n steps. O(n)'}
            </p>
        </div>
    );
};

// 2. 2D Array Visualizer (Interactive)
export const MatrixVisualizer: React.FC = () => {
    const [hoverCell, setHoverCell] = useState<{r: number, c: number} | null>(null);
    const matrix = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 px-1">
            <motion.div
                className="grid grid-cols-3 gap-1.5 md:gap-2 p-2 md:p-3 border-2 border-black bg-gray-50 rounded-lg shadow-sketch w-full max-w-fit"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                {matrix.map((row, rIdx) =>
                    row.map((val, cIdx) => {
                        const isRowHighlight = hoverCell?.r === rIdx;
                        const isColHighlight = hoverCell?.c === cIdx;
                        const isCellHighlight = isRowHighlight && isColHighlight;

                        return (
                            <motion.div
                                key={`${rIdx}-${cIdx}`}
                                variants={staggerItem}
                                onMouseEnter={() => setHoverCell({ r: rIdx, c: cIdx })}
                                onMouseLeave={() => setHoverCell(null)}
                                animate={{
                                    scale: isCellHighlight ? 1.12 : 1,
                                    backgroundColor: isCellHighlight ? '#fef08a' : (isRowHighlight || isColHighlight ? '#e0f2fe' : '#ffffff'),
                                    zIndex: isCellHighlight ? 10 : 1,
                                    boxShadow: isCellHighlight ? '0 4px 12px rgba(0,0,0,0.15)' : '0 0 0 rgba(0,0,0,0)',
                                }}
                                transition={{ type: "spring", stiffness: 450, damping: 22 }}
                                className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 border-2 border-black flex items-center justify-center font-bold text-sm md:text-lg relative cursor-pointer rounded-sm"
                            >
                                {val}
                                {isCellHighlight && (
                                    <motion.span
                                        initial={{ opacity: 0, y: 8, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ type: "spring", stiffness: 500 }}
                                        className="absolute -top-2 md:-top-3 -right-2 md:-right-3 bg-black text-white text-[9px] md:text-[10px] px-0.5 md:px-1 rounded z-10 font-mono shadow-sm"
                                    >
                                        [{rIdx}][{cIdx}]
                                    </motion.span>
                                )}
                            </motion.div>
                        );
                    })
                )}
            </motion.div>

            <motion.div
                className="h-6 md:h-8 font-bold font-mono text-base md:text-xl text-blue-600 text-center px-2"
                key={hoverCell ? `${hoverCell.r}-${hoverCell.c}` : 'empty'}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
            >
                {hoverCell ? `arr[${hoverCell.r}][${hoverCell.c}]` : "Hover over a cell"}
            </motion.div>
        </div>
    );
};

// 3. Array Operations Playground (Combined)
export const ArrayOperationsVisualizer: React.FC = () => {
    const [arr, setArr] = useState<number[]>([10, 20, 30, 40]);
    const [mode, setMode] = useState<'VIEW' | 'SEARCH' | 'INSERT' | 'DELETE'>('VIEW');
    const [inputValue, setInputValue] = useState(99);
    const [targetIndex, setTargetIndex] = useState(1);
    const [animatingIndex, setAnimatingIndex] = useState<number | null>(null);
    const [shiftingIndices, setShiftingIndices] = useState<number[]>([]);
    const [message, setMessage] = useState("Select a mode to start");
    const [isBusy, setIsBusy] = useState(false);

    // Helpers
    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const handleSearch = async () => {
        if (isBusy) return;
        setIsBusy(true);
        setMessage(`Searching for value: ${inputValue}...`);
        
        let found = false;
        for (let i = 0; i < arr.length; i++) {
            setAnimatingIndex(i);
            setMessage(`Checking Index [${i}]...`);
            await sleep(600);
            if (arr[i] === Number(inputValue)) {
                setMessage(`Found ${inputValue} at Index [${i}]! 🎉`);
                found = true;
                break;
            }
        }
        if (!found) {
            setAnimatingIndex(null);
            setMessage(`${inputValue} not found.`);
        }
        setIsBusy(false);
    };

    const handleInsert = async () => {
        if (isBusy) return;
        if (arr.length >= 6) { setMessage("Array Full! (Overflow)"); return; }
        if (targetIndex < 0 || targetIndex > arr.length) { setMessage("Invalid Index"); return; }
        
        setIsBusy(true);
        setMessage(`Inserting ${inputValue} at Index [${targetIndex}]...`);
        
        // 1. Identify elements to shift
        if (targetIndex < arr.length) {
            const indicesToShift: number[] = [];
            for(let i=targetIndex; i<arr.length; i++) indicesToShift.push(i);
            setShiftingIndices(indicesToShift);
            setMessage("Shifting elements right to make space... O(n)");
            await sleep(1000);
        }
        
        // 2. Perform insertion - Layout animation handles the slide
        const newArr = [...arr];
        newArr.splice(targetIndex, 0, Number(inputValue));
        setArr(newArr);
        
        setShiftingIndices([]);
        setAnimatingIndex(targetIndex); 

        setMessage("Element Inserted!");
        await sleep(1000);
        
        setAnimatingIndex(null);
        setMessage("Ready.");
        setIsBusy(false);
    };

    const handleDelete = async () => {
        if (isBusy) return;
        if (arr.length === 0) { setMessage("Array is empty"); return; }
        if (targetIndex < 0 || targetIndex >= arr.length) { setMessage("Invalid Index"); return; }

        setIsBusy(true);
        setMessage(`Deleting element at Index [${targetIndex}]...`);
        setAnimatingIndex(targetIndex);

        await sleep(800);
        setMessage("Shifting elements left... O(n)");
        
        const newArr = [...arr];
        newArr.splice(targetIndex, 1);
        setArr(newArr);
        setAnimatingIndex(null);
        
        await sleep(500);
        setMessage("Deletion Complete!");
        setIsBusy(false);
    };

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 w-full bg-gray-50 p-3 md:p-4 border-2 border-black rounded-lg">
            {/* Mode Selector */}
            <div className="flex flex-wrap gap-1.5 md:gap-2 justify-center">
                {(['VIEW', 'SEARCH', 'INSERT', 'DELETE'] as const).map(m => (
                    <button
                        key={m}
                        onClick={() => { setMode(m); setMessage("Ready."); setAnimatingIndex(null); setShiftingIndices([]); }}
                        disabled={isBusy}
                        className={`px-2 md:px-3 py-0.5 md:py-1 font-bold text-xs md:text-sm border-2 border-black rounded shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-y-1 active:shadow-none
                            ${mode === m ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'}
                        `}
                    >
                        {m}
                    </button>
                ))}
            </div>

            {/* Controls */}
            <div className="flex gap-2 md:gap-4 items-center min-h-[2.5rem] md:h-12 flex-wrap justify-center">
                {mode === 'SEARCH' && (
                    <div className="flex gap-1.5 md:gap-2">
                        <input type="number" value={inputValue} onChange={e => setInputValue(Number(e.target.value))} className="w-14 md:w-16 p-1 text-xs md:text-sm border-2 border-black rounded" placeholder="Val"/>
                        <SketchButton onClick={handleSearch} disabled={isBusy} className="px-2 md:px-3 py-1"><Search size={14} className="md:w-4 md:h-4"/></SketchButton>
                    </div>
                )}
                {(mode === 'INSERT') && (
                    <div className="flex gap-1.5 md:gap-2 items-center flex-wrap">
                        <input type="number" value={targetIndex} onChange={e => setTargetIndex(Number(e.target.value))} className="w-10 md:w-12 p-1 text-xs md:text-sm border-2 border-black rounded" placeholder="Idx"/>
                        <span className="font-bold text-xs md:text-sm">Val:</span>
                        <input type="number" value={inputValue} onChange={e => setInputValue(Number(e.target.value))} className="w-14 md:w-16 p-1 text-xs md:text-sm border-2 border-black rounded" placeholder="Val"/>
                        <SketchButton onClick={handleInsert} disabled={isBusy} className="px-2 md:px-3 py-1"><Plus size={14} className="md:w-4 md:h-4"/></SketchButton>
                    </div>
                )}
                {(mode === 'DELETE') && (
                    <div className="flex gap-1.5 md:gap-2 items-center">
                        <input type="number" value={targetIndex} onChange={e => setTargetIndex(Number(e.target.value))} className="w-10 md:w-12 p-1 text-xs md:text-sm border-2 border-black rounded" placeholder="Idx"/>
                        <SketchButton onClick={handleDelete} variant="danger" disabled={isBusy} className="px-2 md:px-3 py-1"><Trash2 size={14} className="md:w-4 md:h-4"/></SketchButton>
                    </div>
                )}
                {mode === 'VIEW' && <span className="text-gray-500 italic font-hand text-xs md:text-sm text-center">Visualize Access or just look around!</span>}
            </div>

            {/* Visual Array */}
            <div className="flex justify-center items-end gap-1 md:gap-2 w-full px-1 md:px-4 overflow-hidden pb-6 md:pb-7 pt-8 md:pt-10">
                <AnimatePresence mode="popLayout">
                    {arr.map((val, idx) => {
                        const isShifting = shiftingIndices.includes(idx);
                        const key = mode === 'SEARCH' ? idx : `${val}-${idx}-${arr.length}`;

                        return (
                            <motion.div
                                key={key}
                                layout
                                initial={{ scale: 0.6, opacity: 0, y: -16 }}
                                animate={{
                                    scale: 1,
                                    opacity: 1,
                                    y: 0,
                                    x: isShifting ? 18 : 0,
                                    backgroundColor: isShifting ? '#fed7aa' : '#ffffff',
                                    borderColor: isShifting ? '#ea580c' : '#000000',
                                    boxShadow: isShifting ? '0 2px 8px rgba(234,88,12,0.3)' : '2px 2px 0 0 #000',
                                }}
                                exit={{ scale: 0.3, opacity: 0, y: 20, transition: { duration: 0.25 } }}
                                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-2 flex flex-col items-center justify-center font-bold shadow-sketch cursor-default bg-white relative rounded-sm text-sm md:text-base"
                            >
                                {isShifting ? (
                                    <motion.span animate={{ x: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>
                                        <ChevronsRight size={12} className="md:w-4 md:h-4 text-orange-600" />
                                    </motion.span>
                                ) : (
                                    val
                                )}
                                <span className="absolute -bottom-5 md:-bottom-6 text-[9px] md:text-[10px] text-gray-500 font-mono">[{idx}]</span>
                                {animatingIndex === idx && (
                                    <motion.div
                                        layoutId="array-active-pointer"
                                        className="absolute -top-8 md:-top-10 text-blue-600 z-20"
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                                    >
                                        <div className="flex flex-col items-center">
                                            <span className="text-[9px] md:text-[10px] bg-blue-100 px-0.5 md:px-1 border border-blue-300 rounded mb-0.5 md:mb-1">curr</span>
                                            <motion.div
                                                animate={{ y: [0, 4, 0] }}
                                                transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                                            >
                                                <ArrowDown size={18} className="md:w-6 md:h-6" />
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            <p className="font-hand font-bold text-sm md:text-lg text-blue-600 min-h-[1.5rem] md:h-6 text-center px-2">{message}</p>
        </div>
    );
};

// 4. Dynamic Array Simulator (Resizing Logic)
export const StaticVsDynamic: React.FC = () => {
    const [elements, setElements] = useState<number[]>([1, 2]);
    const [capacity, setCapacity] = useState(3);
    const [isResizing, setIsResizing] = useState(false);
    const [copyPhase, setCopyPhase] = useState<'idle' | 'copying' | 'done'>('idle');

    const addElement = async () => {
        if (isResizing) return;

        if (elements.length < capacity) {
            setElements([...elements, elements.length + 1]);
        } else {
            setIsResizing(true);
            setCopyPhase('copying');
            await new Promise(r => setTimeout(r, 800));
            setCopyPhase('done');
            setCapacity(capacity * 2);
            setElements([...elements, elements.length + 1]);
            await new Promise(r => setTimeout(r, 400));
            setCopyPhase('idle');
            setIsResizing(false);
        }
    };

    const reset = () => {
        setElements([1, 2]);
        setCapacity(3);
        setIsResizing(false);
        setCopyPhase('idle');
    };

    return (
        <div className="flex flex-col items-center gap-3 md:gap-4 w-full px-1">
            <div className="flex justify-between w-full max-w-sm px-2">
                <motion.div className="font-bold text-sm md:text-base" key={elements.length} initial={{ scale: 1.1 }} animate={{ scale: 1 }}>
                    Size: {elements.length}
                </motion.div>
                <motion.div
                    className="font-bold text-red-600 text-sm md:text-base"
                    key={capacity}
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                >
                    Capacity: {capacity}
                </motion.div>
            </div>

            <motion.div
                className="relative p-3 md:p-6 border-4 border-dashed rounded-lg min-h-[100px] md:min-h-[120px] w-full flex flex-wrap gap-1.5 md:gap-2 justify-start content-start overflow-hidden"
                animate={{
                    borderColor: isResizing ? '#f87171' : '#d1d5db',
                    scale: isResizing ? 1.02 : 1,
                    backgroundColor: copyPhase === 'copying' ? '#fef2f2' : 'transparent',
                }}
                transition={{ duration: 0.4 }}
            >
                {/* Capacity Slots Background — staggered reveal on resize */}
                <div className="absolute inset-0 p-3 md:p-6 flex flex-wrap gap-1.5 md:gap-2 pointer-events-none z-0">
                    {Array.from({ length: capacity }).map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 0.5, scale: 1 }}
                            transition={{ delay: isResizing && i >= capacity / 2 ? (i - capacity / 2) * 0.05 : 0 }}
                            className="w-8 h-8 md:w-10 md:h-10 border-2 border-gray-200 rounded-sm"
                        />
                    ))}
                </div>

                {/* Actual Elements — copy migration feel */}
                <AnimatePresence mode="popLayout">
                    {elements.map((val, idx) => (
                        <motion.div
                            key={val}
                            layout
                            initial={{ scale: 0, rotate: -15, opacity: 0 }}
                            animate={{
                                scale: 1,
                                rotate: 0,
                                opacity: 1,
                                x: copyPhase === 'copying' ? [0, 4, 0] : 0,
                            }}
                            transition={{
                                scale: { type: "spring", stiffness: 400, damping: 24 },
                                x: copyPhase === 'copying' ? { duration: 0.3, repeat: 1 } : {},
                            }}
                            className="w-8 h-8 md:w-10 md:h-10 border-2 border-black bg-blue-100 flex items-center justify-center font-bold z-10 shadow-sm rounded-sm text-sm md:text-base"
                        >
                            {val}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isResizing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-white/85 flex items-center justify-center z-20 font-bold text-red-600 text-center backdrop-blur-sm rounded-lg p-2"
                    >
                        <motion.div
                            key={copyPhase}
                            initial={{ scale: 0.9, y: 8 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white p-3 md:p-4 border-2 border-red-500 shadow-sketch rounded-lg text-sm md:text-base"
                        >
                            <Copy className="inline mb-1 mr-2 w-4 h-4 md:w-5 md:h-5" />
                            {copyPhase === 'done' ? 'Done! Capacity doubled.' : 'Doubling Capacity...'}
                            <br />
                            <span className="text-[10px] md:text-xs text-black font-normal font-hand">
                                {copyPhase === 'copying' ? 'Copying elements to new block...' : 'Ready for more elements'}
                            </span>
                        </motion.div>
                    </motion.div>
                )}
            </motion.div>

            <div className="flex gap-2 md:gap-4 flex-wrap justify-center">
                <SketchButton onClick={addElement} disabled={isResizing} className="text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2">
                    <Plus className="inline mr-1 w-4 h-4 md:w-5 md:h-5" /> <span>Add Element</span>
                </SketchButton>
                <motion.button
                    onClick={reset}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-1.5 md:p-2 bg-gray-200 rounded-full hover:bg-gray-300 border-2 border-transparent hover:border-black transition-all"
                >
                    <RefreshCw size={16} className="md:w-5 md:h-5" />
                </motion.button>
            </div>

            <p className="text-[10px] md:text-xs text-center text-gray-500 max-w-xs font-hand px-2">
                When <strong>Size == Capacity</strong>, the array creates a new larger block and copies everything. This is O(n), but happens rarely!
            </p>
        </div>
    );
};
