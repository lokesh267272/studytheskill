"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowDown, Search, GitBranch, Layers, AlertTriangle } from 'lucide-react';

// Animation constants for consistent, smooth animations
const springConfig = { type: "spring" as const, stiffness: 300, damping: 25 };
const springBouncy = { type: "spring" as const, stiffness: 400, damping: 18 };
const springGentle = { type: "spring" as const, stiffness: 200, damping: 20 };

// Enhanced Tree Node Component with better animations
const TreeNode: React.FC<{ 
    val: number | string; 
    x: number; 
    y: number; 
    active?: boolean; 
    visited?: boolean;
    isLeaf?: boolean;
    highlight?: string;
    isPath?: boolean;
    pulse?: boolean;
    delay?: number;
}> = ({ val, x, y, active, visited, highlight, isPath, pulse, delay = 0 }) => {
    const scale = useMotionValue(1);
    const opacity = useMotionValue(1);

    useEffect(() => {
        if (active) {
            animate(scale, 1.25, { ...springBouncy });
            animate(opacity, 1, { duration: 0.2 });
        } else if (visited) {
            animate(scale, 1, { ...springGentle });
        } else {
            animate(scale, 1, { ...springGentle });
        }
    }, [active, visited, scale]);

    const getBackgroundColor = () => {
        if (highlight) return highlight;
        if (active) return '#fef08a'; // Yellow for active
        if (visited) return '#bbf7d0'; // Green for visited
        if (isPath) return '#dbeafe'; // Light blue for path
        return '#ffffff';
    };

    // Calculate responsive margin based on node size
    const getMarginLeft = () => {
        // For mobile (w-8 = 32px), margin should be -16px
        // For sm (w-10 = 40px), margin should be -20px  
        // For md (w-12 = 48px), margin should be -24px
        return '-16px'; // Base mobile size, Tailwind will handle responsive
    };

    return (
        <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
                scale: active ? 1.25 : (visited ? 1.1 : 1),
                opacity: 1,
                backgroundColor: getBackgroundColor(),
                borderColor: active ? '#000' : '#000',
                boxShadow: active 
                    ? '0 0 0 4px rgba(254, 240, 138, 0.5), 0 4px 6px rgba(0,0,0,0.3)' 
                    : '0 2px 4px rgba(0,0,0,0.2)'
            }}
            transition={{ ...springConfig, delay }}
            className={`absolute w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-2 border-black rounded-full flex items-center justify-center font-bold shadow-sketch z-10 text-xs sm:text-sm md:text-base -ml-4 sm:-ml-5 md:-ml-6`}
            style={{ 
                left: `${x}%`, 
                top: `${y}%`
            }}
        >
            {pulse && active && (
                <motion.div
                    className="absolute inset-0 rounded-full border-2 border-yellow-400"
                    animate={{
                        scale: [1, 1.5, 1.5],
                        opacity: [0.8, 0, 0]
                    }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeOut"
                    }}
                />
            )}
            <span className="relative z-10">{val}</span>
        </motion.div>
    );
};

// Animated Edge Component with path highlighting
const Edge: React.FC<{ 
    x1: number, 
    y1: number, 
    x2: number, 
    y2: number;
    active?: boolean;
    animated?: boolean;
    delay?: number;
}> = ({ x1, y1, x2, y2, active, animated, delay = 0 }) => {
    const pathLength = useMotionValue(0);
    const opacity = useMotionValue(active ? 1 : 0.3);

    useEffect(() => {
        if (animated) {
            animate(pathLength, 1, {
                duration: 0.8,
                delay,
                ease: "easeOut"
            });
        } else {
            pathLength.set(1);
        }
    }, [animated, delay, pathLength]);

    useEffect(() => {
        animate(opacity, active ? 1 : 0.3, { duration: 0.3 });
    }, [active, opacity]);

    return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
            <motion.line 
                x1={`${x1}%`} 
                y1={`${y1 + 2}%`} 
                x2={`${x2}%`} 
                y2={`${y2}%`} 
                stroke={active ? "#3b82f6" : "#000"} 
                strokeWidth={active ? "3" : "2"}
                strokeDasharray={animated ? "none" : "none"}
                style={{ 
                    pathLength: animated ? pathLength : 1,
                    opacity,
                    filter: active ? 'drop-shadow(0 0 2px rgba(59, 130, 246, 0.5))' : 'none'
                }}
            />
            {active && (
                <motion.circle
                    cx={`${x2}%`}
                    cy={`${y2}%`}
                    r="4"
                    fill="#3b82f6"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.8, 0.4, 0.8]
                    }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            )}
        </svg>
    );
};

// 1. Hierarchy Concept with entrance animation
export const TreeHierarchy: React.FC = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const nodes = [
        { val: "Grandpa", x: 50, y: 10, delay: 0 },
        { val: "Dad", x: 30, y: 40, delay: 0.2 },
        { val: "Uncle", x: 70, y: 40, delay: 0.3 },
        { val: "Me", x: 20, y: 70, delay: 0.4 },
        { val: "Sis", x: 40, y: 70, delay: 0.5 },
    ];

    return (
        <div className="relative w-full min-h-[11rem] h-48 sm:h-56 md:h-64 border-2 border-black bg-gradient-to-br from-white to-gray-50 rounded-lg p-2 sm:p-4 overflow-hidden">
            <motion.div 
                className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 text-[10px] sm:text-sm font-bold bg-yellow-100 px-1.5 sm:px-2 py-0.5 sm:py-1 border border-black transform"
                initial={{ rotate: -5, opacity: 0 }}
                animate={{ rotate: 2, opacity: 1 }}
                transition={springBouncy}
            >
                Family Tree
            </motion.div>
            
            <AnimatePresence>
                {mounted && (
                    <>
                        <Edge x1={50} y1={10} x2={30} y2={40} animated={mounted} delay={0.1} />
                        <Edge x1={50} y1={10} x2={70} y2={40} animated={mounted} delay={0.15} />
                        <Edge x1={30} y1={40} x2={20} y2={75} animated={mounted} delay={0.25} />
                        <Edge x1={30} y1={40} x2={40} y2={75} animated={mounted} delay={0.3} />

                        {nodes.map((node) => (
                            <TreeNode
                                key={node.val}
                                val={node.val}
                                x={node.x}
                                y={node.y}
                                active={node.val === "Grandpa"}
                                delay={node.delay}
                            />
                        ))}
                    </>
                )}
            </AnimatePresence>
            
            <motion.div 
                className="absolute bottom-1.5 sm:bottom-2 left-1.5 sm:left-2 text-[10px] sm:text-sm text-gray-600 font-hand max-w-[85%]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                Hierarchical Data Structure (Non-Linear)
            </motion.div>
        </div>
    );
};

// 2. Terminology Interactive with smooth transitions
export const TreeTerminology: React.FC = () => {
    const [highlight, setHighlight] = useState<'ROOT' | 'LEAF' | 'PARENT' | 'CHILD' | null>(null);

    const nodeConfigs = {
        '1': { val: "1", x: 50, y: 15, type: 'ROOT' as const },
        '2': { val: "2", x: 30, y: 45, type: 'PARENT' as const },
        '3': { val: "3", x: 70, y: 45, type: 'LEAF' as const },
        '4': { val: "4", x: 20, y: 75, type: 'LEAF' as const },
        '5': { val: "5", x: 40, y: 75, type: 'LEAF' as const },
    };

    const getHighlightColor = (nodeType: string) => {
        if (!highlight) return undefined;
        if (highlight === 'ROOT' && nodeType === 'ROOT') return '#fca5a5';
        if (highlight === 'PARENT' && nodeType === 'PARENT') return '#93c5fd';
        if (highlight === 'LEAF' && nodeType === 'LEAF') return '#86efac';
        if (highlight === 'CHILD' && nodeType !== 'ROOT') return '#fdba74';
        return undefined;
    };

    return (
        <div className="flex flex-col items-center gap-2 sm:gap-4 w-full px-0">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                <SketchButton 
                    onClick={() => setHighlight('ROOT')} 
                    variant={highlight === 'ROOT' ? 'primary' : 'neutral'}
                    className="text-[10px] sm:text-sm py-1.5 px-2 sm:py-2 sm:px-6"
                >
                    Root
                </SketchButton>
                <SketchButton 
                    onClick={() => setHighlight('PARENT')} 
                    variant={highlight === 'PARENT' ? 'primary' : 'neutral'}
                    className="text-[10px] sm:text-sm py-1.5 px-2 sm:py-2 sm:px-6"
                >
                    Parent
                </SketchButton>
                <SketchButton 
                    onClick={() => setHighlight('LEAF')} 
                    variant={highlight === 'LEAF' ? 'primary' : 'neutral'}
                    className="text-[10px] sm:text-sm py-1.5 px-2 sm:py-2 sm:px-6"
                >
                    Leaf Nodes
                </SketchButton>
            </div>

            <div className="relative w-full min-h-[11rem] h-48 sm:h-56 md:h-64 border-2 border-black bg-gradient-to-br from-gray-50 to-white rounded-lg shadow-inner overflow-hidden">
                <Edge x1={50} y1={15} x2={30} y2={45} active={highlight === 'PARENT' || highlight === 'CHILD'} />
                <Edge x1={50} y1={15} x2={70} y2={45} active={highlight === 'CHILD'} />
                <Edge x1={30} y1={45} x2={20} y2={75} active={highlight === 'PARENT' || highlight === 'CHILD'} />
                <Edge x1={30} y1={45} x2={40} y2={75} active={highlight === 'PARENT' || highlight === 'CHILD'} />

                {Object.entries(nodeConfigs).map(([key, config]) => (
                    <TreeNode 
                        key={key}
                        val={config.val} 
                        x={config.x} 
                        y={config.y} 
                        highlight={getHighlightColor(config.type)}
                        pulse={highlight === config.type}
                    />
                ))}
            </div>
            
            <motion.p 
                className="min-h-8 sm:min-h-10 text-[10px] sm:text-sm font-bold text-blue-600 text-center px-2 py-1"
                key={highlight}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={springGentle}
            >
                {highlight === 'ROOT' && "Topmost node. No parent."}
                {highlight === 'LEAF' && "Nodes with NO children."}
                {highlight === 'PARENT' && "Node (1) is Parent of (2). Node (2) is Parent of (4, 5)."}
                {highlight === 'CHILD' && "Nodes (2,3) are Children of (1). Nodes (4,5) are Children of (2)."}
                {highlight === null && "Select a term to visualize."}
            </motion.p>
        </div>
    );
};

// 3. Tree Types Comparison with animations
export const TreeTypes: React.FC = () => {
    const [hovered, setHovered] = useState<string | null>(null);

    const treeTypes = [
        {
            name: 'Full Binary Tree',
            bgColor: 'bg-blue-100',
            description: 'Every node has 0 or 2 children.',
            nodes: [
                { x: 50, y: 10, val: 'R' },
                { x: 25, y: 50, val: 'L' },
                { x: 75, y: 50, val: 'R' },
            ],
            edges: [
                { x1: 50, y1: 10, x2: 25, y2: 50 },
                { x1: 50, y1: 10, x2: 75, y2: 50 },
            ]
        },
        {
            name: 'Complete Binary Tree',
            bgColor: 'bg-green-100',
            description: 'Levels filled left to right.',
            nodes: [
                { x: 50, y: 10, val: 'R' },
                { x: 25, y: 50, val: 'L' },
                { x: 75, y: 50, val: 'R' },
                { x: 10, y: 90, val: 'L' },
            ],
            edges: [
                { x1: 50, y1: 10, x2: 25, y2: 50 },
                { x1: 50, y1: 10, x2: 75, y2: 50 },
                { x1: 25, y1: 50, x2: 10, y2: 90 },
            ]
        },
        {
            name: 'Perfect Binary Tree',
            bgColor: 'bg-purple-100',
            description: 'All internal nodes have 2 children & leaves at same level.',
            nodes: [
                { x: 50, y: 10, val: 'R' },
                { x: 25, y: 50, val: 'L' },
                { x: 75, y: 50, val: 'R' },
                { x: 10, y: 90, val: '1' },
                { x: 40, y: 90, val: '2' },
                { x: 60, y: 90, val: '3' },
                { x: 90, y: 90, val: '4' },
            ],
            edges: [
                { x1: 50, y1: 10, x2: 25, y2: 50 },
                { x1: 50, y1: 10, x2: 75, y2: 50 },
                { x1: 25, y1: 50, x2: 10, y2: 90 },
                { x1: 25, y1: 50, x2: 40, y2: 90 },
                { x1: 75, y1: 50, x2: 60, y2: 90 },
                { x1: 75, y1: 50, x2: 90, y2: 90 },
            ]
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 w-full">
            {treeTypes.map((tree, idx) => (
                <motion.div
                    key={tree.name}
                    className={`border-2 border-black p-2 sm:p-3 bg-white rounded flex flex-col items-center cursor-pointer min-w-0`}
                    onHoverStart={() => setHovered(tree.name)}
                    onHoverEnd={() => setHovered(null)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, ...springGentle }}
                >
                    <motion.span 
                        className={`font-bold text-[10px] sm:text-sm mb-1.5 sm:mb-2 ${tree.bgColor} px-1.5 sm:px-2 py-0.5 sm:py-1 border border-black rounded text-center`}
                        animate={{ scale: hovered === tree.name ? 1.05 : 1 }}
                    >
                        {tree.name}
                    </motion.span>
                    <div className="relative w-full h-20 sm:h-28 md:h-32 min-h-[5rem]">
                        <svg className="absolute inset-0 w-full h-full overflow-visible">
                            {tree.edges.map((edge, i) => (
                                <motion.line
                                    key={i}
                                    x1={`${edge.x1}%`}
                                    y1={`${edge.y1}%`}
                                    x2={`${edge.x2}%`}
                                    y2={`${edge.y2}%`}
                                    stroke="black"
                                    strokeWidth="2"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: idx * 0.1 + i * 0.1, duration: 0.5 }}
                                />
                            ))}
                        </svg>
                        {tree.nodes.map((node, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-white border-2 border-black rounded-full flex items-center justify-center text-[8px] sm:text-[10px] font-bold -translate-x-1/2 -translate-y-1/2"
                                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: idx * 0.1 + i * 0.1 + 0.3, ...springBouncy }}
                            >
                                {node.val}
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-[9px] sm:text-xs text-center mt-1.5 sm:mt-2 leading-tight">{tree.description}</p>
                </motion.div>
            ))}
        </div>
    );
};

// 4. Enhanced Traversal Visualizer with path animation
export const TraversalVisualizer: React.FC = () => {
    const [visited, setVisited] = useState<number[]>([]);
    const [activeNode, setActiveNode] = useState<number | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [mode, setMode] = useState<'IN' | 'PRE' | 'POST'>('IN');
    const [currentPath, setCurrentPath] = useState<number[]>([]);

    // Tree Structure
    //      1
    //     / \
    //    2   3
    //   / \
    //  4   5
    
    const nodes = {
        1: { val: 1, x: 50, y: 15, left: 2, right: 3 },
        2: { val: 2, x: 30, y: 45, left: 4, right: 5 },
        3: { val: 3, x: 70, y: 45, left: null, right: null },
        4: { val: 4, x: 20, y: 75, left: null, right: null },
        5: { val: 5, x: 40, y: 75, left: null, right: null },
    };

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const traverse = async (nodeId: number | null, type: 'IN' | 'PRE' | 'POST', path: number[] = []) => {
        if (!nodeId) return;
        
        const newPath = [...path, nodeId];
        setCurrentPath(newPath);
        setActiveNode(nodeId);
        await sleep(700);

        if (type === 'PRE') {
            setVisited(v => [...v, nodeId]);
            await sleep(500);
        }

        await traverse(nodes[nodeId as keyof typeof nodes].left, type, newPath);
        setActiveNode(nodeId);
        setCurrentPath(newPath);
        await sleep(300);

        if (type === 'IN') {
            setVisited(v => [...v, nodeId]);
            await sleep(500);
        }

        await traverse(nodes[nodeId as keyof typeof nodes].right, type, newPath);
        setActiveNode(nodeId);
        setCurrentPath(newPath);
        await sleep(300);

        if (type === 'POST') {
            setVisited(v => [...v, nodeId]);
            await sleep(500);
        }
    };

    const startTraversal = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setVisited([]);
        setCurrentPath([]);
        await traverse(1, mode);
        setActiveNode(null);
        setCurrentPath([]);
        setIsAnimating(false);
    };

    const resetVisualization = () => {
        setVisited([]);
        setActiveNode(null);
        setCurrentPath([]);
    };

    return (
        <div className="flex flex-col items-center gap-2 sm:gap-4 w-full px-0">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                <SketchButton 
                    onClick={() => { setMode('PRE'); resetVisualization(); }} 
                    variant={mode === 'PRE' ? 'primary' : 'neutral'} 
                    disabled={isAnimating}
                    className="text-[10px] sm:text-sm py-1.5 px-2 sm:py-2 sm:px-6"
                >
                    Pre-Order
                </SketchButton>
                <SketchButton 
                    onClick={() => { setMode('IN'); resetVisualization(); }} 
                    variant={mode === 'IN' ? 'primary' : 'neutral'} 
                    disabled={isAnimating}
                    className="text-[10px] sm:text-sm py-1.5 px-2 sm:py-2 sm:px-6"
                >
                    In-Order
                </SketchButton>
                <SketchButton 
                    onClick={() => { setMode('POST'); resetVisualization(); }} 
                    variant={mode === 'POST' ? 'primary' : 'neutral'} 
                    disabled={isAnimating}
                    className="text-[10px] sm:text-sm py-1.5 px-2 sm:py-2 sm:px-6"
                >
                    Post-Order
                </SketchButton>
            </div>
            
            <SketchButton 
                onClick={startTraversal} 
                disabled={isAnimating}
                className="text-[10px] sm:text-sm py-1.5 px-3 sm:py-2 sm:px-6"
            >
                {isAnimating ? 'Animating...' : 'Start Animation ▶'}
            </SketchButton>

            <div className="relative w-full min-h-[11rem] h-48 sm:h-56 md:h-64 border-2 border-black bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-sketch overflow-hidden">
                <Edge x1={50} y1={15} x2={30} y2={45} active={currentPath.includes(1) && currentPath.includes(2)} />
                <Edge x1={50} y1={15} x2={70} y2={45} active={currentPath.includes(1) && currentPath.includes(3)} />
                <Edge x1={30} y1={45} x2={20} y2={75} active={currentPath.includes(2) && currentPath.includes(4)} />
                <Edge x1={30} y1={45} x2={40} y2={75} active={currentPath.includes(2) && currentPath.includes(5)} />

                {Object.values(nodes).map(n => (
                    <TreeNode 
                        key={n.val} 
                        val={n.val} 
                        x={n.x} 
                        y={n.y} 
                        active={activeNode === n.val} 
                        visited={visited.includes(n.val)}
                        isPath={currentPath.includes(n.val)}
                        pulse={activeNode === n.val}
                    />
                ))}
            </div>

            <motion.div 
                className="flex flex-col items-center w-full bg-gray-50 p-1.5 sm:p-3 border border-black rounded min-h-[52px] sm:min-h-[80px]"
                layout
            >
                <span className="text-[10px] sm:text-sm font-bold text-gray-400 uppercase tracking-widest mb-1.5 sm:mb-2">
                    Traversal Sequence
                </span>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                    <AnimatePresence>
                        {visited.map((v, i) => (
                            <motion.div 
                                key={`${v}-${i}`}
                                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                exit={{ scale: 0, rotate: 180, opacity: 0 }}
                                transition={{ ...springBouncy, delay: i * 0.1 }}
                                className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-green-200 border-2 border-black flex items-center justify-center font-bold text-[10px] sm:text-sm shadow-md"
                            >
                                {v}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                {visited.length === 0 && (
                    <span className="text-gray-400 italic text-[10px] sm:text-sm mt-1.5 sm:mt-2">Waiting to start...</span>
                )}
            </motion.div>
            
            <motion.div 
                className="text-[10px] sm:text-sm bg-yellow-50 p-1.5 sm:p-3 border border-black rounded w-full text-center"
                key={mode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                {mode === 'PRE' && "Root → Left → Right"}
                {mode === 'IN' && "Left → Root → Right (Sorted in BST)"}
                {mode === 'POST' && "Left → Right → Root"}
            </motion.div>
        </div>
    );
};

// 5. Enhanced BST Search Playground with path animation
export const BSTSearchPlayground: React.FC = () => {
    const [target, setTarget] = useState(30);
    const [path, setPath] = useState<number[]>([]);
    const [found, setFound] = useState<boolean | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [msg, setMsg] = useState("");
    const [currentNode, setCurrentNode] = useState<number | null>(null);

    // BST Structure
    //      40
    //     /  \
    //   20    60
    //  /  \     \
    // 10  30    70
    const nodes = {
        40: { val: 40, x: 50, y: 15, left: 20, right: 60 },
        20: { val: 20, x: 30, y: 45, left: 10, right: 30 },
        60: { val: 60, x: 70, y: 45, left: null, right: 70 },
        10: { val: 10, x: 20, y: 75, left: null, right: null },
        30: { val: 30, x: 40, y: 75, left: null, right: null },
        70: { val: 70, x: 80, y: 75, left: null, right: null },
    };

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const search = async () => {
        if (isSearching) return;
        setIsSearching(true);
        setPath([]);
        setFound(null);
        setCurrentNode(null);
        setMsg("Starting Search...");

        let curr: number | null = 40;
        let p: number[] = [];

        while (curr !== null) {
            p.push(curr);
            setPath([...p]);
            setCurrentNode(curr);
            setMsg(`Comparing ${target} with ${curr}...`);
            await sleep(900);

            if (curr === target) {
                setMsg("✓ Found! Value matches.");
                setFound(true);
                await sleep(1000);
                setIsSearching(false);
                return;
            } else if (target < curr) {
                setMsg(`${target} < ${curr} → Go Left`);
                curr = nodes[curr as keyof typeof nodes].left;
            } else {
                setMsg(`${target} > ${curr} → Go Right`);
                curr = nodes[curr as keyof typeof nodes].right;
            }
            await sleep(900);
        }

        setMsg("✗ Not Found! Reached NULL.");
        setFound(false);
        setCurrentNode(null);
        await sleep(1000);
        setIsSearching(false);
    };

    const getActiveEdges = () => {
        const edges: Array<{x1: number, y1: number, x2: number, y2: number}> = [];
        for (let i = 0; i < path.length - 1; i++) {
            const from = nodes[path[i] as keyof typeof nodes];
            const to = nodes[path[i + 1] as keyof typeof nodes];
            if (from && to) {
                edges.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });
            }
        }
        return edges;
    };

    return (
        <div className="flex flex-col items-center gap-2 sm:gap-4 w-full px-0">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center justify-center w-full">
                <span className="font-bold text-[10px] sm:text-sm">Find:</span>
                <input 
                    type="number" 
                    value={target} 
                    onChange={e => setTarget(Number(e.target.value))}
                    className="w-14 sm:w-20 p-1.5 sm:p-2 border-2 border-black rounded font-bold text-xs sm:text-sm min-w-0"
                    disabled={isSearching}
                />
                <SketchButton onClick={search} disabled={isSearching} className="text-[10px] sm:text-sm py-1.5 px-3 sm:py-2 sm:px-6">
                    <Search size={14} className="sm:w-4 sm:h-4" />
                </SketchButton>
            </div>
            
            <motion.div 
                className="min-h-8 sm:min-h-10 text-[10px] sm:text-sm font-bold text-blue-600 text-center px-2 py-1"
                key={msg}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={springGentle}
            >
                {msg}
            </motion.div>

            <div className="relative w-full min-h-[11rem] h-48 sm:h-56 md:h-64 border-2 border-black bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-sketch overflow-hidden">
                {/* All edges */}
                <Edge x1={50} y1={15} x2={30} y2={45} active={getActiveEdges().some(e => e.x1 === 50 && e.x2 === 30)} />
                <Edge x1={50} y1={15} x2={70} y2={45} active={getActiveEdges().some(e => e.x1 === 50 && e.x2 === 70)} />
                <Edge x1={30} y1={45} x2={20} y2={75} active={getActiveEdges().some(e => e.x1 === 30 && e.x2 === 20)} />
                <Edge x1={30} y1={45} x2={40} y2={75} active={getActiveEdges().some(e => e.x1 === 30 && e.x2 === 40)} />
                <Edge x1={70} y1={45} x2={80} y2={75} active={getActiveEdges().some(e => e.x1 === 70 && e.x2 === 80)} />

                {Object.values(nodes).map(n => (
                    <TreeNode 
                        key={n.val} 
                        val={n.val} 
                        x={n.x} 
                        y={n.y} 
                        active={currentNode === n.val || path.includes(n.val)}
                        highlight={found && n.val === target ? '#86efac' : undefined}
                        isPath={path.includes(n.val)}
                        pulse={currentNode === n.val}
                    />
                ))}
            </div>

            {path.length > 0 && (
                <motion.div
                    className="flex flex-wrap gap-1.5 sm:gap-2 justify-center items-center text-[10px] sm:text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <span className="font-bold text-gray-600">Path:</span>
                    {path.map((node, i) => (
                        <motion.span
                            key={i}
                            className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded border-2 border-black font-bold ${
                                i === path.length - 1 ? 'bg-yellow-200' : 'bg-blue-100'
                            }`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.1, ...springBouncy }}
                        >
                            {node}
                        </motion.span>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

// 6. Enhanced Skewed vs Balanced Comparison
export const SkewedVsBalanced: React.FC = () => {
    const [hovered, setHovered] = useState<string | null>(null);

    const skewedNodes = [
        { x: 50, y: 10, val: 1 },
        { x: 60, y: 30, val: 2 },
        { x: 70, y: 50, val: 3 },
        { x: 80, y: 70, val: 4 },
    ];

    const balancedNodes = [
        { x: 50, y: 20, val: 2 },
        { x: 30, y: 50, val: 1 },
        { x: 70, y: 50, val: 3 },
        { x: 20, y: 80, val: 0 },
        { x: 40, y: 80, val: 0 },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 w-full min-w-0">
            <motion.div 
                className="border-2 border-black p-2 sm:p-3 bg-red-50 rounded flex flex-col items-center min-w-0"
                onHoverStart={() => setHovered('skewed')}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={springGentle}
            >
                <h4 className="font-bold mb-1.5 sm:mb-2 text-[10px] sm:text-sm">Skewed (Bad)</h4>
                <div className="relative w-full h-28 sm:h-40 min-h-[7rem]">
                    <svg className="absolute inset-0 w-full h-full overflow-visible">
                        {skewedNodes.slice(0, -1).map((node, i) => (
                            <motion.line
                                key={i}
                                x1={`${node.x}%`}
                                y1={`${node.y}%`}
                                x2={`${skewedNodes[i + 1].x}%`}
                                y2={`${skewedNodes[i + 1].y}%`}
                                stroke="black"
                                strokeWidth="2"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ delay: i * 0.2, duration: 0.5 }}
                            />
                        ))}
                    </svg>
                    {skewedNodes.map((node, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-5 h-5 sm:w-6 sm:h-6 bg-white border-2 border-black rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold -translate-x-1/2 -translate-y-1/2"
                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                            initial={{ scale: 0 }}
                            animate={{ scale: hovered === 'skewed' ? 1.1 : 1 }}
                            transition={{ delay: i * 0.1 + 0.3, ...springBouncy }}
                        >
                            {node.val}
                        </motion.div>
                    ))}
                </div>
                <p className="text-[10px] sm:text-xs text-center mt-1.5 sm:mt-2">Height = n<br/>Search = O(n)</p>
            </motion.div>
            
            <motion.div 
                className="border-2 border-black p-2 sm:p-3 bg-green-50 rounded flex flex-col items-center min-w-0"
                onHoverStart={() => setHovered('balanced')}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={springGentle}
            >
                <h4 className="font-bold mb-1.5 sm:mb-2 text-[10px] sm:text-sm">Balanced (Good)</h4>
                <div className="relative w-full h-28 sm:h-40 min-h-[7rem]">
                    <svg className="absolute inset-0 w-full h-full overflow-visible">
                        <motion.line x1="50%" y1="20%" x2="30%" y2="50%" stroke="black" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.1, duration: 0.5 }} />
                        <motion.line x1="50%" y1="20%" x2="70%" y2="50%" stroke="black" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.5 }} />
                        <motion.line x1="30%" y1="50%" x2="20%" y2="80%" stroke="black" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.5 }} />
                        <motion.line x1="30%" y1="50%" x2="40%" y2="80%" stroke="black" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 0.5 }} />
                    </svg>
                    {balancedNodes.map((node, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-5 h-5 sm:w-6 sm:h-6 bg-white border-2 border-black rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold -translate-x-1/2 -translate-y-1/2"
                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                            initial={{ scale: 0 }}
                            animate={{ scale: hovered === 'balanced' ? 1.1 : 1 }}
                            transition={{ delay: i * 0.1 + 0.5, ...springBouncy }}
                        >
                            {node.val}
                        </motion.div>
                    ))}
                </div>
                <p className="text-[10px] sm:text-xs text-center mt-1.5 sm:mt-2">Height = log n<br/>Search = O(log n)</p>
            </motion.div>
        </div>
    );
};
