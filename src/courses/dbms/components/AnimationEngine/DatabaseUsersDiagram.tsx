"use client";

import React from 'react';
import { Database, User, Key, Code, ShoppingCart, HardHat, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
    step: number;
}

export const DatabaseUsersDiagram: React.FC<Props> = ({ step }) => {
    return (
        <div className="w-full h-full flex items-center justify-center p-4">

            {/* Step 0: DBA */}
            {step === 0 && (
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative"
                    >
                        <div className="bg-red-100 p-8 rounded-full border-4 border-red-500 z-10 relative">
                            <Shield size={64} className="text-red-600" />
                        </div>
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute -right-4 -bottom-2 bg-yellow-400 p-2 rounded-full border-2 border-yellow-600 z-20"
                        >
                            <Key size={24} className="text-yellow-900" />
                        </motion.div>
                    </motion.div>

                    <div className="mt-6 text-center">
                        <h3 className="text-2xl font-black text-red-600 mb-1">Database Administrator (DBA)</h3>
                        <div className="bg-white px-4 py-2 border border-slate-200 rounded-lg shadow-sm">
                            <p className="text-slate-600 font-bold">Role: The "Boss"</p>
                        </div>
                        <ul className="text-left mt-4 space-y-2 text-sm text-slate-600">
                            <li className="flex items-center gap-2">✅ Holds all the keys (Access Control)</li>
                            <li className="flex items-center gap-2">✅ Fixes plumbing (Performance Tuning)</li>
                            <li className="flex items-center gap-2">✅ Disasters (Backups & Recovery)</li>
                        </ul>
                    </div>
                </div>
            )}

            {/* Step 1: Application Programmer */}
            {step === 1 && (
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="relative"
                    >
                        <div className="bg-blue-100 p-8 rounded-2xl border-4 border-blue-500">
                            <Code size={64} className="text-blue-600" />
                        </div>
                        <div className="absolute -top-3 -right-3 bg-white p-1 rounded border border-slate-300">
                            <HardHat size={24} className="text-orange-500" />
                        </div>
                    </motion.div>

                    <div className="mt-6 text-center">
                        <h3 className="text-2xl font-black text-blue-600 mb-1">Application Programmer</h3>
                        <div className="bg-white px-4 py-2 border border-slate-200 rounded-lg shadow-sm">
                            <p className="text-slate-600 font-bold">Role: The "Builder"</p>
                        </div>
                        <div className="mt-6 bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-xs text-left w-64">
                            {`SELECT * FROM Users`} <br />
                            {`WHERE role = 'admin';`}
                            <motion.div
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="inline-block w-2 H-4 bg-green-400 ml-1"
                            />
                        </div>
                        <p className="mt-4 text-sm text-slate-500 max-w-xs">
                            Writes the code and queries that the app uses. Builds the "Doors" (Interfaces) for users to enter.
                        </p>
                    </div>
                </div>
            )}

            {/* Step 2: Naive User */}
            {step === 2 && (
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative"
                    >
                        <div className="bg-green-100 p-8 rounded-full border-4 border-green-500">
                            <User size={64} className="text-green-600" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full border border-slate-200 shadow-md">
                            <ShoppingCart size={20} className="text-pink-500" />
                        </div>
                    </motion.div>

                    <div className="mt-6 text-center">
                        <h3 className="text-2xl font-black text-green-600 mb-1">Naive User</h3>
                        <div className="bg-white px-4 py-2 border border-slate-200 rounded-lg shadow-sm">
                            <p className="text-slate-600 font-bold">Role: The "Customer"</p>
                        </div>

                        <div className="flex justify-center mt-6 gap-4">
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow-lg font-bold"
                            >
                                Buy Now
                            </motion.button>
                        </div>

                        <p className="mt-4 text-sm text-slate-500 max-w-xs">
                            Doesn't know SQL. Doesn't know Schema. Just clicks buttons to get work done.
                            <br /><span className="italic">(99% of people are Naive Users)</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};
