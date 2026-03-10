"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MemoryAllocationGrid } from "../shared/MemoryAllocationGrid";

type IntSizeKey = "small" | "big";

interface IntSizeConfig {
    label: string;
    valueLabel: string;
    bytes: number;
    overheadBytes: number;
    description: string;
}

// Simple, kid-friendly model: a row of boxes.
// Some boxes are used by Python itself (overhead),
// and the rest are used to store the digits of your number.
const INT_CONFIGS: Record<IntSizeKey, IntSizeConfig> = {
    small: {
        label: "Small number",
        valueLabel: "x = 7",
        bytes: 32,
        overheadBytes: 24,
        description:
            "Even a tiny number like 7 lives inside a Python int object: a few boxes for Python, a few boxes for the digits."
    },
    big: {
        label: "Big number",
        valueLabel: "x = 10**30",
        bytes: 56,
        overheadBytes: 24,
        description:
            "A huge number needs more digit boxes, but it is still just one variable name pointing at one int object."
    }
};

export const IntMemoryAllocationAnimation: React.FC = () => {
    const [size, setSize] = useState<IntSizeKey>("small");
    const current = INT_CONFIGS[size];

    return (
        <div className="w-full max-w-5xl mx-auto mt-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 lg:p-8 text-slate-100 shadow-xl">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start lg:items-center justify-between mb-6">
                <div className="space-y-2">
                    <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                        Python · Memory model
                    </p>
                    <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white">
                        How Python stores an <span className="text-amber-300">int</span> in memory
                    </h2>
                    <p className="text-xs md:text-sm text-slate-400 max-w-xl">
                        You can imagine each integer as a small row of boxes in memory. Some boxes are used by Python
                        itself, and the rest hold the digits of the number.
                    </p>
                </div>

                <div className="flex flex-col items-stretch gap-2">
                    <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.22em]">
                        Compare a small and big int
                    </span>
                    <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-1 text-xs md:text-sm">
                        {(["small", "big"] as IntSizeKey[]).map((key) => {
                            const isActive = key === size;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setSize(key)}
                                    className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                                        isActive
                                            ? "bg-emerald-500 text-slate-950"
                                            : "text-slate-300 hover:bg-slate-800"
                                    }`}
                                >
                                    {INT_CONFIGS[key].label}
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
                        One int object drawn as boxes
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
                            <span>Blue boxes: Python&apos;s own info about the int</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-sm bg-emerald-400" />
                            <span>Green boxes: the digits of your number</span>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={size}
                    className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 flex flex-col gap-3"
                >
                    <h3 className="text-sm md:text-base font-semibold text-slate-100">
                        {current.label}:{" "}
                        <span className="font-mono text-emerald-300">{current.valueLabel}</span>
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">{current.description}</p>
                    <ul className="mt-1 space-y-1.5 text-[11px] md:text-xs text-slate-400 list-disc list-inside">
                        <li>
                            Every integer is still just{" "}
                            <span className="text-emerald-300 font-semibold">one object</span> in memory, no matter how
                            big the number is.
                        </li>
                        <li>
                            Bigger numbers simply light up{" "}
                            <span className="text-emerald-300 font-semibold">more green boxes</span> to hold their
                            digits.
                        </li>
                    </ul>
                </motion.div>
            </div>
        </div>
    );
};

export default IntMemoryAllocationAnimation;

