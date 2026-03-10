"use client";

import React from "react";
import { motion } from "framer-motion";

interface MemoryAllocationGridProps {
    totalBytes: number;
    activeBytes: number;
    overheadBytes: number;
    /**
     * Tailwind grid column classes, e.g.
     * "grid-cols-10 sm:grid-cols-10 md:grid-cols-20 lg:grid-cols-10 xl:grid-cols-20"
     */
    columnsClassName: string;
    /**
     * Index from which to start staggering the animation delay.
     * For example, use 28 for ints so the setup bytes appear at once,
     * and the extra data bytes "grow" afterwards.
     */
    staggerStartIndex?: number;
    /**
     * Seconds per stagger step. Defaults to 0.015.
     */
    staggerStep?: number;
    className?: string;
}

export const MemoryAllocationGrid: React.FC<MemoryAllocationGridProps> = ({
    totalBytes,
    activeBytes,
    overheadBytes,
    columnsClassName,
    staggerStartIndex = 0,
    staggerStep = 0.015,
    className = ""
}) => {
    return (
        <div
            className={`grid ${columnsClassName} gap-1 md:gap-1.5 relative z-10 ${className}`}
        >
            {Array.from({ length: totalBytes }).map((_, i) => {
                const isActive = i < activeBytes;
                const isOverhead = isActive && i < overheadBytes;

                let bg = "#1e293b"; // inactive
                let border = "transparent";
                if (isActive) {
                    bg = isOverhead ? "#3b82f6" : "#10b981"; // blue for header/metadata, green for data
                    border = isOverhead ? "#60a5fa" : "#34d399";
                }

                const delayIndex = Math.max(0, i - staggerStartIndex);

                return (
                    <motion.div
                        key={i}
                        initial={false}
                        animate={{
                            backgroundColor: bg,
                            borderColor: border,
                            scale: isActive ? 1 : 0.9,
                            opacity: isActive ? 1 : 0.3
                        }}
                        transition={{
                            duration: 0.4,
                            delay: isActive ? delayIndex * staggerStep : 0,
                            type: "spring",
                            stiffness: 200,
                            damping: 20
                        }}
                        className={`
                            w-full aspect-square rounded-[3px] md:rounded-sm border flex items-center justify-center 
                            text-[8px] md:text-[10px] font-mono shadow-sm
                            ${isActive ? "text-slate-900 font-bold" : "text-slate-600/50"}
                        `}
                        title={`Byte ${i}`}
                    >
                        {i.toString(16).padStart(2, "0").toUpperCase()}
                    </motion.div>
                );
            })}
        </div>
    );
};

