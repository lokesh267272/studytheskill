"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowRight, ArrowUp, Plus, Trash2, RotateCcw, Play } from 'lucide-react';
import { AlgorithmStepWalker } from './AlgorithmStepWalker';

// ─── Shared animation config ─────────────────────────────────────────────────
const spring = { type: "spring" as const, stiffness: 300, damping: 25 };
const springBouncy = { type: "spring" as const, stiffness: 400, damping: 18 };
const springGentle = { type: "spring" as const, stiffness: 200, damping: 20 };

// Animated SVG arrow path component
const AnimatedArrow: React.FC<{
    x1: number; y1: number; x2: number; y2: number;
    delay?: number; color?: string; dashed?: boolean; curved?: boolean;
    controlX?: number; controlY?: number;
}> = ({ x1, y1, x2, y2, delay = 0, color = '#374151', dashed = false, curved = false, controlX, controlY }) => {
    const pathLength = useMotionValue(0);

    useEffect(() => {
        const controls = animate(pathLength, 1, {
            duration: 0.6,
            delay,
            ease: "easeOut"
        });
        return controls.stop;
    }, [delay, pathLength]);

    const d = curved && controlX !== undefined && controlY !== undefined
        ? `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`
        : `M ${x1} ${y1} L ${x2} ${y2}`;

    return (
        <motion.path
            d={d}
            stroke={color}
            strokeWidth={2}
            fill="none"
            strokeDasharray={dashed ? "6,4" : "none"}
            style={{ pathLength }}
            markerEnd="url(#arrowhead-animated)"
        />
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 1. NodeAnatomy — "Build-a-Node" Animation
// ═══════════════════════════════════════════════════════════════════════════════
export const NodeAnatomy: React.FC = () => {
    const [key, setKey] = useState(0);
    const replay = () => setKey(k => k + 1);

    return (
        <div className="flex flex-col items-center gap-4 md:gap-6 p-2 md:p-4">
            <div className="flex items-center gap-2 md:gap-4 flex-wrap justify-center" key={key}>
                {/* Node assembles from parts */}
                <div className="flex border-2 md:border-4 border-black bg-white shadow-sketch rounded-lg overflow-hidden">
                    {/* Data slides in from left */}
                    <motion.div
                        initial={{ x: -80, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ ...springBouncy, delay: 0.2 }}
                        className="p-2 md:p-4 bg-yellow-100 border-r-2 md:border-r-4 border-black w-20 md:w-28 text-center flex flex-col items-center justify-center relative"
                    >
                        <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ ...springBouncy, delay: 0.5 }}
                            className="font-bold text-lg md:text-2xl"
                        >
                            10
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.4 }}
                            className="text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-gray-500 mt-0.5 md:mt-1"
                        >
                            Data
                        </motion.span>
                        {/* Assembly flash */}
                        <motion.div
                            initial={{ opacity: 0.6 }}
                            animate={{ opacity: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="absolute inset-0 bg-yellow-300"
                        />
                    </motion.div>

                    {/* Pointer slides in from right */}
                    <motion.div
                        initial={{ x: 80, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ ...springBouncy, delay: 0.4 }}
                        className="p-2 md:p-4 bg-blue-100 w-20 md:w-28 text-center flex flex-col items-center justify-center relative group"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ ...springBouncy, delay: 0.8 }}
                            className="w-3 h-3 md:w-4 md:h-4 bg-black rounded-full mb-0.5 md:mb-1 group-hover:bg-blue-600 transition-colors"
                        />
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.4 }}
                            className="text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-gray-500"
                        >
                            Next
                        </motion.span>

                        {/* Assembly flash */}
                        <motion.div
                            initial={{ opacity: 0.6 }}
                            animate={{ opacity: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="absolute inset-0 bg-blue-300"
                        />

                        {/* Hover Tooltip */}
                        <div className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 text-[10px] md:text-xs bg-black text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Address: 0x4F2A
                        </div>
                    </motion.div>
                </div>

                {/* Arrow draws itself */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...spring, delay: 1.0 }}
                    className="flex flex-col items-center"
                >
                    <motion.div
                        animate={{ x: [0, 6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ArrowRight size={32} strokeWidth={2.5} className="text-gray-700" />
                    </motion.div>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        className="text-[10px] md:text-xs font-mono text-gray-500"
                    >
                        Points to
                    </motion.span>
                </motion.div>

                {/* Next Node Placeholder fades in */}
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...springBouncy, delay: 1.3 }}
                    className="w-12 h-12 md:w-16 md:h-16 border-2 md:border-4 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 font-bold text-lg md:text-2xl"
                >
                    <motion.span
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        ?
                    </motion.span>
                </motion.div>
            </div>

            {/* Tip + Replay */}
            <div className="flex items-center gap-2 md:gap-3 flex-wrap justify-center px-2">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                    className="text-xs md:text-sm bg-gray-50 p-2 border border-black rounded shadow-sm"
                >
                    <strong>Tip:</strong> A node has two distinct parts. The <span className="text-yellow-600 font-bold">Data</span> holds the value, and the <span className="text-blue-600 font-bold">Next Pointer</span> holds the address of the neighbor.
                </motion.p>
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    onClick={replay}
                    className="flex items-center gap-1 px-2 md:px-3 py-1 md:py-1.5 bg-gray-100 border-2 border-black rounded-md text-[10px] md:text-xs font-bold hover:bg-gray-200 active:scale-95 transition-all shadow-sm"
                >
                    <RotateCcw size={12} className="md:w-3.5 md:h-3.5" /> Replay
                </motion.button>
            </div>
        </div>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 2. ScatteredMemory — "Islands Appear" Animation
// ═══════════════════════════════════════════════════════════════════════════════
export const ScatteredMemory: React.FC = () => {
    const [key, setKey] = useState(0);

    const nodes = [
        { id: 1, val: 10, x: 20, y: 30, nextId: 2 },
        { id: 2, val: 20, x: 200, y: 90, nextId: 3 },
        { id: 3, val: 30, x: 80, y: 160, nextId: null },
    ];

    return (
        <div className="relative" key={key}>
            <div className="relative w-full h-48 md:h-72 border-2 border-black bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-lg overflow-hidden p-2 md:p-4 shadow-inner">
                {/* RAM Label */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute top-1 md:top-2 left-1 md:left-2 bg-yellow-100 px-1.5 md:px-2 py-0.5 md:py-1 border border-black text-[10px] md:text-xs font-bold z-10 shadow-sm rounded"
                >
                    RAM (Heap Memory)
                </motion.div>

                {/* Random noise blocks (other memory) */}
                {[
                    { top: 15, right: 30, w: 50, h: 25 },
                    { top: 80, right: 60, w: 40, h: 20 },
                    { top: 180, left: 250, w: 55, h: 22 },
                    { top: 50, left: 150, w: 35, h: 18 },
                ].map((block, i) => (
                    <motion.div
                        key={`noise-${i}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.15 }}
                        transition={{ delay: 0.1 * i, duration: 0.6 }}
                        className="absolute border border-gray-300 bg-gray-200 rounded-sm"
                        style={{
                            top: block.top,
                            ...(block.right !== undefined ? { right: block.right } : {}),
                            ...(block.left !== undefined ? { left: block.left } : {}),
                            width: block.w,
                            height: block.h,
                        }}
                    />
                ))}

                {/* Arrow SVG layer */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-5">
                    <defs>
                        <marker id="arrowhead-animated" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                            <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
                        </marker>
                    </defs>
                    {nodes.map((node) => {
                        const nextNode = nodes.find(n => n.id === node.nextId);
                        if (!nextNode) return null;
                        return (
                            <AnimatedArrow
                                key={`arrow-${node.id}`}
                                x1={node.x + 75}
                                y1={node.y + 24}
                                x2={nextNode.x + 10}
                                y2={nextNode.y + 24}
                                delay={0.5 + node.id * 0.6}
                                curved
                                controlX={(node.x + 75 + nextNode.x + 10) / 2}
                                controlY={Math.min(node.y, nextNode.y) - 10}
                                dashed
                            />
                        );
                    })}
                </svg>

                {/* Animated Nodes */}
                {nodes.map((node, index) => (
                    <motion.div
                        key={node.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            y: [0, -4, 0, 4, 0],
                        }}
                        transition={{
                            scale: { ...springBouncy, delay: index * 0.5 },
                            opacity: { duration: 0.3, delay: index * 0.5 },
                            y: { duration: 3 + index * 0.5, repeat: Infinity, ease: "easeInOut", delay: 1 + index * 0.3 },
                        }}
                        className="absolute z-10 cursor-pointer group"
                        style={{
                            left: `clamp(10px, ${(node.x / 300) * 100}%, calc(100% - 120px))`,
                            top: `clamp(10px, ${(node.y / 200) * 100}%, calc(100% - 60px))`,
                        }}
                    >
                        {/* The node */}
                        <div className="flex w-20 h-8 md:w-28 md:h-12 border-2 border-black bg-white shadow-sketch rounded-sm overflow-hidden group-hover:shadow-lg group-hover:scale-110 transition-all duration-200">
                            <div className="w-2/3 border-r-2 border-black flex items-center justify-center font-bold bg-yellow-50 text-sm md:text-lg">{node.val}</div>
                            <div className="w-1/3 flex items-center justify-center bg-blue-100">
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + index * 0.5, duration: 0.4 }}
                                    className="text-[6px] md:text-[8px] font-mono font-bold text-blue-700 leading-tight text-center"
                                >
                                    {node.nextId ? `0x${(1000 + node.nextId * 920).toString(16).toUpperCase()}` : <span className="text-red-500">NULL</span>}
                                </motion.span>
                            </div>
                        </div>

                        {/* Address tag */}
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.5, duration: 0.4 }}
                            className="absolute -top-4 md:-top-5 left-0 text-[8px] md:text-[10px] bg-gray-800 text-white px-1 md:px-1.5 py-0.5 rounded font-mono shadow-sm"
                        >
                            0x{(1000 + node.id * 920).toString(16).toUpperCase()}
                        </motion.div>

                        {/* Pointer value */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 + index * 0.5, duration: 0.4 }}
                            className="absolute -bottom-4 md:-bottom-5 right-0 text-[8px] md:text-[10px] text-blue-600 font-mono font-bold"
                        >
                            {node.nextId ? `→ 0x${(1000 + node.nextId * 920).toString(16).toUpperCase()}` : <span className="text-red-500">NULL</span>}
                        </motion.div>
                    </motion.div>
                ))}
            </div>

            {/* Replay button */}
            <div className="flex justify-end mt-2">
                <button
                    onClick={() => setKey(k => k + 1)}
                    className="flex items-center gap-1 px-2 py-1 bg-gray-100 border border-gray-300 rounded text-[10px] md:text-xs font-bold hover:bg-gray-200 active:scale-95 transition-all"
                >
                    <RotateCcw size={10} className="md:w-3 md:h-3" /> Replay
                </button>
            </div>
        </div>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 3. Types of Linked Lists — Animated Switcher
// ═══════════════════════════════════════════════════════════════════════════════
export const LLTypes: React.FC<{ type: 'SINGLY' | 'DOUBLY' | 'CIRCULAR' }> = ({ type }) => {
    const [key, setKey] = useState(0);
    const values = [10, 20, 30];

    useEffect(() => {
        setKey(k => k + 1);
    }, [type]);

    return (
        <div className="relative" key={`${type}-${key}`}>
            <div className="flex items-center justify-center gap-0 overflow-x-auto py-6 md:py-10 px-2 md:px-4 min-h-[80px] md:min-h-[100px]">
                <AnimatePresence mode="wait">
                    {values.map((val, i) => (
                        <React.Fragment key={`${type}-node-${i}`}>
                            {/* Doubly backward arrow */}
                            {type === 'DOUBLY' && i > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, scaleX: 0 }}
                                    animate={{ opacity: 1, scaleX: 1 }}
                                    transition={{ delay: 0.5 + i * 0.3, duration: 0.4 }}
                                    className="flex flex-col items-center -mr-0.5 md:-mr-1 z-0 relative top-3 md:top-4"
                                    style={{ originX: 1 }}
                                >
                                    <div className="w-6 md:w-8 h-[2px] bg-green-600" />
                                    <div className="absolute left-0 -top-[3px] border-t-[3px] md:border-t-[4px] border-t-transparent border-r-[4px] md:border-r-[6px] border-r-green-600 border-b-[3px] md:border-b-[4px] border-b-transparent" />
                                </motion.div>
                            )}

                            {/* Node */}
                            <motion.div
                                initial={{ opacity: 0, y: -30, scale: 0.5 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ ...springBouncy, delay: i * 0.25 }}
                                className="flex flex-col items-center group z-10 shrink-0"
                            >
                                <div className="flex border-2 border-black bg-white shadow-sketch rounded-sm overflow-hidden hover:shadow-lg transition-shadow">
                                    {type === 'DOUBLY' && (
                                        <motion.div
                                            initial={{ width: 0, opacity: 0 }}
                                            animate={{ width: 20, opacity: 1 }}
                                            transition={{ delay: 0.3 + i * 0.25, duration: 0.3 }}
                                            className="border-r-2 border-black bg-green-100 flex items-center justify-center text-[6px] md:text-[7px] font-bold overflow-hidden md:w-6"
                                        >
                                            PREV
                                        </motion.div>
                                    )}
                                    <motion.div
                                        className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center font-bold text-sm md:text-lg"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.15 + i * 0.25 }}
                                    >
                                        {val}
                                    </motion.div>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 + i * 0.25 }}
                                        className="w-8 md:w-10 border-l-2 border-black bg-blue-100 flex flex-col items-center justify-center text-[6px] md:text-[7px] font-bold"
                                    >
                                        <span className="text-[5px] md:text-[6px] text-gray-500 uppercase">Next</span>
                                        <span className="text-[6px] md:text-[7px] text-blue-700 font-mono">
                                            {i < values.length - 1 ? `0x${(100 + (i + 1) * 10).toString(16).toUpperCase()}` : (type === 'CIRCULAR' ? '0x6E' : <span className="text-red-500">NULL</span>)}
                                        </span>
                                    </motion.div>
                                </div>
                                <motion.span
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + i * 0.25, duration: 0.3 }}
                                    className="text-[8px] md:text-[9px] text-gray-400 font-mono mt-0.5 md:mt-1"
                                >
                                    0x{(100 + i * 10).toString(16).toUpperCase()}
                                </motion.span>
                            </motion.div>

                            {/* Forward arrow */}
                            {i < values.length - 1 && (
                                <motion.div
                                    initial={{ opacity: 0, scaleX: 0 }}
                                    animate={{ opacity: 1, scaleX: 1 }}
                                    transition={{ delay: 0.4 + i * 0.3, duration: 0.4 }}
                                    className="flex flex-col items-center z-0 relative -top-2 md:-top-3"
                                    style={{ originX: 0 }}
                                >
                                    <ArrowRight size={20} strokeWidth={2} className="text-gray-700" />
                                </motion.div>
                            )}
                        </React.Fragment>
                    ))}

                    {/* End: NULL or loop-back */}
                    {type === 'CIRCULAR' ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ ...springBouncy, delay: 1.0 }}
                            className="relative ml-1 md:ml-2"
                        >
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-[8px] md:text-[9px] font-bold border-2 border-dashed border-green-600 rounded-full bg-green-50"
                            >
                                HEAD
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.4 }}
                                transition={{ delay: 1.2, duration: 0.6 }}
                                className="absolute top-1/2 left-1/2 w-40 md:w-52 h-16 md:h-20 border-b-2 border-l-2 border-r-2 border-black rounded-b-full border-dashed -translate-x-[85%] pointer-events-none hidden md:block"
                            />
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.4 }}
                                className="absolute -bottom-5 md:-bottom-6 left-1/2 -translate-x-1/2 text-[8px] md:text-[9px] text-green-700 font-bold whitespace-nowrap"
                            >
                                ↩ loops back
                            </motion.span>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.9, duration: 0.4 }}
                            className="flex flex-col items-center mx-1 md:mx-2"
                        >
                            <ArrowRight size={18} className="text-gray-400" />
                            <motion.span
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-red-600 font-bold text-[10px] md:text-xs border border-red-200 bg-red-50 px-1 md:px-1.5 py-0.5 rounded"
                            >
                                NULL
                            </motion.span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 4. Linked List Playground — Rich Interactive Operations
// ═══════════════════════════════════════════════════════════════════════════════
export const LinkedListPlayground: React.FC = () => {
    const [list, setList] = useState<number[]>([10, 20, 30]);
    const [inputValue, setInputValue] = useState(99);
    const [isAnimating, setIsAnimating] = useState(false);
    const [message, setMessage] = useState("Ready — try an operation!");
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
    const [currPointer, setCurrPointer] = useState<number | null>(null);
    const [scanIndex, setScanIndex] = useState<number | null>(null);
    const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

    const [algoSteps, setAlgoSteps] = useState<string[]>([]);
    const [activeStep, setActiveStep] = useState<number | null>(null);
    const [algoTitle, setAlgoTitle] = useState("");

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const insertHead = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setAlgoTitle("Insert at Head");
        setAlgoSteps([
            "Create new node(val)",
            "newNode.next = head",
            "head = newNode"
        ]);

        // Step 0: Create
        setActiveStep(0);
        setMessage("🔨 Creating new node...");
        await sleep(1000);

        // Step 1: Link
        setActiveStep(1);
        setMessage("🔗 Linking newNode.next → head");
        setList([inputValue, ...list]);
        setHighlightIndex(0);
        await sleep(1000);

        // Step 2: Update head
        setActiveStep(2);
        setMessage("📌 Updating head pointer");
        await sleep(800);

        // Complete
        setActiveStep(null);
        setHighlightIndex(null);
        setMessage("✅ Inserted at head!");
        await sleep(600);
        setIsAnimating(false);
        setMessage("Ready — try an operation!");
    };

    const insertTail = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setAlgoTitle("Insert at Tail");

        if (list.length === 0) {
            setAlgoSteps(["if (head == null) head = newNode"]);
            setActiveStep(0);
            setMessage("📌 List empty → head = newNode");
            setList([inputValue]);
            setHighlightIndex(0);
            await sleep(1200);
        } else {
            setAlgoSteps([
                "Create new node(val)",
                "curr = head",
                "while (curr.next != null) curr = curr.next",
                "curr.next = newNode"
            ]);

            // Step 0: Create
            setActiveStep(0);
            setMessage("🔨 Creating new node...");
            await sleep(800);

            // Step 1: Start at head
            setActiveStep(1);
            setMessage("👉 Starting at HEAD...");
            setCurrPointer(0);
            setScanIndex(0);
            await sleep(800);

            // Step 2: Traverse with scan glow
            setActiveStep(2);
            for (let i = 0; i < list.length; i++) {
                setCurrPointer(i);
                setScanIndex(i);
                setMessage(`🔍 Scanning node [${list[i]}]... ${i < list.length - 1 ? 'next exists → move' : 'next is NULL → found tail!'}`);
                await sleep(700);
            }
            await sleep(400);

            // Step 3: Link new node
            setActiveStep(3);
            setScanIndex(null);
            setMessage("🔗 Linking tail.next → newNode");
            setList([...list, inputValue]);
            setHighlightIndex(list.length);
            setCurrPointer(null);
            await sleep(1200);
        }

        setHighlightIndex(null);
        setScanIndex(null);
        setCurrPointer(null);
        setActiveStep(null);
        setMessage("✅ Inserted at tail!");
        await sleep(600);
        setIsAnimating(false);
        setMessage("Ready — try an operation!");
    };

    const deleteHead = async () => {
        if (isAnimating || list.length === 0) return;
        setIsAnimating(true);
        setAlgoTitle("Delete Head");
        setAlgoSteps([
            "temp = head",
            "head = head.next",
            "free(temp)"
        ]);

        // Step 0: Mark
        setActiveStep(0);
        setDeleteIndex(0);
        setMessage("🎯 Marking head for deletion...");
        await sleep(1000);

        // Step 1: Move head
        setActiveStep(1);
        setMessage("📌 Moving head → next node");
        await sleep(800);

        // Step 2: Free
        setActiveStep(2);
        setMessage("🗑️ Freeing old head memory...");
        setList(list.slice(1));
        setDeleteIndex(null);
        await sleep(800);

        setActiveStep(null);
        setMessage("✅ Head deleted!");
        await sleep(600);
        setIsAnimating(false);
        setMessage("Ready — try an operation!");
    };

    return (
        <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 w-full bg-white p-2 md:p-4 border-2 border-black rounded-lg shadow-sketch">
            {/* Left: Visualization */}
            <div className="flex-1 flex flex-col items-center w-full min-w-0">
                {/* Control Panel */}
                <div className="flex gap-2 md:gap-3 items-center flex-wrap justify-center bg-gray-50 p-2 md:p-3 rounded-lg border border-gray-200 mb-3 md:mb-4 w-full">
                    <div className="flex items-center gap-1.5 md:gap-2">
                        <span className="text-xs md:text-sm font-bold">Value:</span>
                        <input
                            type="number"
                            value={inputValue}
                            onChange={e => setInputValue(Number(e.target.value))}
                            className="w-14 md:w-16 p-1.5 md:p-2 border-2 border-black rounded font-bold shadow-sm focus:shadow-sketch outline-none transition-shadow text-xs md:text-sm"
                        />
                    </div>
                    <SketchButton onClick={insertHead} disabled={isAnimating}>
                        <Plus size={14} className="inline mr-1 md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Head</span>
                    </SketchButton>
                    <SketchButton onClick={insertTail} disabled={isAnimating} variant="neutral">
                        <Plus size={14} className="inline mr-1 md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Tail</span>
                    </SketchButton>
                    <SketchButton onClick={deleteHead} disabled={isAnimating} variant="danger">
                        <Trash2 size={14} className="inline mr-1 md:w-4 md:h-4" /> <span className="text-xs md:text-sm">Head</span>
                    </SketchButton>
                </div>

                {/* Status Message */}
                <motion.div
                    key={message}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="h-8 md:h-10 font-bold text-blue-700 text-xs md:text-base mb-2 text-center px-2 md:px-4"
                >
                    {message}
                </motion.div>

                {/* Visualization Area */}
                <div className="flex items-center gap-0 overflow-x-auto w-full p-2 md:p-4 min-h-[150px] md:min-h-[200px] pt-10 md:pt-14 scrollbar-thin border-2 border-dashed border-gray-200 rounded-lg relative bg-gradient-to-b from-gray-50 to-white">
                    {/* Head Label */}
                    <div className="flex flex-col items-center mr-2 md:mr-3 relative z-10 shrink-0">
                        <motion.div
                            layout
                            className="text-[10px] md:text-xs font-bold bg-black text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded-md mb-0.5 md:mb-1 shadow-md"
                        >
                            HEAD
                        </motion.div>
                        <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <ArrowRight size={16} className="text-black md:w-5 md:h-5" />
                        </motion.div>
                    </div>

                    <AnimatePresence mode='popLayout'>
                        {list.map((val, i) => {
                            const isHighlighted = highlightIndex === i;
                            const isScanned = scanIndex !== null && i <= scanIndex;
                            const isBeingDeleted = deleteIndex === i;
                            const isCurrent = currPointer === i;

                            return (
                                <motion.div
                                    key={`node-${val}-${i}-${list.length}`}
                                    layout
                                    initial={{ opacity: 0, y: -40, scale: 0.6 }}
                                    animate={{
                                        opacity: isBeingDeleted ? 0.4 : 1,
                                        y: 0,
                                        scale: isHighlighted ? 1.08 : isBeingDeleted ? 0.9 : 1,
                                        rotate: isBeingDeleted ? 3 : 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        scale: 0,
                                        y: 40,
                                        rotate: -10,
                                        transition: { duration: 0.5 }
                                    }}
                                    transition={{ ...spring, delay: isHighlighted ? 0.1 : 0 }}
                                    className="flex items-center shrink-0 relative group"
                                >
                                    {/* Current Pointer */}
                                    {isCurrent && (
                                        <motion.div
                                            layoutId="curr-pointer"
                                            className="absolute -top-10 md:-top-14 left-1/2 -translate-x-1/2 flex flex-col items-center z-20"
                                            transition={{ ...springGentle }}
                                        >
                                            <span className="text-[10px] md:text-xs bg-purple-500 text-white px-1.5 md:px-2 py-0.5 rounded-md shadow-md font-bold">
                                                curr
                                            </span>
                                            <motion.div
                                                animate={{ y: [0, 3, 0] }}
                                                transition={{ duration: 0.6, repeat: Infinity }}
                                            >
                                                <ArrowUp className="rotate-180 text-purple-500" size={16} />
                                            </motion.div>
                                        </motion.div>
                                    )}

                                    {/* The Node Block */}
                                    <div className="flex flex-col items-center relative z-10 mx-0.5 md:mx-1">
                                        <motion.div
                                            className={`flex border-2 rounded-md overflow-hidden transition-all duration-300 ${isBeingDeleted
                                                ? 'border-red-500 bg-red-50 shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                                                : isHighlighted
                                                    ? 'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                                                    : isScanned
                                                        ? 'border-purple-400 shadow-[0_0_12px_rgba(147,51,234,0.3)]'
                                                        : 'border-black shadow-sketch'
                                                }`}
                                            animate={isScanned && !isHighlighted ? {
                                                borderColor: ['#9333ea', '#a855f7', '#9333ea'],
                                            } : {}}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        >
                                            {/* Data */}
                                            <div className={`w-10 h-10 md:w-14 md:h-14 flex items-center justify-center font-bold text-sm md:text-lg border-r-2 border-black transition-colors duration-300 ${isBeingDeleted ? 'bg-red-100 text-red-600 line-through' :
                                                isHighlighted ? 'bg-blue-100 text-blue-800' :
                                                    isScanned ? 'bg-purple-50' :
                                                        'bg-yellow-50'
                                                }`}>
                                                {val}
                                            </div>
                                            {/* Pointer */}
                                            <div className={`w-9 md:w-12 h-10 md:h-14 flex flex-col items-center justify-center transition-colors duration-300 ${isBeingDeleted ? 'bg-red-50' :
                                                isHighlighted ? 'bg-blue-50' :
                                                    isScanned ? 'bg-purple-50' :
                                                        'bg-gray-100'
                                                }`}>
                                                <span className="text-[5px] md:text-[6px] text-gray-400 uppercase font-bold">Next</span>
                                                <motion.span
                                                    animate={isScanned ? { scale: [1, 1.2, 1] } : {}}
                                                    transition={{ duration: 0.5 }}
                                                    className={`text-[6px] md:text-[7px] font-mono font-bold ${isBeingDeleted ? 'text-red-400' : 'text-blue-700'}`}
                                                >
                                                    {i < list.length - 1 ? `0x${(1000 + (i + 1) * 4).toString(16)}` : <span className="text-red-500">NULL</span>}
                                                </motion.span>
                                            </div>
                                        </motion.div>
                                        <span className="text-[8px] md:text-[9px] text-gray-400 font-mono mt-0.5 md:mt-1">
                                            0x{(1000 + i * 4).toString(16)}
                                        </span>
                                    </div>

                                    {/* Arrow link */}
                                    {i < list.length - 1 ? (
                                        <motion.div
                                            initial={{ opacity: 0, scaleX: 0 }}
                                            animate={{ opacity: 1, scaleX: 1 }}
                                            transition={{ delay: 0.2 }}
                                            className="text-black mx-0.5 md:mx-1"
                                            style={{ originX: 0 }}
                                        >
                                            <ArrowRight size={18} strokeWidth={2} />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            layout
                                            className="flex flex-col items-center mx-1 md:mx-2 opacity-60"
                                        >
                                            <ArrowRight size={16} className="text-gray-400" />
                                            <motion.span
                                                animate={{ opacity: [0.5, 1, 0.5] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="text-red-500 font-bold text-[9px] md:text-[10px]"
                                            >
                                                NULL
                                            </motion.span>
                                        </motion.div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {list.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.6 }}
                            className="flex flex-col items-center mx-1 md:mx-2"
                        >
                            <span className="text-red-500 font-bold text-xs md:text-sm">NULL</span>
                            <span className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Empty list</span>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Right: Code Walker */}
            {algoSteps.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full md:w-64 shrink-0 mt-4 md:mt-0"
                >
                    <AlgorithmStepWalker
                        title={algoTitle}
                        steps={algoSteps}
                        activeStep={activeStep}
                    />
                </motion.div>
            )}
        </div>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 5. Array vs Linked List — Animated Comparison
// ═══════════════════════════════════════════════════════════════════════════════
export const LLvsArray: React.FC = () => {
    const [key, setKey] = useState(0);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full" key={key}>
            {/* Array */}
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="border-2 border-black p-3 md:p-4 bg-gray-50 rounded-lg shadow-sm group"
            >
                <h4 className="font-bold text-center mb-3 md:mb-4 text-red-600 bg-red-50 p-1.5 md:p-2 border border-red-200 rounded text-xs md:text-sm">
                    Array (Contiguous)
                </h4>
                <div className="flex justify-center my-4 md:my-6 overflow-x-auto pb-2">
                    {[1, 2, 3, 4].map((x, i) => (
                        <motion.div
                            key={x}
                            initial={{ opacity: 0, scaleY: 0 }}
                            animate={{ opacity: 1, scaleY: 1 }}
                            transition={{ delay: 0.3 + i * 0.15, ...springBouncy }}
                            className="w-10 h-10 md:w-12 md:h-12 border-2 border-black bg-white flex flex-col items-center justify-center -mr-[2px] font-bold relative z-0 hover:z-10 hover:scale-110 hover:bg-green-50 transition-all cursor-pointer shrink-0"
                            style={{ originY: 1 }}
                        >
                            <span className="text-sm md:text-base">{x}</span>
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 + i * 0.15 }}
                                className="text-[7px] md:text-[8px] absolute -bottom-3 md:-bottom-4 text-gray-500 font-mono"
                            >
                                {1000 + (x - 1) * 4}
                            </motion.span>
                        </motion.div>
                    ))}
                </div>

                {/* Contiguous highlight bar */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.0, duration: 0.6, ease: "easeOut" }}
                    className="h-1 bg-green-400 rounded-full mx-2 md:mx-4 mt-4 md:mt-6 mb-2"
                    style={{ originX: 0 }}
                />
                <p className="text-center text-[9px] md:text-[10px] text-green-600 font-bold px-2">▲ All neighbors — contiguous memory</p>

                <ul className="mt-3 md:mt-4 text-xs md:text-sm space-y-1.5 md:space-y-2 list-disc pl-3 md:pl-4 text-gray-700">
                    {[
                        { text: 'Fixed Size', color: 'red', note: '(Hard to grow)' },
                        { text: 'Fast Access O(1)', color: 'green', note: '(Math works)' },
                        { text: 'Slow Insert O(n)', color: 'red', note: '(Shifting)' },
                    ].map((item, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2 + i * 0.15, duration: 0.4 }}
                        >
                            <span className={`font-bold text-${item.color}-600`}>{item.text}</span> {item.note}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>

            {/* Linked List */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="border-2 border-black p-3 md:p-4 bg-white rounded-lg shadow-sketch group"
            >
                <h4 className="font-bold text-center mb-3 md:mb-4 text-green-600 bg-green-50 p-1.5 md:p-2 border border-green-200 rounded text-xs md:text-sm">
                    Linked List (Scattered)
                </h4>
                <div className="flex justify-center items-center gap-1.5 md:gap-2 my-4 md:my-6 overflow-x-auto pb-2">
                    {[1, 2, 3].map((x, i) => (
                        <React.Fragment key={x}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    y: [0, i === 1 ? -3 : 3, 0],
                                }}
                                transition={{
                                    opacity: { delay: 0.5 + i * 0.25, duration: 0.3 },
                                    scale: { ...springBouncy, delay: 0.5 + i * 0.25 },
                                    y: { duration: 2 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
                                }}
                                className="w-10 h-10 md:w-12 md:h-12 border-2 border-black bg-white flex items-center justify-center text-xs md:text-sm font-bold rounded-full relative hover:scale-110 hover:bg-blue-50 transition-all cursor-pointer shadow-sm shrink-0"
                            >
                                {x}
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.8 + i * 0.25 }}
                                    className="absolute -top-3 md:-top-4 text-[7px] md:text-[8px] text-gray-400 font-mono"
                                >
                                    0x{(2000 + i * 120).toString(16)}
                                </motion.span>
                            </motion.div>
                            {i < 2 && (
                                <motion.div
                                    initial={{ opacity: 0, scaleX: 0 }}
                                    animate={{ opacity: 1, scaleX: 1 }}
                                    transition={{ delay: 0.8 + i * 0.3, duration: 0.4 }}
                                    style={{ originX: 0 }}
                                    className="shrink-0"
                                >
                                    <ArrowRight size={12} className="text-gray-400 md:w-4 md:h-4" />
                                </motion.div>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Scattered indicator */}
                <div className="flex justify-center gap-2 md:gap-3 mt-4 md:mt-6 mb-2">
                    {[0, 1, 2].map(i => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            transition={{ delay: 1.0 + i * 0.1 }}
                            className="w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-400 rounded-full"
                        />
                    ))}
                </div>
                <p className="text-center text-[9px] md:text-[10px] text-blue-600 font-bold px-2">▲ Scattered — connected by pointers</p>

                <ul className="mt-3 md:mt-4 text-xs md:text-sm space-y-1.5 md:space-y-2 list-disc pl-3 md:pl-4 text-gray-700">
                    {[
                        { text: 'Dynamic Size', color: 'green', note: '(Grow freely)' },
                        { text: 'Slow Access O(n)', color: 'red', note: '(Must walk)' },
                        { text: 'Fast Insert O(1)', color: 'green', note: '(At head)' },
                    ].map((item, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2 + i * 0.15, duration: 0.4 }}
                        >
                            <span className={`font-bold text-${item.color}-600`}>{item.text}</span> {item.note}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </div>
    );
};
