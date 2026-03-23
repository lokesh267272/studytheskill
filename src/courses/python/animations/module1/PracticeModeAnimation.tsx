"use client";

import { motion } from 'framer-motion';

const TASKS = ['Print your name', 'Use a variable', 'Write an if block', 'Add a comment'];

export const PracticeModeAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Practice Progress
            </h4>
            <div className="space-y-2 rounded-lg border border-green-200 bg-green-50 p-4">
                {TASKS.map((task, index) => (
                    <motion.div
                        key={task}
                        className="flex items-center gap-3 rounded bg-white px-3 py-2"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <motion.div
                            className="h-4 w-4 rounded border border-green-500"
                            animate={index < 2 ? { backgroundColor: ['#dcfce7', '#22c55e', '#dcfce7'] } : {}}
                            transition={{ duration: 1.4, repeat: Infinity, delay: index * 0.2 }}
                        />
                        <span className="text-sm text-slate-700">{task}</span>
                    </motion.div>
                ))}
                <motion.div
                    className="mt-2 h-2 overflow-hidden rounded bg-green-100"
                    initial={{ width: '100%' }}
                >
                    <motion.div
                        className="h-full bg-green-500"
                        animate={{ width: ['25%', '50%', '75%'] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </motion.div>
            </div>
        </div>
    );
};
