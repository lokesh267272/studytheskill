"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowRight, ArrowDown, ArrowUp, Plus, Trash2, Eye, RefreshCw, Layers } from 'lucide-react';

// 1. Stack Concept (Books on a Desk Analogy)
export const StackConcept: React.FC = () => {
    const [books, setBooks] = useState<number[]>([1, 2, 3]);

    const colors = [
        'bg-blue-500 border-blue-700',
        'bg-red-500 border-red-700',
        'bg-green-500 border-green-700',
        'bg-yellow-500 border-yellow-700',
        'bg-purple-500 border-purple-700',
        'bg-teal-500 border-teal-700',
    ];

    const addBook = () => {
        if (books.length < 6) setBooks([...books, books.length + 1]);
    };

    const removeBook = () => {
        if (books.length > 0) setBooks(books.slice(0, -1));
    };

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 p-2 md:p-0">
            <div className="flex gap-2 md:gap-4 flex-wrap justify-center">
                <SketchButton onClick={addBook} disabled={books.length >= 6}><Plus size={14} className="md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Push Book</span></SketchButton>
                <SketchButton onClick={removeBook} disabled={books.length === 0} variant="danger"><Trash2 size={14} className="md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Pop Book</span></SketchButton>
            </div>

            {/* The Desk/Table Concept Area */}
            <div className="relative flex flex-col-reverse items-center justify-start h-48 w-48 md:h-64 md:w-64 pt-6 md:pt-8 gap-0.5 md:gap-1 overflow-visible mt-2 md:mt-4">

                {/* The Books */}
                <AnimatePresence>
                    {books.map((b, i) => (
                        <motion.div
                            key={b}
                            initial={{ y: -200, opacity: 0, rotate: i % 2 === 0 ? -5 : 5, scale: 1.15 }}
                            animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ y: -180, opacity: 0, rotate: 12, scale: 0.95, transition: { duration: 0.25, ease: "easeIn" } }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 18,
                                mass: 0.8,
                                delay: i * 0.05
                            }}
                            className={`w-4/5 h-6 md:h-8 ${colors[(b - 1) % colors.length]} border-2 border-b-4 rounded-[3px] z-10 flex items-center justify-between px-2 md:px-4 shadow-[0_4px_6px_rgba(0,0,0,0.3)] shrink-0`}
                        >
                            <div className="w-1/4 h-full border-r border-black/20 flex flex-col justify-evenly py-0.5 md:py-1 opacity-50">
                                <div className="h-[1px] md:h-[2px] bg-white w-full rounded-full" />
                                <div className="h-[1px] md:h-[2px] bg-white w-full rounded-full" />
                                <div className="h-[1px] md:h-[2px] bg-white w-full rounded-full" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold text-white shadow-sm font-serif italic tracking-widest pl-1 md:pl-2">DSA Vol. {b}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* The Desk Surface */}
                <div className="absolute bottom-0 w-[120%] h-3 md:h-4 bg-yellow-900 border-2 border-black rounded shadow-lg z-0" />
                <div className="absolute -bottom-3 md:-bottom-4 w-full flex justify-between px-6 md:px-8 z-[-1]">
                    <div className="w-3 h-12 md:w-4 md:h-16 bg-yellow-800 border-2 border-black" />
                    <div className="w-3 h-12 md:w-4 md:h-16 bg-yellow-800 border-2 border-black" />
                </div>
            </div>
            <p className="font-hand font-bold text-blue-600 text-sm md:text-xl mt-8 md:mt-[60px] border-b-2 border-blue-200 pb-1">LIFO: Last In, First Out</p>
        </div>
    );
};

// 2. Stack Playground (Core Operations with Shake Errors & Dynamic Drawing)
export const StackPlayground: React.FC = () => {
    const [stack, setStack] = useState<number[]>([10, 20]);
    const maxSize = 5;
    const [inputValue, setInputValue] = useState(30);
    const [message, setMessage] = useState("Ready");
    const [isAnimating, setIsAnimating] = useState(false);
    const [highlightTop, setHighlightTop] = useState(false);
    const [shake, setShake] = useState(false);

    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const push = async () => {
        if (isAnimating) return;
        if (stack.length >= maxSize) {
            setMessage("Error: Stack Overflow! (Stack is Full)");
            triggerShake();
            return;
        }

        setIsAnimating(true);
        setMessage(`Pushing ${inputValue}...`);
        setHighlightTop(true);
        await sleep(400);

        setStack([...stack, inputValue]);
        setMessage("Top Incremented. Element Added.");
        setHighlightTop(false);
        await sleep(500);

        setIsAnimating(false);
        setMessage("Ready.");
    };

    const pop = async () => {
        if (isAnimating) return;
        if (stack.length === 0) {
            setMessage("Error: Stack Underflow! (Stack is Empty)");
            triggerShake();
            return;
        }

        setIsAnimating(true);
        setMessage("Popping Top Element...");
        setHighlightTop(true);
        await sleep(400);

        setStack(stack.slice(0, -1));
        setMessage("Element Removed. Top Decremented.");
        setHighlightTop(false);
        await sleep(500);

        setIsAnimating(false);
        setMessage("Ready.");
    };

    const peek = async () => {
        if (stack.length === 0) {
            setMessage("Stack is Empty. Nothing to peek.");
            triggerShake();
            return;
        }
        setMessage(`Peek: Top element is ${stack[stack.length - 1]}`);
        setHighlightTop(true);
        await sleep(1000);
        setHighlightTop(false);
    };

    const stackContainerHeight = '14rem';
    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 w-full p-3 md:p-6 border-2 border-black bg-white rounded-xl shadow-sketch">
            {/* Controls */}
            <div className="flex gap-2 md:gap-4 items-center flex-wrap justify-center bg-gray-50 p-2 md:p-4 rounded-xl border-2 border-dashed border-gray-300 w-full max-w-md">
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(Number(e.target.value))}
                    className="w-16 md:w-20 p-1.5 md:p-2 border-2 border-black rounded font-bold text-center text-sm md:text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
                <SketchButton onClick={push} disabled={isAnimating}><Plus size={14} className="md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Push</span></SketchButton>
                <SketchButton onClick={pop} disabled={isAnimating} variant="danger"><ArrowDown size={14} className="md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Pop</span></SketchButton>
                <SketchButton onClick={peek} disabled={isAnimating} variant="neutral"><Eye size={14} className="md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Peek</span></SketchButton>
            </div>

            <motion.div
                animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className={`min-h-7 md:min-h-8 font-bold text-sm md:text-lg font-hand px-2 md:px-4 py-1 rounded text-center ${shake ? 'bg-red-100 text-red-700' : 'text-blue-600'}`}
            >
                {message}
            </motion.div>

            <div className="flex flex-col sm:flex-row items-end gap-3 md:gap-6 mt-2 relative w-full max-w-md sm:max-w-none justify-center">

                {/* Visual Guidelines */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                </div>

                {/* The Stack Visualization Container (Drawn in) */}
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: stackContainerHeight, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-28 md:w-40 border-l-4 border-b-4 border-r-4 border-black bg-white/80 backdrop-blur-sm flex flex-col-reverse justify-start p-1.5 md:p-2 gap-1 md:gap-2 overflow-hidden rounded-b-md shadow-lg shrink-0"
                >
                    <AnimatePresence initial={false}>
                        {stack.map((val, i) => (
                            <motion.div
                                key={`${val}-${i}`}
                                layout
                                initial={{ y: -280, opacity: 0, scale: 0.6, rotate: -8 }}
                                animate={{
                                    y: 0,
                                    opacity: 1,
                                    scale: 1,
                                    rotate: 0,
                                    backgroundColor: (highlightTop && i === stack.length - 1) ? '#fef08a' : '#ffffff'
                                }}
                                exit={{ x: 120, opacity: 0, scale: 0.85, rotate: 15, transition: { duration: 0.2 } }}
                                transition={{
                                    layout: { type: 'spring', stiffness: 400, damping: 30 },
                                    opacity: { duration: 0.2 },
                                    backgroundColor: { duration: 0.25 },
                                    default: { type: 'spring', stiffness: 280, damping: 24 }
                                }}
                                className="w-full h-9 md:h-12 border-2 border-black flex items-center justify-center font-bold text-sm md:text-lg shadow-[4px_4px_0_0_rgba(0,0,0,1)] shrink-0 rounded-sm relative z-10"
                            >
                                {val}
                                {i === stack.length - 1 && (
                                    <motion.div
                                        layoutId="stack-pointer-line"
                                        className="absolute right-[-8px] md:right-[-10px] top-1/2 w-3 md:w-4 h-[2px] md:h-[3px] bg-red-600 rounded-full translate-x-full z-0"
                                    />
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Capacity Lines */}
                    <div className="absolute top-1 md:top-2 right-1 md:right-2 text-[10px] md:text-xs text-gray-500 font-mono font-bold bg-white/80 px-1 rounded z-20">Max: {maxSize}</div>
                </motion.div>

                {/* Top Pointer Indicator */}
                <div className="h-56 md:h-72 relative w-24 md:w-32 sm:ml-2 md:ml-4 shrink-0">
                    <AnimatePresence>
                        {stack.length > 0 && (
                            <motion.div
                                layoutId="stack-top-label"
                                className="absolute left-0 flex items-center gap-1 md:gap-2 text-red-600 font-bold"
                                initial={{ opacity: 0, x: -40, scale: 0.8, bottom: 20 }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                    scale: 1,
                                    bottom: 8 + (stack.length - 1) * 44 + 8
                                }}
                                exit={{ opacity: 0, x: -20, scale: 0.8 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 320,
                                    damping: 28,
                                    layout: { type: 'spring', stiffness: 300, damping: 28 }
                                }}
                            >
                                <motion.div
                                    animate={isAnimating ? { x: [0, -5, 0] } : {}}
                                    transition={{ repeat: Infinity, duration: 0.5 }}
                                >
                                    <ArrowRight size={24} className="md:w-8 md:h-8" />
                                </motion.div>
                                <span className="font-hand text-sm md:text-xl bg-white border-2 border-red-200 px-1.5 md:px-2 py-0.5 md:py-1 rounded shadow-sm">TOP ({stack.length - 1})</span>
                            </motion.div>
                        )}
                        {stack.length === 0 && (
                            <motion.div
                                className="absolute bottom-2 left-0 text-gray-500 text-xs md:text-lg font-hand font-bold bg-white px-1.5 md:px-2 rounded"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            >
                                Stack is Empty
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

// 3. String Reverser Application
export const StringReverser: React.FC = () => {
    const [input, setInput] = useState("STACK");
    const [stack, setStack] = useState<string[]>([]);
    const [output, setOutput] = useState("");
    const [status, setStatus] = useState("Ready");
    const [isRunning, setIsRunning] = useState(false);

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const runReverse = async () => {
        if (isRunning) return;
        setIsRunning(true);
        setStack([]);
        setOutput("");
        setStatus("Pushing characters to stack...");

        // Push Phase
        for (const char of input.split('')) {
            await sleep(500);
            setStack(prev => [...prev, char]);
        }

        setStatus("Stack filled. Popping characters...");
        await sleep(800);

        // Pop Phase
        const tempStack = input.split('');
        for (let i = 0; i < input.length; i++) {
            await sleep(500);
            const char = tempStack.pop();
            setStack([...tempStack]);
            if (char) setOutput(prev => prev + char);
        }

        setStatus("Reversal Complete!");
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 w-full p-3 md:p-6 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
            <div className="flex gap-2 md:gap-4 items-center flex-wrap justify-center w-full">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                    maxLength={7}
                    className="border-2 border-black p-1.5 md:p-2 rounded-lg w-28 md:w-40 font-bold uppercase text-center text-base md:text-xl"
                    placeholder="ENTER WORD"
                />
                <SketchButton onClick={runReverse} disabled={isRunning || input.length === 0}><RefreshCw size={14} className="md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Reverse</span></SketchButton>
            </div>

            <div className="text-blue-600 font-hand font-bold text-xs md:text-lg min-h-5 md:min-h-6 text-center px-2">
                {status}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-center w-full max-w-2xl px-2 md:px-4 mt-2 md:mt-4">
                <div className="flex flex-col items-center">
                    <span className="text-xs md:text-sm font-bold text-gray-500 mb-2 md:mb-3 uppercase tracking-widest">Input</span>
                    <div className="flex justify-center gap-0.5 md:gap-1 flex-wrap">
                        {input.split('').map((char, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    scale: isRunning && stack.length === i && output.length === 0 ? 1.15 : 1,
                                    backgroundColor: isRunning && stack.length <= i && output.length === 0 ? 'rgb(254 240 138)' : 'rgb(255 255 255)'
                                }}
                                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                                className="w-8 h-8 md:w-10 md:h-10 border-2 border-black flex items-center justify-center font-bold text-sm md:text-xl shadow-sm"
                            >
                                {char}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Stack Box */}
                <div className="flex justify-center flex-col items-center">
                    <span className="text-xs md:text-sm font-bold text-gray-500 mb-2 md:mb-3 invisible">Stack</span>
                    <div className="w-16 md:w-20 h-36 md:h-48 border-l-4 border-b-4 border-r-4 border-black bg-white flex flex-col-reverse p-1 gap-0.5 md:gap-1 rounded-b-md shadow-inner">
                        <AnimatePresence initial={false}>
                            {stack.map((c, i) => (
                                <motion.div
                                    key={`${c}-${i}`}
                                    initial={{ y: -80, opacity: 0, scale: 0.8 }}
                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                    exit={{ y: -40, opacity: 0, x: 60, scale: 0.9, transition: { duration: 0.2 } }}
                                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                    className="w-full h-6 md:h-8 border-2 border-black bg-yellow-400 flex items-center justify-center font-bold text-sm md:text-base shadow-sm"
                                >
                                    {c}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <span className="text-xs md:text-sm font-bold text-gray-500 mb-2 md:mb-3 uppercase tracking-widest">Output</span>
                    <div className="flex gap-0.5 md:gap-1 min-h-8 md:min-h-10 w-full justify-center flex-wrap">
                        {output.split('').map((char, i) => (
                            <motion.div
                                key={`${char}-${i}`}
                                initial={{ opacity: 0, scale: 0.3, y: 8 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 22,
                                    delay: i * 0.03
                                }}
                                className="w-8 h-8 md:w-10 md:h-10 border-2 border-black flex items-center justify-center font-bold text-sm md:text-xl bg-green-100 text-green-800 shadow-sm"
                            >
                                {char}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// 4. Balanced Parentheses Visualizer
export const BalancedParentheses: React.FC = () => {
    const sequence = ['(', '{', '}', ')'];
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [stack, setStack] = useState<string[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const checkBalance = async () => {
        setIsAnimating(true);
        setCurrentIndex(-1);
        setStack([]);
        setResult(null);

        let tempStack: string[] = [];
        await sleep(500);

        for (let i = 0; i < sequence.length; i++) {
            setCurrentIndex(i);
            const char = sequence[i];
            await sleep(800);

            if (char === '(' || char === '{') {
                tempStack.push(char);
                setStack([...tempStack]);
            } else {
                // Popping logic
                const top = tempStack.pop();
                if (!top || (char === ')' && top !== '(') || (char === '}' && top !== '{')) {
                    setResult("Unbalanced! ❌ Mismatch found.");
                    setIsAnimating(false);
                    return;
                }
                setStack([...tempStack]);
            }
            await sleep(400);
        }

        setCurrentIndex(sequence.length);
        if (tempStack.length === 0) {
            setResult("Perfectly Balanced! ✅");
        } else {
            setResult("Unbalanced! ❌ Extra brackets left.");
        }
        setIsAnimating(false);
    };

    const reset = () => {
        if (isAnimating) return;
        setCurrentIndex(-1);
        setStack([]);
        setResult(null);
    }

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 p-3 md:p-6 border-2 border-black bg-white rounded-xl shadow-sketch w-full">
            <div className="flex gap-2 md:gap-4 mb-2 flex-wrap justify-center">
                {sequence.map((char, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            scale: currentIndex === i ? 1.1 : 1,
                            backgroundColor: currentIndex === i ? 'rgb(253 224 71)' : 'rgb(249 250 251)',
                            boxShadow: currentIndex === i ? '0 4px 6px -1px rgb(0 0 0 / 0.2)' : 'none'
                        }}
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border-2 border-black font-mono font-bold text-lg md:text-2xl rounded-md"
                    >
                        {char}
                    </motion.div>
                ))}
            </div>

            <div className="flex gap-2 md:gap-4 flex-wrap justify-center">
                <SketchButton onClick={checkBalance} disabled={isAnimating}><span className="text-xs md:text-sm">Run Visualizer</span></SketchButton>
                <SketchButton onClick={reset} disabled={isAnimating} variant="neutral"><RefreshCw size={14} className="md:w-4 md:h-4" /></SketchButton>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-8 mt-2 md:mt-4 w-full max-w-md justify-around">
                <div className="flex flex-col items-center">
                    <span className="font-bold text-gray-500 mb-1.5 md:mb-2 font-hand text-xs md:text-sm">Editor Stack</span>
                    <div className="w-16 md:w-20 h-24 md:h-32 border-l-4 border-b-4 border-r-4 border-black bg-gray-50 flex flex-col-reverse p-1 gap-0.5 md:gap-1">
                        <AnimatePresence initial={false}>
                            {stack.map((c, i) => (
                                <motion.div
                                    key={`${c}-${i}`}
                                    initial={{ y: -40, opacity: 0, scale: 0.9 }}
                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.6, y: -20 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                                    className="w-full h-6 md:h-8 border-2 border-black flex items-center justify-center font-mono font-bold text-sm md:text-base bg-blue-100 shadow-sm"
                                >
                                    {c}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="w-full sm:w-48 text-center text-sm md:text-lg font-bold font-hand flex items-center justify-center min-h-[3rem] md:min-h-[4rem] bg-gray-50 border-2 border-gray-200 rounded-lg p-2">
                    <AnimatePresence mode="wait">
                        {result ? (
                            <motion.span
                                key={result}
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                                className={`${result.includes('Perfectly') ? 'text-green-600' : 'text-red-600'} text-xs md:text-base`}
                            >
                                {result}
                            </motion.span>
                        ) : (
                            <motion.span
                                key="waiting"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-gray-400 text-xs md:text-sm"
                            >
                                Waiting to run...
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

// 5. Stack Implementation Comparison
export const StackImplComparison: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full mt-2 md:mt-4">
            {/* Array Stack */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.05 }}
                whileHover={{ y: -5 }}
                className="border-2 border-black p-3 md:p-6 bg-white rounded-xl shadow-sketch transition-all group"
            >
                <h4 className="font-bold text-center mb-3 md:mb-6 flex items-center justify-center gap-2 font-hand text-sm md:text-lg">
                    <Layers size={18} className="text-blue-600 md:w-5 md:h-5" /> Array Implementation
                </h4>
                <div className="flex flex-col-reverse w-20 md:w-24 mx-auto border-l-4 border-r-4 border-b-4 border-gray-400 h-32 md:h-40 bg-gray-50 relative rounded-b-md">
                    <div className="w-full h-8 md:h-10 border-b-2 border-gray-300 flex items-center justify-center bg-blue-200 font-bold font-mono text-sm md:text-base">10</div>
                    <div className="w-full h-8 md:h-10 border-b-2 border-gray-300 flex items-center justify-center bg-blue-200 font-bold font-mono text-sm md:text-base">20</div>
                    {/* Fixed Size indicator */}
                    <div className="absolute top-0 w-full border-t-4 border-red-500 border-dashed"></div>
                    <span className="absolute -top-5 md:-top-6 left-0 right-0 text-center text-[9px] md:text-[10px] text-red-600 font-bold tracking-widest uppercase bg-red-50 py-0.5 md:py-1 rounded">Fixed Bound</span>
                </div>
                <ul className="mt-4 md:mt-8 text-xs md:text-sm list-disc pl-4 md:pl-6 space-y-1.5 md:space-y-2 font-hand">
                    <li>Contiguous memory makes it <span className="text-green-600 font-bold group-hover:underline">Fast</span>.</li>
                    <li><span className="text-red-600 font-bold group-hover:underline">Stack Overflow</span> if it gets full.</li>
                    <li>Fixed memory allocation upfront.</li>
                </ul>
            </motion.div>

            {/* Linked List Stack */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.12 }}
                whileHover={{ y: -5 }}
                className="border-2 border-black p-3 md:p-6 bg-white rounded-xl shadow-sketch transition-all group"
            >
                <h4 className="font-bold text-center mb-3 md:mb-6 flex items-center justify-center gap-2 font-hand text-sm md:text-lg">
                    <ArrowDown size={18} className="text-green-600 md:w-5 md:h-5" /> Linked List Imp.
                </h4>
                <div className="flex flex-col items-center h-32 md:h-40 justify-start gap-1.5 md:gap-2 pt-2">
                    <div className="flex items-center gap-1.5 md:gap-2">
                        <div className="px-2 md:px-3 py-0.5 md:py-1 border-2 border-black bg-green-200 flex items-center justify-center text-xs md:text-sm font-bold shadow-sm rounded-md">TOP</div>
                        <ArrowRight size={14} className="text-gray-500 md:w-4 md:h-4" />
                        <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-black flex items-center justify-center text-[10px] md:text-xs bg-white rounded-full font-bold shadow-sm">N</div>
                    </div>
                    <div className="w-full flex justify-center ml-16 md:ml-24"><ArrowDown size={14} className="text-gray-500 md:w-4 md:h-4" /></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-black flex items-center justify-center text-[10px] md:text-xs bg-white rounded-full font-bold shadow-sm ml-16 md:ml-24">N</div>
                    <div className="w-full flex justify-center ml-16 md:ml-24"><ArrowDown size={14} className="text-gray-500 md:w-4 md:h-4" /></div>
                    <span className="text-[10px] md:text-xs font-bold font-mono text-red-500 ml-16 md:ml-24 bg-red-50 px-1.5 md:px-2 py-0.5 md:py-1 border border-red-200 rounded">NULL</span>
                </div>
                <ul className="mt-4 md:mt-8 text-xs md:text-sm list-disc pl-4 md:pl-6 space-y-1.5 md:space-y-2 font-hand">
                    <li>Dynamic Size, can grow indefinitely.</li>
                    <li><span className="text-green-600 font-bold group-hover:underline">No Overflow</span> (unless RAM full).</li>
                    <li>Extra memory needed for pointers.</li>
                </ul>
            </motion.div>
        </div>
    );
};
