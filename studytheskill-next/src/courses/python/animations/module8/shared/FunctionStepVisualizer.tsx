"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CallStackEntry {
    id: string;
    name: string;
    status: 'active' | 'creating' | 'returning' | 'idle';
}

export interface VariableDisplay {
    name: string;
    value: string;
    scope: 'global' | 'local';
    category: 'parameter' | 'variable' | 'return';
    highlight?: boolean;
}

export interface FlowIndicator {
    type: 'call' | 'return' | 'error';
    label: string;
}

export interface ExecutionStep {
    title: string;
    description: string;
    highlightLines: number[];
    activeLine?: number;
    callStack: CallStackEntry[];
    variables: VariableDisplay[];
    output: string[];
    isErrorOutput?: boolean[];
    flowIndicator?: FlowIndicator;
}

export interface VisualizerConfig {
    title: string;
    code: string[];
    steps: ExecutionStep[];
}

// ─── Syntax Highlighting ─────────────────────────────────────────────────────

const KEYWORDS = new Set([
    'def', 'return', 'class', 'if', 'elif', 'else', 'for', 'while', 'import',
    'from', 'as', 'with', 'try', 'except', 'finally', 'raise', 'pass', 'break',
    'continue', 'and', 'or', 'not', 'in', 'is', 'True', 'False', 'None',
    'global', 'nonlocal', 'lambda', 'yield',
]);

const BUILTINS = new Set([
    'print', 'input', 'len', 'range', 'type', 'int', 'float', 'str', 'bool',
    'list', 'dict', 'tuple', 'set', 'format', 'super', 'isinstance',
]);

const C = {
    keyword: '#c678dd',
    builtin: '#56b6c2',
    funcName: '#61afef',
    string: '#98c379',
    number: '#d19a66',
    comment: '#5c6370',
    special: '#e5c07b',
    variable: '#e06c75',
    text: '#abb2bf',
    operator: '#56b6c2',
};

function findNonWS(tokens: string[], from: number, dir: 1 | -1): string | null {
    for (let i = from + dir; i >= 0 && i < tokens.length; i += dir) {
        if (tokens[i].trim()) return tokens[i];
    }
    return null;
}

function highlightPythonLine(line: string): React.ReactNode {
    if (!line.trim()) return <span>{'\u00A0'}</span>;

    const tokenRegex =
        /(f?"(?:[^"\\]|\\.)*"|f?'(?:[^'\\]|\\.)*'|#.*$|\*{1,2}[a-zA-Z_]\w*|\b\d+\.?\d*\b|[a-zA-Z_]\w*|[^\s]|\s+)/gm;
    const tokens: string[] = [];
    let m: RegExpExecArray | null;
    while ((m = tokenRegex.exec(line)) !== null) tokens.push(m[0]);

    const segments: React.ReactNode[] = [];
    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        let color = C.text;

        if (t.startsWith('"') || t.startsWith("'") || t.startsWith('f"') || t.startsWith("f'")) {
            color = C.string;
        } else if (t.startsWith('#')) {
            color = C.comment;
        } else if (/^\*{1,2}[a-zA-Z_]/.test(t)) {
            color = C.special;
        } else if (/^\d/.test(t)) {
            color = C.number;
        } else if (KEYWORDS.has(t)) {
            color = C.keyword;
        } else if (BUILTINS.has(t)) {
            color = C.builtin;
        } else if (/^[a-zA-Z_]/.test(t)) {
            const prev = findNonWS(tokens, i, -1);
            const next = findNonWS(tokens, i, 1);
            if (prev === 'def') color = C.funcName;
            else if (next === '(') color = C.funcName;
            else color = C.variable;
        } else if (/^[=+\-/<>!%&|^~]$/.test(t)) {
            color = C.operator;
        }

        segments.push(
            <span key={i} style={{ color: t.trim() ? color : undefined }}>
                {t}
            </span>
        );
    }
    return <>{segments}</>;
}

// ─── Code Panel ──────────────────────────────────────────────────────────────

interface CodePanelProps {
    code: string[];
    highlightLines: number[];
    activeLine?: number;
}

const CodePanel: React.FC<CodePanelProps> = ({ code, highlightLines, activeLine }) => (
    <div className="rounded-xl overflow-hidden border border-slate-700/50 flex flex-col" style={{ background: '#1a1b26' }}>
        <div className="flex items-center gap-2 px-4 py-2 shrink-0" style={{ background: '#13141c' }}>
            <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <span className="text-[11px] text-slate-500 ml-1.5 font-semibold tracking-wide uppercase">Code</span>
        </div>

        <div className="py-2 overflow-x-auto flex-1">
            {code.map((line, i) => {
                const isHighlighted = highlightLines.includes(i);
                const isActive = activeLine === i;

                return (
                    <div
                        key={i}
                        className="relative flex items-center px-3 transition-colors duration-300"
                        style={{
                            background: isActive
                                ? 'rgba(97,175,239,0.13)'
                                : isHighlighted
                                    ? 'rgba(97,175,239,0.06)'
                                    : 'transparent',
                            minHeight: '26px',
                        }}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="active-indicator"
                                className="absolute left-0 top-0 bottom-0 w-[3px]"
                                style={{ background: '#61afef' }}
                                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                            />
                        )}

                        <span
                            className="w-7 text-right text-[11px] select-none shrink-0 mr-3 tabular-nums"
                            style={{ color: isActive ? '#61afef' : '#3d4554', fontFamily: "'Fira Code', monospace" }}
                        >
                            {i + 1}
                        </span>

                        <pre
                            className="text-[13px] leading-[26px] whitespace-pre"
                            style={{ fontFamily: "'Fira Code', 'Consolas', monospace" }}
                        >
                            {highlightPythonLine(line)}
                        </pre>
                    </div>
                );
            })}
        </div>
    </div>
);

// ─── Execution Flow Panel ────────────────────────────────────────────────────

interface ExecutionFlowPanelProps {
    callStack: CallStackEntry[];
    flowIndicator?: FlowIndicator;
}

const statusColors: Record<CallStackEntry['status'], { bg: string; border: string; text: string; badge: string; label: string }> = {
    active: {
        bg: 'rgba(97,175,239,0.08)',
        border: '#3b82f6',
        text: '#61afef',
        badge: 'rgba(97,175,239,0.15)',
        label: 'running',
    },
    creating: {
        bg: 'rgba(249,226,175,0.08)',
        border: '#e5c07b',
        text: '#e5c07b',
        badge: 'rgba(249,226,175,0.15)',
        label: 'creating',
    },
    returning: {
        bg: 'rgba(239,68,68,0.08)',
        border: '#ef4444',
        text: '#ef4444',
        badge: 'rgba(239,68,68,0.15)',
        label: 'exiting',
    },
    idle: {
        bg: 'rgba(30,41,59,0.4)',
        border: '#334155',
        text: '#64748b',
        badge: '',
        label: '',
    },
};

const flowIconColor: Record<FlowIndicator['type'], { arrow: string; color: string }> = {
    call: { arrow: '→', color: '#61afef' },
    return: { arrow: '←', color: '#98c379' },
    error: { arrow: '✕', color: '#ef4444' },
};

const ExecutionFlowPanel: React.FC<ExecutionFlowPanelProps> = ({ callStack, flowIndicator }) => (
    <div className="rounded-xl border border-slate-700/50 p-3" style={{ background: '#1a1b26' }}>
        <span className="text-[11px] font-semibold text-blue-400/90 uppercase tracking-wider">Call Stack</span>

        <div className="mt-2 flex flex-col-reverse gap-1.5">
            <AnimatePresence mode="popLayout">
                {callStack.map((entry) => {
                    const s = statusColors[entry.status];
                    return (
                        <motion.div
                            key={entry.id}
                            initial={{ opacity: 0, scale: 0.92, y: -16 }}
                            animate={{ opacity: entry.status === 'returning' ? 0.55 : 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.85, x: 40 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            className="rounded-lg border px-3 py-2 text-[13px] font-mono flex items-center justify-between"
                            style={{ background: s.bg, borderColor: s.border }}
                        >
                            <span style={{ color: s.text }}>
                                {entry.name === '<module>' ? '🌐 ' : '📦 '}
                                {entry.name}
                            </span>
                            {s.label && (
                                <span
                                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                                    style={{ background: s.badge, color: s.text }}
                                >
                                    {s.label}
                                </span>
                            )}
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>

        {flowIndicator && (
            <motion.div
                key={flowIndicator.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-2 flex items-center gap-1.5 text-[12px]"
            >
                <span style={{ color: flowIconColor[flowIndicator.type].color }}>
                    {flowIconColor[flowIndicator.type].arrow}
                </span>
                <span style={{ color: flowIconColor[flowIndicator.type].color, opacity: 0.85 }}>
                    {flowIndicator.label}
                </span>
            </motion.div>
        )}

        {callStack.length === 0 && (
            <div className="text-center py-3 text-[11px] text-slate-600 italic">No active frames</div>
        )}
    </div>
);

// ─── Variable Panel ──────────────────────────────────────────────────────────

interface VariablePanelProps {
    variables: VariableDisplay[];
}

const categoryStyle: Record<VariableDisplay['category'], { bg: string; color: string }> = {
    parameter: { bg: 'rgba(198,120,221,0.12)', color: '#c678dd' },
    variable: { bg: 'rgba(100,116,139,0.12)', color: '#64748b' },
    return: { bg: 'rgba(152,195,121,0.12)', color: '#98c379' },
};

const VariablePanel: React.FC<VariablePanelProps> = ({ variables }) => {
    const globalVars = variables.filter((v) => v.scope === 'global');
    const localVars = variables.filter((v) => v.scope === 'local');

    const renderVar = (v: VariableDisplay, idx: number) => {
        const isReturn = v.category === 'return';
        const cs = categoryStyle[v.category];

        return (
            <motion.div
                key={`${v.scope}-${v.name}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-[13px]"
                style={{
                    background: v.highlight
                        ? isReturn
                            ? 'rgba(152,195,121,0.1)'
                            : 'rgba(97,175,239,0.08)'
                        : 'rgba(30,41,59,0.35)',
                    border: `1px solid ${v.highlight ? (isReturn ? 'rgba(152,195,121,0.25)' : 'rgba(97,175,239,0.2)') : 'rgba(51,65,85,0.4)'}`,
                }}
            >
                <div className="flex items-center gap-1.5 font-mono min-w-0">
                    <span style={{ color: '#e06c75' }} className="shrink-0">{v.name}</span>
                    <span style={{ color: '#56b6c2' }} className="shrink-0">=</span>
                    <motion.span
                        key={v.value}
                        initial={{ scale: 1.15, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25 }}
                        className="font-semibold truncate"
                        style={{ color: isReturn ? '#98c379' : '#d19a66' }}
                    >
                        {v.value}
                    </motion.span>
                </div>
                <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-semibold shrink-0"
                    style={{ background: cs.bg, color: cs.color }}
                >
                    {v.category}
                </span>
            </motion.div>
        );
    };

    return (
        <div className="rounded-xl border border-slate-700/50 p-3 flex-1" style={{ background: '#1a1b26' }}>
            <span className="text-[11px] font-semibold text-purple-400/90 uppercase tracking-wider">Variables</span>

            <div className="mt-2 space-y-2">
                <AnimatePresence mode="popLayout">
                    {globalVars.length > 0 && (
                        <motion.div key="g-section" layout>
                            <div className="text-[10px] uppercase tracking-wider text-blue-400/50 mb-1 font-semibold">
                                Global
                            </div>
                            <div className="flex flex-col gap-1">{globalVars.map((v, i) => renderVar(v, i))}</div>
                        </motion.div>
                    )}

                    {localVars.length > 0 && (
                        <motion.div
                            key="l-section"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            layout
                        >
                            <div className="text-[10px] uppercase tracking-wider text-amber-400/50 mb-1 font-semibold">
                                Local
                            </div>
                            <div className="flex flex-col gap-1">{localVars.map((v, i) => renderVar(v, i))}</div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {variables.length === 0 && (
                    <div className="text-center py-3 text-[11px] text-slate-600 italic">No variables yet</div>
                )}
            </div>
        </div>
    );
};

// ─── Output Panel ────────────────────────────────────────────────────────────

interface OutputPanelProps {
    output: string[];
    isErrorOutput?: boolean[];
}

const OutputPanel: React.FC<OutputPanelProps> = ({ output, isErrorOutput }) => (
    <div className="rounded-xl border border-slate-700/50 overflow-hidden" style={{ background: '#111' }}>
        <div className="flex items-center gap-2 px-4 py-1.5" style={{ background: '#0a0a0a' }}>
            <span className="text-[11px] font-semibold text-green-400/80 uppercase tracking-wider">Output</span>
        </div>

        <div className="px-4 py-2.5 min-h-[40px]" style={{ fontFamily: "'Fira Code', monospace" }}>
            <AnimatePresence>
                {output.length === 0 ? (
                    <span className="text-[11px] text-slate-700 italic">Waiting for output…</span>
                ) : (
                    output.map((line, i) => {
                        const isErr = isErrorOutput?.[i] ?? false;
                        return (
                            <motion.div
                                key={`${i}-${line}`}
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, delay: i * 0.04 }}
                                className="text-[13px] leading-6"
                            >
                                <span style={{ color: isErr ? '#ef4444' : '#4ade80' }}>{'>'} </span>
                                <span style={{ color: isErr ? '#ef4444' : '#e2e8f0' }}>{line}</span>
                            </motion.div>
                        );
                    })
                )}
            </AnimatePresence>
        </div>
    </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────

const FunctionStepVisualizer: React.FC<{ config: VisualizerConfig }> = ({ config }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const step = config.steps[currentStep];
    const total = config.steps.length;

    const touchRef = useRef<number | null>(null);

    const prev = useCallback(() => setCurrentStep((s) => Math.max(0, s - 1)), []);
    const next = useCallback(() => setCurrentStep((s) => Math.min(total - 1, s + 1)), [total]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [prev, next]);

    const onTouchStart = (e: React.TouchEvent) => {
        touchRef.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e: React.TouchEvent) => {
        if (touchRef.current === null) return;
        const diff = e.changedTouches[0].clientX - touchRef.current;
        if (Math.abs(diff) > 50) diff > 0 ? prev() : next();
        touchRef.current = null;
    };

    return (
        <div
            className="w-full max-w-5xl mx-auto rounded-2xl overflow-hidden"
            style={{ background: '#0f1117', border: '1px solid rgba(255,255,255,0.06)' }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
        >
            <div className="p-3 sm:p-4 md:p-5 space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight truncate">
                        {config.title}
                    </h3>
                    <div
                        className="text-[12px] font-semibold px-3 py-1 rounded-full shrink-0"
                        style={{ background: 'rgba(97,175,239,0.1)', color: '#61afef', border: '1px solid rgba(97,175,239,0.15)' }}
                    >
                        {currentStep + 1} / {total}
                    </div>
                </div>

                {/* Grid: Code + Panels */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <CodePanel code={config.code} highlightLines={step.highlightLines} activeLine={step.activeLine} />

                    <div className="flex flex-col gap-3">
                        <ExecutionFlowPanel callStack={step.callStack} flowIndicator={step.flowIndicator} />
                        <VariablePanel variables={step.variables} />
                    </div>

                    <div className="lg:col-span-2">
                        <OutputPanel output={step.output} isErrorOutput={step.isErrorOutput} />
                    </div>
                </div>

                {/* Step description */}
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl border border-slate-700/50 px-4 py-3"
                    style={{ background: '#1a1b26' }}
                >
                    <h4 className="text-sm sm:text-base font-bold text-white mb-0.5">{step.title}</h4>
                    <p className="text-[13px] leading-relaxed" style={{ color: '#94a3b8' }}>
                        {step.description}
                    </p>
                </motion.div>

                {/* Controls */}
                <div
                    className="flex items-center justify-between rounded-xl border border-slate-700/50 px-3 py-2.5"
                    style={{ background: '#13141c' }}
                >
                    <button
                        onClick={prev}
                        disabled={currentStep === 0}
                        className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg text-sm font-medium transition-all duration-200 select-none active:scale-95"
                        style={{
                            background: currentStep === 0 ? 'rgba(51,65,85,0.25)' : 'rgba(51,65,85,0.5)',
                            color: currentStep === 0 ? '#475569' : '#d1d5db',
                            cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                            border: 'none',
                        }}
                    >
                        ← Prev
                    </button>

                    {/* Dots — hidden on very small screens */}
                    <div className="hidden xs:flex gap-1">
                        {config.steps.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentStep(i)}
                                className="rounded-full transition-all duration-200"
                                style={{
                                    width: i === currentStep ? '20px' : '8px',
                                    height: '8px',
                                    background:
                                        i === currentStep
                                            ? '#3b82f6'
                                            : i < currentStep
                                                ? 'rgba(59,130,246,0.3)'
                                                : '#334155',
                                    border: 'none',
                                    cursor: 'pointer',
                                    boxShadow: i === currentStep ? '0 0 6px rgba(59,130,246,0.5)' : 'none',
                                }}
                            />
                        ))}
                    </div>

                    {/* Compact counter for very small screens */}
                    <span className="xs:hidden text-[12px] text-slate-500 font-medium tabular-nums">
                        {currentStep + 1}/{total}
                    </span>

                    <button
                        onClick={next}
                        disabled={currentStep === total - 1}
                        className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg text-sm font-medium transition-all duration-200 select-none active:scale-95"
                        style={{
                            background: currentStep === total - 1 ? 'rgba(51,65,85,0.25)' : '#3b82f6',
                            color: currentStep === total - 1 ? '#475569' : '#fff',
                            cursor: currentStep === total - 1 ? 'not-allowed' : 'pointer',
                            border: 'none',
                        }}
                    >
                        Next →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FunctionStepVisualizer;
