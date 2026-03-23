"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BitsAndBytesAnimation: React.FC = () => {
    // Number of bytes to display (1 to 4)
    const [numBytes, setNumBytes] = useState(1);

    // The bit array representing the data (index 0 is Most Significant Bit)
    const [bits, setBits] = useState<number[]>(Array(8).fill(0));

    // Value for the input text block
    const [inputValue, setInputValue] = useState('0');

    // Total bits = numBytes * 8
    const totalBits = numBytes * 8;

    // Recalculate bit powers dynamically based on totalBits
    // E.g. for 8 bits: [128, 64, 32, 16, 8, 4, 2, 1]
    const bitValues = Array.from({ length: totalBits }, (_, i) => Math.pow(2, totalBits - 1 - i));

    // Max value representable by current bytes
    const maxValue = Math.pow(2, totalBits) - 1;

    // Calculate current decimal from bits to keep everything in sync
    const currentDecimalValue = bits.reduce((acc, bit, index) => acc + bit * bitValues[index], 0);

    // Sync input field when `bits` changes
    useEffect(() => {
        setInputValue(currentDecimalValue.toString());
    }, [bits, currentDecimalValue]);

    const handleAddByte = () => {
        if (numBytes < 4) {
            setNumBytes(prev => prev + 1);
            // Pad left with 8 zeros to maintain current value visually on the right
            setBits(prev => [...Array(8).fill(0), ...prev]);
        }
    };

    const handleRemoveByte = () => {
        if (numBytes > 1) {
            setNumBytes(prev => prev - 1);
            // Slice the last (prev - 1)*8 bits (remove the 8 most significant bits)
            setBits(prev => prev.slice(8));
        }
    };

    const toggleBit = (index: number) => {
        const newBits = [...bits];
        newBits[index] = newBits[index] === 0 ? 1 : 0;
        setBits(newBits);
    };

    // Parse input from text block and set the binary bits
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value.replace(/[^0-9]/g, ''); // Allow only numbers
        if (val === '') {
            setInputValue('');
            setBits(Array(totalBits).fill(0));
            return;
        }

        let num = parseInt(val, 10);
        let targetNumBytes = numBytes;

        // Auto-scale up to 4 bytes if number is too large
        if (num > 4294967295) {
            num = 4294967295;
            val = num.toString();
            targetNumBytes = 4;
        } else if (num > 16777215) {
            targetNumBytes = Math.max(targetNumBytes, 4);
        } else if (num > 65535) {
            targetNumBytes = Math.max(targetNumBytes, 3);
        } else if (num > 255) {
            targetNumBytes = Math.max(targetNumBytes, 2);
        }

        if (targetNumBytes !== numBytes) {
            setNumBytes(targetNumBytes);
        }

        setInputValue(val);

        // Convert decimal to binary array, padded to target Total Bits
        const targetTotalBits = targetNumBytes * 8;
        const binaryString = num.toString(2).padStart(targetTotalBits, '0');
        const newBits = binaryString.split('').map(b => parseInt(b, 10));
        setBits(newBits);
    };

    // Calculate sum string showing active bit values
    const activeValues = bits.map((b, i) => b === 1 ? bitValues[i] : 0).filter(v => v > 0);

    return (
        <div className="w-full bg-[#0f172a] rounded-2xl p-4 sm:p-6 lg:p-10 flex flex-col items-center justify-center font-sans shadow-2xl border border-slate-800 relative">

            {/* Header */}
            <div className="text-center mb-6 sm:mb-8 z-10">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-2 sm:mb-3 tracking-tight">
                    Interactive Memory: <span className="text-emerald-400">{numBytes} Byte{numBytes > 1 ? 's' : ''}</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-4">
                    Computers use tiny switches (bits) to represent data. Each byte holds 8 bits.
                </p>

                {/* Byte Controls */}
                <div className="flex items-center justify-center gap-3">
                    <button
                        onClick={handleRemoveByte}
                        disabled={numBytes === 1}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${numBytes === 1 ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-slate-700 text-slate-200 hover:bg-slate-600 active:scale-95'}`}
                    >
                        - Remove Byte
                    </button>
                    <button
                        onClick={handleAddByte}
                        disabled={numBytes === 4}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${numBytes === 4 ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 active:scale-95'}`}
                    >
                        + Add Byte
                    </button>
                </div>
            </div>

            {/* Input & Decimal Area */}
            <div className="w-full max-w-3xl flex flex-col items-center mb-8 relative z-10">
                <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700 shadow-inner w-full flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col flex-1 w-full">
                        <label htmlFor="decimal-input" className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">
                            Enter Decimal Number
                        </label>
                        <input
                            id="decimal-input"
                            type="text"
                            value={inputValue}
                            onChange={handleInputChange}
                            className="w-full bg-slate-950 border border-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-4 py-3 text-3xl font-mono font-bold text-white transition-all outline-none"
                            placeholder="0"
                        />
                        <div className="text-slate-500 text-xs mt-2 font-mono">
                            Max bits: <strong>{totalBits}</strong> | Max value: <strong>{maxValue.toLocaleString()}</strong>
                        </div>
                    </div>

                    <div className="hidden sm:flex text-slate-600">
                        <svg className="w-8 h-8 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                    </div>

                    <div className="flex flex-col flex-1 w-full items-start sm:items-end">
                        <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">
                            Binary Output
                        </span>
                        <div className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 min-h-[58px] flex items-center justify-start sm:justify-end overflow-x-auto custom-scrollbar">
                            <span className="text-emerald-400 font-mono text-xl sm:text-2xl font-bold tracking-[0.2em]">
                                {bits.join('')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Formula Breakdown showing how binary converts back to decimal */}
                <div className="mt-4 text-center px-4">
                    <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-400 font-mono max-h-24 overflow-y-auto custom-scrollbar">
                        {activeValues.length > 0 ? (
                            <AnimatePresence mode="popLayout">
                                {bits.map((bit, index) => {
                                    if (bit === 0) return null;
                                    return (
                                        <motion.div
                                            key={`formula-${index}`}
                                            layout
                                            initial={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.5 }}
                                            className="flex items-center text-emerald-400/80"
                                        >
                                            <span>{bitValues[index].toLocaleString()}</span>
                                            {activeValues.indexOf(bitValues[index]) !== activeValues.length - 1 && (
                                                <span className="text-slate-600 mx-1">+</span>
                                            )}
                                        </motion.div>
                                    );
                                })}
                                <motion.div layout className="text-slate-300 ml-2 font-bold bg-slate-800 px-2 py-0.5 rounded">
                                    = {currentDecimalValue.toLocaleString()}
                                </motion.div>
                            </AnimatePresence>
                        ) : (
                            <motion.span animate={{ opacity: 0.5 }}>0 = 0</motion.span>
                        )}
                    </div>
                </div>
            </div>

            {/* Interactive Grid of Bits */}
            <div className="w-full flex flex-col gap-6 z-10 overflow-x-auto custom-scrollbar pb-4 items-center">
                {/* Map over bytes so we can visually group every 8 bits together */}
                {Array.from({ length: numBytes }).map((_, byteIndex) => {
                    // Extract exactly the 8 bits for the current byte
                    const byteBitsStart = byteIndex * 8;
                    const byteBitsEnd = byteBitsStart + 8;
                    const currentByteBits = bits.slice(byteBitsStart, byteBitsEnd);

                    return (
                        <div key={`byte-${byteIndex}`} className="flex flex-col items-center bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 min-w-max">
                            <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3">
                                Byte {numBytes - byteIndex}
                            </div>
                            <div className="flex flex-row gap-2 sm:gap-3">
                                {currentByteBits.map((bit, localIndex) => {
                                    const globalIndex = byteBitsStart + localIndex;
                                    const val = bitValues[globalIndex];

                                    // Use smaller blocks if we have 3-4 bytes to fit on screens better
                                    const sizeClasses = numBytes >= 3
                                        ? "w-8 h-10 sm:w-10 sm:h-12 text-lg sm:text-xl rounded-lg"
                                        : "w-10 h-12 sm:w-14 sm:h-16 text-xl sm:text-2xl rounded-xl";

                                    return (
                                        <div key={globalIndex} className="flex flex-col items-center gap-2">
                                            {/* Value above bit */}
                                            <div
                                                className={`font-mono text-[9px] sm:text-[11px] font-semibold transition-colors duration-300 ${bit === 1 ? 'text-emerald-400' : 'text-slate-500'}`}
                                                title={`2^${totalBits - 1 - globalIndex}`}
                                            >
                                                {val > 9999 ? '...' : val}
                                            </div>

                                            {/* Clickable Bit */}
                                            <motion.button
                                                onClick={() => toggleBit(globalIndex)}
                                                whileHover={{ scale: 1.05, y: -2 }}
                                                whileTap={{ scale: 0.95 }}
                                                className={`relative flex items-center justify-center font-bold font-mono transition-all duration-300 border-[1.5px] ${sizeClasses} ${bit === 1
                                                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                                    : 'bg-slate-800 border-slate-600 text-slate-500 shadow-sm hover:border-slate-500 hover:bg-slate-700'
                                                    }`}
                                            >
                                                <AnimatePresence mode="wait">
                                                    <motion.span
                                                        key={`bit-val-${globalIndex}-${bit}`}
                                                        initial={{ opacity: 0, y: bit === 1 ? 5 : -5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: bit === 1 ? -5 : 5 }}
                                                        transition={{ duration: 0.15 }}
                                                    >
                                                        {bit}
                                                    </motion.span>
                                                </AnimatePresence>
                                            </motion.button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                    height: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #334155;
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #475569;
                }
            `}</style>
        </div>
    );
};

export default BitsAndBytesAnimation;
