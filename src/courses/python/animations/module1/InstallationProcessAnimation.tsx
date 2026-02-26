import { motion } from 'framer-motion';

const STEPS = [
    'Download installer from python.org',
    'Run installer',
    'Enable PATH option',
    'Verify with python --version'
];

export const InstallationProcessAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Installation Timeline
            </h4>
            <div className="space-y-3">
                {STEPS.map((step, index) => (
                    <motion.div
                        key={step}
                        className="flex items-center gap-3 rounded-lg border border-indigo-200 bg-indigo-50 p-3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.12 }}
                    >
                        <motion.div
                            className="h-6 w-6 rounded-full bg-indigo-600"
                            animate={{ scale: [1, 1.08, 1] }}
                            transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.15 }}
                        />
                        <div className="flex-1 text-sm font-medium text-slate-700">{step}</div>
                        <motion.span
                            className="text-xs font-bold text-indigo-700"
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                        >
                            Step {index + 1}
                        </motion.span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
