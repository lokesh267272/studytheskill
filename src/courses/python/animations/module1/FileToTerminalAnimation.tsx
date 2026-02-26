import { motion } from 'framer-motion';

export const FileToTerminalAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                File to Terminal Flow
            </h4>
            <div className="flex items-center justify-center gap-6 rounded-lg border border-cyan-200 bg-cyan-50 p-6">
                <motion.div
                    className="rounded-lg border border-cyan-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    main.py
                </motion.div>

                <motion.div
                    className="h-1 w-14 rounded bg-cyan-400"
                    animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                />

                <motion.div
                    className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-emerald-300"
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                >
                    python main.py
                </motion.div>
            </div>
        </div>
    );
};
