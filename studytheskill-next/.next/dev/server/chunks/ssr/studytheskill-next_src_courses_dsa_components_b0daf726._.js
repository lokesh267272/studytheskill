module.exports = [
"[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Highlight",
    ()=>Highlight,
    "SketchButton",
    ()=>SketchButton,
    "SketchCard",
    ()=>SketchCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
"use client";
;
;
const SketchCard = ({ children, className = "", title })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bg-white border-2 border-ink rounded-lg shadow-sketch p-3 sm:p-4 md:p-6 ${className}`,
        children: [
            title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-sm sm:text-base md:text-lg font-bold text-slate-800 mb-2 sm:mb-3 md:mb-4 border-b-2 border-slate-200 pb-1.5 sm:pb-2",
                children: title
            }, void 0, false, {
                fileName: "[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx",
                lineNumber: 9,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
const SketchButton = ({ onClick, children, variant = 'primary', disabled = false, className = "" })=>{
    let bgClass = 'bg-accent';
    if (variant === 'danger') bgClass = 'bg-danger';
    if (variant === 'neutral') bgClass = 'bg-white';
    if (disabled) bgClass = 'bg-gray-200';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
        whileHover: !disabled ? {
            scale: 1.02,
            boxShadow: "5px 5px 0px 0px #1a1a1a"
        } : {},
        whileTap: !disabled ? {
            scale: 0.98,
            boxShadow: "1px 1px 0px 0px #1a1a1a",
            x: 2,
            y: 2
        } : {},
        onClick: onClick,
        disabled: disabled,
        className: `${bgClass} border-2 border-ink text-ink font-bold py-2 px-6 rounded-md shadow-sketch transition-colors ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx",
        lineNumber: 24,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const Highlight = ({ children, color = 'yellow' })=>{
    const colors = {
        yellow: 'bg-highlight',
        red: 'bg-danger',
        blue: 'bg-accent'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `${colors[color]} px-1 mx-1 border-b-2 border-ink inline-block transform -skew-x-6`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "transform skew-x-6 inline-block font-bold",
            children: children
        }, void 0, false, {
            fileName: "[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx",
            lineNumber: 44,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx",
        lineNumber: 43,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuizComponent",
    ()=>QuizComponent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$components$2f$SketchyUI$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dsa/components/SketchyUI.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const QuizComponent = ({ mcqs, onComplete })=>{
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedOption, setSelectedOption] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showExplanation, setShowExplanation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleOptionSelect = (index)=>{
        if (selectedOption !== null) return;
        setSelectedOption(index);
        setShowExplanation(true);
    };
    const nextQuestion = ()=>{
        if (currentIndex < mcqs.length - 1) {
            setSelectedOption(null);
            setShowExplanation(false);
            setCurrentIndex((prev)=>prev + 1);
        } else {
            if (onComplete) onComplete();
        }
    };
    const prevQuestion = ()=>{
        if (currentIndex > 0) {
            setSelectedOption(null);
            setShowExplanation(false);
            setCurrentIndex((prev)=>prev - 1);
        }
    };
    const resetQuiz = ()=>{
        setCurrentIndex(0);
        setSelectedOption(null);
        setShowExplanation(false);
    };
    const currentMCQ = mcqs[currentIndex];
    const isLast = currentIndex === mcqs.length - 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full max-w-2xl mx-auto space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center font-bold text-gray-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Question ",
                            currentIndex + 1,
                            " / ",
                            mcqs.length
                        ]
                    }, void 0, true, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 50,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: resetQuiz,
                        className: "bg-red-100 text-red-700 px-3 py-1 rounded border-2 border-red-300 hover:bg-red-200 text-sm font-bold transition-colors",
                        children: "Reset Quiz"
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 51,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                lineNumber: 49,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$components$2f$SketchyUI$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SketchCard"], {
                className: "min-h-[200px] flex flex-col justify-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-bold mb-6",
                        children: currentMCQ.question
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 60,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: currentMCQ.options.map((opt, idx)=>{
                            let btnClass = "w-full text-left p-3 rounded border-2 border-black font-bold transition-all ";
                            if (selectedOption === null) {
                                btnClass += "hover:bg-gray-100 bg-white";
                            } else {
                                if (idx === currentMCQ.correctIndex) {
                                    btnClass += "bg-green-200 border-green-600";
                                } else if (idx === selectedOption) {
                                    btnClass += "bg-red-200 border-red-600";
                                } else {
                                    btnClass += "opacity-50 bg-gray-50";
                                }
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>handleOptionSelect(idx),
                                className: btnClass,
                                disabled: selectedOption !== null,
                                children: [
                                    opt,
                                    selectedOption !== null && idx === currentMCQ.correctIndex && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        className: "inline ml-2 text-green-700",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                                        lineNumber: 85,
                                        columnNumber: 96
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    selectedOption !== null && idx === selectedOption && idx !== currentMCQ.correctIndex && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "inline ml-2 text-red-700",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                                        lineNumber: 86,
                                        columnNumber: 122
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, idx, true, {
                                fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                                lineNumber: 78,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 62,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                lineNumber: 59,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            showExplanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 0,
                    y: 10
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                className: "bg-blue-50 p-4 border-2 border-blue-200 rounded text-blue-900",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-bold",
                        children: "Explanation: "
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 99,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    currentMCQ.explanation
                ]
            }, void 0, true, {
                fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                lineNumber: 94,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$components$2f$SketchyUI$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SketchButton"], {
                        onClick: prevQuestion,
                        disabled: currentIndex === 0,
                        className: currentIndex === 0 ? "opacity-50 cursor-not-allowed" : "",
                        children: "<- Prev"
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 105,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$components$2f$SketchyUI$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SketchButton"], {
                        onClick: nextQuestion,
                        disabled: selectedOption === null,
                        children: isLast ? "Next Topic ->" : "Next ->"
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                        lineNumber: 113,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
                lineNumber: 104,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/studytheskill-next/src/courses/dsa/components/Quiz.tsx",
        lineNumber: 48,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
}),
];

//# sourceMappingURL=studytheskill-next_src_courses_dsa_components_b0daf726._.js.map