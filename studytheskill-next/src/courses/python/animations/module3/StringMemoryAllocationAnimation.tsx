"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MemoryAllocationGrid } from "../shared/MemoryAllocationGrid";

type ValueConfig = { label: string; bytes: number; valString: string; desc: string };

const STRING_CONFIGS: Record<"short" | "word" | "sentence", ValueConfig> = {
    short: {
        label: "Short Text",
        valString: `"hi"`,
        bytes: 40,
        desc: "Even a tiny string like \"hi\" needs a Python string object plus space to hold its characters."
    },
    word: {
        label: "Single Word",
        valString: `"Python"`,
        bytes: 52,
        desc: "As you add more characters, Python keeps the same object header but uses extra bytes to store each letter."
    },
    sentence: {
        label: "Full Sentence",
        valString: `"hello, world!"`,
        bytes: 68,
        desc: "Longer text means more character data bytes, but the core string object structure stays the same."
    }
};

const TOTAL_BYTES = 80;
const OVERHEAD_BYTES = 32;

export default function StringMemoryAllocationAnimation() {
    const [valueType, setValueType] = useState<"short" | "word" | "sentence">("short");
    const currentConfig = STRING_CONFIGS[valueType];

    return (
        <div className="w-full max-w-5xl mx-auto p-4 md:p-8 bg-slate-900 rounded-2xl border border-slate-800 text-slate-200 font-sans shadow-2xl overflow-hidden mt-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
                <div>
                    <h2 className="text-xl md:text-3xl font-black text-white tracking-tight mb-2">
                        How Python Stores Strings
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
                        A Python <code className="text-amber-400 bg-slate-800 px-1.5 py-0.5 rounded shadow-inner">str</code> is a string
                        object plus a sequence of character bytes. The object header holds things like length and encoding details,
                        while the data region holds the actual characters. More characters mean more data bytes, but the header stays
                        roughly the same size.
                    </p>
                </div>

                <div className="flex bg-slate-950 p-1.5 rounded-xl shadow-inner border border-slate-800/50 w-full lg:w-auto overflow-x-auto">
                    {(["short", "word", "sentence"] as const).map((mode) => (
                        <button
                            key={mode}
                            onClick={() => setValueType(mode)}
                            className={`relative px-4 py-2.5 text-sm md:text-base whitespace-nowrap font-bold rounded-lg transition-colors flex-1 ${valueType === mode ? "text-white" : "text-slate-500 hover:text-slate-300"
                                }`}
                        >
                            {valueType === mode && (
                                <motion.div
                                    layoutId="activeTabStringMemory"
                                    className="absolute inset-0 bg-indigo-500 rounded-lg shadow-lg"
                                    style={{ zIndex: 0 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                />
                            )}
                            <span className="relative z-10">{STRING_CONFIGS[mode].label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Info Panel */}
                <div className="flex-1 bg-slate-950 rounded-xl p-6 border border-slate-800 flex flex-col justify-between shadow-inner">
                    <div>
                        <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">Current Value</div>
                        <div className="text-2xl md:text-4xl font-mono font-black text-amber-300 tracking-tight mb-2 break-all">
                            s = {currentConfig.valString}
                        </div>
                        <p className="text-slate-400 text-sm md:text-base min-h-[3rem] leading-relaxed">
                            {currentConfig.desc}
                        </p>
                    </div>

                    <div className="mt-8">
                        <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Approximate Size</div>
                        <div className="flex items-baseline gap-2">
                            <motion.div
                                key={currentConfig.bytes}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-6xl font-mono font-black text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.4)]"
                            >
                                {currentConfig.bytes}
                            </motion.div>
                            <span className="text-lg md:text-2xl text-indigo-300 font-bold">bytes</span>
                        </div>
                    </div>
                </div>

                {/* Memory Grid Visualization */}
                <div className="w-full lg:w-2/3 max-w-3xl bg-slate-950 p-6 rounded-xl border border-slate-800 relative z-10">
                    <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">
                        Memory Blocks (1 square = 1 byte)
                    </div>

                    <MemoryAllocationGrid
                        totalBytes={TOTAL_BYTES}
                        activeBytes={currentConfig.bytes}
                        overheadBytes={OVERHEAD_BYTES}
                        columnsClassName="grid-cols-10 sm:grid-cols-10 md:grid-cols-20 lg:grid-cols-10 xl:grid-cols-20"
                        staggerStartIndex={OVERHEAD_BYTES}
                    />

                    {/* Legend */}
                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] sm:text-xs text-slate-400 font-semibold uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-blue-500 border border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                            String Object Header & Metadata (~{OVERHEAD_BYTES} bytes)
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-emerald-500 border border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                            Character Data Bytes (text content)
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-slate-800 border border-transparent"></div>
                            Other Objects / Unused Neighbouring Memory
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

