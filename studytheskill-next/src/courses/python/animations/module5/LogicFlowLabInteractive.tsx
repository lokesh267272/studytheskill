"use client";

/**
 * LogicFlowLabInteractive
 * Interactive conditional logic visualizer — flow-diagram based execution
 * with step-through animation, variable controls, and Python code preview.
 *
 * Adapted from the standalone logic-flow-lab app.
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Play,
    RotateCcw,
    Code2,
    Info,
    ChevronRight,
    Terminal,
    Cpu,
    Settings2,
    Layers,
    CheckCircle2,
    XCircle
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type ConditionNode = {
    id: string;
    type: 'start' | 'condition' | 'action' | 'end';
    label: string;
    code?: string;
    test?: (vars: Record<string, any>) => boolean;
    nextTrue?: string;
    nextFalse?: string;
    next?: string;
    description: string;
};

type Variable = {
    name: string;
    type: 'number' | 'boolean' | 'string';
    value: any;
    min?: number;
    max?: number;
    options?: string[];
};

type Scenario = {
    id: string;
    title: string;
    description: string;
    variables: Variable[];
    nodes: ConditionNode[];
};

/* ------------------------------------------------------------------ */
/*  Scenarios                                                          */
/* ------------------------------------------------------------------ */

const SCENARIOS: Scenario[] = [
    {
        id: 'age-check',
        title: 'Age Check (If-Else)',
        description: 'A simple check to see if someone is an adult.',
        variables: [
            { name: 'age', type: 'number', value: 18, min: 0, max: 100 }
        ],
        nodes: [
            { id: 'start', type: 'start', label: 'Start', next: 'check-age', description: 'Program begins.' },
            {
                id: 'check-age',
                type: 'condition',
                label: 'age >= 18',
                code: 'if age >= 18:',
                test: (v) => v.age >= 18,
                nextTrue: 'adult',
                nextFalse: 'minor',
                description: 'Checking if the age variable is 18 or greater.'
            },
            { id: 'adult', type: 'action', label: 'print("Adult")', code: '    print("Adult")', next: 'end-adult', description: 'The condition was True, so we execute the if block.' },
            { id: 'minor', type: 'action', label: 'print("Minor")', code: 'else:\n    print("Minor")', next: 'end-minor', description: 'The condition was False, so we execute the else block.' },
            { id: 'end-adult', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-minor', type: 'end', label: 'End', description: 'Program execution finished.' }
        ]
    },
    {
        id: 'temp-check',
        title: 'Temperature (If-Elif-Else)',
        description: 'Categorizing weather based on temperature.',
        variables: [
            { name: 'temp', type: 'number', value: 25, min: -10, max: 50 }
        ],
        nodes: [
            { id: 'start', type: 'start', label: 'Start', next: 'check-hot', description: 'Program begins.' },
            {
                id: 'check-hot',
                type: 'condition',
                label: 'temp > 30',
                code: 'if temp > 30:',
                test: (v) => v.temp > 30,
                nextTrue: 'hot',
                nextFalse: 'check-warm',
                description: 'Is it hotter than 30 degrees?'
            },
            { id: 'hot', type: 'action', label: 'print("Hot")', code: '    print("Hot")', next: 'end-hot', description: 'It is hot!' },
            {
                id: 'check-warm',
                type: 'condition',
                label: 'temp > 15',
                code: 'elif temp > 15:',
                test: (v) => v.temp > 15,
                nextTrue: 'warm',
                nextFalse: 'cold',
                description: 'It wasn\'t hot, but is it at least warm (above 15)?'
            },
            { id: 'warm', type: 'action', label: 'print("Warm")', code: '    print("Warm")', next: 'end-warm', description: 'It is warm.' },
            { id: 'cold', type: 'action', label: 'print("Cold")', code: 'else:\n    print("Cold")', next: 'end-cold', description: 'It is neither hot nor warm, so it must be cold.' },
            { id: 'end-hot', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-warm', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-cold', type: 'end', label: 'End', description: 'Program execution finished.' }
        ]
    },
    {
        id: 'grade-check',
        title: 'Grade Calculator',
        description: 'Assigning a letter grade based on a score.',
        variables: [
            { name: 'score', type: 'number', value: 85, min: 0, max: 100 }
        ],
        nodes: [
            { id: 'start', type: 'start', label: 'Start', next: 'check-a', description: 'Program begins.' },
            {
                id: 'check-a',
                type: 'condition',
                label: 'score >= 90',
                code: 'if score >= 90:',
                test: (v) => v.score >= 90,
                nextTrue: 'grade-a',
                nextFalse: 'check-b',
                description: 'Checking for an A grade.'
            },
            { id: 'grade-a', type: 'action', label: 'grade = "A"', code: '    grade = "A"', next: 'end-a', description: 'Score is 90 or above.' },
            {
                id: 'check-b',
                type: 'condition',
                label: 'score >= 80',
                code: 'elif score >= 80:',
                test: (v) => v.score >= 80,
                nextTrue: 'grade-b',
                nextFalse: 'check-c',
                description: 'Checking for a B grade.'
            },
            { id: 'grade-b', type: 'action', label: 'grade = "B"', code: '    grade = "B"', next: 'end-b', description: 'Score is between 80 and 89.' },
            {
                id: 'check-c',
                type: 'condition',
                label: 'score >= 70',
                code: 'elif score >= 70:',
                test: (v) => v.score >= 70,
                nextTrue: 'grade-c',
                nextFalse: 'check-d',
                description: 'Checking for a C grade.'
            },
            { id: 'grade-c', type: 'action', label: 'grade = "C"', code: '    grade = "C"', next: 'end-c', description: 'Score is between 70 and 79.' },
            {
                id: 'check-d',
                type: 'condition',
                label: 'score >= 60',
                code: 'elif score >= 60:',
                test: (v) => v.score >= 60,
                nextTrue: 'grade-d',
                nextFalse: 'grade-f',
                description: 'Checking for a D grade.'
            },
            { id: 'grade-d', type: 'action', label: 'grade = "D"', code: '    grade = "D"', next: 'end-d', description: 'Score is between 60 and 69.' },
            { id: 'grade-f', type: 'action', label: 'grade = "F"', code: 'else:\n    grade = "F"', next: 'end-f', description: 'Score is below 60.' },
            { id: 'end-a', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-b', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-c', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-d', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-f', type: 'end', label: 'End', description: 'Program execution finished.' }
        ]
    },
    {
        id: 'discount-check',
        title: 'Discount (AND/OR)',
        description: 'Checking eligibility for a special discount using combined logic.',
        variables: [
            { name: 'age', type: 'number', value: 65, min: 0, max: 100 },
            { name: 'is_member', type: 'boolean', value: true },
            { name: 'total', type: 'number', value: 50, min: 0, max: 200 }
        ],
        nodes: [
            { id: 'start', type: 'start', label: 'Start', next: 'check-discount', description: 'Program begins.' },
            {
                id: 'check-discount',
                type: 'condition',
                label: '(age >= 60 and is_member) or total > 100',
                code: 'if (age >= 60 and is_member) or total > 100:',
                test: (v) => (v.age >= 60 && v.is_member) || v.total > 100,
                nextTrue: 'apply-discount',
                nextFalse: 'no-discount',
                description: 'Checking if the user is a senior member OR spent over $100.'
            },
            { id: 'apply-discount', type: 'action', label: 'print("Discount Applied")', code: '    print("Discount Applied")', next: 'end-yes', description: 'Eligibility criteria met!' },
            { id: 'no-discount', type: 'action', label: 'print("Full Price")', code: 'else:\n    print("Full Price")', next: 'end-no', description: 'No discount criteria were met.' },
            { id: 'end-yes', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-no', type: 'end', label: 'End', description: 'Program execution finished.' }
        ]
    },
    {
        id: 'nested-weather',
        title: 'Nested Weather',
        description: 'Using nested if-statements to determine precipitation type.',
        variables: [
            { name: 'is_raining', type: 'boolean', value: true },
            { name: 'temp', type: 'number', value: -5, min: -20, max: 40 }
        ],
        nodes: [
            { id: 'start', type: 'start', label: 'Start', next: 'check-rain', description: 'Program begins.' },
            {
                id: 'check-rain',
                type: 'condition',
                label: 'is_raining',
                code: 'if is_raining:',
                test: (v) => v.is_raining,
                nextTrue: 'check-temp',
                nextFalse: 'clear-sky',
                description: 'First, we check if it is raining at all.'
            },
            {
                id: 'check-temp',
                type: 'condition',
                label: 'temp < 0',
                code: '    if temp < 0:',
                test: (v) => v.temp < 0,
                nextTrue: 'snow',
                nextFalse: 'rain',
                description: 'It is raining. Now, is it cold enough for snow?'
            },
            { id: 'snow', type: 'action', label: 'print("Snowing")', code: '        print("Snowing")', next: 'end-snow', description: 'Rain + Freezing = Snow.' },
            { id: 'rain', type: 'action', label: 'print("Raining")', code: '    else:\n        print("Raining")', next: 'end-rain', description: 'Rain + Above Freezing = Just Rain.' },
            { id: 'clear-sky', type: 'action', label: 'print("Clear")', code: 'else:\n    print("Clear")', next: 'end-clear', description: 'No rain detected.' },
            { id: 'end-snow', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-rain', type: 'end', label: 'End', description: 'Program execution finished.' },
            { id: 'end-clear', type: 'end', label: 'End', description: 'Program execution finished.' }
        ]
    }
];

/* ------------------------------------------------------------------ */
/*  Helper: Node Icon                                                  */
/* ------------------------------------------------------------------ */

const NodeIcon = ({ type, isActive }: { type: string; isActive: boolean }) => {
    const color = isActive ? 'text-emerald-400' : 'text-zinc-700';
    switch (type) {
        case 'start': return <Layers size={14} className={color} />;
        case 'condition': return <CheckCircle2 size={14} className={color} />;
        case 'action': return <Terminal size={14} className={color} />;
        case 'end': return <XCircle size={14} className={color} />;
        default: return null;
    }
};

/* ------------------------------------------------------------------ */
/*  TreeBranch — recursive flow-diagram renderer                       */
/* ------------------------------------------------------------------ */

function TreeBranch({
    nodeId,
    scenario,
    activeNodeId,
    executionPath,
    visited = new Set()
}: {
    nodeId: string,
    scenario: Scenario,
    activeNodeId: string | null,
    executionPath: string[],
    visited?: Set<string>
}) {
    // Refs & state for dynamically measuring child center positions
    const connectorRef = useRef<HTMLDivElement>(null);
    const childRef0 = useRef<HTMLDivElement>(null);
    const childRef1 = useRef<HTMLDivElement>(null);
    const [lx, setLx] = useState(25);
    const [rx, setRx] = useState(75);

    const node = scenario.nodes.find(n => n.id === nodeId);

    // Compute children array (must be before hooks that depend on it)
    let children: { id: string; label?: string; isTrue?: boolean }[] = [];
    if (node) {
        if (node.type === 'condition') {
            if (node.nextTrue) children.push({ id: node.nextTrue, label: 'True', isTrue: true });
            if (node.nextFalse) children.push({ id: node.nextFalse, label: 'False', isTrue: false });
        } else if (node.next) {
            children.push({ id: node.next });
        }
    }

    // Measure actual child center positions for accurate SVG connectors
    useEffect(() => {
        const container = connectorRef.current;
        const left = childRef0.current;
        const right = childRef1.current;
        if (!container || !left || !right) return;

        const measure = () => {
            const cRect = container.getBoundingClientRect();
            if (cRect.width === 0) return;
            const lRect = left.getBoundingClientRect();
            const rRect = right.getBoundingClientRect();
            setLx(((lRect.left + lRect.width / 2 - cRect.left) / cRect.width) * 100);
            setRx(((rRect.left + rRect.width / 2 - cRect.left) / cRect.width) * 100);
        };

        // Measure after layout settles
        const raf = requestAnimationFrame(measure);
        const observer = new ResizeObserver(measure);
        observer.observe(container);
        return () => {
            cancelAnimationFrame(raf);
            observer.disconnect();
        };
    }, [nodeId]);

    if (!node) return null;

    const isActive = activeNodeId === node.id;
    const hasExecuted = executionPath.includes(node.id);
    const isCondition = node.type === 'condition';

    const lxStr = `${lx}%`;
    const rxStr = `${rx}%`;

    return (
        <div className="flex flex-col items-center">
            <motion.div
                layout
                initial={false}
                animate={{
                    scale: isActive ? 1.05 : 1,
                    borderColor: isActive ? '#10B981' : hasExecuted ? '#10B981' : '#27272a',
                    backgroundColor: isActive ? 'rgba(16, 185, 129, 0.1)' : '#18181b',
                    boxShadow: isActive ? '0 20px 40px -10px rgba(16, 185, 129, 0.2)' : '0 4px 6px -1px rgba(0, 0, 0, 0.2)'
                }}
                className={`
                    relative z-20 min-w-[140px] md:min-w-[180px] p-4 border-2 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-500
                    ${isCondition ? 'rounded-[2rem] border-dashed bg-zinc-900/50' : ''}
                    ${node.type === 'start' || node.type === 'end' ? 'rounded-full px-8 py-2 min-w-0 bg-zinc-900' : ''}
                    ${isActive ? 'ring-4 ring-emerald-500/10' : ''}
                `}
            >
                <div className="flex items-center gap-2 mb-1">
                    <NodeIcon type={node.type} isActive={hasExecuted} />
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        {node.type}
                    </span>
                </div>

                <span className={`text-xs md:text-sm font-bold font-mono tracking-tight ${hasExecuted ? 'text-zinc-100' : 'text-zinc-600'}`}>
                    {node.label}
                </span>

                {isActive && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute -right-3 -top-3 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-500/40 z-30"
                    >
                        <ChevronRight size={18} />
                    </motion.div>
                )}
            </motion.div>

            {children.length > 0 && (
                <div ref={connectorRef} className="flex flex-col items-center w-full relative">
                    {/* SVG Connectors — positions measured dynamically */}
                    <svg className="absolute top-0 left-0 w-full h-12 pointer-events-none overflow-visible">
                        {children.length === 1 ? (
                            <g>
                                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#27272a" strokeWidth="2" />
                                {hasExecuted && (
                                    <>
                                        <motion.line
                                            initial={{ y2: 0 }}
                                            animate={{ y2: '100%' }}
                                            x1="50%" y1="0" x2="50%" y2="100%"
                                            stroke="#10B981" strokeWidth="2"
                                        />
                                        <motion.line
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: [0, 0.4, 0] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            x1="50%" y1="0" x2="50%" y2="100%"
                                            stroke="#10B981" strokeWidth="6" strokeLinecap="round"
                                        />
                                    </>
                                )}
                            </g>
                        ) : (
                            <g>
                                {/* Vertical from parent center down to midpoint */}
                                <line x1="50%" y1="0" x2="50%" y2="50%" stroke="#27272a" strokeWidth="2" />
                                {hasExecuted && (
                                    <>
                                        <motion.line
                                            initial={{ y2: 0 }}
                                            animate={{ y2: '50%' }}
                                            x1="50%" y1="0" x2="50%" y2="50%"
                                            stroke="#10B981" strokeWidth="2"
                                        />
                                        <motion.line
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: [0, 0.3, 0] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            x1="50%" y1="0" x2="50%" y2="50%"
                                            stroke="#10B981" strokeWidth="6" strokeLinecap="round"
                                        />
                                    </>
                                )}

                                {/* Horizontal connector between children — measured positions */}
                                <line x1={lxStr} y1="50%" x2={rxStr} y2="50%" stroke="#27272a" strokeWidth="2" />
                                {hasExecuted && (
                                    <>
                                        <motion.line
                                            initial={{ x1: '50%', x2: '50%' }}
                                            animate={{ x1: lxStr, x2: rxStr }}
                                            x1={lxStr} y1="50%" x2={rxStr} y2="50%"
                                            stroke="#10B981" strokeWidth="2"
                                        />
                                        <motion.line
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: [0, 0.3, 0] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            x1={lxStr} y1="50%" x2={rxStr} y2="50%"
                                            stroke="#10B981" strokeWidth="6" strokeLinecap="round"
                                        />
                                    </>
                                )}

                                {/* Vertical drops to each child — measured positions */}
                                <line x1={lxStr} y1="50%" x2={lxStr} y2="100%" stroke="#27272a" strokeWidth="2" />
                                <line x1={rxStr} y1="50%" x2={rxStr} y2="100%" stroke="#27272a" strokeWidth="2" />

                                {children.map((child, idx) => {
                                    const wasThisChildTaken = hasExecuted && executionPath[executionPath.indexOf(node.id) + 1] === child.id;
                                    if (!wasThisChildTaken) return null;
                                    const x = idx === 0 ? lxStr : rxStr;
                                    return (
                                        <g key={`active-end-group-${idx}`}>
                                            <motion.line
                                                initial={{ y2: '50%' }}
                                                animate={{ y2: '100%' }}
                                                x1={x} y1="50%" x2={x} y2="100%"
                                                stroke="#10B981" strokeWidth="2"
                                            />
                                            <motion.line
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: [0, 0.3, 0] }}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                                x1={x} y1="50%" x2={x} y2="100%"
                                                stroke="#10B981" strokeWidth="6" strokeLinecap="round"
                                            />
                                        </g>
                                    );
                                })}
                            </g>
                        )}
                    </svg>

                    <div className="h-12" />

                    <div className="flex gap-8 md:gap-12 items-start">
                        {children.map((child, idx) => {
                            const wasThisChildTaken = hasExecuted && executionPath[executionPath.indexOf(node.id) + 1] === child.id;

                            return (
                                <div
                                    key={`${node.id}-${child.id}-${idx}`}
                                    ref={idx === 0 ? childRef0 : childRef1}
                                    className="flex flex-col items-center relative"
                                >
                                    {child.label && (
                                        <div className={`absolute -top-8 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border transition-all duration-500 ${wasThisChildTaken
                                            ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                                            : 'bg-[#0a0a0a] text-zinc-700 border-zinc-800'
                                            }`}>
                                            {child.label}
                                        </div>
                                    )}

                                    <TreeBranch
                                        nodeId={child.id}
                                        scenario={scenario}
                                        activeNodeId={activeNodeId}
                                        executionPath={executionPath}
                                        visited={new Set(visited).add(node.id)}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function LogicFlowLabInteractive() {
    const [selectedScenarioId, setSelectedScenarioId] = useState(SCENARIOS[0].id);
    const [variables, setVariables] = useState<Record<string, any>>({});
    const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
    const [executionPath, setExecutionPath] = useState<string[]>([]);
    const [isExecuting, setIsExecuting] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scenario = useMemo(() =>
        SCENARIOS.find(s => s.id === selectedScenarioId) || SCENARIOS[0]
        , [selectedScenarioId]);

    // Initialize variables when scenario changes
    useEffect(() => {
        const initialVars: Record<string, any> = {};
        scenario.variables.forEach(v => {
            initialVars[v.name] = v.value;
        });
        setVariables(initialVars);
        resetExecution();
    }, [scenario]);

    const resetExecution = () => {
        setActiveNodeId('start');
        setExecutionPath(['start']);
        setIsExecuting(false);
    };

    const handleVariableChange = (name: string, value: any) => {
        setVariables(prev => ({ ...prev, [name]: value }));
        resetExecution();
    };

    const step = () => {
        if (!activeNodeId) return;

        const currentNode = scenario.nodes.find(n => n.id === activeNodeId);
        if (!currentNode) return;

        let nextId: string | undefined;

        if (currentNode.type === 'condition') {
            const result = currentNode.test?.(variables);
            nextId = result ? currentNode.nextTrue : currentNode.nextFalse;
        } else {
            nextId = currentNode.next;
        }

        if (nextId) {
            setActiveNodeId(nextId);
            setExecutionPath(prev => [...prev, nextId!]);
        } else {
            setIsExecuting(false);
        }
    };

    // Auto-run execution
    useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (isExecuting) {
            timeout = setTimeout(() => {
                step();
            }, 800);
        }
        return () => clearTimeout(timeout);
    }, [isExecuting, activeNodeId]);

    // Center scroll position on load or scenario change
    useEffect(() => {
        const centerScroll = () => {
            if (scrollContainerRef.current) {
                const container = scrollContainerRef.current;
                const scrollWidth = container.scrollWidth;
                const clientWidth = container.clientWidth;
                container.scrollLeft = (scrollWidth - clientWidth) / 2;
            }
        };

        const timer = setTimeout(centerScroll, 100);

        const observer = new ResizeObserver(centerScroll);
        if (scrollContainerRef.current) {
            observer.observe(scrollContainerRef.current);
        }

        return () => {
            clearTimeout(timer);
            observer.disconnect();
        };
    }, [selectedScenarioId]);

    const runFull = () => {
        resetExecution();
        setIsExecuting(true);
    };

    const activeNode = scenario.nodes.find(n => n.id === activeNodeId);

    return (
        <div className="p-4 md:p-8 flex flex-col items-center max-w-7xl mx-auto bg-[#0a0a0a] text-zinc-100 rounded-2xl overflow-hidden">
            {/* Scoped styles */}
            <style>{`
                .lfl-slider::-webkit-slider-thumb {
                    width: 1rem;
                    height: 1rem;
                    background: #10b981;
                    border-radius: 9999px;
                    border: 2px solid #0a0a0a;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.3);
                    appearance: none;
                    -webkit-appearance: none;
                    cursor: pointer;
                    transition: transform 0.15s;
                }
                .lfl-slider::-webkit-slider-thumb:hover {
                    transform: scale(1.1);
                }
                .lfl-slider::-moz-range-thumb {
                    width: 1rem;
                    height: 1rem;
                    background: #10b981;
                    border-radius: 9999px;
                    border: 2px solid #0a0a0a;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.3);
                    cursor: pointer;
                    transition: transform 0.15s;
                }
                .lfl-slider::-moz-range-thumb:hover {
                    transform: scale(1.1);
                }
                .lfl-tab {
                    position: relative;
                    padding: 0.625rem 1.5rem;
                    border-radius: 0.75rem;
                    font-size: 0.875rem;
                    font-weight: 700;
                    transition: all 0.3s;
                    cursor: pointer;
                    background: transparent;
                    border: none;
                }
                .lfl-tab.active {
                    color: #000;
                    z-index: 10;
                }
                .lfl-tab.inactive {
                    color: #71717a;
                }
                .lfl-tab.inactive:hover {
                    color: #d4d4d8;
                }
                pre::-webkit-scrollbar {
                    height: 4px;
                }
                pre::-webkit-scrollbar-track {
                    background: transparent;
                }
                pre::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }
            `}</style>

            {/* Header & Topic Selection Tabs */}
            <div className="w-full flex flex-col items-center gap-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <Cpu size={20} className="text-emerald-400" />
                    <span className="text-sm font-black tracking-tighter text-emerald-400">LOGIC_FLOW_LAB</span>
                </div>

                <div className="inline-flex p-1.5 bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-x-auto max-w-full">
                    {SCENARIOS.map(s => (
                        <button
                            key={s.id}
                            onClick={() => setSelectedScenarioId(s.id)}
                            className={`lfl-tab ${selectedScenarioId === s.id ? 'active' : 'inactive'}`}
                        >
                            {selectedScenarioId === s.id && (
                                <motion.div
                                    layoutId="lfl-active-tab"
                                    className="absolute inset-0 bg-amber-500 rounded-xl -z-10"
                                    style={{ boxShadow: '0 10px 25px -5px rgba(245, 158, 11, 0.2)' }}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            {s.title}
                        </button>
                    ))}
                </div>
            </div>

            <main className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Column: Controls & Code */}
                <div className="lg:col-span-4 space-y-6">

                    {/* Variable Controls */}
                    <section className="bg-zinc-900/50 rounded-3xl p-6 border border-zinc-800">
                        <div className="flex items-center gap-2 mb-6">
                            <Settings2 size={18} className="text-emerald-400" />
                            <h2 className="font-bold text-sm uppercase tracking-widest text-zinc-500">Input Variables</h2>
                        </div>

                        <div className="space-y-6">
                            {scenario.variables.map(v => (
                                <div key={v.name} className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <label className="text-sm font-semibold font-mono text-zinc-300">{v.name}</label>
                                        <span className="text-sm font-bold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md">
                                            {v.type === 'boolean' ? (variables[v.name] ? 'True' : 'False') : variables[v.name]}
                                        </span>
                                    </div>

                                    {v.type === 'boolean' ? (
                                        <div className="flex p-1 bg-zinc-950 rounded-xl border border-zinc-800">
                                            {[true, false].map((val) => (
                                                <button
                                                    key={`${v.name}-${val}`}
                                                    onClick={() => handleVariableChange(v.name, val)}
                                                    className="flex-1 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all"
                                                    style={{
                                                        background: variables[v.name] === val ? '#10b981' : 'transparent',
                                                        color: variables[v.name] === val ? '#fff' : '#52525b',
                                                        boxShadow: variables[v.name] === val ? '0 10px 25px -5px rgba(16, 185, 129, 0.2)' : 'none'
                                                    }}
                                                >
                                                    {val ? 'TRUE' : 'FALSE'}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <>
                                            <input
                                                type="range"
                                                min={v.min}
                                                max={v.max}
                                                value={variables[v.name] || 0}
                                                onChange={(e) => handleVariableChange(v.name, parseInt(e.target.value))}
                                                className="lfl-slider w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                                                style={{ accentColor: '#10b981' }}
                                            />
                                            <div className="flex justify-between text-[10px] font-bold text-zinc-600 uppercase tracking-tighter">
                                                <span>Min: {v.min}</span>
                                                <span>Max: {v.max}</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Code View */}
                    <section className="bg-zinc-950 rounded-3xl p-6 border border-zinc-800 overflow-hidden relative">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Code2 size={18} className="text-emerald-400" />
                                <h2 className="font-bold text-sm uppercase tracking-widest text-zinc-500">Python Code</h2>
                            </div>
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                            </div>
                        </div>

                        <div className="font-mono text-sm space-y-1 relative z-10">
                            {scenario.nodes.filter(n => n.code).map((node, idx) => {
                                const isActive = activeNodeId === node.id;
                                const hasExecuted = executionPath.includes(node.id);

                                return (
                                    <motion.div
                                        key={node.id}
                                        animate={{
                                            backgroundColor: isActive ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                                            x: isActive ? 4 : 0
                                        }}
                                        className={`p-1 rounded transition-colors duration-300 flex items-center gap-3 ${hasExecuted ? 'text-zinc-100' : 'text-zinc-600'
                                            }`}
                                    >
                                        <span className="w-4 text-zinc-800 text-xs text-right select-none">{idx + 1}</span>
                                        <pre className="flex-1 overflow-x-auto">
                                            {node.code?.split(/(\s+)/).map((part, i) => {
                                                if (['if', 'else:', 'elif', 'else'].includes(part.trim())) return <span key={i} className="text-purple-400">{part}</span>;
                                                if (part.trim().startsWith('print')) {
                                                    const [p, ...rest] = part.split('(');
                                                    return <span key={i}><span className="text-blue-400">{p}</span>({rest.join('(')}</span>;
                                                }
                                                if (['age', 'temp', 'score', 'total'].includes(part.trim())) return <span key={i} className="text-emerald-400">{part}</span>;
                                                if (['is_member', 'is_raining'].includes(part.trim())) return <span key={i} className="text-blue-400">{part}</span>;
                                                if (part.includes('"')) return <span key={i} className="text-amber-400">{part}</span>;
                                                return <span key={i}>{part}</span>;
                                            })}
                                        </pre>
                                        {isActive && (
                                            <motion.div
                                                layoutId="lfl-active-indicator"
                                                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                                                style={{ boxShadow: '0 0 8px rgba(52,211,153,0.6)' }}
                                            />
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/5 blur-3xl rounded-full" />
                    </section>

                    {/* Explanation */}
                    <section className="bg-zinc-900/50 rounded-3xl p-6 border border-amber-500/20">
                        <div className="flex items-center gap-2 mb-4">
                            <Info size={18} className="text-amber-400" />
                            <h2 className="font-bold text-sm uppercase tracking-widest text-amber-500/60">Explanation</h2>
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeNodeId}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-sm leading-relaxed text-zinc-300"
                            >
                                {activeNode?.description || "Select variables to see how the logic flows."}
                            </motion.div>
                        </AnimatePresence>
                    </section>
                </div>

                {/* Right Column: Visual Flow */}
                <div className="lg:col-span-8 flex flex-col gap-6">

                    {/* Execution Controls */}
                    <div className="bg-zinc-900/50 rounded-2xl p-4 border border-zinc-800 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={runFull}
                                disabled={isExecuting}
                                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black px-6 py-2 rounded-xl font-bold text-sm transition-all"
                                style={{ boxShadow: '0 10px 25px -5px rgba(245, 158, 11, 0.2)' }}
                            >
                                <Play size={16} fill="currentColor" />
                                Run Logic
                            </button>
                            <button
                                onClick={resetExecution}
                                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-4 py-2 rounded-xl font-bold text-sm transition-all"
                            >
                                <RotateCcw size={16} />
                                Reset
                            </button>
                        </div>

                        <div className="flex items-center gap-3 px-4 py-2 bg-zinc-950 rounded-xl border border-zinc-800">
                            <Terminal size={14} className="text-emerald-400" />
                            <span className="text-xs font-mono font-bold text-emerald-400">
                                Status: {activeNodeId === 'end' ? 'COMPLETED' : isExecuting ? 'PROCESSING...' : 'IDLE'}
                            </span>
                        </div>
                    </div>

                    {/* Flow Diagram */}
                    <div
                        ref={scrollContainerRef}
                        className="flex-1 bg-[#0a0a0a] rounded-[2rem] border border-zinc-800 relative overflow-hidden overflow-x-auto overflow-y-auto min-h-[500px] md:min-h-[700px]"
                    >
                        {/* Grid Background */}
                        <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                            style={{ backgroundImage: 'radial-gradient(#27272a 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                        <div className="relative z-10 min-w-max min-h-full p-4 md:p-12 flex flex-col items-center mx-auto">
                            <TreeBranch
                                nodeId="start"
                                scenario={scenario}
                                activeNodeId={activeNodeId}
                                executionPath={executionPath}
                            />
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full border-2 border-zinc-800 flex items-center justify-center text-zinc-600">
                                <Layers size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Start/End</p>
                                <p className="text-xs font-semibold text-zinc-300">Entry & Exit points</p>
                            </div>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-2xl border-2 border-dashed border-zinc-800 flex items-center justify-center text-zinc-600">
                                <CheckCircle2 size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Condition</p>
                                <p className="text-xs font-semibold text-zinc-300">True or False test</p>
                            </div>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl border-2 border-zinc-800 flex items-center justify-center text-zinc-600">
                                <XCircle size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Action</p>
                                <p className="text-xs font-semibold text-zinc-300">Code execution block</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
