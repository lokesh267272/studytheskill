import { motion } from 'framer-motion';
import InputAndOutputAnimation from './InputAndOutputAnimation';

const steps = [
    {
        title: 'Get input',
        badge: 'STEP 1',
        description: 'Use input() to ask the user a question and capture what they type.',
        code: 'name = input("Enter your name: ")',
    },
    {
        title: 'Prepare message',
        badge: 'STEP 2',
        description: 'Build a friendly sentence using print(), sep/end, or an f-string.',
        code: 'greeting = f"Hello {name}!"',
    },
    {
        title: 'Show output',
        badge: 'STEP 3',
        description: 'Send the final string to the terminal so the user can read it.',
        code: 'print(greeting)',
    },
];

export const IORecapStripAnimation = () => {
    return (
        <motion.div
            className="w-full max-w-5xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 text-slate-100 p-4 md:p-5 lg:p-6 shadow-2xl mt-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                        Module 4 Recap
                    </p>
                    <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-white mt-1">
                        The full IO story in three beats
                    </h2>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3 md:gap-4">
                {steps.map((step, index) => (
                    <motion.div
                        key={step.title}
                        className="relative bg-slate-950/80 border border-slate-800 rounded-xl p-3 md:p-4 flex flex-col gap-2 overflow-hidden"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut', delay: index * 0.05 }}
                    >
                        <div className="absolute inset-0 pointer-events-none opacity-40">
                            <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-gradient-to-br from-sky-500/10 via-emerald-400/10 to-sky-500/10 blur-2xl" />
                        </div>

                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900/80 border border-slate-700 text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase text-slate-300">
                            {step.badge}
                        </span>
                        <h3 className="text-sm md:text-base font-bold text-white">{step.title}</h3>
                        <p className="text-[11px] md:text-xs text-slate-400 flex-1">{step.description}</p>
                        <div className="mt-1 text-[11px] md:text-xs font-mono bg-slate-950 rounded-md border border-slate-800 px-2 py-1.5 text-slate-100">
                            {step.code}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-8">
                <InputAndOutputAnimation />
            </div>
        </motion.div>
    );
};

export default IORecapStripAnimation;

