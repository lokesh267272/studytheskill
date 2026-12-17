"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Label } from 'recharts';
import { Search, Play, RotateCcw } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────
// 1. SpeedComparison — "Work Counter" animation (beginner-friendly)
//    Each algorithm ticks through its operations one by one.
//    O(1) finishes instantly. O(n²) is still grinding. Clear winner!
// ─────────────────────────────────────────────────────────────────
export const SpeedComparison: React.FC = () => {
    const [n, setN] = useState(6);
    const [running, setRunning] = useState(false);
    const [done, setDone] = useState({ o1: false, on: false, on2: false });
    const [counts, setCounts] = useState({ o1: 0, on: 0, on2: 0 });
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const ops = { o1: 1, on: n, on2: n * n };

    const reset = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setRunning(false);
        setDone({ o1: false, on: false, on2: false });
        setCounts({ o1: 0, on: 0, on2: 0 });
    };

    const startRace = () => {
        reset();
        setTimeout(() => {
            setRunning(true);
            let tick = 0;
            const totalTicks = ops.on2 + 2;
            const tickMs = Math.max(30, Math.min(150, 800 / ops.on2));

            intervalRef.current = setInterval(() => {
                tick++;
                setCounts({
                    o1: Math.min(ops.o1, tick),
                    on: Math.min(ops.on, tick),
                    on2: Math.min(ops.on2, tick),
                });
                setDone({
                    o1: tick >= ops.o1,
                    on: tick >= ops.on,
                    on2: tick >= ops.on2,
                });
                if (tick >= totalTicks) {
                    if (intervalRef.current) clearInterval(intervalRef.current);
                    setRunning(false);
                }
            }, tickMs);
        }, 50);
    };

    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, []);

    const algorithms = [
        {
            key: 'o1' as const,
            label: 'O(1)',
            name: 'Constant',
            desc: 'Always 1 step, no matter what n is',
            color: '#10b981',
            bg: '#d1fae5',
            border: '#059669',
            total: ops.o1,
            medal: '🥇',
        },
        {
            key: 'on' as const,
            label: 'O(n)',
            name: 'Linear',
            desc: `${n} steps when n = ${n}`,
            color: '#f59e0b',
            bg: '#fef3c7',
            border: '#d97706',
            total: ops.on,
            medal: '🥈',
        },
        {
            key: 'on2' as const,
            label: 'O(n²)',
            name: 'Quadratic',
            desc: `${n * n} steps when n = ${n}`,
            color: '#ef4444',
            bg: '#fee2e2',
            border: '#dc2626',
            total: ops.on2,
            medal: '🥉',
        },
    ];

    return (
        <div className="space-y-3 md:space-y-4 px-1">
            {/* Slider */}
            <div className="flex items-center gap-2 md:gap-4 justify-center flex-wrap">
                <label className="font-bold text-xs md:text-sm">Input size (n):</label>
                <input
                    type="range" min={2} max={10} value={n}
                    onChange={(e) => { setN(parseInt(e.target.value)); reset(); }}
                    className="w-32 md:w-40 accent-black cursor-pointer"
                />
                <span className="font-code font-bold text-base md:text-lg bg-gray-100 px-2 md:px-3 py-1 rounded border-2 border-black min-w-[40px] md:min-w-[48px] text-center">{n}</span>
            </div>

            {/* Explainer */}
            <p className="text-center text-[10px] md:text-xs text-gray-500 italic px-2">
                Each algorithm counts its operations one by one. The one that finishes first is the fastest!
            </p>

            {/* Algorithm cards */}
            <div className="space-y-2 md:space-y-3">
                {algorithms.map((alg) => {
                    const count = counts[alg.key];
                    const isDone = done[alg.key];
                    const pct = alg.total > 0 ? (count / alg.total) * 100 : 0;

                    return (
                        <div
                            key={alg.key}
                            className="rounded-xl border-2 p-2 md:p-3 transition-all duration-300"
                            style={{
                                borderColor: isDone ? alg.border : '#d1d5db',
                                backgroundColor: isDone ? alg.bg : '#f9fafb',
                            }}
                        >
                            {/* Header row */}
                            <div className="flex items-center justify-between mb-1.5 md:mb-2 flex-wrap gap-1">
                                <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
                                    <span className="font-code font-bold text-sm md:text-base" style={{ color: alg.color }}>{alg.label}</span>
                                    <span className="text-[10px] md:text-xs text-gray-500">— {alg.name}</span>
                                </div>
                                <div className="flex items-center gap-1 md:gap-2">
                                    {isDone ? (
                                        <motion.div
                                            initial={{ scale: 0, rotate: -20 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                                            className="flex items-center gap-0.5 md:gap-1 px-1.5 md:px-2 py-0.5 rounded-full text-white text-[10px] md:text-xs font-bold"
                                            style={{ backgroundColor: alg.color }}
                                        >
                                            {alg.medal} <span className="hidden sm:inline">Done in {alg.total} step{alg.total !== 1 ? 's' : ''}!</span><span className="sm:hidden">{alg.total}</span>
                                        </motion.div>
                                    ) : (
                                        <span className="text-[10px] md:text-xs text-gray-400 font-code">
                                            {running ? `${count}/${alg.total}` : `${alg.total}`}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="h-4 md:h-5 rounded-full border-2 border-black overflow-hidden bg-white relative">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: alg.color }}
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.06, ease: 'linear' }}
                                />
                                {pct > 20 && (
                                    <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-[9px] md:text-[10px] drop-shadow">
                                        {count} / {alg.total}
                                    </span>
                                )}
                            </div>

                            <p className="text-[10px] md:text-xs mt-1 md:mt-1.5 font-medium" style={{ color: alg.color }}>
                                {alg.desc}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Key insight */}
            <div className="bg-gray-900 text-white rounded-xl p-2 md:p-3 text-center text-xs md:text-sm">
                <div className="flex flex-wrap justify-center items-center gap-1 md:gap-2">
                    <span className="font-bold text-emerald-400">O(1)</span> = <span className="font-bold">1 step</span>
                    <span className="hidden sm:inline">&nbsp;·&nbsp;</span>
                    <span className="font-bold text-amber-400">O(n)</span> = <span className="font-bold">{n} steps</span>
                    <span className="hidden sm:inline">&nbsp;·&nbsp;</span>
                    <span className="font-bold text-red-400">O(n²)</span> = <span className="font-bold">{n * n} steps</span>
                </div>
                <div className="text-[10px] md:text-xs text-gray-400 mt-1">Fewer operations = finishes sooner = faster algorithm</div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-2 md:gap-3 flex-wrap">
                <button
                    onClick={startRace}
                    disabled={running}
                    className="flex items-center gap-1.5 md:gap-2 bg-black text-white px-4 md:px-5 py-2 md:py-2.5 font-bold rounded-md shadow-sketch hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 text-sm md:text-base"
                >
                    <Play size={14} className="md:w-4 md:h-4" /> <span>{running ? 'Counting...' : 'Start'}</span>
                </button>
                <button
                    onClick={reset}
                    className="flex items-center gap-1.5 md:gap-2 bg-white border-2 border-black px-4 md:px-5 py-2 md:py-2.5 font-bold rounded-md shadow-sketch hover:scale-105 transition-transform text-sm md:text-base"
                >
                    <RotateCcw size={14} className="md:w-4 md:h-4" /> <span>Reset</span>
                </button>
            </div>
        </div>
    );
};


// ─────────────────────────────────────────────────────────────────
// 2. LoopVisualizer — Interactive Step-by-Step Operation Counter
// ─────────────────────────────────────────────────────────────────
export const LoopVisualizer: React.FC = () => {
    const [n, setN] = useState(5);
    const [count, setCount] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (running && count < n) {
            const timer = setTimeout(() => setCount(c => c + 1), 400);
            return () => clearTimeout(timer);
        } else if (count >= n) {
            setRunning(false);
        }
    }, [count, n, running]);

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 w-full justify-center">
                <span className="font-bold text-sm">n = {n}</span>
                <input
                    type="range" min="1" max="12" value={n}
                    onChange={(e) => { setN(parseInt(e.target.value)); setCount(0); setRunning(false); }}
                    className="accent-black cursor-pointer w-32"
                />
            </div>

            <div className="flex gap-1.5 p-4 min-h-[60px] flex-wrap justify-center">
                <AnimatePresence>
                    {Array.from({ length: n }).map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0, rotate: -10 }}
                            animate={{
                                scale: i < count ? 1.1 : 1,
                                opacity: i < count ? 1 : 0.35,
                                rotate: i < count ? 0 : -3,
                                backgroundColor: i < count ? '#fef08a' : '#f3f4f6',
                                borderColor: i < count ? '#000' : '#d1d5db'
                            }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-10 h-10 border-2 flex items-center justify-center font-bold text-sm shadow-sm rounded"
                        >
                            {i + 1}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="font-code font-bold text-lg">
                Operations: <span className="text-blue-600">{count}</span> / {n}
            </div>

            <button
                onClick={() => { setCount(0); setTimeout(() => setRunning(true), 50); }}
                className="flex items-center gap-2 bg-accent border-2 border-black px-5 py-2 rounded shadow-sketch font-bold hover:bg-blue-300 transition-colors"
                disabled={running}
            >
                <Play size={14} /> {running ? "Running..." : "Run Loop"}
            </button>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// 3. SearchVisualizer — Three-Lane Best/Average/Worst Case Demo
// ─────────────────────────────────────────────────────────────────
export const SearchVisualizer: React.FC = () => {
    const items = [14, 27, 3, 42, 8, 55, 19, 36];
    const [isSearching, setIsSearching] = useState(false);
    const [positions, setPositions] = useState({ best: -1, avg: -1, worst: -1 });
    const [found, setFound] = useState({ best: false, avg: false, worst: false });
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const bestTarget = items[0];
    const avgTarget = items[3];
    const worstTarget = items[items.length - 1];

    const startSearch = () => {
        setPositions({ best: -1, avg: -1, worst: -1 });
        setFound({ best: false, avg: false, worst: false });
        setIsSearching(true);

        let step = -1;
        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            step++;
            setPositions(prev => ({
                best: prev.best < items.length && !items.slice(0, prev.best + 1).includes(bestTarget) ? step : prev.best,
                avg: prev.avg < items.length && !items.slice(0, prev.avg + 1).includes(avgTarget) ? step : prev.avg,
                worst: prev.worst < items.length && !items.slice(0, prev.worst + 1).includes(worstTarget) ? step : prev.worst,
            }));

            setFound(prev => ({
                best: step >= 0 && items[0] === bestTarget ? true : prev.best,
                avg: step >= 3 && items[3] === avgTarget ? true : prev.avg,
                worst: step >= items.length - 1 ? true : prev.worst,
            }));

            if (step >= items.length - 1) {
                if (intervalRef.current) clearInterval(intervalRef.current);
                setIsSearching(false);
            }
        }, 550);
    };

    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, []);

    const reset = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsSearching(false);
        setPositions({ best: -1, avg: -1, worst: -1 });
        setFound({ best: false, avg: false, worst: false });
    };

    const lanes = [
        { key: 'best' as const, label: 'Best Case', sublabel: `Find ${bestTarget} (index 0)`, color: '#10b981', bgColor: '#d1fae5', borderColor: '#059669', target: bestTarget, notation: 'Ω(1)' },
        { key: 'avg' as const, label: 'Average Case', sublabel: `Find ${avgTarget} (index 3)`, color: '#f59e0b', bgColor: '#fef3c7', borderColor: '#d97706', target: avgTarget, notation: 'Θ(n/2)' },
        { key: 'worst' as const, label: 'Worst Case', sublabel: `Find ${worstTarget} (last)`, color: '#ef4444', bgColor: '#fee2e2', borderColor: '#dc2626', target: worstTarget, notation: 'O(n)' },
    ];

    return (
        <div className="space-y-3 md:space-y-5 px-1">
            <div className="text-center text-xs md:text-sm text-gray-600 font-bold px-2">
                Array: <span className="font-mono text-[10px] md:text-xs">{items.join(', ')}</span>
            </div>

            <div className="space-y-3 md:space-y-4">
                {lanes.map((lane) => {
                    const pos = positions[lane.key];
                    const isFound = found[lane.key];
                    const checks = isFound
                        ? (lane.key === 'best' ? 1 : lane.key === 'avg' ? 4 : items.length)
                        : Math.max(0, pos + 1);

                    return (
                        <div key={lane.key} className="space-y-1 md:space-y-1.5">
                            <div className="flex items-center justify-between px-1 flex-wrap gap-1">
                                <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
                                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border-2 shrink-0" style={{ backgroundColor: lane.color, borderColor: lane.borderColor }} />
                                    <span className="font-bold text-xs md:text-sm">{lane.label}</span>
                                    <span className="text-[10px] md:text-xs text-gray-500 hidden sm:inline">({lane.sublabel})</span>
                                </div>
                                <div className="flex items-center gap-1.5 md:gap-2">
                                    {isFound && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="font-code text-[10px] md:text-xs font-bold px-1.5 md:px-2 py-0.5 rounded-full text-white"
                                            style={{ backgroundColor: lane.color }}
                                        >
                                            {lane.notation}
                                        </motion.span>
                                    )}
                                    <span className="font-code text-[10px] md:text-xs text-gray-600">
                                        {checks > 0 ? `${checks} check${checks > 1 ? 's' : ''}` : '—'}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-0.5 md:gap-1 p-1 md:p-2 bg-gray-50 border-2 border-black rounded-lg overflow-x-auto">
                                {items.map((val, idx) => {
                                    let cellBg = 'bg-white';
                                    let cellBorder = 'border-gray-300';
                                    let textColor = 'text-gray-800';
                                    const isCurrentPos = idx === pos && !isFound;
                                    const isFoundCell = isFound && val === lane.target && (
                                        (lane.key === 'best' && idx === 0) ||
                                        (lane.key === 'avg' && idx === 3) ||
                                        (lane.key === 'worst' && idx === items.length - 1)
                                    );
                                    const isChecked = idx < (isFound
                                        ? (lane.key === 'best' ? 1 : lane.key === 'avg' ? 4 : items.length)
                                        : pos + 1);

                                    if (isFoundCell) {
                                        cellBg = '';
                                        cellBorder = 'border-black';
                                    } else if (isCurrentPos) {
                                        cellBg = '';
                                        cellBorder = 'border-blue-500';
                                    } else if (isChecked && pos >= 0) {
                                        cellBg = 'bg-gray-100';
                                        cellBorder = 'border-gray-300';
                                        textColor = 'text-gray-400';
                                    }

                                    return (
                                        <div
                                            key={idx}
                                            className={`relative flex-1 min-w-[35px] md:min-w-0 h-8 md:h-10 border-2 ${cellBorder} flex items-center justify-center font-bold text-xs md:text-sm rounded ${cellBg} ${textColor} transition-all duration-200`}
                                            style={isFoundCell ? { backgroundColor: lane.bgColor, borderColor: lane.borderColor } : isCurrentPos ? { backgroundColor: '#dbeafe', borderColor: '#3b82f6' } : {}}
                                        >
                                            {val}
                                            {isCurrentPos && (
                                                <motion.div
                                                    className="absolute -top-2 left-1/2 -translate-x-1/2"
                                                    initial={{ y: -8, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    transition={{ type: 'spring', stiffness: 400 }}
                                                >
                                                    <Search size={10} className="md:w-3 md:h-3 text-blue-600" />
                                                </motion.div>
                                            )}
                                            {isFoundCell && (
                                                <motion.div
                                                    className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] md:text-xs font-bold"
                                                    initial={{ scale: 0, rotate: -20 }}
                                                    animate={{ scale: 1, rotate: 0 }}
                                                    style={{ color: lane.color }}
                                                >
                                                    ✓
                                                </motion.div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="flex justify-center gap-2 md:gap-3 flex-wrap">
                <button
                    onClick={startSearch}
                    disabled={isSearching}
                    className="flex items-center gap-1.5 md:gap-2 bg-black text-white px-4 md:px-5 py-2 md:py-2.5 font-bold rounded-md shadow-sketch hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 text-sm md:text-base"
                >
                    <Play size={14} className="md:w-4 md:h-4" /> <span>{isSearching ? 'Searching...' : 'Search All 3'}</span>
                </button>
                <button
                    onClick={reset}
                    className="flex items-center gap-1.5 md:gap-2 bg-white border-2 border-black px-4 md:px-5 py-2 md:py-2.5 font-bold rounded-md shadow-sketch hover:scale-105 transition-transform text-sm md:text-base"
                >
                    <RotateCcw size={14} className="md:w-4 md:h-4" /> <span>Reset</span>
                </button>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// 4. ComplexityGraph — Recharts line graph with interactivity
// ─────────────────────────────────────────────────────────────────
export const ComplexityGraph: React.FC<{ types: ('O(1)' | 'O(log n)' | 'O(n)' | 'O(n log n)' | 'O(n^2)')[] }> = ({ types }) => {
    const [range, setRange] = useState(15);
    const data = Array.from({ length: range }, (_, i) => {
        const n = i + 1;
        return {
            n,
            'O(1)': 1,
            'O(log n)': Math.log2(n),
            'O(n)': n,
            'O(n log n)': n * Math.log2(n || 1),
            'O(n^2)': n * n,
        };
    });

    const colors: Record<string, string> = {
        'O(1)': '#10b981',
        'O(log n)': '#3b82f6',
        'O(n)': '#f59e0b',
        'O(n log n)': '#f97316',
        'O(n^2)': '#ef4444'
    };

    return (
        <div className="space-y-2 md:space-y-3 px-1">
            <div className="h-56 md:h-72 w-full bg-white border-2 border-black p-2 md:p-3 rounded-lg relative shadow-sketch">
                <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height: 200 }}>
                    <LineChart data={data} margin={{ top: 5, right: 10, left: 5, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="4 4" opacity={0.15} />
                        <XAxis dataKey="n" tick={{ fontSize: 9 }} stroke="#666">
                            <Label value="Input Size (n)" offset={-10} position="insideBottom" style={{ fontWeight: 'bold', fill: '#333', fontSize: 10 }} />
                        </XAxis>
                        <YAxis tick={{ fontSize: 9 }} stroke="#666">
                            <Label value="Operations" angle={-90} position="insideLeft" offset={3} style={{ fontWeight: 'bold', fill: '#333', fontSize: 10 }} />
                        </YAxis>
                        <Tooltip
                            contentStyle={{ border: '2px solid black', borderRadius: '8px', backgroundColor: 'white', color: 'black', fontSize: 11 }}
                            formatter={(value: any) => [parseFloat(value).toFixed(1), '']}
                            labelFormatter={(label) => `n = ${label}`}
                        />
                        {types.map(t => (
                            <Line
                                key={t}
                                type="monotone"
                                dataKey={t}
                                stroke={colors[t]}
                                strokeWidth={2}
                                dot={false}
                                isAnimationActive={true}
                                animationDuration={1200}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
                <div className="absolute top-1.5 right-1.5 md:top-3 md:right-3 bg-white/95 p-1.5 md:p-2 border-2 border-black rounded text-[9px] md:text-[11px] shadow-sm z-20">
                    {types.map(t => (
                        <div key={t} className="flex items-center gap-1 md:gap-2 mb-0.5 last:mb-0">
                            <div className="w-3 h-0.5 md:w-4 md:h-1 rounded" style={{ backgroundColor: colors[t] }}></div>
                            <span className="font-bold font-code">{t}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3 justify-center flex-wrap">
                <label className="text-[10px] md:text-xs font-bold text-gray-600">Range:</label>
                <input
                    type="range" min={5} max={30} value={range}
                    onChange={(e) => setRange(parseInt(e.target.value))}
                    className="w-24 md:w-32 accent-black cursor-pointer"
                />
                <span className="font-code text-[10px] md:text-xs">n = 1..{range}</span>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// 5. MemoryVisualizer — Interactive O(1) vs O(n) space comparison
// ─────────────────────────────────────────────────────────────────
export const MemoryVisualizer: React.FC = () => {
    const [n, setN] = useState(6);
    const [showAllocation, setShowAllocation] = useState(false);
    const [allocStep, setAllocStep] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const startAlloc = () => {
        setAllocStep(0);
        setShowAllocation(true);

        let step = 0;
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            step++;
            setAllocStep(step);
            if (step >= n) {
                if (intervalRef.current) clearInterval(intervalRef.current);
            }
        }, 300);
    };

    const reset = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setShowAllocation(false);
        setAllocStep(0);
    };

    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, []);

    useEffect(() => {
        reset();
    }, [n]);

    const constantVars = ['total', 'i'];

    return (
        <div className="space-y-3 md:space-y-5 px-1">
            <div className="flex items-center gap-2 md:gap-4 justify-center flex-wrap">
                <label className="font-bold text-xs md:text-sm">Input size (n):</label>
                <input
                    type="range" min={3} max={12} value={n}
                    onChange={(e) => setN(parseInt(e.target.value))}
                    className="w-32 md:w-40 accent-black cursor-pointer"
                />
                <span className="font-code font-bold text-base md:text-lg bg-gray-100 px-2 md:px-3 py-1 rounded border-2 border-black min-w-[40px] md:min-w-[48px] text-center">{n}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {/* O(1) Space Side */}
                <div className="border-2 border-black rounded-lg overflow-hidden">
                    <div className="bg-green-500 text-white px-2 md:px-3 py-1.5 md:py-2 font-bold text-xs md:text-sm text-center border-b-2 border-black">
                        O(1) Space — findSum()
                    </div>
                    <div className="p-3 md:p-4 bg-green-50 min-h-[140px] md:min-h-[180px] flex flex-col items-center justify-center gap-1.5 md:gap-2">
                        <p className="text-[10px] md:text-xs text-gray-600 mb-1 md:mb-2">Extra memory used:</p>
                        <AnimatePresence>
                            {showAllocation && constantVars.map((v, i) => (
                                <motion.div
                                    key={v}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0 }}
                                    transition={{ delay: i * 0.15, type: 'spring', stiffness: 300 }}
                                    className="w-full max-w-[120px] md:max-w-[140px] h-7 md:h-9 bg-green-200 border-2 border-green-600 rounded flex items-center justify-center font-code text-[10px] md:text-xs font-bold"
                                >
                                    {v}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {!showAllocation && (
                            <span className="text-gray-400 text-xs md:text-sm">Click "Allocate" to start</span>
                        )}
                        {showAllocation && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-[10px] md:text-xs font-bold text-green-700 mt-1 md:mt-2 text-center px-2"
                            >
                                Always 2 variables, no matter n!
                            </motion.p>
                        )}
                    </div>
                </div>

                {/* O(n) Space Side */}
                <div className="border-2 border-black rounded-lg overflow-hidden">
                    <div className="bg-red-500 text-white px-2 md:px-3 py-1.5 md:py-2 font-bold text-xs md:text-sm text-center border-b-2 border-black">
                        O(n) Space — doubleAll()
                    </div>
                    <div className="p-3 md:p-4 bg-red-50 min-h-[140px] md:min-h-[180px] flex flex-col items-center gap-1.5 md:gap-2">
                        <p className="text-[10px] md:text-xs text-gray-600 mb-1 md:mb-2">Extra memory used (result[]):</p>
                        <div className="flex flex-wrap gap-0.5 md:gap-1 justify-center">
                            <AnimatePresence>
                                {showAllocation && Array.from({ length: Math.min(allocStep, n) }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0, opacity: 0, rotate: -10 }}
                                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                        exit={{ scale: 0 }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                                        className="w-7 h-7 md:w-9 md:h-9 bg-red-200 border-2 border-red-500 rounded flex items-center justify-center font-code text-[9px] md:text-[10px] font-bold"
                                    >
                                        [{i}]
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                        {!showAllocation && (
                            <span className="text-gray-400 text-xs md:text-sm">Click "Allocate" to start</span>
                        )}
                        {showAllocation && allocStep >= n && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-[10px] md:text-xs font-bold text-red-700 mt-1 md:mt-2 text-center px-2"
                            >
                                {n} new slots! Grows with input.
                            </motion.p>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-center gap-2 md:gap-3 flex-wrap">
                <button
                    onClick={startAlloc}
                    disabled={showAllocation && allocStep < n}
                    className="flex items-center gap-1.5 md:gap-2 bg-black text-white px-4 md:px-5 py-2 md:py-2.5 font-bold rounded-md shadow-sketch hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 text-sm md:text-base"
                >
                    <Play size={14} className="md:w-4 md:h-4" /> <span>Allocate Memory</span>
                </button>
                <button
                    onClick={reset}
                    className="flex items-center gap-1.5 md:gap-2 bg-white border-2 border-black px-4 md:px-5 py-2 md:py-2.5 font-bold rounded-md shadow-sketch hover:scale-105 transition-transform text-sm md:text-base"
                >
                    <RotateCcw size={14} className="md:w-4 md:h-4" /> <span>Reset</span>
                </button>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// 6. RecursionVisualizer (kept for other modules)
// ─────────────────────────────────────────────────────────────────
export const RecursionVisualizer: React.FC = () => {
    const [depth, setDepth] = useState(0);
    const maxDepth = 4;

    useEffect(() => {
        const interval = setInterval(() => {
            setDepth(d => d < maxDepth ? d + 1 : 0);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center">
            <div className="w-40 border-b-4 border-l-4 border-r-4 border-black min-h-[220px] flex flex-col-reverse items-center justify-start p-2 gap-1 bg-gray-50 relative shadow-inner">
                <span className="absolute -right-24 top-10 transform rotate-90 text-gray-400 font-bold tracking-widest">STACK MEMORY</span>
                <AnimatePresence>
                    {Array.from({ length: depth }).map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ y: -50, opacity: 0, rotate: -2 }}
                            animate={{ y: 0, opacity: 1, rotate: 0 }}
                            exit={{ x: 50, opacity: 0, scale: 0.8 }}
                            transition={{ type: "spring", stiffness: 120, damping: 12 }}
                            className="w-full h-10 bg-accent border-2 border-black flex items-center justify-center font-bold shadow-sm rounded-sm"
                        >
                            Func({i + 1})
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            <p className="mt-2 font-bold text-lg">Space: O(n)</p>
            <p className="text-sm text-gray-600">(Recursion Depth)</p>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// 7. NestedLoopVisualizer (kept for other modules)
// ─────────────────────────────────────────────────────────────────
export const NestedLoopVisualizer: React.FC = () => {
    const [outer, setOuter] = useState(0);
    const [inner, setInner] = useState(0);
    const size = 3;

    useEffect(() => {
        const interval = setInterval(() => {
            setInner(i => {
                if (i < size - 1) return i + 1;
                setOuter(o => (o < size - 1 ? o + 1 : 0));
                return 0;
            });
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="grid grid-cols-3 gap-2 p-4 border-2 border-black bg-white rounded-lg w-fit mx-auto shadow-sketch">
            {Array.from({ length: size }).map((_, i) => (
                Array.from({ length: size }).map((_, j) => (
                    <motion.div
                        key={`${i}-${j}`}
                        animate={{
                            scale: (i === outer && j === inner) ? 1.1 : 1,
                            backgroundColor: (i === outer && j === inner) ? '#fca5a5' : '#fff',
                            rotate: (i === outer && j === inner) ? 3 : 0
                        }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center font-bold rounded-sm"
                    >
                        {i},{j}
                    </motion.div>
                ))
            ))}
        </div>
    );
};
