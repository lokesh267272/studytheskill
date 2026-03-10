"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MemoryAllocationGrid } from "../shared/MemoryAllocationGrid";

type BoolVisualKey = "false" | "true";

interface BoolConfig {
    label: string;
    valueLabel: string;
    bytes: number;
    overheadBytes: number;
    description: string;
}

// Conceptual view: in CPython, bool is a singleton int-like object (`True` and `False`).
const BOOL_CONFIGS: Record<BoolVisualKey, BoolConfig> = {
    false: {
        label: "False singleton",
        valueLabel: "flag = False",
        bytes: 32,
        overheadBytes: 28,
        description:
            "Python keeps exactly one False object in memory. Any variable set to False just points at this shared object."
    },
    true: {
        label: "True singleton",
        valueLabel: "flag = True",
        bytes: 32,
        overheadBytes: 28,
        description:
            "Likewise, there is only one True object. Every True value in your program reuses the same in-memory object."
    }
};

export const BoolMemoryAllocationAnimation: React.FC = () => {
    const [choice, setChoice] = useState<BoolVisualKey>("false");
    const current = BOOL_CONFIGS[choice];

    return (
        <div className="w-full max-w-5xl mx-auto mt-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 lg:p-8 text-slate-100 shadow-xl">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start lg:items-center justify-between mb-6">
                <div className="space-y-2">
                    <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                        Python · Memory model
                    </p>
                    <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white">
                        Where <span className="text-emerald-300">True</span> and{" "}
                        <span className="text-rose-300">False</span> live in memory
                    </h2>
                    <p className="text-xs md:text-sm text-slate-400 max-w-xl">
                        In CPython, booleans are special integer objects. There is only one True and one False, and
                        every boolean variable points to one of these two singletons.
                    </p>
                </div>

                <div className="flex flex-col items-stretch gap-2">
                    <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.22em]">
                        Highlight a boolean value
                    </span>
                    <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-1 text-xs md:text-sm">
                        {(["false", "true"] as BoolVisualKey[]).map((key) => {
                            const isActive = key === choice;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setChoice(key)}
                                    className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                                        isActive
                                            ? key === "true"
                                                ? "bg-emerald-400 text-slate-950"
                                                : "bg-rose-400 text-slate-950"
                                            : "text-slate-300 hover:bg-slate-800"
                                    }`}
                                >
                                    {BOOL_CONFIGS[key].label}
                                </button>
                            );
                        })}
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-[11px] md:text-xs">
                        <span className="font-mono text-emerald-300">{current.valueLabel}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                            {current.bytes} bytes total ·{" "}
                            <span className="text-sky-300">{current.overheadBytes} metadata</span>
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] gap-6 lg:gap-8 items-start">
                <div>
                    <div className="mb-3 text-[11px] md:text-xs uppercase tracking-[0.2em] text-slate-400">
                        Shared boolean object in memory
                    </div>
                    <MemoryAllocationGrid
                        totalBytes={current.bytes}
                        activeBytes={current.bytes}
                        overheadBytes={current.overheadBytes}
                        columnsClassName="grid-cols-8 sm:grid-cols-8 md:grid-cols-16 lg:grid-cols-8 xl:grid-cols-16"
                        staggerStartIndex={current.overheadBytes}
                        className="bg-slate-900/70 rounded-xl p-3 md:p-4 border border-slate-800"
                    />
                    <div className="mt-3 flex flex-wrap gap-3 text-[10px] md:text-xs text-slate-400">
                        <div className="inline-flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-sm bg-sky-400" />
                            <span>Object header: type, ref count, flags</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-sm bg-emerald-400" />
                            <span>Payload bytes encoding 0 or 1 internally</span>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={choice}
                    className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 flex flex-col gap-3"
                >
                    <h3 className="text-sm md:text-base font-semibold text-slate-100">
                        {current.label}:{" "}
                        <span
                            className={`font-mono ${
                                choice === "true" ? "text-emerald-300" : "text-rose-300"
                            }`}
                        >
                            {current.valueLabel}
                        </span>
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">{current.description}</p>
                    <ul className="mt-1 space-y-1.5 text-[11px] md:text-xs text-slate-400 list-disc list-inside">
                        <li>
                            There is only <span className="font-semibold text-emerald-300">one</span> True object and{" "}
                            <span className="font-semibold text-rose-300">one</span> False object in a CPython process.
                        </li>
                        <li>
                            Any expression like <span className="font-mono text-slate-200">a &gt; b</span> returns a
                            reference to one of these shared objects.
                        </li>
                        <li>
                            Booleans are a tiny layer on top of the integer implementation, which is why{" "}
                            <span className="font-mono text-slate-200">True == 1</span> and{" "}
                            <span className="font-mono text-slate-200">False == 0</span> in Python.
                        </li>
                    </ul>
                </motion.div>
            </div>
        </div>
    );
};

export default BoolMemoryAllocationAnimation;

