"use client";

import { useEffect, useState } from "react";
import BoolMemoryAllocationAnimation from "./BoolMemoryAllocationAnimation";

/**
 * BoolDataType
 * – Desktop (≥ 600 px) : viewBox="0 0 960 720"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1200"
 *
 * Drop this component anywhere in your React tree; it is fully self-contained.
 */
export default function BoolDataTypeAnimation() {
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth < 600 : false
    );

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 599px)");
        const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener("change", handler);
        setIsMobile(mq.matches);
        return () => mq.removeEventListener("change", handler);
    }, []);

    const vb = isMobile ? "0 0 420 1200" : "0 0 960 720";

    return (
        <div className="w-full">
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={vb}
            style={{ width: "100%", height: "auto", display: "block" }}
            fontFamily="system-ui, sans-serif"
        >
            <defs>
                {/* ── Gradients ── */}
                <linearGradient id="boxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="boolGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                    <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                    <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                    <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                </linearGradient>

                {/* ── Switch Gradients ── */}
                <linearGradient id="switchTrue" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <linearGradient id="switchFalse" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#b91c1c" />
                    <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>

                {/* ── Filters ── */}
                <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glowSm">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glowTrue">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComponentTransfer><feFuncA type="linear" slope="0.8" /></feComponentTransfer>
                    <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>

                {/* ── Keyframe animations ── */}
                <style>{`
          .pulse  { animation: pulse  2s ease-in-out infinite; }
          .pulse2 { animation: pulse  2s ease-in-out infinite 0.3s; }
          .pulse3 { animation: pulse  2s ease-in-out infinite 0.6s; }
          @keyframes pulse  { 0%,100%{opacity:.6} 50%{opacity:1} }
          .floaty { animation: floaty 3s ease-in-out infinite; }
          @keyframes floaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
          .blink  { animation: blink  1.2s step-end infinite; }
          @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
          
          /* Switch specific animations */
          .toggle-handle { animation: slide 4s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
          .toggle-bg-true { animation: fadeBgTrue 4s step-end infinite; }
          .toggle-bg-false { animation: fadeBgFalse 4s step-end infinite; }
          .text-true { animation: fadeTextTrue 4s step-end infinite; }
          .text-false { animation: fadeTextFalse 4s step-end infinite; }
          
          @keyframes slide {
             0%, 45% { transform: translateX(0); }
             50%, 95% { transform: translateX(38px); }
             100% { transform: translateX(0); }
          }
          @keyframes fadeBgTrue {
             0%, 49% { opacity: 0; }
             50%, 100% { opacity: 1; }
          }
          @keyframes fadeBgFalse {
             0%, 49% { opacity: 1; }
             50%, 100% { opacity: 0; }
          }
          @keyframes fadeTextTrue {
             0%, 49% { opacity: 0; font-weight: normal; }
             50%, 100% { opacity: 1; font-weight: bold; }
          }
          @keyframes fadeTextFalse {
             0%, 49% { opacity: 1; font-weight: bold; }
             50%, 100% { opacity: 0; font-weight: normal; }
          }
        `}</style>
            </defs>

            {isMobile ? <MobileLayout /> : <DesktopLayout />}
        </svg>

        {/* Boolean memory representation stacked after the SVG animation */}
        <div className="mt-8">
            <BoolMemoryAllocationAnimation />
        </div>
        </div>
    );
}

/* ================================================================
   DESKTOP  960 × 720
   ================================================================ */
function DesktopLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="960" height="720" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680].map(y => (
                    <line key={y} x1="0" y1={y} x2="960" y2={y} />
                ))}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="720" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="20" y="18" width="148" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="94" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 3 · DATA TYPES</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">BOOLEAN DATA TYPE</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · bool</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#boolGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">True</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">False</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">1 / 0</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">A boolean represents one of two values: </text>
            <text x="375" y="146" fontSize="14" fill="#10b981" fontWeight="bold">True</text>
            <text x="415" y="146" fontSize="14" fill="#e2e8f0"> or </text>
            <text x="440" y="146" fontSize="14" fill="#ef4444" fontWeight="bold">False</text>
            <text x="480" y="146" fontSize="14" fill="#e2e8f0">.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Booleans are the basis of </text>
            <text x="220" y="166" fontSize="13" fill="#34d399" fontWeight="bold">logic and decision making</text>
            <text x="385" y="166" fontSize="13" fill="#94a3b8"> in computer programming.</text>

            {/* ── 02 THE TWO STATES ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · THE TWO STATES</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            <g transform="translate(180, 230)">
                <rect x="0" y="0" width="600" height="60" rx="8" fill="#1e293b" />

                {/* Visualizing False */}
                <text x="50" y="35" textAnchor="middle" fontSize="16" fill="#fca5a5" fontFamily="'Courier New', monospace" className="text-false">False</text>
                <text x="140" y="35" textAnchor="middle" fontSize="16" fill="#fca5a5" fontFamily="'Courier New', monospace" className="text-false">(0)</text>

                {/* The Animated Switch */}
                <g transform="translate(260, 16)">
                    <rect x="0" y="0" width="80" height="28" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                    <rect x="0" y="0" width="80" height="28" rx="14" fill="url(#switchFalse)" className="toggle-bg-false" filter="url(#glowSm)" />
                    <rect x="0" y="0" width="80" height="28" rx="14" fill="url(#switchTrue)" className="toggle-bg-true" filter="url(#glowTrue)" />

                    <circle cx="21" cy="14" r="10" fill="#ffffff" className="toggle-handle" filter="url(#glowSm)" />
                </g>

                {/* Visualizing True */}
                <text x="460" y="35" textAnchor="middle" fontSize="16" fill="#6ee7b7" fontFamily="'Courier New', monospace" className="text-true">True</text>
                <text x="550" y="35" textAnchor="middle" fontSize="16" fill="#6ee7b7" fontFamily="'Courier New', monospace" className="text-true">(1)</text>
            </g>


            {/* ── 03 CODE ── */}
            <text x="30" y="342" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="30" y1="345" x2="930" y2="345" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="353" width="400" height="175" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="353" width="400" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="373" width="400" height="12" fill="#1e293b" />
            <circle cx="52" cy="369" r="6" fill="#ef4444" />
            <circle cx="72" cy="369" r="6" fill="#f59e0b" />
            <circle cx="92" cy="369" r="6" fill="#10b981" />
            <text x="230" y="373" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_bools.py</text>
            <text x="50" y="405" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Creating boolean variables</text>
            <text x="50" y="426" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">is_active</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#10b981">True</tspan></text>
            <text x="50" y="446" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">has_error</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#ef4444">False</tspan></text>
            <text x="50" y="466" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#64748b"># Comparisons return booleans</tspan></text>
            <text x="50" y="486" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">is_greater</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan><tspan fill="#e2e8f0"> &gt; </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#64748b">  # True</tspan></text>
            <text x="50" y="510" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(is_active))</tspan><tspan fill="#64748b"> # &lt;class 'bool'&gt;</tspan></text>

            {/* Terminal */}
            <rect x="30" y="535" width="400" height="40" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="560" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="560" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'bool'&gt;</text>
            <rect x="187" y="548" width="8" height="15" fill="#34d399" className="blink" />

            {/* ── 03b PROPERTIES ── */}
            <rect x="448" y="353" width="482" height="222" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="470" y="377" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">PROPERTIES</text>
            <rect x="462" y="384" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="403" fontSize="13" fill="#94a3b8">Type Name</text>
            <text x="896" y="404" textAnchor="end" fontSize="16" fill="#10b981" fontWeight="bold" fontFamily="'Courier New', monospace">bool</text>
            <rect x="462" y="420" width="454" height="30" rx="4" fill="#0f172a" />
            <text x="478" y="440" fontSize="13" fill="#94a3b8">Mutable?</text>
            <rect x="806" y="424" width="105" height="22" rx="11" fill="#7f1d1d" />
            <text x="858" y="440" textAnchor="middle" fontSize="12" fill="#fca5a5" fontWeight="bold">Immutable</text>
            <rect x="462" y="456" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="476" fontSize="13" fill="#94a3b8">Parent Class</text>
            <rect x="784" y="460" width="127" height="22" rx="11" fill="#064e3b" />
            <text x="847" y="475" textAnchor="middle" fontSize="13" fill="#34d399" fontWeight="bold">Subclass of int</text>
            <rect x="462" y="492" width="454" height="30" rx="4" fill="#0f172a" />
            <text x="478" y="512" fontSize="13" fill="#94a3b8">Operators</text>
            <text x="620" y="513" fontSize="15" fill="#7dd3fc" fontFamily="'Courier New', monospace" fontWeight="bold">and  or  not  ==  !=</text>
            <rect x="462" y="528" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="548" fontSize="13" fill="#94a3b8">Category</text>
            <text x="896" y="549" textAnchor="end" fontSize="14" fill="#c084fc" fontWeight="bold">Boolean Type</text>

            {/* ── 04 OPERATIONS ── */}
            <text x="30" y="612" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · LOGICAL & COMPARISON OPERATIONS</text>
            <line x1="30" y1="616" x2="930" y2="616" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { x: 30, sym: "==", lbl: "Equality", eq: "5 == 5 ->", res: "True", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 24 },
                { x: 180, sym: "!=", lbl: "Not Equal", eq: "3 != 3 ->", res: "False", fill: "url(#boxGrad)", sc: "#ef4444", lc: "#fca5a5", fs: 24 },
                { x: 330, sym: ">", lbl: "Greater Than", eq: "10 > 5 ->", res: "True", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 24 },
                { x: 480, sym: "and", lbl: "Logical AND", eq: "T and F ->", res: "False", fill: "url(#boxGrad)", sc: "#c084fc", lc: "#d8b4fe", fs: 20 },
                { x: 630, sym: "or", lbl: "Logical OR", eq: "T or F ->", res: "True", fill: "url(#boxGrad)", sc: "#fcd34d", lc: "#fde68a", fs: 20 },
                { x: 780, sym: "not", lbl: "Logical NOT", eq: "not True ->", res: "False", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 20 },
            ].map(({ x, sym, lbl, eq, res, fill, sc, lc, fs }, i) => (
                <g key={i}>
                    <rect x={x} y="628" width={i === 5 ? 150 : 136} height="78" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                    <text x={x + (i === 5 ? 75 : 68)} y="652" textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="668" textAnchor="middle" fontSize="12" fill={lc}>{lbl}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="684" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq} <tspan fill={res === "True" ? "#10b981" : "#ef4444"} fontWeight="bold">{res}</tspan></text>
                </g>
            ))}
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1200  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="420" height="1200" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1200" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="180" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="102" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 3 · DATA TYPES</text>
            <text x="210" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0f172a" letterSpacing="2">BOOLEAN DATA</text>
            <text x="210" y="90" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · bool</text>
            <line x1="40" y1="104" x2="380" y2="104" stroke="url(#boolGrad)" strokeWidth="1" />
            <text x="360" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">True</text>
            <text x="360" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">False</text>
            <text x="360" y="144" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">1 / 0</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="168" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="173" x2="406" y2="173" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="183" width="392" height="100" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="183" width="5" height="100" rx="2" fill="#0ea5e9" />
            <text x="26" y="208" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="208" fontSize="14" fill="#e2e8f0">A boolean represents one of two values: </text>
            <text x="60" y="228" fontSize="14" fill="#10b981" fontWeight="bold">True</text>
            <text x="96" y="228" fontSize="14" fill="#e2e8f0"> or </text>
            <text x="120" y="228" fontSize="14" fill="#ef4444" fontWeight="bold">False</text>
            <text x="164" y="228" fontSize="14" fill="#e2e8f0">.</text>
            <text x="26" y="250" fontSize="13" fill="#94a3b8">Booleans are the basis of </text>
            <text x="195" y="250" fontSize="13" fill="#34d399" fontWeight="bold">logic and</text>
            <text x="26" y="270" fontSize="13" fill="#34d399" fontWeight="bold">decision making</text>
            <text x="140" y="270" fontSize="13" fill="#94a3b8"> in computer programming.</text>

            {/* ── 02 THE TWO STATES ── */}
            <text x="14" y="315" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · THE TWO STATES</text>
            <line x1="14" y1="320" x2="406" y2="320" stroke="#e2e8f0" strokeWidth="1" />

            <g transform="translate(15, 335)">
                <rect x="0" y="0" width="390" height="50" rx="8" fill="#1e293b" />

                {/* Visualizing False */}
                <text x="45" y="30" textAnchor="middle" fontSize="15" fill="#fca5a5" fontFamily="'Courier New', monospace" className="text-false">False</text>
                <text x="100" y="30" textAnchor="middle" fontSize="15" fill="#fca5a5" fontFamily="'Courier New', monospace" className="text-false">(0)</text>

                {/* The Animated Switch */}
                <g transform="translate(155, 12)">
                    <rect x="0" y="0" width="80" height="26" rx="13" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                    <rect x="0" y="0" width="80" height="26" rx="13" fill="url(#switchFalse)" className="toggle-bg-false" filter="url(#glowSm)" />
                    <rect x="0" y="0" width="80" height="26" rx="13" fill="url(#switchTrue)" className="toggle-bg-true" filter="url(#glowTrue)" />

                    <circle cx="16" cy="13" r="10" fill="#ffffff" className="toggle-handle" style={{ animation: "slide-mobile 4s cubic-bezier(0.4, 0, 0.2, 1) infinite" }} filter="url(#glowSm)" />
                </g>
                <style>{`
                  @keyframes slide-mobile {
                     0%, 45% { transform: translateX(0); }
                     50%, 95% { transform: translateX(48px); }
                     100% { transform: translateX(0); }
                  }
                `}</style>

                {/* Visualizing True */}
                <text x="290" y="30" textAnchor="middle" fontSize="15" fill="#6ee7b7" fontFamily="'Courier New', monospace" className="text-true">True</text>
                <text x="345" y="30" textAnchor="middle" fontSize="15" fill="#6ee7b7" fontFamily="'Courier New', monospace" className="text-true">(1)</text>
            </g>

            {/* ── 03 CODE ── */}
            <text x="14" y="425" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="14" y1="430" x2="406" y2="430" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="440" width="392" height="195" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="440" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="458" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="456" r="6" fill="#ef4444" />
            <circle cx="50" cy="456" r="6" fill="#f59e0b" />
            <circle cx="68" cy="456" r="6" fill="#10b981" />
            <text x="210" y="460" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_bools.py</text>
            <text x="30" y="495" fontSize="14" fill="#64748b" fontFamily="'Courier New', monospace"># Creating boolean variables</text>
            <text x="30" y="515" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">is_active</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#10b981">True</tspan></text>
            <text x="30" y="535" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">has_error</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#ef4444">False</tspan></text>
            <text x="30" y="555" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#64748b"># Comparisons return booleans</tspan></text>
            <text x="30" y="575" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">is_greater</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan><tspan fill="#e2e8f0"> &gt; </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#64748b">  # True</tspan></text>
            <text x="30" y="600" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(is_active)) </tspan><tspan fill="#64748b"> # &lt;class 'bool'&gt;</tspan></text>

            <rect x="14" y="645" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="668" fontSize="14" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="668" fontSize="14" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'bool'&gt;</text>
            <rect x="165" y="655" width="8" height="16" fill="#34d399" className="blink" />

            {/* ── PROPERTIES ── */}
            <text x="14" y="710" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">PROPERTIES</text>
            <line x1="14" y1="715" x2="406" y2="715" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="725" width="392" height="200" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            {[
                { y: 735, bg: "#1e293b", label: "Type Name", val: "bool", valFill: "#10b981", badge: false, fs: "17" },
                { y: 773, bg: "#0f172a", label: "Mutable?", val: "Immutable", valFill: "#fca5a5", badge: true, badgeFill: "#7f1d1d", fs: "14" },
                { y: 811, bg: "#1e293b", label: "Parent Class", val: "Subclass of int", valFill: "#34d399", badge: true, badgeFill: "#064e3b", fs: "13" },
                { y: 849, bg: "#0f172a", label: "Operators", val: "and  or  not  ==  !=", valFill: "#7dd3fc", badge: false, valX: 110, fs: "15" },
                { y: 887, bg: "#1e293b", label: "Category", val: "Boolean Type", valFill: "#c084fc", badge: false, fs: "15" },
            ].map(({ y, bg, label, val, valFill, badge, badgeFill, valX, fs }, i) => (
                <g key={i}>
                    <rect x="22" y={y} width="376" height="32" rx="4" fill={bg} />
                    <text x="36" y={y + 21} fontSize="14" fill="#94a3b8">{label}</text>
                    {badge
                        ? <><rect x={valX || 250} y={y + 4} width={val === "Subclass of int" ? 140 : 110} height="24" rx="12" fill={badgeFill} />
                            <text x={(valX || 250) + (val === "Subclass of int" ? 70 : 55)} y={y + 20} textAnchor="middle" fontSize={fs} fill={valFill} fontWeight="bold">{val}</text></>
                        : <text x={valX || 386} y={y + 21} textAnchor={valX ? "start" : "end"} fontSize={fs} fill={valFill} fontWeight={i === 0 ? "bold" : "normal"} fontFamily={i === 0 || i === 3 ? "'Courier New', monospace" : "system-ui, sans-serif"}>{val}</text>
                    }
                </g>
            ))}

            {/* ── 04 OPERATIONS 2×3 grid ── */}
            <text x="14" y="960" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · LOGICAL & COMPARISON OPERATIONS</text>
            <line x1="14" y1="965" x2="406" y2="965" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, sym: "==", lbl: "Equality", eq: "5==5 ->", res: "True", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 32 },
                { col: 1, row: 0, sym: "!=", lbl: "Not Equal", eq: "3!=3 ->", res: "False", fill: "url(#boxGrad)", sc: "#ef4444", lc: "#fca5a5", fs: 32 },
                { col: 2, row: 0, sym: ">", lbl: "Greater", eq: "10>5 ->", res: "True", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 30 },
                { col: 0, row: 1, sym: "and", lbl: "AND", eq: "T and F ->", res: "False", fill: "url(#boxGrad)", sc: "#c084fc", lc: "#d8b4fe", fs: 24 },
                { col: 1, row: 1, sym: "or", lbl: "OR", eq: "T or F ->", res: "True", fill: "url(#boxGrad)", sc: "#fcd34d", lc: "#fde68a", fs: 24 },
                { col: 2, row: 1, sym: "not", lbl: "NOT", eq: "not T ->", res: "False", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 24 },
            ].map(({ col, row, sym, lbl, eq, res, fill, sc, lc, fs }, i) => {
                const bw = 122, gap = 14, bx = 14 + col * (bw + gap), by = 975 + row * 110;
                const cx = bx + bw / 2;
                return (
                    <g key={i}>
                        <rect x={bx} y={by} width={bw} height="100" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                        <text x={cx} y={by + 32} textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x={cx} y={by + 52} textAnchor="middle" fontSize="13" fill={lc}>{lbl}</text>
                        <text x={cx} y={by + 72} textAnchor="middle" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq}</text>
                        <text x={cx} y={by + 92} textAnchor="middle" fontSize="16" fill={res === "True" ? "#10b981" : "#ef4444"} fontWeight="bold">{res}</text>
                    </g>
                );
            })}

            {/* ── FOOTER ── */}
            <line x1="14" y1="1230" x2="406" y2="1230" stroke="#e2e8f0" strokeWidth="1" />
            <text x="210" y="1245" textAnchor="middle" fontSize="11" fill="#94a3b8">Python Visual Animation Series · Module 3</text>
            <text x="210" y="1260" textAnchor="middle" fontSize="11" fill="#94a3b8">int · float · str · bool · list · tuple · dict · set</text>
        </g>
    );
}
