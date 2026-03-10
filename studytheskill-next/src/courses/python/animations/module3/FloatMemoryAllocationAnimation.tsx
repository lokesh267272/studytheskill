"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MemoryAllocationGrid } from "../shared/MemoryAllocationGrid";

type FloatExampleKey = "simple" | "pi" | "scientific";

interface FloatConfig {
    label: string;
    valueLabel: string;
    bytes: number;
    overheadBytes: number;
    description: string;
}

// CPython floats are fixed-size objects; here we just visualize header vs data bytes.
const FLOAT_CONFIGS: Record<FloatExampleKey, FloatConfig> = {
    simple: {
        label: "Simple value",
        valueLabel: "x = 1.0",
        bytes: 32,
        overheadBytes: 24,
        description:
            "A float like 1.0 is stored as a fixed-size object: metadata for the object plus 8 bytes of IEEE 754 data."
    },
    pi: {
        label: "Math constant",
        valueLabel: "pi = 3.14159",
        bytes: 32,
        overheadBytes: 24,
        description:
            "The float object stores a binary approximation of π. The layout is the same size, but the bits inside change."
    },
    scientific: {
        label: "Scientific notation",
        valueLabel: "c = 2.99e8",
        bytes: 32,
        overheadBytes: 24,
        description:
            "Scientific-notation literals are still just floats; Python stores the sign, exponent, and mantissa in the data bytes."
    }
};

export const FloatMemoryAllocationAnimation: React.FC = () => {
    const [example, setExample] = useState<FloatExampleKey>("simple");
    const current = FLOAT_CONFIGS[example];

    return (
        <div className="w-full max-w-5xl mx-auto mt-8 bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 lg:p-8 text-slate-100 shadow-xl">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start lg:items-center justify-between mb-6">
                <div className="space-y-2">
                    <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                        Python · Memory model
                    </p>
                    <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white">
                        How Python stores a <span className="text-sky-300">float</span> in memory
                    </h2>
                    <p className="text-xs md:text-sm text-slate-400 max-w-xl">
                        A CPython float wraps a C double. The object header tracks metadata; the payload holds 8 bytes
                        of floating-point bits.
                    </p>
                </div>

                <div className="flex flex-col items-stretch gap-2">
                    <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.22em]">
                        Choose a float example
                    </span>
                    <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-1 text-xs md:text-sm">
                        {(["simple", "pi", "scientific"] as FloatExampleKey[]).map((key) => {
                            const isActive = key === example;
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setExample(key)}
                                    className={`px-3 py-1.5 rounded-full font-semibold transition-colors ${
                                        isActive
                                            ? "bg-sky-400 text-slate-950"
                                            : "text-slate-300 hover:bg-slate-800"
                                    }`}
                                >
                                    {FLOAT_CONFIGS[key].label}
                                </button>
                            );
                        })}
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-[11px] md:text-xs">
                        <span className="font-mono text-sky-300">{current.valueLabel}</span>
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
                        Object layout (bytes)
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
                            <span>Object header: type, ref count, and other metadata</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-sm bg-emerald-400" />
                            <span>8 data bytes: sign, exponent, and mantissa of the float</span>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={example}
                    className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 flex flex-col gap-3"
                >
                    <h3 className="text-sm md:text-base font-semibold text-slate-100">
                        {current.label}:{" "}
                        <span className="font-mono text-sky-300">{current.valueLabel}</span>
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">{current.description}</p>
                    <ul className="mt-1 space-y-1.5 text-[11px] md:text-xs text-slate-400 list-disc list-inside">
                        <li>
                            Floats are{" "}
                            <span className="text-sky-300 font-semibold">immutable objects</span>, just like ints and
                            strings.
                        </li>
                        <li>
                            Different variables can reference the{" "}
                            <span className="text-sky-300 font-semibold">same float</span> if they hold the same value.
                        </li>
                        <li>
                            The exact header layout is CPython-specific, but the mental model &mdash; header + data
                            bytes &mdash; stays the same.
                        </li>
                    </ul>
                </motion.div>
            </div>
        </div>
    );
};

export default FloatMemoryAllocationAnimation;

