import { motion } from 'framer-motion';

const LINES = ['> python', '>>> 2 + 3', '5', '>>> print("Hello")', 'Hello'];

export const TerminalLiveAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Interactive Terminal
            </h4>
            <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-emerald-300">
                {LINES.map((line, index) => (
                    <motion.div
                        key={line + index}
                        className="mb-1 last:mb-0"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.28, delay: index * 0.2 }}
                    >
                        {line}
                    </motion.div>
                ))}
                <motion.span
                    className="inline-block h-4 w-2 bg-emerald-300"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                />
            </div>
        </div>
    );
};
