import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchButton } from './SketchyUI';
import { ArrowRight, ArrowUp, Lock, Unlock, ArrowDown, ArrowLeft } from 'lucide-react';

const MemoryBox: React.FC<{ char: string, index: number, isNull: boolean, isHighlighted?: boolean }> = ({ char, index, isNull, isHighlighted = false }) => (
    <motion.div 
        className="flex flex-col items-center group"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
        <motion.span 
            className="text-[10px] sm:text-xs text-gray-400 font-mono mb-0.5 sm:mb-1"
            animate={{ opacity: isHighlighted ? 1 : 0.6 }}
        >
            {1000 + index}
        </motion.span>
        <motion.div 
            className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-2 border-black flex items-center justify-center font-bold text-sm sm:text-lg md:text-xl shadow-sketch rounded-sm
                ${isNull ? 'bg-red-100 text-red-600 border-dashed' : 'bg-white'}
            `}
            animate={{
                scale: isHighlighted ? 1.15 : 1,
                backgroundColor: isHighlighted ? (isNull ? '#fecaca' : '#fef08a') : (isNull ? '#fee2e2' : '#fff'),
                boxShadow: isHighlighted ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 4px rgba(0,0,0,0.1)'
            }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            whileHover={{ y: -4 }}
        >
            {char}
            {isNull && (
                <motion.span
                    className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            )}
        </motion.div>
        <motion.span 
            className="text-[10px] sm:text-xs font-bold font-mono mt-0.5 sm:mt-1 text-blue-600"
            animate={{ opacity: isHighlighted ? 1 : 0.7 }}
        >
            {index}
        </motion.span>
    </motion.div>
);

// 1. String Memory & Null Terminator (Enhanced with better animations)
export const StringMemoryView: React.FC = () => {
    const str = "HELLO";
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [clickedIndex, setClickedIndex] = useState<number | null>(null);

    return (
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full px-2 sm:px-0">
            <div className="flex items-end gap-0.5 sm:gap-1 overflow-x-auto p-2 sm:p-4 max-w-full relative w-full justify-center">
                {str.split('').map((char, i) => (
                    <div 
                        key={i} 
                        onMouseEnter={() => setHoveredIndex(i)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onClick={() => setClickedIndex(clickedIndex === i ? null : i)}
                        className="cursor-pointer relative"
                    >
                        <MemoryBox 
                            char={char} 
                            index={i} 
                            isNull={false} 
                            isHighlighted={hoveredIndex === i || clickedIndex === i}
                        />
                        {(hoveredIndex === i || clickedIndex === i) && (
                            <motion.div
                                initial={{ opacity: 0, y: -8, scale: 0.8 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.8 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded shadow-lg whitespace-nowrap z-10 pointer-events-none"
                            >
                                <div className="font-bold">Index: {i}</div>
                                <div className="text-[9px] sm:text-[10px] opacity-80">Address: {1000 + i}</div>
                            </motion.div>
                        )}
                    </div>
                ))}
                {/* Null Terminator */}
                <div 
                    onMouseEnter={() => setHoveredIndex(str.length)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => setClickedIndex(clickedIndex === str.length ? null : str.length)}
                    className="cursor-pointer relative"
                >
                    <MemoryBox 
                        char="\0" 
                        index={str.length} 
                        isNull={true} 
                        isHighlighted={hoveredIndex === str.length || clickedIndex === str.length}
                    />
                    {(hoveredIndex === str.length || clickedIndex === str.length) && (
                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.8 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded shadow-lg whitespace-nowrap z-10 pointer-events-none"
                        >
                            <div className="font-bold">End Marker (\0)</div>
                            <div className="text-[9px] sm:text-[10px] opacity-80">Stops reading here!</div>
                        </motion.div>
                    )}
                </div>
            </div>
            <motion.p 
                className="text-xs sm:text-sm bg-yellow-50 p-2 sm:p-3 border border-black transform rotate-1 rounded font-hand shadow-sm mx-2 sm:mx-0 text-center"
                animate={{ rotate: [1, -1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
                Strings are just Arrays of Characters ending with a <strong className="text-red-600">\0 (Null Character)</strong>!
            </motion.p>
        </div>
    );
};

// 2. String vs Char Array (Enhanced with better animations)
export const StringVsCharArray: React.FC = () => {
    const [showGarbage, setShowGarbage] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    
    const garbageChars = ['?', 'X', '�', '!'];
    
    const toggleGarbage = () => {
        if (!showGarbage) {
            setIsAnimating(true);
            setShowGarbage(true);
            setTimeout(() => setIsAnimating(false), 1000);
        } else {
            setShowGarbage(false);
        }
    };
    
    return (
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full px-2 sm:px-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 w-full">
                <motion.div 
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h4 className="font-bold mb-2 sm:mb-3 font-hand text-sm sm:text-base">Character Array</h4>
                    <div className="flex gap-0.5 sm:gap-1 justify-center">
                        {['A', 'B', 'C'].map((char, i) => (
                            <motion.div 
                                key={i}
                                className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black flex items-center justify-center bg-gray-50 text-sm sm:text-base"
                                whileHover={{ scale: 1.1, y: -2 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                {char}
                            </motion.div>
                        ))}
                        <AnimatePresence>
                            {showGarbage && garbageChars.map((garbage, i) => (
                                <motion.div
                                    key={`garbage-${i}`}
                                    initial={{ opacity: 0, scale: 0, x: -20 }}
                                    animate={{ 
                                        opacity: 1, 
                                        scale: 1, 
                                        x: 0,
                                        backgroundColor: isAnimating ? '#fee2e2' : '#fecaca'
                                    }}
                                    exit={{ opacity: 0, scale: 0 }}
                                    transition={{ 
                                        delay: i * 0.15,
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 20
                                    }}
                                    className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-red-500 flex items-center justify-center bg-red-100 text-red-600 font-bold text-sm sm:text-base"
                                >
                                    {garbage}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <motion.p 
                        className="text-[10px] sm:text-xs text-red-500 mt-2 font-bold font-hand text-center px-2"
                        animate={{ opacity: showGarbage ? [1, 0.7, 1] : 1 }}
                        transition={{ duration: 1.5, repeat: showGarbage ? Infinity : 0 }}
                    >
                        Where does it end? Computer doesn't know!
                    </motion.p>
                </motion.div>
                
                <motion.div 
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h4 className="font-bold mb-2 sm:mb-3 font-hand text-sm sm:text-base">String</h4>
                    <div className="flex gap-0.5 sm:gap-1 justify-center">
                        {['A', 'B', 'C'].map((char, i) => (
                            <motion.div 
                                key={i}
                                className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black flex items-center justify-center bg-white text-sm sm:text-base"
                                whileHover={{ scale: 1.1, y: -2 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                {char}
                            </motion.div>
                        ))}
                        <motion.div 
                            className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-black bg-red-100 text-red-600 flex items-center justify-center font-mono font-bold text-xs sm:text-sm"
                            animate={{ 
                                scale: [1, 1.1, 1],
                                boxShadow: ['0 0 0 rgba(239,68,68,0)', '0 0 10px rgba(239,68,68,0.5)', '0 0 0 rgba(239,68,68,0)']
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            whileHover={{ scale: 1.15 }}
                        >
                            \0
                        </motion.div>
                    </div>
                    <p className="text-[10px] sm:text-xs text-green-600 mt-2 font-bold font-hand text-center px-2">Stops exactly here (\0).</p>
                </motion.div>
            </div>
            <SketchButton onClick={toggleGarbage}>
                {showGarbage ? 'Hide' : 'Show'} What Happens Without \0
            </SketchButton>
            {showGarbage && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-2 w-full px-2"
                >
                    <motion.p 
                        className="text-[10px] sm:text-xs text-red-600 font-hand text-center max-w-md font-bold px-2"
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        ⚠️ Without \0, printing continues past the data and shows garbage memory!
                    </motion.p>
                    <motion.div
                        className="w-full max-w-md h-1 bg-red-200 rounded-full overflow-hidden"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="h-full bg-red-500"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

// 3. Interactive String Operations (Expanded)
export const StringOperations: React.FC = () => {
    const [mode, setMode] = useState<'LENGTH' | 'PALINDROME' | 'CONCATENATE' | 'COMPARE' | 'COPY'>('LENGTH');
    const [text, setText] = useState("HELLO");
    const [text2, setText2] = useState("WORLD");
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [secondIndex, setSecondIndex] = useState<number | null>(null);
    const [message, setMessage] = useState("Ready");
    const [isBusy, setIsBusy] = useState(false);
    const [result, setResult] = useState<string>("");

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const runLength = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Counting characters...");
        setResult("");
        
        for(let i=0; i<=text.length; i++) {
            setActiveIndex(i);
            if(i === text.length) {
                setMessage(`Found \\0 at index ${i}. Length is ${i}!`);
            } else {
                setMessage(`Count: ${i+1}`);
            }
            await sleep(600);
        }
        setIsBusy(false);
    };

    const runPalindrome = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Checking Palindrome...");
        setResult("");
        
        let left = 0;
        let right = text.length - 1;
        let isPal = true;

        while(left <= right) {
            setActiveIndex(left);
            setSecondIndex(right);
            setMessage(`Comparing ${text[left]} vs ${text[right]}...`);
            await sleep(800);

            if(text[left] !== text[right]) {
                setMessage("Mismatch! Not a palindrome.");
                isPal = false;
                break;
            }
            left++;
            right--;
        }

        if(isPal) setMessage("Match! It is a Palindrome. 🎉");
        setActiveIndex(null);
        setSecondIndex(null);
        setIsBusy(false);
    };

    const runConcatenate = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Concatenating...");
        setResult("");
        setActiveIndex(null);
        setSecondIndex(null);
        
        let resultStr = text;
        for(let i = 0; i <= text2.length; i++) {
            if(i < text2.length) {
                setSecondIndex(i);
                setMessage(`Copying '${text2[i]}'...`);
                resultStr += text2[i];
                setResult(resultStr);
            } else {
                setMessage("Adding \\0...");
                setResult(resultStr + "\\0");
            }
            await sleep(600);
        }
        setMessage(`Result: "${resultStr}"`);
        setSecondIndex(null);
        setIsBusy(false);
    };

    const runCompare = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Comparing strings...");
        setResult("");
        
        const minLen = Math.min(text.length, text2.length);
        for(let i = 0; i <= minLen; i++) {
            setActiveIndex(i < text.length ? i : null);
            setSecondIndex(i < text2.length ? i : null);
            
            if(i === minLen) {
                if(text.length === text2.length) {
                    setMessage("Strings are equal! ✓");
                } else {
                    setMessage(`Different lengths. Not equal.`);
                }
                break;
            }
            
            setMessage(`Comparing '${text[i]}' vs '${text2[i]}'...`);
            await sleep(700);
            
            if(text[i] !== text2[i]) {
                setMessage(`Mismatch at index ${i}! Not equal.`);
                break;
            }
        }
        setActiveIndex(null);
        setSecondIndex(null);
        setIsBusy(false);
    };

    const runCopy = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Copying string...");
        setResult("");
        setActiveIndex(null);
        setSecondIndex(null);
        
        let copied = "";
        for(let i = 0; i <= text.length; i++) {
            if(i < text.length) {
                setActiveIndex(i);
                setMessage(`Copying '${text[i]}'...`);
                copied += text[i];
                setResult(copied);
            } else {
                setMessage("Adding \\0...");
                setResult(copied + "\\0");
            }
            await sleep(600);
        }
        setMessage(`Copied: "${copied}"`);
        setActiveIndex(null);
        setIsBusy(false);
    };

    const getDisplayText = () => {
        if(mode === 'CONCATENATE' || mode === 'COMPARE') {
            return { text1: text, text2: text2 };
        }
        return { text1: text, text2: null };
    };

    const { text1, text2: displayText2 } = getDisplayText();

    return (
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full px-2 sm:px-0">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-4 justify-center px-2">
                <SketchButton onClick={() => { setMode('LENGTH'); setText("HELLO"); }} variant={mode === 'LENGTH' ? 'primary' : 'neutral'}>Length</SketchButton>
                <SketchButton onClick={() => { setMode('PALINDROME'); setText("RACECAR"); }} variant={mode === 'PALINDROME' ? 'primary' : 'neutral'}>Palindrome</SketchButton>
                <SketchButton onClick={() => { setMode('CONCATENATE'); setText("HELLO"); setText2("WORLD"); }} variant={mode === 'CONCATENATE' ? 'primary' : 'neutral'}>Concat</SketchButton>
                <SketchButton onClick={() => { setMode('COMPARE'); setText("HELLO"); setText2("WORLD"); }} variant={mode === 'COMPARE' ? 'primary' : 'neutral'}>Compare</SketchButton>
                <SketchButton onClick={() => { setMode('COPY'); setText("HELLO"); }} variant={mode === 'COPY' ? 'primary' : 'neutral'}>Copy</SketchButton>
            </div>

            <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
                {/* First string */}
                <div className="text-base sm:text-lg md:text-xl font-bold font-mono tracking-wider sm:tracking-widest bg-white px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 border-2 border-black rounded shadow-sketch flex gap-1 sm:gap-2 relative overflow-x-auto w-full max-w-full justify-center">
                    {text1.split('').map((char, i) => (
                        <motion.div 
                            key={i} 
                            className="relative"
                            layout
                        >
                            <motion.div 
                                animate={{ 
                                    scale: (i === activeIndex || i === secondIndex) ? 1.25 : 1,
                                    backgroundColor: (i === activeIndex || i === secondIndex) ? '#fef08a' : '#fff',
                                    boxShadow: (i === activeIndex || i === secondIndex) ? '0 4px 12px rgba(0,0,0,0.2)' : '0 0 0 rgba(0,0,0,0)',
                                    zIndex: (i === activeIndex || i === secondIndex) ? 10 : 1
                                }}
                                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center border-2 border-gray-400 rounded font-bold text-sm sm:text-base"
                            >
                                {char}
                            </motion.div>
                            {i === activeIndex && (
                                <motion.div 
                                    layoutId="pointer-main"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 text-blue-500 font-bold z-20"
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                >
                                    <ArrowDown size={20} className="sm:w-7 sm:h-7" />
                                    <span className="text-[10px] sm:text-xs block text-center mt-0.5 sm:mt-1 bg-blue-500 text-white px-1 rounded">i</span>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                    <motion.div 
                        className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center border-2 border-dashed border-red-400 text-red-400 rounded font-bold text-xs sm:text-sm"
                        animate={{ 
                            scale: activeIndex === text1.length ? 1.2 : 1,
                            backgroundColor: activeIndex === text1.length ? '#fee2e2' : 'transparent',
                            boxShadow: activeIndex === text1.length ? '0 0 15px rgba(239,68,68,0.5)' : '0 0 0 rgba(0,0,0,0)'
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    >
                        \0
                    </motion.div>
                </div>

                {/* Second string (for compare/concat) */}
                {displayText2 && (
                    <motion.div 
                        className="text-base sm:text-lg md:text-xl font-bold font-mono tracking-wider sm:tracking-widest bg-white px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 border-2 border-black rounded shadow-sketch flex gap-1 sm:gap-2 relative overflow-x-auto w-full max-w-full justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        {displayText2.split('').map((char, i) => (
                            <motion.div 
                                key={i} 
                                className="relative"
                                layout
                            >
                                <motion.div 
                                    animate={{ 
                                        scale: i === secondIndex ? 1.25 : 1,
                                        backgroundColor: i === secondIndex ? '#93c5fd' : '#fff',
                                        boxShadow: i === secondIndex ? '0 4px 12px rgba(0,0,0,0.2)' : '0 0 0 rgba(0,0,0,0)',
                                        zIndex: i === secondIndex ? 10 : 1
                                    }}
                                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                                    className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center border-2 border-gray-400 rounded font-bold text-sm sm:text-base"
                                >
                                    {char}
                                </motion.div>
                                {i === secondIndex && (
                                    <motion.div 
                                        layoutId="pointer-second"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 text-green-500 font-bold z-20"
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    >
                                        <ArrowDown size={20} className="sm:w-7 sm:h-7" />
                                        <span className="text-[10px] sm:text-xs block text-center mt-0.5 sm:mt-1 bg-green-500 text-white px-1 rounded">j</span>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                        <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center border-2 border-dashed border-red-400 text-red-400 rounded font-bold text-xs sm:text-sm">
                            \0
                        </div>
                    </motion.div>
                )}

                {/* Result (for concat/copy) */}
                {result && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="text-base sm:text-lg md:text-xl font-bold font-mono tracking-wider sm:tracking-widest bg-green-50 px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 border-2 border-green-500 rounded shadow-sketch flex gap-1 sm:gap-2 relative overflow-x-auto w-full max-w-full justify-center"
                    >
                        <motion.div
                            className="absolute -top-2 sm:-top-3 left-2 sm:left-4 bg-green-500 text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded font-bold"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            Result
                        </motion.div>
                        {result.split('').map((char, i) => (
                            <motion.div 
                                key={i} 
                                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center border-2 border-gray-400 rounded bg-white font-bold text-sm sm:text-base"
                                initial={{ opacity: 0, scale: 0, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ 
                                    delay: i * 0.1,
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 20
                                }}
                            >
                                {char}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>

            <motion.p 
                className="h-6 sm:h-8 font-bold text-blue-600 font-hand text-sm sm:text-base md:text-lg text-center min-h-[1.5rem] sm:min-h-[2rem] px-2"
                key={message}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {message}
            </motion.p>

            <SketchButton 
                onClick={
                    mode === 'LENGTH' ? runLength :
                    mode === 'PALINDROME' ? runPalindrome :
                    mode === 'CONCATENATE' ? runConcatenate :
                    mode === 'COMPARE' ? runCompare :
                    runCopy
                } 
                disabled={isBusy}
            >
                {isBusy ? 'Running...' : 'Run Animation'}
            </SketchButton>
        </div>
    );
};

// 5. String Reverse (Two-pointer visualization with enhanced animations)
export const StringReverse: React.FC = () => {
    const [text, setText] = useState("HELLO");
    const [left, setLeft] = useState<number | null>(null);
    const [right, setRight] = useState<number | null>(null);
    const [message, setMessage] = useState("Ready");
    const [isBusy, setIsBusy] = useState(false);
    const [chars, setChars] = useState<string[]>([]);
    const [swapping, setSwapping] = useState(false);

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const runReverse = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Reversing string...");
        const arr = text.split('');
        setChars([...arr]);
        
        let l = 0;
        let r = arr.length - 1;

        while(l < r) {
            setLeft(l);
            setRight(r);
            setMessage(`Comparing positions ${l} and ${r}...`);
            await sleep(600);
            
            setMessage(`Swapping '${arr[l]}' ↔ '${arr[r]}'...`);
            setSwapping(true);
            await sleep(400);

            // Swap
            const temp = arr[l];
            arr[l] = arr[r];
            arr[r] = temp;
            setChars([...arr]);
            setSwapping(false);
            await sleep(400);

            l++;
            r--;
        }

        setMessage(`✓ Reversed: "${arr.join('')}"`);
        setLeft(null);
        setRight(null);
        setIsBusy(false);
    };

    return (
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full px-2 sm:px-0">
            <div className="text-base sm:text-lg md:text-xl font-bold font-mono tracking-wider sm:tracking-widest bg-white px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 border-2 border-black rounded shadow-sketch flex gap-1 sm:gap-2 relative overflow-x-auto w-full max-w-full justify-center">
                {(chars.length > 0 ? chars : text.split('')).map((char, i) => {
                    const isLeft = i === left;
                    const isRight = i === right;
                    const isSwapping = swapping && (isLeft || isRight);
                    
                    return (
                        <motion.div 
                            key={`${char}-${i}`} 
                            className="relative"
                            layout
                            initial={false}
                        >
                            <motion.div 
                                animate={{ 
                                    scale: isSwapping ? 1.4 : (isLeft || isRight) ? 1.25 : 1,
                                    backgroundColor: isSwapping ? '#fbbf24' : isLeft ? '#fef08a' : isRight ? '#93c5fd' : '#fff',
                                    rotate: isSwapping ? [0, 180, 360] : (isLeft || isRight) ? [0, 5, -5, 0] : 0,
                                    y: isSwapping ? -15 : 0,
                                    boxShadow: (isLeft || isRight) ? '0 4px 12px rgba(0,0,0,0.3)' : '0 0 0 rgba(0,0,0,0)',
                                    zIndex: (isLeft || isRight) ? 10 : 1
                                }}
                                transition={{ 
                                    rotate: { duration: 0.6, ease: "easeInOut" },
                                    scale: { type: "spring", stiffness: 400, damping: 20 },
                                    y: { type: "spring", stiffness: 300, damping: 20 }
                                }}
                                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center border-2 border-gray-400 rounded font-bold text-sm sm:text-base"
                            >
                                {char}
                            </motion.div>
                            {isLeft && (
                                <motion.div 
                                    layoutId="pointer-left"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 text-blue-500 font-bold z-20"
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                >
                                    <ArrowDown size={20} className="sm:w-7 sm:h-7" />
                                    <span className="text-[10px] sm:text-xs block text-center mt-0.5 sm:mt-1 bg-blue-500 text-white px-1 rounded">L</span>
                                </motion.div>
                            )}
                            {isRight && (
                                <motion.div 
                                    layoutId="pointer-right"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 text-green-500 font-bold z-20"
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                >
                                    <ArrowDown size={20} className="sm:w-7 sm:h-7" />
                                    <span className="text-[10px] sm:text-xs block text-center mt-0.5 sm:mt-1 bg-green-500 text-white px-1 rounded">R</span>
                                </motion.div>
                            )}
                            {/* Connection line between swapping elements */}
                            {swapping && isLeft && right !== null && (
                                <motion.svg
                                    className="absolute inset-0 pointer-events-none z-5"
                                    style={{ width: '100%', height: '100%' }}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <motion.line
                                        x1="50%"
                                        y1="50%"
                                        x2={`${((right - left) * 100) / (right - left + 1)}%`}
                                        y2="50%"
                                        stroke="#fbbf24"
                                        strokeWidth="3"
                                        strokeDasharray="5,5"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </motion.svg>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            <motion.p 
                className="h-6 sm:h-8 font-bold text-blue-600 font-hand text-sm sm:text-base md:text-lg text-center min-h-[1.5rem] sm:min-h-[2rem] px-2"
                key={message}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {message}
            </motion.p>

            <SketchButton onClick={runReverse} disabled={isBusy}>
                {isBusy ? 'Running...' : 'Reverse String'}
            </SketchButton>
        </div>
    );
};

// 6. Anagram Checker (Enhanced with character highlighting)
export const AnagramChecker: React.FC = () => {
    const [str1, setStr1] = useState("LISTEN");
    const [str2, setStr2] = useState("SILENT");
    const [freq1, setFreq1] = useState<Record<string, number>>({});
    const [freq2, setFreq2] = useState<Record<string, number>>({});
    const [message, setMessage] = useState("Ready");
    const [isBusy, setIsBusy] = useState(false);
    const [isAnagram, setIsAnagram] = useState<boolean | null>(null);
    const [activeChar1, setActiveChar1] = useState<number | null>(null);
    const [activeChar2, setActiveChar2] = useState<number | null>(null);
    const [comparingChar, setComparingChar] = useState<string | null>(null);

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const runAnagramCheck = async () => {
        if(isBusy) return;
        setIsBusy(true);
        setMessage("Checking for anagram...");
        setIsAnagram(null);
        setActiveChar1(null);
        setActiveChar2(null);
        setComparingChar(null);
        
        // Count frequencies
        const f1: Record<string, number> = {};
        const f2: Record<string, number> = {};
        
        for(let i = 0; i < str1.length; i++) {
            const char = str1[i].toUpperCase();
            setActiveChar1(i);
            f1[char] = (f1[char] || 0) + 1;
            setFreq1({...f1});
            setMessage(`Counting '${char}' in string 1... (${f1[char]}x)`);
            await sleep(500);
        }
        setActiveChar1(null);

        for(let i = 0; i < str2.length; i++) {
            const char = str2[i].toUpperCase();
            setActiveChar2(i);
            f2[char] = (f2[char] || 0) + 1;
            setFreq2({...f2});
            setMessage(`Counting '${char}' in string 2... (${f2[char]}x)`);
            await sleep(500);
        }
        setActiveChar2(null);

        // Compare frequencies
        setMessage("Comparing frequencies...");
        await sleep(600);

        const allChars = new Set([...Object.keys(f1), ...Object.keys(f2)]);
        let match = true;
        
        for(const char of allChars) {
            setComparingChar(char);
            await sleep(400);
            if(f1[char] !== f2[char]) {
                match = false;
                setMessage(`Mismatch! '${char}' appears ${f1[char] || 0}x vs ${f2[char] || 0}x`);
                break;
            }
        }
        setComparingChar(null);

        setIsAnagram(match);
        setMessage(match ? "✓ They are anagrams!" : "✗ Not anagrams - different character counts");
        setIsBusy(false);
    };

    const getFrequencyDisplay = (freq: Record<string, number>) => {
        const sorted = Object.entries(freq).sort();
        return sorted.length > 0 ? sorted : [];
    };

    return (
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full px-2 sm:px-0">
            <div className="flex flex-col md:flex-row gap-3 sm:gap-4 w-full">
                <div className="flex-1">
                    <p className="text-xs sm:text-sm font-bold mb-2 text-center">String 1: "{str1}"</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                        {str1.split('').map((char, i) => (
                            <motion.div 
                                key={i} 
                                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border-2 border-black flex items-center justify-center bg-white font-bold text-sm sm:text-base"
                                animate={{
                                    scale: activeChar1 === i ? 1.3 : 1,
                                    backgroundColor: activeChar1 === i ? '#fef08a' : '#fff',
                                    boxShadow: activeChar1 === i ? '0 4px 12px rgba(0,0,0,0.3)' : '0 0 0 rgba(0,0,0,0)',
                                    zIndex: activeChar1 === i ? 10 : 1
                                }}
                                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            >
                                {char}
                            </motion.div>
                        ))}
                    </div>
                </div>
                <div className="flex-1">
                    <p className="text-xs sm:text-sm font-bold mb-2 text-center">String 2: "{str2}"</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                        {str2.split('').map((char, i) => (
                            <motion.div 
                                key={i} 
                                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border-2 border-black flex items-center justify-center bg-white font-bold text-sm sm:text-base"
                                animate={{
                                    scale: activeChar2 === i ? 1.3 : 1,
                                    backgroundColor: activeChar2 === i ? '#93c5fd' : '#fff',
                                    boxShadow: activeChar2 === i ? '0 4px 12px rgba(0,0,0,0.3)' : '0 0 0 rgba(0,0,0,0)',
                                    zIndex: activeChar2 === i ? 10 : 1
                                }}
                                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            >
                                {char}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {(Object.keys(freq1).length > 0 || Object.keys(freq2).length > 0) && (
                <motion.div 
                    className="flex flex-col md:flex-row gap-3 sm:gap-4 w-full"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex-1">
                        <p className="text-[10px] sm:text-xs font-bold mb-2 text-center">Frequencies 1:</p>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                            {getFrequencyDisplay(freq1).map(([char, count]) => {
                                const isMatch = freq2[char] === count;
                                const isComparing = comparingChar === char;
                                return (
                                    <motion.div 
                                        key={char}
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ 
                                            scale: isComparing ? 1.15 : 1,
                                            rotate: 0,
                                            backgroundColor: isComparing ? '#fbbf24' : (isMatch ? '#dcfce7' : '#fff'),
                                            borderColor: isComparing ? '#f59e0b' : (isMatch ? '#16a34a' : '#000')
                                        }}
                                        transition={{ 
                                            scale: { type: "spring", stiffness: 400, damping: 20 },
                                            rotate: { duration: 0.5 }
                                        }}
                                        className={`px-2 sm:px-3 py-0.5 sm:py-1 border-2 rounded font-bold text-xs sm:text-sm ${
                                            isMatch ? 'bg-green-100' : 'bg-white'
                                        }`}
                                    >
                                        {char}: {count}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex-1">
                        <p className="text-[10px] sm:text-xs font-bold mb-2 text-center">Frequencies 2:</p>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                            {getFrequencyDisplay(freq2).map(([char, count]) => {
                                const isMatch = freq1[char] === count;
                                const isComparing = comparingChar === char;
                                return (
                                    <motion.div 
                                        key={char}
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ 
                                            scale: isComparing ? 1.15 : 1,
                                            rotate: 0,
                                            backgroundColor: isComparing ? '#fbbf24' : (isMatch ? '#dcfce7' : '#fff'),
                                            borderColor: isComparing ? '#f59e0b' : (isMatch ? '#16a34a' : '#000')
                                        }}
                                        transition={{ 
                                            scale: { type: "spring", stiffness: 400, damping: 20 },
                                            rotate: { duration: 0.5 }
                                        }}
                                        className={`px-2 sm:px-3 py-0.5 sm:py-1 border-2 rounded font-bold text-xs sm:text-sm ${
                                            isMatch ? 'bg-green-100' : 'bg-white'
                                        }`}
                                    >
                                        {char}: {count}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            )}

            {isAnagram !== null && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                    animate={{ 
                        opacity: 1, 
                        scale: [1, 1.1, 1],
                        rotate: 0
                    }}
                    transition={{ 
                        scale: { duration: 0.6, times: [0, 0.5, 1] },
                        rotate: { duration: 0.4 }
                    }}
                    className={`px-4 sm:px-6 py-2 sm:py-3 border-2 border-black rounded font-bold text-sm sm:text-base md:text-lg shadow-lg ${
                        isAnagram ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500'
                    }`}
                >
                    {isAnagram ? '✓ Anagrams!' : '✗ Not Anagrams'}
                </motion.div>
            )}

            <motion.p 
                className="h-6 sm:h-8 font-bold text-blue-600 font-hand text-sm sm:text-base md:text-lg text-center min-h-[1.5rem] sm:min-h-[2rem] px-2"
                key={message}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {message}
            </motion.p>

            <SketchButton onClick={runAnagramCheck} disabled={isBusy}>
                {isBusy ? 'Running...' : 'Check Anagram'}
            </SketchButton>
        </div>
    );
};

// 4. Mutable vs Immutable (Enhanced with smooth animations)
export const MutableVsImmutable: React.FC = () => {
    const [isMutable, setIsMutable] = useState(true);
    const [strValue, setStrValue] = useState("Cat");
    const [address, setAddress] = useState(1000);
    const [isChanging, setIsChanging] = useState(false);

    const changeString = async () => {
        setIsChanging(true);
        await new Promise(r => setTimeout(r, 300));
        
        if (isMutable) {
            // Mutable: Change in place
            setStrValue("Bat");
        } else {
            // Immutable: Create new at different address
            setAddress(prev => prev + 500);
            setStrValue("Bat");
        }
        
        await new Promise(r => setTimeout(r, 200));
        setIsChanging(false);
    };

    const reset = () => {
        setStrValue("Cat");
        setAddress(1000);
        setIsChanging(false);
    };

    return (
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full border-2 border-black p-3 sm:p-4 bg-gray-50 rounded shadow-sm mx-2 sm:mx-0">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full justify-center">
                <motion.button 
                    onClick={() => { setIsMutable(true); reset(); }}
                    className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded border-2 border-black shadow-sm text-xs sm:text-sm ${isMutable ? 'bg-green-200' : 'bg-white'}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ 
                        backgroundColor: isMutable ? '#bbf7d0' : '#fff',
                        borderColor: isMutable ? '#16a34a' : '#000'
                    }}
                >
                    <Unlock size={14} className="sm:w-4 sm:h-4"/> <span className="whitespace-nowrap">Mutable (C/C++)</span>
                </motion.button>
                <motion.button 
                    onClick={() => { setIsMutable(false); reset(); }}
                    className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded border-2 border-black shadow-sm text-xs sm:text-sm ${!isMutable ? 'bg-blue-200' : 'bg-white'}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ 
                        backgroundColor: !isMutable ? '#bfdbfe' : '#fff',
                        borderColor: !isMutable ? '#2563eb' : '#000'
                    }}
                >
                    <Lock size={14} className="sm:w-4 sm:h-4"/> <span className="whitespace-nowrap">Immutable (Java)</span>
                </motion.button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 md:gap-8 mt-2 sm:mt-4 w-full">
                <div className="flex flex-col items-center">
                    <span className="font-bold mb-2 font-hand text-sm sm:text-base">Variable 's'</span>
                    <motion.div 
                        className="w-12 sm:w-14 md:w-16 h-10 sm:h-11 md:h-12 border-2 border-black bg-white flex items-center justify-center relative shadow-sm font-mono text-xs sm:text-sm"
                        animate={{ 
                            scale: isChanging ? 1.1 : 1,
                            borderColor: isChanging ? '#f59e0b' : '#000'
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    >
                        {address}
                        <motion.div
                            animate={{ x: isChanging ? [0, 5, 0] : 0 }}
                            transition={{ duration: 0.3, repeat: isChanging ? Infinity : 0 }}
                        >
                            <ArrowRight className="absolute -right-6 sm:-right-8 top-1/2 -translate-y-1/2 text-black" size={18} className="sm:w-6 sm:h-6"/>
                        </motion.div>
                    </motion.div>
                </div>

                <div className="relative w-full max-w-xs sm:w-64 sm:max-w-none h-24 sm:h-28 md:h-32 border-2 border-dashed border-gray-400 bg-white rounded p-2 sm:p-4 overflow-hidden">
                    <span className="absolute top-1 left-2 text-[10px] sm:text-xs text-gray-400 font-hand">Memory Heap</span>
                    
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={`${address}-${strValue}`}
                            initial={{ 
                                scale: 0, 
                                opacity: 0,
                                x: isMutable ? 0 : -50
                            }} 
                            animate={{ 
                                scale: 1, 
                                opacity: 1,
                                x: 0
                            }}
                            exit={{ 
                                scale: 0, 
                                opacity: 0,
                                x: isMutable ? 0 : 50
                            }}
                            transition={{ 
                                type: "spring",
                                stiffness: 300,
                                damping: 25
                            }}
                            className="absolute"
                            style={{ top: '30%', left: isMutable ? '30%' : (address === 1000 ? '10%' : '60%') }}
                        >
                            <motion.div 
                                className="flex"
                                animate={{ 
                                    scale: isChanging ? [1, 1.1, 1] : 1
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                {strValue.split('').map((c, i) => (
                                    <motion.div 
                                        key={`${c}-${i}-${address}`}
                                        className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 border border-black bg-yellow-100 flex items-center justify-center font-bold shadow-sm text-xs sm:text-sm"
                                        initial={{ rotate: 0 }}
                                        animate={{ 
                                            rotate: isChanging && i === 0 ? [0, 360] : 0,
                                            backgroundColor: isChanging && i === 0 ? '#fef08a' : '#fef3c7'
                                        }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {c}
                                    </motion.div>
                                ))}
                                <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 border border-black bg-red-100 flex items-center justify-center text-[10px] sm:text-xs shadow-sm">\0</div>
                            </motion.div>
                            <motion.span 
                                className="text-[10px] sm:text-xs text-gray-500 font-mono"
                                animate={{ opacity: isChanging ? [1, 0.5, 1] : 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                addr: {address}
                            </motion.span>
                        </motion.div>
                        
                        {/* Ghost of previous string for Immutable */}
                        {!isMutable && address !== 1000 && (
                            <motion.div 
                                className="absolute top-[30%] left-[10%] opacity-30 grayscale pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.3 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="flex">
                                    {"Cat".split('').map((c, i) => (
                                        <div key={i} className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 border border-black bg-yellow-100 flex items-center justify-center font-bold text-xs sm:text-sm">{c}</div>
                                    ))}
                                    <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 border border-black bg-red-100 flex items-center justify-center text-[10px] sm:text-xs">\0</div>
                                </div>
                                <span className="text-[10px] sm:text-xs text-gray-500 font-mono">addr: 1000</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <SketchButton onClick={changeString} disabled={isChanging}>
                {isChanging ? 'Changing...' : "Change 'C' to 'B'"}
            </SketchButton>
            <motion.p 
                className="text-xs sm:text-sm text-center max-w-sm font-hand px-2"
                key={isMutable ? 'mutable' : 'immutable'}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {isMutable 
                    ? "In Mutable strings, we modify the memory directly." 
                    : "In Immutable strings, we CREATE a new string and move the pointer!"}
            </motion.p>
        </div>
    );
};
