import { motion } from 'framer-motion';

const LINES = [
    { text: 'if ready:', depth: 0 },
    { text: 'print("Start")', depth: 1 },
    { text: 'if safe:', depth: 1 },
    { text: 'print("Go")', depth: 2 }
];

export const IndentationVisualizerAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Indentation Structure
            </h4>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                {LINES.map((line, index) => (
                    <motion.div
                        key={line.text + index}
                        className="mb-2 flex items-center gap-2 last:mb-0"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.14, duration: 0.28 }}
                    >
                        <div className="flex">
                            {Array.from({ length: line.depth }).map((_, depthIndex) => (
                                <motion.div
                                    key={depthIndex}
                                    className="mr-1 h-5 w-1 rounded bg-amber-400"
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 1.2, repeat: Infinity, delay: depthIndex * 0.1 }}
                                />
                            ))}
                        </div>
                        <code className="rounded bg-white px-2 py-1 text-xs text-slate-700">{line.text}</code>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
