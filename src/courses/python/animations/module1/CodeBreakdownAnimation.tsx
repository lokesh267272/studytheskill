import { motion } from 'framer-motion';

const PARTS = [
    { label: 'print', detail: 'Function name' },
    { label: '(', detail: 'Open call' },
    { label: '"Hello"', detail: 'String literal' },
    { label: ')', detail: 'Close call' }
];

export const CodeBreakdownAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Code Breakdown
            </h4>
            <div className="rounded-lg border border-violet-200 bg-violet-50 p-4">
                <motion.div
                    className="mb-4 rounded bg-white px-3 py-2 font-mono text-sm text-violet-700"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    print("Hello")
                </motion.div>
                <div className="grid gap-2 sm:grid-cols-2">
                    {PARTS.map((part, index) => (
                        <motion.div
                            key={part.label + part.detail}
                            className="rounded border border-violet-200 bg-white p-2"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.12 }}
                        >
                            <p className="font-mono text-sm font-semibold text-violet-700">{part.label}</p>
                            <p className="text-xs text-slate-600">{part.detail}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};
