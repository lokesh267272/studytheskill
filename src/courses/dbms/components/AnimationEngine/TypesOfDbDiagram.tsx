"use client";

import React from 'react';
import { Database, FileJson, Server, Shuffle, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
    step: number;
}

export const TypesOfDbDiagram: React.FC<Props> = ({ step }) => {
    return (
        <div className="w-full h-full flex items-center justify-center p-4">
            {/* Step 0: Initial State - The Concept */}
            {step === 0 && (
                <div className="text-center">
                    <div className="flex justify-center gap-8 mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex flex-col items-center"
                        >
                            <div className="bg-blue-100 p-6 rounded-full border-4 border-blue-500 mb-4">
                                <Database size={48} className="text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-700">Relational (SQL)</h3>
                            <p className="text-sm text-slate-500 max-w-[150px]">Structured Tables</p>
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col items-center"
                        >
                            <div className="bg-green-100 p-6 rounded-full border-4 border-green-500 mb-4">
                                <FileJson size={48} className="text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-700">NoSQL</h3>
                            <p className="text-sm text-slate-500 max-w-[150px]">Flexible Documents</p>
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col items-center"
                        >
                            <div className="bg-purple-100 p-6 rounded-full border-4 border-purple-500 mb-4">
                                <Globe size={48} className="text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-700">Distributed</h3>
                            <p className="text-sm text-slate-500 max-w-[150px]">Spread Across World</p>
                        </motion.div>
                    </div>
                </div>
            )}

            {/* Step 1: SQL vs NoSQL Details */}
            {step === 1 && (
                <div className="flex w-full items-start justify-center gap-10">
                    {/* SQL Side */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="bg-white p-4 rounded-xl border-2 border-blue-200 shadow-sm w-1/2"
                    >
                        <h3 className="text-lg font-bold text-blue-600 mb-3 flex items-center gap-2">
                            <Database size={20} /> Relational (SQL)
                        </h3>
                        <div className="grid grid-cols-3 gap-1 text-xs border border-slate-300">
                            <div className="bg-slate-100 p-1 font-bold border-b border-r border-slate-300">ID</div>
                            <div className="bg-slate-100 p-1 font-bold border-b border-r border-slate-300">Name</div>
                            <div className="bg-slate-100 p-1 font-bold border-b border-slate-300">Age</div>

                            <div className="p-1 border-r border-b border-slate-200">101</div>
                            <div className="p-1 border-r border-b border-slate-200">Alice</div>
                            <div className="p-1 border-b border-slate-200">20</div>

                            <div className="p-1 border-r border-slate-200">102</div>
                            <div className="p-1 border-r border-slate-200">Bob</div>
                            <div className="p-1 border-slate-200">22</div>
                        </div>
                        <p className="mt-2 text-xs text-slate-500 italic">Strict Rows & Columns. Like Excel.</p>
                    </motion.div>

                    {/* NoSQL Side */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="bg-white p-4 rounded-xl border-2 border-green-200 shadow-sm w-1/2 relative"
                    >
                        <h3 className="text-lg font-bold text-green-600 mb-3 flex items-center gap-2">
                            <FileJson size={20} /> NoSQL
                        </h3>
                        {/* Floating Documents */}
                        <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="bg-yellow-50 p-2 border border-yellow-200 rounded text-xs font-mono mb-2 shadow-sm rotate-2"
                        >
                            {`{ "name": "Alice", "hobbies": ["Art"] }`}
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5 }}
                            className="bg-pink-50 p-2 border border-pink-200 rounded text-xs font-mono shadow-sm -rotate-1"
                        >
                            {`{ "id": 102, "active": true }`}
                        </motion.div>
                        <p className="mt-2 text-xs text-slate-500 italic">Flexible JSON. Like a Scrapbook.</p>
                    </motion.div>
                </div>
            )}

            {/* Step 2: Distributed Database */}
            {step === 2 && (
                <div className="w-full flex-col items-center">
                    <motion.div className="flex justify-center items-center gap-12 relative">
                        {/* Central Data */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0">
                            <motion.div
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="w-32 h-32 rounded-full bg-purple-100"
                            />
                        </div>

                        {/* Servers */}
                        <ServerNode label="US Server" delay={0} />
                        <ServerNode label="India Server" delay={0.2} />
                        <ServerNode label="UK Server" delay={0.4} />
                    </motion.div>
                    <div className="mt-8 text-center bg-purple-50 p-4 rounded-xl border border-purple-200">
                        <h3 className="font-bold text-purple-700 mb-1">Distributed Database</h3>
                        <p className="text-sm text-slate-600">
                            Data is copied across multiple locations. If India server fails, US server handles the request.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

const ServerNode = ({ label, delay }: { label: string, delay: number }) => (
    <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay }}
        className="z-10 bg-white p-4 rounded-xl border-2 border-slate-300 shadow-md flex flex-col items-center min-w-[100px]"
    >
        <Server size={32} className="text-slate-600 mb-2" />
        <span className="text-xs font-bold text-slate-700">{label}</span>
        <div className="mt-2 flex gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-75"></div>
        </div>
    </motion.div>
);
