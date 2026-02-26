import { motion } from 'framer-motion';

const STEPS = ['Problem', 'Plan', 'Code', 'Run'];

export const InstructionFlowAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Programming Flow
            </h4>
            <div className="grid gap-3 md:grid-cols-4">
                {STEPS.map((step, index) => (
                    <motion.div
                        key={step}
                        className="relative rounded-lg border border-blue-200 bg-blue-50 p-3 text-center"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.12, duration: 0.35 }}
                    >
                        <motion.div
                            className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.08 }}
                        >
                            {index + 1}
                        </motion.div>
                        <p className="text-sm font-semibold text-slate-700">{step}</p>
                        {index < STEPS.length - 1 && (
                            <motion.div
                                className="absolute -right-2 top-1/2 hidden h-1.5 w-4 -translate-y-1/2 rounded bg-blue-300 md:block"
                                animate={{ opacity: [0.35, 1, 0.35] }}
                                transition={{ duration: 1.3, repeat: Infinity, delay: index * 0.1 }}
                            />
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
