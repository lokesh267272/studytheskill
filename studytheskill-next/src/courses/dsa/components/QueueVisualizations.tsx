"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowRight, ArrowDown, ArrowUp, Plus, Trash2, User, Printer, Cpu, RotateCw } from 'lucide-react';

// 1. Queue Concept (People in Line)
export const QueueConcept: React.FC = () => {
    const [people, setPeople] = useState<number[]>([1, 2, 3]);

    const enqueue = () => {
        if (people.length < 5) setPeople([...people, Date.now()]);
    };

    const dequeue = () => {
        if (people.length > 0) setPeople(people.slice(1));
    };

    return (
        <div className="flex flex-col items-center gap-3 sm:gap-4 md:gap-6 w-full px-1 sm:px-0">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto justify-center items-stretch sm:items-center">
                <SketchButton onClick={enqueue} disabled={people.length >= 5} className="text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-6">
                    <Plus size={14} className="sm:w-4 sm:h-4" /> Join Line
                </SketchButton>
                <SketchButton onClick={dequeue} disabled={people.length === 0} variant="danger" className="text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-6">
                    <Trash2 size={14} className="sm:w-4 sm:h-4" /> Serve Person
                </SketchButton>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 h-20 sm:h-24 border-b-4 border-dashed border-gray-300 w-full max-w-full justify-start overflow-hidden px-2 sm:px-4 relative min-h-[5rem]">
                <span className="absolute left-0 -top-5 sm:-top-6 text-[10px] sm:text-xs font-bold text-red-600 font-hand">FRONT (Exit)</span>
                <span className="absolute right-0 -top-5 sm:-top-6 text-[10px] sm:text-xs font-bold text-green-600 font-hand">REAR (Entry)</span>

                <AnimatePresence initial={false}>
                    {people.map((p, i) => (
                        <motion.div
                            key={p}
                            layout
                            initial={{ x: 80, opacity: 0, scale: 0.8 }}
                            animate={{ x: 0, opacity: 1, scale: 1 }}
                            exit={{ x: -80, opacity: 0, scale: 0.6, transition: { duration: 0.2 } }}
                            transition={{
                                layout: { type: "spring", stiffness: 400, damping: 30 },
                                default: { type: "spring", stiffness: 280, damping: 24, delay: i * 0.05 }
                            }}
                            className="flex flex-col items-center min-w-[2.25rem] sm:min-w-[3rem] shrink-0"
                        >
                            <motion.div
                                animate={{ scale: i === 0 ? 1.1 : 1 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                className="flex items-center justify-center"
                            >
                                <User size={24} className={`sm:w-8 sm:h-8 ${i === 0 ? "text-red-600" : "text-black"}`} />
                            </motion.div>
                            <span className="text-[10px] sm:text-xs font-bold font-hand">{i + 1}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            <p className="font-hand font-bold text-blue-600 text-xs sm:text-sm">FIFO: First In, First Out</p>
        </div>
    );
};

// 2. Linear Queue Playground
export const QueuePlayground: React.FC = () => {
    const size = 5;
    const [queue, setQueue] = useState<(number | null)[]>(Array(size).fill(null));
    const [front, setFront] = useState(0);
    const [rear, setRear] = useState(-1); // Points to last element
    const [count, setCount] = useState(0);
    const [inputValue, setInputValue] = useState(10);
    const [message, setMessage] = useState("Ready");
    const [shake, setShake] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const enqueue = async () => {
        if (rear === size - 1) {
            setMessage("Error: Queue Overflow! (Rear reached end)");
            triggerShake();
            return;
        }
        const newRear = rear + 1;
        const newQ = [...queue];
        newQ[newRear] = inputValue;

        setHighlightIndex(newRear);
        setTimeout(() => setHighlightIndex(null), 600);
        setQueue(newQ);
        setRear(newRear);
        setCount(c => c + 1);
        setMessage(`Enqueued ${inputValue} at Index ${newRear}`);
        setInputValue(prev => prev + 10);
    };

    const dequeue = async () => {
        if (count === 0) {
            setMessage("Error: Queue Underflow! (Empty)");
            triggerShake();
            return;
        }
        const newQ = [...queue];
        const val = newQ[front];
        newQ[front] = null; // Visual cleanup, logically we just move front

        setHighlightIndex(front);
        setTimeout(() => setHighlightIndex(null), 300);
        setQueue(newQ);
        setFront(front + 1);
        setCount(c => c - 1);
        setMessage(`Dequeued ${val} from Index ${front}`);
    };

    return (
        <div className="flex flex-col items-center gap-3 sm:gap-4 md:gap-6 w-full p-2 sm:p-4 border-2 border-black bg-white rounded shadow-sketch max-w-full overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-2 items-center flex-wrap justify-center w-full">
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(Number(e.target.value))}
                    className="w-14 sm:w-16 p-1.5 sm:p-2 border-2 border-black rounded font-bold text-sm sm:text-base min-w-0"
                />
                <div className="flex gap-2 w-full sm:w-auto justify-center">
                    <SketchButton onClick={enqueue} disabled={rear === size - 1} className="text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-6">Enqueue</SketchButton>
                    <SketchButton onClick={dequeue} variant="danger" disabled={count === 0} className="text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-6">Dequeue</SketchButton>
                </div>
            </div>

            <motion.div
                animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className={`min-h-6 font-bold text-xs sm:text-sm md:text-base font-hand px-2 sm:px-4 py-1 rounded text-center max-w-full break-words ${shake ? 'bg-red-100 text-red-700' : 'text-blue-600'}`}
            >
                {message}
            </motion.div>

            <div className="flex gap-0.5 sm:gap-1 relative mt-4 sm:mt-6 md:mt-8 justify-center overflow-x-auto w-full pb-1">
                {queue.map((val, i) => (
                    <div key={i} className="flex flex-col items-center relative shrink-0">
                        {/* Pointers Container */}
                        <div className="h-8 sm:h-10 relative w-full mb-0.5 sm:mb-1">
                            {front === i && count > 0 && (
                                <motion.div
                                    layoutId="linear-q-front"
                                    className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs font-bold text-red-600 flex flex-col items-center"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                                >
                                    F<ArrowDown size={12} className="sm:w-3.5 sm:h-3.5" />
                                </motion.div>
                            )}
                            {rear === i && count > 0 && (
                                <motion.div
                                    layoutId="linear-q-rear"
                                    className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs font-bold text-green-600 flex flex-col items-center"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                                >
                                    R<ArrowDown size={12} className="sm:w-3.5 sm:h-3.5" />
                                </motion.div>
                            )}
                        </div>

                        {/* Box */}
                        <motion.div
                            className={`w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 border-2 border-black flex items-center justify-center font-bold text-sm sm:text-base md:text-lg rounded-sm
                                ${val !== null ? 'bg-yellow-100' : 'bg-gray-100'}
                            `}
                            animate={{
                                scale: val !== null ? 1 : 0.9,
                                backgroundColor: highlightIndex === i ? 'rgb(254 240 138)' : val !== null ? 'rgb(254 249 195)' : 'rgb(243 244 246)',
                                borderColor: highlightIndex === i ? 'rgb(234 179 8)' : 'rgb(0 0 0)'
                            }}
                            transition={{
                                backgroundColor: { duration: 0.3 },
                                borderColor: { duration: 0.3 },
                                scale: { type: "spring", stiffness: 300, damping: 25 }
                            }}
                        >
                            <AnimatePresence initial={false}>
                                {val !== null && (
                                    <motion.span
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        exit={{ scale: 0, rotate: 180, transition: { duration: 0.15 } }}
                                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                                    >
                                        {val}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Index */}
                        <span className="text-[10px] sm:text-xs text-gray-500 font-mono mt-0.5 sm:mt-1">{i}</span>
                    </div>
                ))}
            </div>

            {rear === size - 1 && front > 0 && (
                <div className="bg-red-50 border border-red-500 p-2 text-[10px] sm:text-xs text-red-700 mt-2 font-hand rounded text-center">
                    <strong>Pitfall Alert:</strong> Rear is at end (Overflow?), but there is space at the start!
                    <br />This is why we need <strong>Circular Queues</strong>.
                </div>
            )}
        </div>
    );
};

// 3. Circular Queue Visualizer
export const CircularQueuePlayground: React.FC = () => {
    const size = 6;
    const [queue, setQueue] = useState<(number | null)[]>(Array(size).fill(null));
    const [front, setFront] = useState(-1);
    const [rear, setRear] = useState(-1);
    const [inputValue, setInputValue] = useState(1);
    const [msg, setMsg] = useState("Start!");
    const [shake, setShake] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
    const [wrapAnimation, setWrapAnimation] = useState(false);

    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const isEmpty = front === -1;
    const isFull = (rear + 1) % size === front;

    const enqueue = () => {
        if (isFull) {
            setMsg("Full! (Circular Overflow)");
            triggerShake();
            return;
        }
        let newFront = front;
        if (front === -1) newFront = 0;

        const newRear = (rear + 1) % size;
        const newQ = [...queue];
        newQ[newRear] = inputValue;

        // Check if wrapping around
        if (rear === size - 1 && newRear === 0) {
            setWrapAnimation(true);
            setTimeout(() => setWrapAnimation(false), 800);
        }

        setHighlightIndex(newRear);
        setTimeout(() => setHighlightIndex(null), 600);
        setQueue(newQ);
        setFront(newFront);
        setRear(newRear);
        setInputValue(prev => prev + 1);
        setMsg(`Inserted ${inputValue} at ${newRear}`);
    };

    const dequeue = () => {
        if (isEmpty) {
            setMsg("Empty! (Underflow)");
            triggerShake();
            return;
        }
        const val = queue[front];
        const newQ = [...queue];
        newQ[front] = null;

        setHighlightIndex(front);
        setTimeout(() => setHighlightIndex(null), 300);

        if (front === rear) {
            // Last element
            setFront(-1);
            setRear(-1);
        } else {
            const newFront = (front + 1) % size;
            // Check if wrapping around
            if (front === size - 1 && newFront === 0) {
                setWrapAnimation(true);
                setTimeout(() => setWrapAnimation(false), 800);
            }
            setFront(newFront);
        }
        setQueue(newQ);
        setMsg(`Removed ${val}`);
    };

    // Circle layout: same math for 160px; on mobile scale down the whole circle
    const radius = 60;
    const center = 80;
    const cellHalf = 20;

    return (
        <div className="flex flex-col items-center w-full px-2 sm:px-0">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-3 sm:mb-4 w-full sm:w-auto justify-center">
                <SketchButton onClick={enqueue} disabled={isFull} className="text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-6">Enqueue</SketchButton>
                <SketchButton onClick={dequeue} variant="danger" disabled={isEmpty} className="text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-6">Dequeue</SketchButton>
            </div>
            <motion.div
                animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className={`text-xs sm:text-sm font-bold mb-3 sm:mb-4 min-h-6 font-hand px-2 sm:px-4 py-1 rounded text-center ${shake ? 'bg-red-100 text-red-700' : 'text-blue-600'}`}
            >
                {msg}
            </motion.div>

            {/* Scale circle down on mobile so it fits; 160px base */}
            <motion.div
                animate={wrapAnimation ? { scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] } : {}}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative w-[160px] h-[160px] border-4 border-dashed border-gray-200 rounded-full origin-center scale-75 sm:scale-100 shrink-0"
            >
                {queue.map((val, i) => {
                    const angle = (i * 360) / size;
                    const radian = (angle - 90) * (Math.PI / 180);
                    const x = center + radius * Math.cos(radian) - cellHalf;
                    const y = center + radius * Math.sin(radian) - cellHalf;

                    return (
                        <motion.div
                            key={i}
                            className={`absolute w-10 h-10 border-2 border-black flex items-center justify-center font-bold text-sm shadow-sm rounded-full
                                ${val !== null ? 'bg-purple-100' : 'bg-white'}
                            `}
                            style={{ left: x, top: y }}
                            animate={{
                                scale: highlightIndex === i ? 1.2 : 1,
                                backgroundColor: highlightIndex === i ? 'rgb(233 213 255)' : val !== null ? 'rgb(243 232 255)' : 'rgb(255 255 255)',
                                borderColor: highlightIndex === i ? 'rgb(168 85 247)' : 'rgb(0 0 0)',
                                boxShadow: highlightIndex === i ? '0 0 12px rgba(168, 85, 247, 0.5)' : '0 2px 4px rgba(0,0,0,0.1)'
                            }}
                            transition={{
                                backgroundColor: { duration: 0.3 },
                                borderColor: { duration: 0.3 },
                                scale: { type: "spring", stiffness: 400, damping: 25 },
                                boxShadow: { duration: 0.3 }
                            }}
                        >
                            <AnimatePresence initial={false}>
                                {val !== null && (
                                    <motion.span
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        exit={{ scale: 0, rotate: 180, transition: { duration: 0.15 } }}
                                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                                    >
                                        {val}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                            {front === i && (
                                <motion.span
                                    layoutId="circ-pointer-front"
                                    className="absolute -top-4 text-[8px] font-bold text-red-600 bg-white px-1 border border-black rounded"
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                                >
                                    F
                                </motion.span>
                            )}
                            {rear === i && (
                                <motion.span
                                    layoutId="circ-pointer-rear"
                                    className="absolute -bottom-4 text-[8px] font-bold text-green-600 bg-white px-1 border border-black rounded"
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                                >
                                    R
                                </motion.span>
                            )}
                        </motion.div>
                    );
                })}
                <motion.div
                    animate={wrapAnimation ? { rotate: 360 } : {}}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-300"
                >
                    <RotateCw size={40} />
                </motion.div>
            </motion.div>
        </div>
    );
};

// 4. Applications
export const QueueApplications: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 w-full px-0 sm:px-0">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="border-2 border-black p-3 sm:p-4 bg-white rounded flex flex-col items-center text-center shadow-sketch"
            >
                <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                    <Cpu size={28} className="sm:w-8 sm:h-8 mb-1.5 sm:mb-2 text-blue-600" />
                </motion.div>
                <h4 className="font-bold font-hand text-sm sm:text-base">CPU Scheduling</h4>
                <p className="text-[10px] sm:text-xs mt-1">Tasks wait in a queue to get CPU time.</p>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="border-2 border-black p-3 sm:p-4 bg-white rounded flex flex-col items-center text-center shadow-sketch"
            >
                <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                >
                    <Printer size={28} className="sm:w-8 sm:h-8 mb-1.5 sm:mb-2 text-orange-600" />
                </motion.div>
                <h4 className="font-bold font-hand text-sm sm:text-base">Printer Spooling</h4>
                <p className="text-[10px] sm:text-xs mt-1">Documents print in the order they were sent.</p>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.3 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="border-2 border-black p-3 sm:p-4 bg-white rounded flex flex-col items-center text-center shadow-sketch"
            >
                <motion.div
                    className="flex gap-1 mb-1.5 sm:mb-2"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5 }}
                >
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-black"></div>
                    <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                    <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gray-400"></div>
                </motion.div>
                <h4 className="font-bold font-hand text-sm sm:text-base">BFS (Graphs)</h4>
                <p className="text-[10px] sm:text-xs mt-1">Level-by-level traversal uses a queue.</p>
            </motion.div>
        </div>
    );
};

// 5. Stack vs Queue Comparison
export const StackVsQueue: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8 w-full px-0 sm:px-0 min-w-0">
            {/* Stack */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.1 }}
                className="flex flex-col items-center min-w-0"
            >
                <h4 className="font-bold text-red-600 mb-1 sm:mb-2 font-hand text-xs sm:text-base">Stack (LIFO)</h4>
                <div className="w-12 sm:w-14 md:w-16 h-24 sm:h-28 md:h-32 border-l-2 sm:border-l-4 border-r-2 sm:border-r-4 border-b-2 sm:border-b-4 border-black bg-red-50 flex flex-col-reverse p-0.5 sm:p-1 gap-0.5 sm:gap-1 relative shadow-sm">
                    <AnimatePresence>
                        {[1, 2, 3].map((num, i) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                className="w-full h-5 sm:h-6 border border-black bg-white flex items-center justify-center text-[10px] sm:text-xs"
                            >
                                {num}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                        className="absolute -top-4 sm:-top-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
                    >
                        <span className="text-[6px] sm:text-[8px] font-bold">IN/OUT</span>
                        <ArrowDown size={12} className="sm:w-4 sm:h-4" />
                    </motion.div>
                </div>
                <p className="text-[10px] sm:text-xs mt-1.5 sm:mt-2 text-center font-hand">One End (Top)</p>
            </motion.div>

            {/* Queue */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.2 }}
                className="flex flex-col items-center min-w-0"
            >
                <h4 className="font-bold text-green-600 mb-1 sm:mb-2 font-hand text-xs sm:text-base">Queue (FIFO)</h4>
                <div className="w-20 sm:w-28 md:w-32 h-10 sm:h-11 md:h-12 border-t-2 sm:border-t-4 border-b-2 sm:border-b-4 border-black bg-green-50 flex items-center p-0.5 sm:p-1 gap-0.5 sm:gap-1 relative overflow-hidden shadow-sm">
                    <AnimatePresence>
                        {[1, 2, 3].map((num, i) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, x: i === 0 ? -20 : i === 2 ? 20 : 0 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="h-full w-6 sm:w-7 md:w-8 border border-black bg-white flex items-center justify-center text-[10px] sm:text-xs shrink-0"
                            >
                                {num}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <motion.div
                        animate={{ x: [-2, 0, -2] }}
                        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
                        className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 flex items-center"
                    >
                        <span className="text-[6px] sm:text-[8px] font-bold">OUT</span>
                        <ArrowRight size={12} className="sm:w-4 sm:h-4" />
                    </motion.div>
                    <motion.div
                        animate={{ x: [2, 0, 2] }}
                        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
                        className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 flex items-center"
                    >
                        <ArrowRight size={12} className="sm:w-4 sm:h-4" />
                        <span className="text-[6px] sm:text-[8px] font-bold">IN</span>
                    </motion.div>
                </div>
                <p className="text-[10px] sm:text-xs mt-1.5 sm:mt-2 text-center font-hand">Two Ends (Front/Rear)</p>
            </motion.div>
        </div>
    );
};
