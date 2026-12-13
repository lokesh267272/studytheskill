"use client";

/**
 * BitwiseLabInteractive
 * Interactive bitwise operator visualizer — bit toggling, 6 operators,
 * step-by-step animation, Python code preview, and truth tables.
 *
 * Adapted from the standalone bitwise-lab-interative app.
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowRight,
    Info,
    RefreshCw,
    Zap,
    HelpCircle,
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Terminal,
} from 'lucide-react';

type Operator = '&' | '|' | '^' | '~' | '<<' | '>>';

interface BitProps {
    value: number;
    onClick?: () => void;
    label?: string;
    highlight?: boolean;
    color?: string;
    isProcessing?: boolean;
}

const Bit = ({ value, onClick, label, highlight, color = 'emerald', isProcessing }: BitProps) => {
    const weight = Math.pow(2, parseInt(label || '0'));

    return (
        <div className="flex flex-col items-center gap-1 group relative">
            <motion.div
                whileHover={onClick ? { scale: 1.05 } : {}}
                whileTap={onClick ? { scale: 0.95 } : {}}
                onClick={onClick}
                className={`bwlab-bit-box ${value === 1 ? 'active' : 'inactive'} 
          ${highlight ? `ring-2 ring-amber-500 ring-offset-2 ring-offset-black` : ''}
          ${isProcessing ? 'animate-pulse border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.4)]' : ''}
        `}
            >
                {value}
            </motion.div>
            {label && <span className="text-[10px] font-mono text-zinc-500 uppercase">{label}</span>}

            {/* Tooltip for weight */}
            {onClick && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-800 text-[10px] font-mono text-zinc-300 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-zinc-700 z-10">
                    Weight: {weight}
                </div>
            )}
        </div>
    );
};

const BinaryRow = ({
    bits,
    label,
    onBitClick,
    processingIndex = -1,
    color = 'emerald'
}: {
    bits: number[],
    label: string,
    onBitClick?: (index: number) => void,
    processingIndex?: number,
    color?: string
}) => (
    <div className="flex flex-col gap-2">
        {/* Mobile: Label and Value in a row above bits. Desktop: All in one row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <div className="flex items-center justify-between sm:w-24 shrink-0">
                <span className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider">{label}</span>
                <div className="sm:hidden px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded font-mono text-[10px] text-zinc-300 min-w-[2.5rem] text-center">
                    VAL: {parseInt(bits.join(''), 2)}
                </div>
            </div>

            <div className="flex gap-0.5 sm:gap-1 justify-between sm:justify-start">
                {bits.map((bit, i) => (
                    <Bit
                        key={i}
                        value={bit}
                        onClick={onBitClick ? () => onBitClick(i) : undefined}
                        label={String(7 - i)}
                        isProcessing={processingIndex === i}
                        color={color}
                    />
                ))}
            </div>

            <div className="hidden sm:block ml-4 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded font-mono text-sm text-zinc-300 min-w-[3rem] text-center">
                {parseInt(bits.join(''), 2)}
            </div>
        </div>
    </div>
);

export default function BitwiseLabInteractive() {
    const [valA, setValA] = useState<number[]>(Array(8).fill(0));
    const [valB, setValB] = useState<number[]>(Array(8).fill(0));
    const [operator, setOperator] = useState<Operator>('&');
    const [result, setResult] = useState<number[]>(Array(8).fill(0));
    const [shiftAmount, setShiftAmount] = useState(1);

    // Animation states
    const [isStepping, setIsStepping] = useState(false);
    const [stepIndex, setStepIndex] = useState(7); // Start from LSB (index 7)
    const [isPlaying, setIsPlaying] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const toggleBit = (arr: number[], index: number, setter: (val: number[]) => void) => {
        const newArr = [...arr];
        newArr[index] = newArr[index] === 0 ? 1 : 0;
        setter(newArr);
    };

    const handleDecimalInput = (val: string, setter: (bits: number[]) => void) => {
        const num = parseInt(val) || 0;
        const clamped = Math.max(0, Math.min(255, num));
        const bits = clamped.toString(2).padStart(8, '0').split('').map(Number);
        setter(bits);
    };

    useEffect(() => {
        const a = parseInt(valA.join(''), 2);
        const b = parseInt(valB.join(''), 2);
        let res = 0;

        switch (operator) {
            case '&': res = a & b; break;
            case '|': res = a | b; break;
            case '^': res = a ^ b; break;
            case '~': res = (~a) & 0xFF; break;
            case '<<': res = (a << shiftAmount) & 0xFF; break;
            case '>>': res = (a >> shiftAmount) & 0xFF; break;
        }

        const resBits = res.toString(2).padStart(8, '0').split('').map(Number).slice(-8);
        setResult(resBits);
    }, [valA, valB, operator, shiftAmount]);

    // Animation logic
    useEffect(() => {
        if (isPlaying) {
            timerRef.current = setInterval(() => {
                setStepIndex((prev) => {
                    if (prev === 0) {
                        setIsPlaying(false);
                        return 7;
                    }
                    return prev - 1;
                });
            }, 800);
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isPlaying]);

    const operators: { symbol: Operator; name: string; desc: string; python: string }[] = [
        { symbol: '&', name: 'AND', desc: 'Sets each bit to 1 if both bits are 1', python: 'a & b' },
        { symbol: '|', name: 'OR', desc: 'Sets each bit to 1 if one of two bits is 1', python: 'a | b' },
        { symbol: '^', name: 'XOR', desc: 'Sets each bit to 1 if only one of two bits is 1', python: 'a ^ b' },
        { symbol: '~', name: 'NOT', desc: 'Inverts all the bits', python: '(~a) & 0xFF' },
        { symbol: '<<', name: 'Left Shift', desc: 'Shift left by pushing zeros in from the right', python: '(a << n) & 0xFF' },
        { symbol: '>>', name: 'Right Shift', desc: 'Shift right and fill the high bits with zeros for these nonnegative inputs', python: 'a >> n' },
    ];

    const isShift = operator === '<<' || operator === '>>';
    const currentOp = operators.find(o => o.symbol === operator);

    const getStepExplanation = () => {
        const bitA = valA[stepIndex];
        const bitB = valB[stepIndex];
        const bitRes = result[stepIndex];
        const bitPos = 7 - stepIndex;

        switch (operator) {
            case '&': return `Bit ${bitPos}: ${bitA} AND ${bitB} = ${bitRes}. Both must be 1 for result to be 1.`;
            case '|': return `Bit ${bitPos}: ${bitA} OR ${bitB} = ${bitRes}. At least one must be 1 for result to be 1.`;
            case '^': return `Bit ${bitPos}: ${bitA} XOR ${bitB} = ${bitRes}. Exactly one must be 1 for result to be 1.`;
            case '~': return `Bit ${bitPos}: NOT ${bitA} = ${bitRes}. The bit is flipped.`;
            case '<<':
            case '>>': {
                const source = operator === '<<' ? bitPos - shiftAmount : bitPos + shiftAmount;
                if (source < 0 || source > 7) {
                    return `Bit ${bitPos}: The shift opens this position, so it fills with zero.`;
                }
                return `Bit ${bitPos}: The value from input bit ${source} moves here.`;
            }
            default: return '';
        }
    };

    return (
        <div className="p-4 md:p-8 flex flex-col items-center max-w-6xl mx-auto bg-[#0a0a0a] text-zinc-100 rounded-2xl overflow-hidden">
            {/* Scoped styles for bit-box and operator-btn */}
            <style>{`
        .bwlab-bit-box {
          width: 1.75rem;
          height: 2.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #27272a;
          border-radius: 0.375rem;
          font-family: ui-monospace, SFMono-Regular, monospace;
          font-size: 0.875rem;
          transition: all 0.2s;
          cursor: pointer;
          user-select: none;
        }
        @media (min-width: 640px) {
          .bwlab-bit-box {
            width: 2.5rem;
            height: 3rem;
            font-size: 1.125rem;
          }
        }
        .bwlab-bit-box.active {
          background: rgba(16, 185, 129, 0.2);
          border-color: #10b981;
          color: #34d399;
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
        }
        .bwlab-bit-box.inactive {
          background: #18181b;
          border-color: #27272a;
          color: #52525b;
        }
        .bwlab-bit-box:hover {
          border-color: #52525b;
        }
        .bwlab-operator-btn {
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid #27272a;
          background: #18181b;
          color: #a1a1aa;
          font-family: ui-monospace, SFMono-Regular, monospace;
          transition: all 0.2s;
          cursor: pointer;
        }
        .bwlab-operator-btn:hover {
          border-color: #52525b;
          color: #f4f4f5;
        }
        .bwlab-operator-btn.active {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.1);
          color: #34d399;
        }
      `}</style>

            {/* Header */}
            <header className="w-full mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-emerald-500 mb-2">
                        <Terminal size={20} />
                        <span className="text-xs font-mono uppercase tracking-[0.2em]">Python Bitwise Visualizer</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">BITWISE<span className="text-emerald-500">_</span>LAB</h1>
                    <p className="text-zinc-500 mt-2 max-w-md text-sm">
                        This lab shows the low eight bits of each result. Python integers can use more bits. The mask 0xFF keeps only the last eight, so ~0 is −1 in Python and (~0) &amp; 0xFF is 255 here.
                    </p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            setValA(Array(8).fill(0));
                            setValB(Array(8).fill(0));
                            setIsPlaying(false);
                            setStepIndex(7);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                        <RefreshCw size={14} />
                        Reset
                    </button>
                </div>
            </header>

            <main className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Input & Logic (8 cols) */}
                <div className="lg:col-span-8 space-y-6">

                    {/* Decimal Inputs */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                            <label className="text-xs font-mono text-zinc-500 uppercase">Decimal A</label>
                            <input
                                type="number"
                                min="0"
                                max="255"
                                value={parseInt(valA.join(''), 2)}
                                onChange={(e) => handleDecimalInput(e.target.value, setValA)}
                                className="bg-zinc-950 border border-zinc-800 rounded px-3 py-1 w-24 font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
                            />
                        </div>
                        <div className={`bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between transition-opacity ${operator === '~' || isShift ? 'opacity-30 pointer-events-none' : ''}`}>
                            <label className="text-xs font-mono text-zinc-500 uppercase">Decimal B</label>
                            <input
                                type="number"
                                min="0"
                                max="255"
                                value={parseInt(valB.join(''), 2)}
                                onChange={(e) => handleDecimalInput(e.target.value, setValB)}
                                className="bg-zinc-950 border border-zinc-800 rounded px-3 py-1 w-24 font-mono text-blue-400 focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    </section>

                    {/* Operator Selection */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-mono text-zinc-500 uppercase flex items-center gap-2">
                                <Zap size={14} className="text-amber-500" /> Select Operator
                            </h2>
                        </div>
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                            {operators.map((op) => (
                                <button
                                    key={op.symbol}
                                    onClick={() => {
                                        setOperator(op.symbol);
                                        setIsPlaying(false);
                                        setStepIndex(7);
                                    }}
                                    className={`bwlab-operator-btn py-3 ${operator === op.symbol ? 'active' : ''}`}
                                >
                                    <span className="text-lg font-bold">{op.symbol}</span>
                                    <span className="block text-[10px] opacity-60">{op.name}</span>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Bit Manipulation */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 space-y-8 relative overflow-hidden">
                        <div className="flex items-start gap-3 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl mb-4">
                            <HelpCircle size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                            <div className="text-xs text-zinc-400 leading-relaxed">
                                <strong className="text-emerald-400 block mb-1">Interactive Bit Toggling</strong>
                                Click any bit below to flip it. Each bit has a <span className="text-emerald-400">weight</span> (2<sup>position</sup>).
                                The decimal value is the sum of weights for all bits set to <span className="text-emerald-400 font-bold">1</span>.
                            </div>
                        </div>

                        {/* Animation Controls Overlay */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setIsPlaying(!isPlaying)}
                                    className={`p-2 rounded-full transition-colors ${isPlaying ? 'bg-amber-500/20 text-amber-500' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
                                >
                                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                                </button>
                                <button
                                    onClick={() => setStepIndex(prev => Math.min(7, prev + 1))}
                                    className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
                                >
                                    <SkipBack size={18} />
                                </button>
                                <button
                                    onClick={() => setStepIndex(prev => Math.max(0, prev - 1))}
                                    className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
                                >
                                    <SkipForward size={18} />
                                </button>
                            </div>
                            <div className="text-xs font-mono text-zinc-500">
                                Processing Bit: <span className="text-amber-500">{7 - stepIndex}</span>
                            </div>
                        </div>

                        <div className="space-y-6 sm:space-y-8">
                            <BinaryRow
                                label="Input A"
                                bits={valA}
                                onBitClick={(i) => toggleBit(valA, i, setValA)}
                                processingIndex={stepIndex}
                                color="emerald"
                            />

                            {operator !== '~' && !isShift && (
                                <BinaryRow
                                    label="Input B"
                                    bits={valB}
                                    onBitClick={(i) => toggleBit(valB, i, setValB)}
                                    processingIndex={stepIndex}
                                    color="blue"
                                />
                            )}

                            {isShift && (
                                <div className="flex items-center gap-4 pl-0 sm:pl-20">
                                    <span className="text-[9px] sm:text-xs font-mono text-zinc-500 uppercase">Shift By</span>
                                    <input
                                        type="range"
                                        aria-label="Shift by"
                                        min="1"
                                        max="7"
                                        value={shiftAmount}
                                        onChange={(e) => setShiftAmount(parseInt(e.target.value))}
                                        className="accent-emerald-500 flex-grow sm:w-32"
                                    />
                                    <span className="font-mono text-emerald-500 text-xs sm:text-sm">{shiftAmount}</span>
                                </div>
                            )}
                        </div>

                        <div className="h-px bg-zinc-800 relative">
                            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-950 px-2 sm:px-4 py-0.5 sm:py-1 border border-zinc-800 rounded-full text-[9px] sm:text-xs font-mono text-zinc-500">
                                {operator}
                            </div>
                        </div>

                        <BinaryRow
                            label="Result"
                            bits={result}
                            processingIndex={stepIndex}
                            color="amber"
                        />

                        {/* Step Explanation Bubble */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={stepIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="mt-4 sm:mt-6 p-3 sm:p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3"
                            >
                                <Info size={16} className="text-amber-500 mt-0.5 shrink-0" />
                                <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-tight">{getStepExplanation()}</p>
                            </motion.div>
                        </AnimatePresence>
                    </section>
                </div>

                {/* Right Column: Code & Info (4 cols) */}
                <div className="lg:col-span-4 space-y-6">
                    {/* Python Terminal */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col">
                        <div className="bg-zinc-800 px-4 py-2 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                            </div>
                            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider ml-2">python_interpreter.py</span>
                        </div>
                        <div className="p-6 font-mono text-xs space-y-4 bg-black/40">
                            <div className="space-y-1">
                                <p className="text-zinc-500"># Define inputs</p>
                                <p><span className="text-emerald-400">a</span> = {parseInt(valA.join(''), 2)}</p>
                                {operator !== '~' && !isShift && (
                                    <p><span className="text-blue-400">b</span> = {parseInt(valB.join(''), 2)}</p>
                                )}
                                {isShift ? (
                                    <p><span className="text-purple-400">n</span> = {shiftAmount}</p>
                                ) : null}
                            </div>

                            <div className="space-y-1">
                                <p className="text-zinc-500"># Perform bitwise {currentOp?.name}</p>
                                <p>
                                    <span className="text-amber-400">result</span> = {currentOp?.python}
                                </p>
                            </div>

                            <div className="space-y-1">
                                <p className="text-zinc-500"># Output results</p>
                                <p className="text-zinc-300">
                                    <span className="text-blue-400">print</span>(f<span className="text-amber-200">"Decimal: {'{'}result{'}'}"</span>)
                                </p>
                                <p className="text-zinc-300">
                                    <span className="text-blue-400">print</span>(f<span className="text-amber-200">"Binary: {'{'}bin(result)[2:].zfill(8){'}'}"</span>)
                                </p>
                            </div>

                            <div className="pt-4 border-t border-zinc-800">
                                <p className="text-zinc-500 mb-2">&gt;&gt;&gt; Output:</p>
                                <div className="bg-zinc-900/80 p-3 rounded border border-zinc-800 text-emerald-500">
                                    Decimal: {parseInt(result.join(''), 2)}<br />
                                    Binary: {result.join('')}
                                </div>
                            </div>
                        </div>
                    </section>

                    {isShift ? (
                        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 text-sm leading-6">
                            <h2 className="mb-2 font-semibold">Where do the bits go?</h2>
                            <p>{operator === '<<'
                                ? 'A left shift multiplies by a power of two. Here the mask drops bits above position 7. Shifting 128 left once gives 256, whose low byte is 0.'
                                : 'For these nonnegative numbers, shifting right divides by a power of two and rounds down. Shifting 7 right once gives 3. The low bit falls away.'}</p>
                        </section>
                    ) : (
                        <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                            <h2 className="text-sm font-mono text-zinc-500 uppercase mb-4 flex items-center gap-2">
                                <HelpCircle size={14} /> Truth Table: {operator}
                            </h2>
                            <div className="overflow-hidden rounded-lg border border-zinc-800">
                                <table className="w-full text-xs font-mono">
                                    <thead className="bg-zinc-800/50 text-zinc-400">
                                        <tr>
                                            <th className="p-2 text-left border-b border-zinc-800">A</th>
                                            {operator !== '~' && !isShift && <th className="p-2 text-left border-b border-zinc-800">B</th>}
                                            <th className="p-2 text-left border-b border-zinc-800">RES</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-zinc-300">
                                        {[
                                            [0, 0], [0, 1], [1, 0], [1, 1]
                                        ].map(([a, b], i) => {
                                            let res = 0;
                                            if (operator === '&') res = a & b;
                                            else if (operator === '|') res = a | b;
                                            else if (operator === '^') res = a ^ b;
                                            else if (operator === '~') {
                                                if (b === 1) return null; // Only show 0 and 1 for NOT
                                                res = a === 0 ? 1 : 0;
                                            }
                                            else return null;

                                            const isCurrent = (operator === '~' ? (valA[stepIndex] === a) : (valA[stepIndex] === a && valB[stepIndex] === b));

                                            return (
                                                <tr key={i} className={`transition-colors ${isCurrent ? 'bg-amber-500/20' : 'hover:bg-zinc-800/30'}`}>
                                                    <td className="p-2 border-b border-zinc-800">{a}</td>
                                                    {operator !== '~' && !isShift && <td className="p-2 border-b border-zinc-800">{b}</td>}
                                                    <td className={`p-2 border-b border-zinc-800 font-bold ${res === 1 ? 'text-emerald-400' : 'text-zinc-600'}`}>
                                                        {res}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}
