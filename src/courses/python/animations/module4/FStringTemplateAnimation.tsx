import { motion } from 'framer-motion';

export const FStringTemplateAnimation = () => {
    return (
        <motion.div
            className="w-full max-w-5xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 text-slate-100 p-4 md:p-6 lg:p-8 shadow-2xl mt-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        >
            <div className="mb-4 md:mb-6">
                <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">
                    f-Strings
                </p>
                <h2 className="text-lg md:text-2xl lg:text-3xl font-bold text-white mt-1">
                    f-strings = a template with live values plugged in
                </h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 md:gap-6 items-stretch">
                {/* Left: variables + code line */}
                <div className="w-full lg:w-2/5 flex flex-col gap-4">
                    <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-3 md:p-4">
                        <p className="text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-500 mb-2">
                            Variables in memory
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <div className="px-3 py-2 rounded-lg bg-slate-900 border border-emerald-500/60 shadow-[0_0_16px_rgba(16,185,129,0.4)] font-mono text-sm">
                                <span className="text-sky-300">name</span>
                                <span className="text-slate-300"> = </span>
                                <span className="text-emerald-300">"Alice"</span>
                            </div>
                            <div className="px-3 py-2 rounded-lg bg-slate-900 border border-amber-500/70 shadow-[0_0_16px_rgba(245,158,11,0.4)] font-mono text-sm">
                                <span className="text-sky-300">age</span>
                                <span className="text-slate-300"> = </span>
                                <span className="text-amber-300">19</span>
                                <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800 text-amber-200 border border-amber-400/60">
                                    int
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-3 md:p-4 font-mono text-sm">
                        <div className="flex items-center gap-2 mb-2 text-[11px] text-slate-500">
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="ml-2">greeting.py</span>
                        </div>
                        <p>
                            <span className="text-emerald-300">print</span>
                            <span className="text-slate-300">(</span>
                            <span className="text-emerald-300">f</span>
                            <span className="text-amber-300">
                                "Hello {'{'}
                                <span className="text-sky-300">name</span>
                                {'}'}, you are {'{'}
                                <span className="text-sky-300">age</span>
                                {'}'} years old"
                            </span>
                            <span className="text-slate-300">)</span>
                        </p>
                        <p className="mt-2 text-[11px] md:text-xs text-slate-400">
                            <span className="text-emerald-300 font-semibold">f</span> marks this as an f-string: expressions inside{' '}
                            <code>{'{' + '...}'}</code> are evaluated and inserted.
                        </p>
                    </div>
                </div>

                {/* Right: template card */}
                <div className="flex-1 bg-slate-950/90 border border-slate-800 rounded-xl p-4 md:p-5 relative overflow-hidden">
                    <p className="text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-slate-500 mb-3">
                        f-string template → filled string
                    </p>

                    {/* Template segments */}
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-sm md:text-base">
                            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-amber-200">
                                "Hello "
                            </span>
                            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-sky-500/70 text-sky-200 font-mono">
                                {'{name}'}
                            </span>
                            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-amber-200">
                                ", you are "
                            </span>
                            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-sky-500/70 text-sky-200 font-mono">
                                {'{age}'}
                            </span>
                            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-amber-200">
                                " years old"
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] md:text-xs text-slate-400">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-sky-400" />
                                <span>
                                    <code>{'{name}'}</code> pulls the value from <code>name</code>
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-amber-400" />
                                <span>
                                    <code>{'{age}'}</code> pulls from <code>age</code> and is converted to text
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Arrows from variables to slots */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-[11px] md:text-xs">
                            <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-emerald-500/70 font-mono text-xs">
                                name → "Alice"
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] md:text-xs">
                            <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-amber-500/70 font-mono text-xs">
                                age → 19
                                <span className="ml-1 text-[10px] px-1 rounded bg-slate-800 text-amber-200 border border-amber-500/50">
                                    int → str
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Final combined string */}
                    <motion.div
                        className="mt-5 bg-slate-900 border border-slate-700 rounded-xl px-3 py-3 font-mono text-sm flex flex-col gap-2"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut', delay: 0.15 }}
                    >
                        <p className="text-[11px] md:text-xs text-slate-400">Final string sent to print():</p>
                        <div className="px-3 py-2 rounded-lg bg-slate-900 border border-emerald-500/60 shadow-[0_0_16px_rgba(16,185,129,0.4)] text-emerald-200">
                            "Hello Alice, you are 19 years old"
                        </div>
                        <div className="mt-1 text-sky-300 text-sm">Hello Alice, you are 19 years old</div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default FStringTemplateAnimation;

