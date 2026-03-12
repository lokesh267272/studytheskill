"use client";

import { useEffect, useState } from "react";
import StringMemoryAllocationAnimation from "./StringMemoryAllocationAnimation";

/**
 * StringDataType
 * – Desktop (≥ 600 px) : viewBox="0 0 960 720"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1200"
 *
 * Drop this component anywhere in your React tree; it is fully self-contained.
 */
export default function StringDataTypeAnimation() {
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
                <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                    <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                    <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                    <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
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
        `}</style>
            </defs>

            {isMobile ? <MobileLayout /> : <DesktopLayout />}
        </svg>

        {/* String memory representation stacked after the SVG animation */}
        <div className="mt-8">
            <StringMemoryAllocationAnimation />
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
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">STRING DATA TYPE</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · str</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#textGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">"hello"</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">'world'</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">"""text"""</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">A string is a sequence of </text>
            <text x="275" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">characters</text>
            <text x="355" y="146" fontSize="14" fill="#e2e8f0"> used to represent text, such as words or symbols.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Strings are created by enclosing text in </text>
            <text x="315" y="166" fontSize="13" fill="#34d399" fontWeight="bold">'single'</text>
            <text x="375" y="166" fontSize="13" fill="#94a3b8">, </text>
            <text x="385" y="166" fontSize="13" fill="#34d399" fontWeight="bold">"double"</text>
            <text x="445" y="166" fontSize="13" fill="#94a3b8">, or </text>
            <text x="475" y="166" fontSize="13" fill="#34d399" fontWeight="bold">"""triple"""</text>
            <text x="555" y="166" fontSize="13" fill="#94a3b8"> quotes.</text>

            {/* ── 02 INDEXING & SLICING ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · INDEXING & SLICING</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="250" y="240" width="420" height="40" rx="4" fill="#1e293b" />
            {[
                { char: "P", idx: 0, negIdx: -6, x: 285 },
                { char: "y", idx: 1, negIdx: -5, x: 355 },
                { char: "t", idx: 2, negIdx: -4, x: 425 },
                { char: "h", idx: 3, negIdx: -3, x: 495 },
                { char: "o", idx: 4, negIdx: -2, x: 565 },
                { char: "n", idx: 5, negIdx: -1, x: 635 },
            ].map(({ char, idx, negIdx, x }) => (
                <g key={idx}>
                    <line x1={x + 35} y1="240" x2={x + 35} y2="280" stroke="#334155" strokeWidth="2" />
                    <text x={x} y="268" textAnchor="middle" fontSize="24" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace" className={idx % 2 === 0 ? "pulse" : "pulse2"}>{char}</text>
                    <text x={x} y="230" textAnchor="middle" fontSize="14" fill="#ef4444" fontWeight="bold">{negIdx}</text>
                    <text x={x} y="300" textAnchor="middle" fontSize="14" fill="#34d399" fontWeight="bold">{idx}</text>
                </g>
            ))}

            <text x="120" y="230" fontSize="11" fill="#ef4444" fontWeight="bold">NEGATIVE INDEX</text>
            <text x="160" y="265" fontSize="14" fill="#cbd5e1" fontWeight="bold">STRING</text>
            <text x="120" y="300" fontSize="11" fill="#34d399" fontWeight="bold">POSITIVE INDEX</text>


            {/* ── 03 CODE ── */}
            <text x="30" y="342" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="30" y1="345" x2="930" y2="345" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="353" width="400" height="175" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="353" width="400" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="373" width="400" height="12" fill="#1e293b" />
            <circle cx="52" cy="369" r="6" fill="#ef4444" />
            <circle cx="72" cy="369" r="6" fill="#f59e0b" />
            <circle cx="92" cy="369" r="6" fill="#10b981" />
            <text x="230" y="373" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_strings.py</text>
            <text x="50" y="405" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Creating string variables</text>
            <text x="50" y="426" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">name</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">"Alice"</tspan></text>
            <text x="50" y="446" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">char</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">'A'</tspan></text>
            <text x="50" y="466" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">mult</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">"""Line 1</tspan></text>
            <text x="50" y="486" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#a3e635">       Line 2"""</tspan></text>
            <text x="50" y="510" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(name))</tspan><tspan fill="#64748b"> # &lt;class 'str'&gt;</tspan></text>

            {/* Terminal */}
            <rect x="30" y="535" width="400" height="40" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="560" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="560" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'str'&gt;</text>
            <rect x="178" y="548" width="8" height="15" fill="#34d399" className="blink" />

            {/* ── 03b PROPERTIES ── */}
            <rect x="448" y="353" width="482" height="222" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="470" y="377" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">PROPERTIES</text>
            <rect x="462" y="384" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="403" fontSize="13" fill="#94a3b8">Type Name</text>
            <text x="896" y="404" textAnchor="end" fontSize="16" fill="#a3e635" fontWeight="bold" fontFamily="'Courier New', monospace">str</text>
            <rect x="462" y="420" width="454" height="30" rx="4" fill="#0f172a" />
            <text x="478" y="440" fontSize="13" fill="#94a3b8">Mutable?</text>
            <rect x="806" y="424" width="105" height="22" rx="11" fill="#7f1d1d" />
            <text x="858" y="440" textAnchor="middle" fontSize="12" fill="#fca5a5" fontWeight="bold">Immutable</text>
            <rect x="462" y="456" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="476" fontSize="13" fill="#94a3b8">Length</text>
            <rect x="784" y="460" width="127" height="22" rx="11" fill="#064e3b" />
            <text x="847" y="475" textAnchor="middle" fontSize="13" fill="#34d399" fontWeight="bold">Dynamic / len()</text>
            <rect x="462" y="492" width="454" height="30" rx="4" fill="#0f172a" />
            <text x="478" y="512" fontSize="13" fill="#94a3b8">Operators</text>
            <text x="620" y="513" fontSize="15" fill="#7dd3fc" fontFamily="'Courier New', monospace" fontWeight="bold">+  *  in  []  [::]</text>
            <rect x="462" y="528" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="548" fontSize="13" fill="#94a3b8">Category</text>
            <text x="896" y="549" textAnchor="end" fontSize="14" fill="#c084fc" fontWeight="bold">Text Sequence</text>

            {/* ── 04 OPERATIONS ── */}
            <text x="30" y="612" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · STRING OPERATIONS</text>
            <line x1="30" y1="616" x2="930" y2="616" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { x: 30, sym: "+", lbl: "Concat", eq: "'a'+'b' =", res: "'ab'", fill: "url(#boxGrad)", sc: "#34d399", lc: "#86efac", fs: 24 },
                { x: 180, sym: "*", lbl: "Repeat", eq: "'a'*3 =", res: "'aaa'", fill: "url(#boxGrad)", sc: "#ef4444", lc: "#fca5a5", fs: 24 },
                { x: 330, sym: "[]", lbl: "Index", eq: "'py'[0] =", res: "'p'", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 20 },
                { x: 480, sym: "[:]", lbl: "Slice", eq: "'py'[1:] =", res: "'y'", fill: "url(#boxGrad)", sc: "#c084fc", lc: "#d8b4fe", fs: 20 },
                { x: 630, sym: "len", lbl: "Length", eq: "len('a') =", res: "1", fill: "url(#boxGrad)", sc: "#fcd34d", lc: "#fde68a", fs: 20 },
                { x: 780, sym: "in", lbl: "Member", eq: "'a' in 'ab'", res: "True", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 20 },
            ].map(({ x, sym, lbl, eq, res, fill, sc, lc, fs }, i) => (
                <g key={i}>
                    <rect x={x} y="628" width={i === 5 ? 150 : 136} height="78" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                    <text x={x + (i === 5 ? 75 : 68)} y="652" textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="668" textAnchor="middle" fontSize="12" fill={lc}>{lbl}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="684" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq} <tspan fill={sc} fontWeight="bold">{res}</tspan></text>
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
            <text x="210" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0f172a" letterSpacing="2">STRING DATA</text>
            <text x="210" y="90" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · str</text>
            <line x1="40" y1="104" x2="380" y2="104" stroke="url(#textGrad)" strokeWidth="1" />
            <text x="360" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">"hello"</text>
            <text x="360" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">'world'</text>
            <text x="360" y="144" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">"""text"""</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="168" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="173" x2="406" y2="173" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="183" width="392" height="100" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="183" width="5" height="100" rx="2" fill="#0ea5e9" />
            <text x="26" y="208" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="208" fontSize="14" fill="#e2e8f0">A string is a sequence of </text>
            <text x="250" y="208" fontSize="14" fill="#fbbf24" fontWeight="bold">characters</text>
            <text x="60" y="228" fontSize="14" fill="#e2e8f0">used to represent text.</text>
            <text x="26" y="250" fontSize="13" fill="#94a3b8">Strings are created by enclosing text in </text>
            <text x="26" y="270" fontSize="13" fill="#34d399" fontWeight="bold">'single'</text>
            <text x="85" y="270" fontSize="13" fill="#94a3b8">, </text>
            <text x="95" y="270" fontSize="13" fill="#34d399" fontWeight="bold">"double"</text>
            <text x="155" y="270" fontSize="13" fill="#94a3b8">, or </text>
            <text x="185" y="270" fontSize="13" fill="#34d399" fontWeight="bold">"""triple"""</text>
            <text x="260" y="270" fontSize="13" fill="#94a3b8"> quotes.</text>

            {/* ── 02 INDEXING & SLICING ── */}
            <text x="14" y="315" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · INDEXING & SLICING</text>
            <line x1="14" y1="320" x2="406" y2="320" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="30" y="340" width="360" height="35" rx="4" fill="#1e293b" />
            {[
                { char: "P", idx: 0, negIdx: -6, x: 55 },
                { char: "y", idx: 1, negIdx: -5, x: 115 },
                { char: "t", idx: 2, negIdx: -4, x: 175 },
                { char: "h", idx: 3, negIdx: -3, x: 235 },
                { char: "o", idx: 4, negIdx: -2, x: 295 },
                { char: "n", idx: 5, negIdx: -1, x: 355 },
            ].map(({ char, idx, negIdx, x }) => (
                <g key={idx}>
                    <line x1={x + 30} y1="340" x2={x + 30} y2="375" stroke="#334155" strokeWidth="2" />
                    <text x={x} y="365" textAnchor="middle" fontSize="22" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace" className={idx % 2 === 0 ? "pulse" : "pulse2"}>{char}</text>
                    <text x={x} y="330" textAnchor="middle" fontSize="12" fill="#ef4444" fontWeight="bold">{negIdx}</text>
                    <text x={x} y="394" textAnchor="middle" fontSize="12" fill="#34d399" fontWeight="bold">{idx}</text>
                </g>
            ))}

            <text x="210" y="310" textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">NEGATIVE INDEX</text>
            <text x="210" y="412" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold">POSITIVE INDEX</text>

            {/* ── 03 CODE ── */}
            <text x="14" y="445" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="14" y1="450" x2="406" y2="450" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="460" width="392" height="195" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="460" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="478" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="476" r="6" fill="#ef4444" />
            <circle cx="50" cy="476" r="6" fill="#f59e0b" />
            <circle cx="68" cy="476" r="6" fill="#10b981" />
            <text x="210" y="480" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_strings.py</text>
            <text x="30" y="515" fontSize="14" fill="#64748b" fontFamily="'Courier New', monospace"># Creating string variables</text>
            <text x="30" y="535" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">name</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">"Alice"</tspan></text>
            <text x="30" y="555" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">char</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">'A'</tspan></text>
            <text x="30" y="575" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">mult</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">"""Line 1</tspan></text>
            <text x="30" y="595" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#a3e635">       Line 2"""</tspan></text>
            <text x="30" y="620" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(name)) </tspan><tspan fill="#64748b"> # &lt;class 'str'&gt;</tspan></text>

            <rect x="14" y="665" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="688" fontSize="14" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="688" fontSize="14" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'str'&gt;</text>
            <rect x="160" y="675" width="8" height="16" fill="#34d399" className="blink" />

            {/* ── PROPERTIES ── */}
            <text x="14" y="730" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">PROPERTIES</text>
            <line x1="14" y1="735" x2="406" y2="735" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="745" width="392" height="200" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            {[
                { y: 755, bg: "#1e293b", label: "Type Name", val: "str", valFill: "#a3e635", badge: false, fs: "17" },
                { y: 793, bg: "#0f172a", label: "Mutable?", val: "Immutable", valFill: "#fca5a5", badge: true, badgeFill: "#7f1d1d", fs: "14" },
                { y: 831, bg: "#1e293b", label: "Length", val: "Dynamic / len()", valFill: "#34d399", badge: true, badgeFill: "#064e3b", fs: "13" },
                { y: 869, bg: "#0f172a", label: "Operators", val: "+  *  in  []  [::]", valFill: "#7dd3fc", badge: false, valX: 110, fs: "15" },
                { y: 907, bg: "#1e293b", label: "Category", val: "Text Sequence", valFill: "#c084fc", badge: false, fs: "15" },
            ].map(({ y, bg, label, val, valFill, badge, badgeFill, valX, fs }, i) => (
                <g key={i}>
                    <rect x="22" y={y} width="376" height="32" rx="4" fill={bg} />
                    <text x="36" y={y + 21} fontSize="14" fill="#94a3b8">{label}</text>
                    {badge
                        ? <><rect x={valX || 250} y={y + 4} width={val === "Dynamic / len()" ? 140 : 110} height="24" rx="12" fill={badgeFill} />
                            <text x={(valX || 250) + (val === "Dynamic / len()" ? 70 : 55)} y={y + 20} textAnchor="middle" fontSize={fs} fill={valFill} fontWeight="bold">{val}</text></>
                        : <text x={valX || 386} y={y + 21} textAnchor={valX ? "start" : "end"} fontSize={fs} fill={valFill} fontWeight={i === 0 ? "bold" : "normal"} fontFamily={i === 0 || i === 3 ? "'Courier New', monospace" : "system-ui, sans-serif"}>{val}</text>
                    }
                </g>
            ))}

            {/* ── 04 OPERATIONS 2×3 grid ── */}
            <text x="14" y="980" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · STRING OPERATIONS</text>
            <line x1="14" y1="985" x2="406" y2="985" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, sym: "+", lbl: "Concat", eq: "'a'+'b' =", res: "'ab'", fill: "url(#boxGrad)", sc: "#34d399", lc: "#86efac", fs: 28 },
                { col: 1, row: 0, sym: "*", lbl: "Repeat", eq: "'a'*3 =", res: "'aaa'", fill: "url(#boxGrad)", sc: "#ef4444", lc: "#fca5a5", fs: 28 },
                { col: 2, row: 0, sym: "[]", lbl: "Index", eq: "'py'[0] =", res: "'p'", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 26 },
                { col: 0, row: 1, sym: "[:]", lbl: "Slice", eq: "'py'[1:] =", res: "'y'", fill: "url(#boxGrad)", sc: "#c084fc", lc: "#d8b4fe", fs: 22 },
                { col: 1, row: 1, sym: "len", lbl: "Length", eq: "len('a') =", res: "1", fill: "url(#boxGrad)", sc: "#fcd34d", lc: "#fde68a", fs: 22 },
                { col: 2, row: 1, sym: "in", lbl: "Member", eq: "'a' in 'ab'", res: "True", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 22 },
            ].map(({ col, row, sym, lbl, eq, res, fill, sc, lc, fs }, i) => {
                const bw = 122, gap = 14, bx = 14 + col * (bw + gap), by = 995 + row * 110;
                const cx = bx + bw / 2;
                return (
                    <g key={i}>
                        <rect x={bx} y={by} width={bw} height="100" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                        <text x={cx} y={by + 32} textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x={cx} y={by + 52} textAnchor="middle" fontSize="13" fill={lc}>{lbl}</text>
                        <text x={cx} y={by + 72} textAnchor="middle" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq}</text>
                        <text x={cx} y={by + 92} textAnchor="middle" fontSize="16" fill={sc} fontWeight="bold">{res}</text>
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
