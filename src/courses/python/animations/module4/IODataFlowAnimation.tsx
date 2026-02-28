import { motion } from 'framer-motion';

const Arrow = () => (
    <svg
        className="w-10 h-10 text-slate-400"
        viewBox="0 0 40 40"
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="io-arrow-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
        </defs>
        <path
            d="M5 20h24"
            stroke="url(#io-arrow-grad)"
            strokeWidth={2.5}
            strokeLinecap="round"
        />
        <path
            d="M24 13l7 7-7 7"
            fill="none"
            stroke="url(#io-arrow-grad)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const IODataFlowAnimation = () => {
    return (
        <motion.div
            className="w-full max-w-5xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 text-slate-100 p-4 md:p-6 lg:p-8 shadow-2xl mt-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        >
            <div className="mb-4 md:mb-6">
                <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                    Data Flow
                </p>
                <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white mt-1">
                    From keyboard to variable to terminal
                </h2>
                <p className="mt-1.5 text-xs md:text-sm text-slate-400 max-w-2xl">
                    Follow a single value as it travels from the user&rsquo;s keyboard into Python&rsquo;s memory and back out as formatted output.
                </p>
            </div>

            <div className="grid md:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1.1fr)] gap-4 md:gap-6 items-stretch">
                {/* User / Keyboard */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 md:p-5 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-sky-400 mb-2">
                            1 · User types
                        </h3>
                        <p className="text-sm md:text-base text-slate-200 font-mono">
                            age ={' '}
                            <span className="text-emerald-300">input</span>
                            <span className="text-slate-200">(</span>
                            <span className="text-amber-300">"Enter your age: "</span>
                            <span className="text-slate-200">)</span>
                        </p>
                        <p className="mt-2 text-xs text-slate-400">
                            The program asks a question and pauses until the user answers on the keyboard.
                        </p>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                        <div className="relative">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center shadow-lg shadow-sky-500/40">
                                <span className="text-xs font-bold text-slate-950">U</span>
                            </div>
                        </div>
                        <div className="flex-1">
                            <p className="text-[11px] md:text-xs text-slate-300">
                                Typed characters are turned into a value like{' '}
                                <span className="px-1 py-0.5 rounded bg-slate-800 text-emerald-300 border border-slate-700">
                                    "23"
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Arrow + flowing chip */}
                <div className="flex flex-col items-center justify-center gap-6">
                    <div className="relative">
                        <Arrow />
                        <motion.div
                            className="absolute -left-1 top-1/2 -translate-y-1/2"
                            initial={{ x: 0, opacity: 0 }}
                            animate={{ x: 28, opacity: 1 }}
                            transition={{
                                repeat: Infinity,
                                repeatType: 'reverse',
                                duration: 1.8,
                                ease: 'easeInOut',
                            }}
                        >
                            <div className="px-2 py-0.5 rounded-full bg-emerald-500/90 text-[11px] font-mono text-slate-950 shadow-md shadow-emerald-400/40 border border-emerald-300">
                                "23"
                            </div>
                        </motion.div>
                    </div>

                    <div className="hidden md:block text-[11px] text-slate-400 text-center">
                        <p className="font-semibold text-emerald-300">
                            input() → returns a string
                        </p>
                        <p>That string is stored inside a variable.</p>
                    </div>
                </div>

                {/* Memory + Output */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 md:p-5 flex flex-col gap-4">
                    {/* Variable in memory */}
                    <div>
                        <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-2">
                            2 · Stored in memory
                        </h3>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="px-3 py-2 rounded-lg bg-slate-900 border border-emerald-500/60 shadow-[0_0_16px_rgba(16,185,129,0.4)] font-mono text-sm">
                                <span className="text-sky-300">age</span>
                                <span className="text-slate-300"> = </span>
                                <span className="text-emerald-300">"23"</span>
                            </div>
                            <span className="text-[11px] px-2 py-0.5 rounded-full border border-emerald-500/60 text-emerald-300 bg-slate-900/80">
                                type: <span className="font-mono">str</span> (text)
                            </span>
                        </div>
                        <p className="mt-2 text-xs text-slate-400">
                            The variable <code>age</code> becomes a label that points to the string{" "}
                            <code>"23"</code> in memory.
                        </p>
                    </div>

                    {/* Arrow down to print */}
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-px bg-gradient-to-r from-sky-400/60 via-emerald-400/60 to-sky-400/60" />
                        <span className="text-[11px] text-slate-400 flex-1">
                            Now we reuse this value when printing a sentence.
                        </span>
                    </div>

                    {/* Terminal output */}
                    <div className="bg-slate-900 rounded-lg border border-slate-800 px-3 py-3 font-mono text-sm">
                        <p className="text-slate-300 mb-1">
                            <span className="text-emerald-300">print</span>
                            <span className="text-slate-300">(</span>
                            <span className="text-amber-300">"You are "</span>
                            <span className="text-slate-300">, </span>
                            <span className="text-sky-300">age</span>
                            <span className="text-slate-300">, </span>
                            <span className="text-amber-300">" years old"</span>
                            <span className="text-slate-300">)</span>
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-amber-200 border border-slate-700">
                                "You are "
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-emerald-200 border border-slate-700">
                                age → "23"
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-amber-200 border border-slate-700">
                                " years old"
                            </span>
                        </div>
                        <div className="mt-3 border-t border-slate-800 pt-2 text-sky-300">
                            You are 23 years old
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default IODataFlowAnimation;

