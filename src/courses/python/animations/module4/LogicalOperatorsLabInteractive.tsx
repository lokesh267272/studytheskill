"use client";

/**
 * LogicalOperatorsLabInteractive
 * Interactive logical operator visualizer — and, or, not with boolean toggles,
 * live result, Python code preview, and truth tables.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Terminal, HelpCircle } from 'lucide-react';

type LogicalOperator = 'and' | 'or' | 'not';

const BOOL_OPTIONS: boolean[] = [false, true];

export default function LogicalOperatorsLabInteractive() {
    const [valA, setValA] = useState(false);
    const [valB, setValB] = useState(false);
    const [operator, setOperator] = useState<LogicalOperator>('and');

    const result =
        operator === 'and'
            ? valA && valB
            : operator === 'or'
              ? valA || valB
              : !valA;

    const operators: { symbol: LogicalOperator; name: string; desc: string; python: string }[] = [
        { symbol: 'and', name: 'AND', desc: 'True only when both are True', python: 'a and b' },
        { symbol: 'or', name: 'OR', desc: 'True when at least one is True', python: 'a or b' },
        { symbol: 'not', name: 'NOT', desc: 'Flips the boolean value', python: 'not a' },
    ];

    const currentOp = operators.find((o) => o.symbol === operator);

    const truthTableRows: (boolean | undefined)[][] =
        operator === 'not'
            ? [
                  [false, !false],
                  [true, !true],
              ]
            : [
                  [false, false, false && false, false || false],
                  [false, true, false && true, false || true],
                  [true, false, true && false, true || false],
                  [true, true, true && true, true || true],
              ];

    const resultCol = operator === 'not' ? 1 : operator === 'and' ? 2 : 3;

    return (
        <div className="p-4 md:p-8 flex flex-col items-center max-w-6xl mx-auto bg-[#0a0a0a] text-zinc-100 rounded-2xl overflow-hidden">
            <style>{`
        .loglab-operator-btn {
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid #27272a;
          background: #18181b;
          color: #a1a1aa;
          font-family: ui-monospace, SFMono-Regular, monospace;
          transition: all 0.2s;
          cursor: pointer;
        }
        .loglab-operator-btn:hover {
          border-color: #52525b;
          color: #f4f4f5;
        }
        .loglab-operator-btn.active {
          border-color: #8b5cf6;
          background: rgba(139, 92, 246, 0.1);
          color: #a78bfa;
        }
        .loglab-bool-btn {
          padding: 0.5rem 1.25rem;
          border-radius: 0.5rem;
          border: 1px solid #27272a;
          background: #18181b;
          color: #a1a1aa;
          font-family: ui-monospace, SFMono-Regular, monospace;
          font-weight: 600;
          transition: all 0.2s;
          cursor: pointer;
        }
        .loglab-bool-btn:hover {
          border-color: #52525b;
          color: #f4f4f5;
        }
        .loglab-bool-btn.active-true {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
        }
        .loglab-bool-btn.active-false {
          border-color: #f87171;
          background: rgba(248, 113, 113, 0.12);
          color: #fca5a5;
        }
      `}</style>

            <header className="w-full mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-violet-500 mb-2">
                        <Terminal size={20} />
                        <span className="text-xs font-mono uppercase tracking-[0.2em]">
                            Python Logical Visualizer
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
                        LOGICAL<span className="text-violet-500">_</span>LAB
                    </h1>
                    <p className="text-zinc-500 mt-2 max-w-md text-sm">
                        Combine booleans with <span className="text-violet-400">and</span>,{' '}
                        <span className="text-violet-400">or</span>, and{' '}
                        <span className="text-violet-400">not</span>. See the result and truth table in real time.
                    </p>
                </div>
                <button
                    onClick={() => {
                        setValA(false);
                        setValB(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-400 hover:text-white transition-colors"
                >
                    <RefreshCw size={14} />
                    Reset
                </button>
            </header>

            <main className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                    {/* Boolean inputs */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
                            <label className="text-xs font-mono text-zinc-500 uppercase block mb-3">
                                Input A
                            </label>
                            <div className="flex gap-2">
                                {BOOL_OPTIONS.map((b) => (
                                    <button
                                        key={String(b)}
                                        onClick={() => setValA(b)}
                                        className={`loglab-bool-btn ${valA === b ? (b ? 'active-true' : 'active-false') : ''}`}
                                    >
                                        {b ? 'True' : 'False'}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div
                            className={`bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 transition-opacity ${operator === 'not' ? 'opacity-40 pointer-events-none' : ''}`}
                        >
                            <label className="text-xs font-mono text-zinc-500 uppercase block mb-3">
                                Input B
                            </label>
                            <div className="flex gap-2">
                                {BOOL_OPTIONS.map((b) => (
                                    <button
                                        key={String(b)}
                                        onClick={() => setValB(b)}
                                        className={`loglab-bool-btn ${valB === b ? (b ? 'active-true' : 'active-false') : ''}`}
                                    >
                                        {b ? 'True' : 'False'}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Operator selection */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <h2 className="text-sm font-mono text-zinc-500 uppercase mb-4">
                            Select Operator
                        </h2>
                        <div className="grid grid-cols-3 gap-2">
                            {operators.map((op) => (
                                <button
                                    key={op.symbol}
                                    onClick={() => setOperator(op.symbol)}
                                    className={`loglab-operator-btn py-3 ${operator === op.symbol ? 'active' : ''}`}
                                >
                                    <span className="text-base font-bold">{op.symbol}</span>
                                    <span className="block text-[10px] opacity-60 mt-0.5">
                                        {op.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Result & help */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                        <div className="flex items-start gap-3 p-4 bg-violet-500/5 border border-violet-500/20 rounded-xl mb-6">
                            <HelpCircle size={18} className="text-violet-500 mt-0.5 shrink-0" />
                            <div className="text-xs text-zinc-400 leading-relaxed">
                                <strong className="text-violet-400 block mb-1">
                                    Logical operators work on booleans
                                </strong>
                                <span className="text-violet-400">and</span> is True only when both
                                sides are True. <span className="text-violet-400">or</span> is True
                                if at least one is True. <span className="text-violet-400">not</span>{' '}
                                flips a single value.
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            <span className="text-xs font-mono text-zinc-500 uppercase">
                                Result
                            </span>
                            <motion.div
                                key={String(result)}
                                initial={{ scale: 0.95, opacity: 0.8 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="px-6 py-3 rounded-xl border-2 bg-zinc-900/80 font-mono text-lg font-bold min-w-[120px] text-center"
                                style={{
                                    borderColor: result ? '#10b981' : '#52525b',
                                    color: result ? '#34d399' : '#71717a',
                                }}
                            >
                                {result ? 'True' : 'False'}
                            </motion.div>
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-4 space-y-6">
                    {/* Python code */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col">
                        <div className="bg-zinc-800 px-4 py-2 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                            </div>
                            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider ml-2">
                                python
                            </span>
                        </div>
                        <div className="p-6 font-mono text-xs space-y-4 bg-black/40">
                            <div className="space-y-1">
                                <p className="text-zinc-500"># Logical expression</p>
                                <p>
                                    <span className="text-violet-400">a</span> ={' '}
                                    <span className="text-amber-200">{String(valA)}</span>
                                </p>
                                {operator !== 'not' && (
                                    <p>
                                        <span className="text-violet-400">b</span> ={' '}
                                        <span className="text-amber-200">{String(valB)}</span>
                                    </p>
                                )}
                                <p>
                                    <span className="text-amber-400">result</span> ={' '}
                                    {operator === 'not'
                                        ? `not a`
                                        : `a ${operator} b`}
                                </p>
                            </div>
                            <div className="pt-4 border-t border-zinc-800">
                                <p className="text-zinc-500 mb-2">&gt;&gt;&gt; result</p>
                                <div className="bg-zinc-900/80 p-3 rounded border border-zinc-800 text-violet-400">
                                    {String(result)}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Truth table */}
                    <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <h2 className="text-sm font-mono text-zinc-500 uppercase mb-4">
                            Truth Table: {operator}
                        </h2>
                        <div className="overflow-hidden rounded-lg border border-zinc-800">
                            <table className="w-full text-xs font-mono">
                                <thead className="bg-zinc-800/50 text-zinc-400">
                                    <tr>
                                        <th className="p-2 text-left border-b border-zinc-800">A</th>
                                        {operator !== 'not' && (
                                            <th className="p-2 text-left border-b border-zinc-800">
                                                B
                                            </th>
                                        )}
                                        <th className="p-2 text-left border-b border-zinc-800">
                                            Result
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-zinc-300">
                                    {truthTableRows.map((row, i) => {
                                        const res = row[resultCol] as boolean;
                                        const isCurrent =
                                            operator === 'not'
                                                ? valA === row[0]
                                                : valA === row[0] && valB === row[1];
                                        return (
                                            <tr
                                                key={i}
                                                className={
                                                    isCurrent
                                                        ? 'bg-violet-500/20'
                                                        : 'hover:bg-zinc-800/30'
                                                }
                                            >
                                                <td className="p-2 border-b border-zinc-800">
                                                    {String(row[0])}
                                                </td>
                                                {operator !== 'not' && (
                                                    <td className="p-2 border-b border-zinc-800">
                                                        {String(row[1])}
                                                    </td>
                                                )}
                                                <td
                                                    className={`p-2 border-b border-zinc-800 font-bold ${res ? 'text-emerald-400' : 'text-zinc-600'}`}
                                                >
                                                    {String(res)}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
