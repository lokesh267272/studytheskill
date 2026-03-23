"use client";

import React from 'react';
import { Database, User, Server, ShieldCheck, Soup, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
    step: number;
}

export const DbmsArchitectureDiagram: React.FC<Props> = ({ step }) => {
    return (
        <div className="w-full h-full flex items-center justify-center p-4">

            {/* Step 0: 1-Tier (Home Cooking) */}
            {step === 0 && (
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-orange-50 p-8 rounded-2xl border-4 border-dashed border-orange-300 relative"
                    >
                        <div className="absolute -top-4 -left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                            1-Tier (Local)
                        </div>

                        <div className="flex gap-8 items-center">
                            <div className="text-center">
                                <User size={48} className="text-slate-700 mx-auto mb-2" />
                                <span className="font-bold text-slate-600">User</span>
                            </div>

                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} className="text-orange-400">
                                ⚙️
                            </motion.div>

                            <div className="text-center">
                                <Database size={48} className="text-slate-700 mx-auto mb-2" />
                                <span className="font-bold text-slate-600">Database</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="mt-8 text-center max-w-md">
                        <h3 className="text-lg font-bold text-orange-600 mb-2">Example: Using Excel on Laptop</h3>
                        <p className="text-sm text-slate-500">
                            Everything is on ONE machine. Fast, but if you delete the file, it's gone.
                            <br /><span className="italic text-orange-400">"Cooking in your own kitchen."</span>
                        </p>
                    </div>
                </div>
            )}

            {/* Step 1: 2-Tier (Buffet) */}
            {step === 1 && (
                <div className="flex flex-col items-center w-full">
                    <div className="flex justify-between items-center w-full max-w-2xl">
                        {/* Client Side */}
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="bg-white p-6 rounded-xl border-2 border-slate-300 shadow-md flex flex-col items-center"
                        >
                            <Monitor size={48} className="text-blue-500 mb-2" />
                            <span className="font-bold text-slate-700">Client PC</span>
                            <div className="text-[10px] bg-slate-100 px-2 py-1 rounded mt-1">Application Logic</div>
                        </motion.div>

                        {/* Connection */}
                        <div className="flex-grow flex flex-col items-center px-4">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                className="h-1 bg-slate-300 relative"
                            >
                                <motion.div
                                    animate={{ x: [-20, 100] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                    className="absolute -top-1.5 w-3 h-3 bg-blue-500 rounded-full"
                                />
                            </motion.div>
                            <span className="text-xs text-slate-400 mt-2 font-mono">Network</span>
                        </div>

                        {/* Server Side */}
                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="bg-white p-6 rounded-xl border-2 border-slate-300 shadow-md flex flex-col items-center"
                        >
                            <Database size={48} className="text-purple-600 mb-2" />
                            <span className="font-bold text-slate-700">DB Server</span>
                        </motion.div>
                    </div>

                    <div className="mt-8 text-center max-w-md">
                        <h3 className="text-lg font-bold text-blue-600 mb-2">2-Tier (Client-Server)</h3>
                        <p className="text-sm text-slate-500">
                            Client talks DIRECTLY to Database.
                            <br /><span className="italic text-blue-400">"Like a Buffet - You serve yourself."</span>
                        </p>
                    </div>
                </div>
            )}

            {/* Step 2: 3-Tier (Fine Dining - SECURE) */}
            {step === 2 && (
                <div className="flex flex-col items-center w-full">
                    <div className="flex justify-between items-center w-full max-w-3xl">
                        {/* Client */}
                        <div className="text-center">
                            <Monitor size={40} className="text-slate-400 mx-auto" />
                            <span className="text-xs font-bold text-slate-500">Client</span>
                        </div>

                        {/* Arrow 1 */}
                        <motion.div className="h-1 bg-slate-200 flex-grow mx-2 relative">
                            <motion.div animate={{ x: [0, 50, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute -top-1 w-2 h-2 bg-slate-400 rounded-full" />
                        </motion.div>

                        {/* MIDDLE MAN - APP SERVER */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-blue-50 p-6 rounded-2xl border-4 border-blue-500 flex flex-col items-center z-10 shadow-xl"
                        >
                            <ShieldCheck size={48} className="text-blue-600 mb-2" />
                            <span className="font-bold text-blue-800 text-lg">App Server</span>
                            <span className="text-[10px] uppercase tracking-widest text-blue-400 bg-white px-2 rounded mt-1">The "Waiter"</span>
                        </motion.div>

                        {/* Arrow 2 */}
                        <motion.div className="h-1 bg-slate-200 flex-grow mx-2 relative">
                            <motion.div animate={{ x: [0, 50, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.5 }} className="absolute -top-1 w-2 h-2 bg-slate-400 rounded-full" />
                        </motion.div>

                        {/* Database */}
                        <div className="text-center">
                            <Database size={40} className="text-slate-400 mx-auto" />
                            <span className="text-xs font-bold text-slate-500">Database</span>
                        </div>
                    </div>

                    <div className="mt-10 text-center max-w-lg bg-green-50 p-4 rounded-xl border border-green-200">
                        <h3 className="text-lg font-bold text-green-700 mb-2">3-Tier (Web App) - BEST!</h3>
                        <p className="text-sm text-green-900">
                            Client NEVER touches the DB. They talk to the App Server (Waiter), who validates the request and gets data.
                            <br /><strong>Prevents hacking and theft!</strong>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};
