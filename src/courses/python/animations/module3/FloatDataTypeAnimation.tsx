"use client";

import { useEffect, useState } from "react";
import FloatMemoryAllocationAnimation from "./FloatMemoryAllocationAnimation";

/**
 * FloatDataType
 * – Desktop (≥ 600 px) : viewBox="0 0 960 720"  
 * – Mobile  (<  600 px) : viewBox="0 0 420 1200"
 *
 * Drop this component anywhere in your React tree; it is fully self-contained.
 */
export default function FloatDataTypeAnimation() {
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
                <linearGradient id="numLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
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

            {/* Float memory representation stacked after the SVG animation */}
            <div className="mt-8">
                <FloatMemoryAllocationAnimation />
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
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">FLOAT DATA TYPE</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · float</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#numLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">3.14159…</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">2.99e8</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">-0.001</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">A float (floating-point number) represents a </text>
            <text x="415" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">real number</text>
            <text x="510" y="146" fontSize="14" fill="#e2e8f0"> using a decimal point or scientific notation.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">In Python, floats are implemented using double precision, providing </text>
            <text x="515" y="166" fontSize="13" fill="#34d399" fontWeight="bold">~15 significant digits</text>
            <text x="655" y="166" fontSize="13" fill="#94a3b8"> of accuracy.</text>

            {/* ── 02 NUMBER LINE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · NUMBER LINE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="60" y1="252" x2="900" y2="252" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <polygon points="900,252 890,247 890,257" fill="#94a3b8" />
            <polygon points="60,252  70,247  70,257" fill="#94a3b8" />
            <rect x="95" y="218" width="255" height="20" rx="4" fill="#fecaca" opacity="0.3" />
            <text x="222" y="232" textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">- - NEGATIVE FLOATS</text>
            <rect x="435" y="218" width="390" height="20" rx="4" fill="#a7f3d0" opacity="0.3" />
            <text x="630" y="232" textAnchor="middle" fontSize="10" fill="#10b981" fontWeight="bold">POSITIVE FLOATS + +</text>
            <text x="95" y="258" textAnchor="middle" fontSize="20" fill="#64748b">…</text>
            {[
                { x: 152, label: "-3.5", cls: "pulse", col: "#ef4444" },
                { x: 243, label: "-1.2", cls: "pulse2", col: "#ef4444" },
                { x: 334, label: "-0.5", cls: "pulse3", col: "#ef4444" },
                { x: 516, label: "0.5", cls: "pulse3", col: "#34d399" },
                { x: 607, label: "2.5", cls: "pulse2", col: "#34d399" },
                { x: 698, label: "3.14", cls: "pulse", col: "#34d399" },
            ].map(({ x, label, cls, col }) => (
                <g key={label}>
                    <line x1={x} y1="244" x2={x} y2="260" stroke="#475569" strokeWidth="1.5" />
                    <text x={x} y="276" textAnchor="middle" fontSize="14" fill={col} fontWeight="bold" className={cls}>{label}</text>
                </g>
            ))}
            <line x1="425" y1="239" x2="425" y2="265" stroke="#94a3b8" strokeWidth="2" />
            <text x="425" y="278" textAnchor="middle" fontSize="18" fill="#fbbf24" fontWeight="bold" className="floaty">0.0</text>
            <text x="775" y="258" textAnchor="middle" fontSize="20" fill="#64748b">…</text>
            <line x1="848" y1="244" x2="848" y2="260" stroke="#475569" strokeWidth="2" />
            <text x="848" y="278" textAnchor="middle" fontSize="16" fill="#10b981" fontWeight="bold">1e6</text>

            {/* ── 03 CODE ── */}
            <text x="30" y="312" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="30" y1="315" x2="930" y2="315" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="323" width="400" height="175" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="323" width="400" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="343" width="400" height="12" fill="#1e293b" />
            <circle cx="52" cy="339" r="6" fill="#ef4444" />
            <circle cx="72" cy="339" r="6" fill="#f59e0b" />
            <circle cx="92" cy="339" r="6" fill="#10b981" />
            <text x="230" y="343" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_floats.py</text>
            <text x="50" y="375" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Creating float variables</text>
            <text x="50" y="396" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">pi</tspan><tspan fill="#e2e8f0">   = </tspan><tspan fill="#fbbf24">3.14159</tspan></text>
            <text x="50" y="416" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">temp</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#ef4444">-15.5</tspan></text>
            <text x="50" y="436" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">zero</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">0.0</tspan></text>
            <text x="50" y="456" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">sci</tspan><tspan fill="#e2e8f0">  = </tspan><tspan fill="#fbbf24">2.5e3  </tspan><tspan fill="#64748b"># 2500.0</tspan></text>
            <text x="50" y="480" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(pi))</tspan><tspan fill="#34d399">  # &lt;class 'float'&gt;</tspan></text>

            {/* Terminal */}
            <rect x="30" y="505" width="400" height="40" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="530" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="530" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'float'&gt;</text>
            <rect x="192" y="518" width="8" height="15" fill="#34d399" className="blink" />

            {/* ── 03b PROPERTIES ── */}
            <rect x="448" y="323" width="482" height="222" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="470" y="347" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">PROPERTIES</text>
            <rect x="462" y="354" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="373" fontSize="13" fill="#94a3b8">Type Name</text>
            <text x="896" y="374" textAnchor="end" fontSize="16" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace">float</text>
            <rect x="462" y="390" width="454" height="30" rx="4" fill="#0f172a" />
            <text x="478" y="410" fontSize="13" fill="#94a3b8">Mutable?</text>
            <rect x="806" y="394" width="105" height="22" rx="11" fill="#7f1d1d" />
            <text x="858" y="410" textAnchor="middle" fontSize="12" fill="#fca5a5" fontWeight="bold">Immutable</text>
            <rect x="462" y="426" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="446" fontSize="13" fill="#94a3b8">Precision</text>
            <rect x="784" y="430" width="127" height="22" rx="11" fill="#064e3b" />
            <text x="847" y="445" textAnchor="middle" fontSize="13" fill="#34d399" fontWeight="bold">~15 sig. digits</text>
            <rect x="462" y="462" width="454" height="30" rx="4" fill="#0f172a" />
            <text x="478" y="482" fontSize="13" fill="#94a3b8">Operators</text>
            <text x="620" y="483" fontSize="15" fill="#7dd3fc" fontFamily="'Courier New', monospace" fontWeight="bold">+  −  *  /  %  **  //</text>
            <rect x="462" y="498" width="454" height="30" rx="4" fill="#1e293b" />
            <text x="478" y="518" fontSize="13" fill="#94a3b8">Category</text>
            <text x="896" y="519" textAnchor="end" fontSize="14" fill="#c084fc" fontWeight="bold">Numeric Type</text>

            {/* ── 04 OPERATIONS ── */}
            <text x="30" y="582" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · ARITHMETIC OPERATIONS</text>
            <line x1="30" y1="586" x2="930" y2="586" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { x: 30, sym: "+", lbl: "Addition", eq: "5.5+2.1 =", res: "7.6", fill: "url(#boxGrad)", sc: "#34d399", lc: "#86efac", fs: 24 },
                { x: 180, sym: "−", lbl: "Subtraction", eq: "9.0−4.2 =", res: "4.8", fill: "url(#boxGrad)", sc: "#ef4444", lc: "#fca5a5", fs: 24 },
                { x: 330, sym: "×", lbl: "Multiply", eq: "2.5*4.0 =", res: "10.0", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 24 },
                { x: 480, sym: "/", lbl: "Division", eq: "7.0/2.0 =", res: "3.5", fill: "url(#boxGrad)", sc: "#c084fc", lc: "#d8b4fe", fs: 20 },
                { x: 630, sym: "%", lbl: "Modulo", eq: "7.5%2.0 =", res: "1.5", fill: "url(#boxGrad)", sc: "#fcd34d", lc: "#fde68a", fs: 24 },
                { x: 780, sym: "**", lbl: "Power", eq: "2.0**3 =", res: "8.0", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 20 },
            ].map(({ x, sym, lbl, eq, res, fill, sc, lc, fs }, i) => (
                <g key={i}>
                    <rect x={x} y="598" width={i === 5 ? 150 : 136} height="88" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                    <text x={x + (i === 5 ? 75 : 68)} y="628" textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="646" textAnchor="middle" fontSize="12" fill={lc}>{lbl}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="664" textAnchor="middle" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq} <tspan fill={sc} fontWeight="bold">{res}</tspan></text>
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
            <text x="210" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="#0f172a" letterSpacing="2">FLOAT DATA</text>
            <text x="210" y="90" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · float</text>
            <line x1="40" y1="104" x2="380" y2="104" stroke="url(#numLineGrad)" strokeWidth="1" />
            <text x="360" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">3.14159…</text>
            <text x="360" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">2.99e8</text>
            <text x="360" y="144" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">-0.001</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="168" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="173" x2="406" y2="173" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="183" width="392" height="100" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="183" width="5" height="100" rx="2" fill="#0ea5e9" />
            <text x="26" y="208" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="208" fontSize="14" fill="#e2e8f0">A float is a</text>
            <text x="146" y="208" fontSize="14" fill="#fbbf24" fontWeight="bold">real number</text>
            <text x="60" y="228" fontSize="14" fill="#e2e8f0">using a decimal or scientific format.</text>
            <text x="26" y="250" fontSize="13" fill="#94a3b8">Uses IEEE 754 double precision — </text>
            <text x="26" y="270" fontSize="13" fill="#34d399" fontWeight="bold">~15 significant digits</text>
            <text x="160" y="270" fontSize="13" fill="#94a3b8"> of accuracy.</text>

            {/* ── 02 NUMBER LINE ── */}
            <text x="14" y="315" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · NUMBER LINE</text>
            <line x1="14" y1="320" x2="406" y2="320" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="332" width="178" height="20" rx="4" fill="#fecaca" opacity="0.3" />
            <text x="103" y="346" textAnchor="middle" fontSize="11" fill="#ef4444" fontWeight="bold">- - NEGATIVE</text>
            <rect x="200" y="332" width="206" height="20" rx="4" fill="#a7f3d0" opacity="0.3" />
            <text x="303" y="346" textAnchor="middle" fontSize="11" fill="#10b981" fontWeight="bold">POSITIVE + +</text>
            <line x1="20" y1="374" x2="400" y2="374" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <polygon points="400,374 392,368 392,380" fill="#94a3b8" />
            <polygon points="20,374  28,368  28,380" fill="#94a3b8" />
            <text x="22" y="380" textAnchor="middle" fontSize="20" fill="#64748b">…</text>
            {[
                { x: 60, label: "-3.5", cls: "pulse", col: "#ef4444" },
                { x: 110, label: "-1.5", cls: "pulse2", col: "#ef4444" },
                { x: 160, label: "-0.5", cls: "pulse3", col: "#ef4444" },
                { x: 260, label: "0.5", cls: "pulse3", col: "#34d399" },
                { x: 310, label: "1.5", cls: "pulse2", col: "#34d399" },
                { x: 360, label: "3.14", cls: "pulse", col: "#34d399" },
            ].map(({ x, label, cls, col }) => (
                <g key={label}>
                    <line x1={x} y1="366" x2={x} y2="382" stroke="#475569" strokeWidth="1.5" />
                    <text x={x} y="400" textAnchor="middle" fontSize="16" fill={col} fontWeight="bold" className={cls}>{label}</text>
                </g>
            ))}
            <line x1="210" y1="362" x2="210" y2="386" stroke="#94a3b8" strokeWidth="2" />
            <text x="210" y="404" textAnchor="middle" fontSize="20" fill="#fbbf24" fontWeight="bold" className="floaty">0.0</text>
            <text x="398" y="380" textAnchor="middle" fontSize="20" fill="#64748b">…</text>

            {/* ── 03 CODE ── */}
            <text x="14" y="445" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="14" y1="450" x2="406" y2="450" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="460" width="392" height="195" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="460" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="478" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="476" r="6" fill="#ef4444" />
            <circle cx="50" cy="476" r="6" fill="#f59e0b" />
            <circle cx="68" cy="476" r="6" fill="#10b981" />
            <text x="210" y="480" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_floats.py</text>
            <text x="30" y="515" fontSize="14" fill="#64748b" fontFamily="'Courier New', monospace"># Creating float variables</text>
            <text x="30" y="535" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">pi</tspan><tspan fill="#e2e8f0">   = </tspan><tspan fill="#fbbf24">3.14159</tspan></text>
            <text x="30" y="555" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">temp</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#ef4444">-15.5</tspan></text>
            <text x="30" y="575" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">zero</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">0.0</tspan></text>
            <text x="30" y="595" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">sci</tspan><tspan fill="#e2e8f0">  = </tspan><tspan fill="#fbbf24">2.5e3 </tspan><tspan fill="#64748b"># 2500.0</tspan></text>
            <text x="30" y="620" fontSize="15" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(pi)) </tspan><tspan fill="#34d399"># &lt;class 'float'&gt;</tspan></text>

            <rect x="14" y="665" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="688" fontSize="14" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="688" fontSize="14" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'float'&gt;</text>
            <rect x="175" y="675" width="8" height="16" fill="#34d399" className="blink" />

            {/* ── PROPERTIES ── */}
            <text x="14" y="730" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">PROPERTIES</text>
            <line x1="14" y1="735" x2="406" y2="735" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="745" width="392" height="200" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            {[
                { y: 755, bg: "#1e293b", label: "Type Name", val: "float", valFill: "#fbbf24", badge: false, fs: "17" },
                { y: 793, bg: "#0f172a", label: "Mutable?", val: "Immutable", valFill: "#fca5a5", badge: true, badgeFill: "#7f1d1d", fs: "14" },
                { y: 831, bg: "#1e293b", label: "Precision", val: "~15 sig. digits", valFill: "#34d399", badge: true, badgeFill: "#064e3b", fs: "15" },
                { y: 869, bg: "#0f172a", label: "Operators", val: "+  −  *  /  %  **  //", valFill: "#7dd3fc", badge: false, valX: 110, fs: "16" },
                { y: 907, bg: "#1e293b", label: "Category", val: "Numeric Type", valFill: "#c084fc", badge: false, fs: "15" },
            ].map(({ y, bg, label, val, valFill, badge, badgeFill, valX, fs }, i) => (
                <g key={i}>
                    <rect x="22" y={y} width="376" height="32" rx="4" fill={bg} />
                    <text x="36" y={y + 21} fontSize="14" fill="#94a3b8">{label}</text>
                    {badge
                        ? <><rect x={valX || 250} y={y + 4} width={val === "~15 sig. digits" ? 130 : 110} height="24" rx="12" fill={badgeFill} />
                            <text x={(valX || 250) + (val === "~15 sig. digits" ? 65 : 55)} y={y + 20} textAnchor="middle" fontSize={fs} fill={valFill} fontWeight="bold">{val}</text></>
                        : <text x={valX || 386} y={y + 21} textAnchor={valX ? "start" : "end"} fontSize={fs} fill={valFill} fontWeight={i === 0 ? "bold" : "normal"} fontFamily={i === 0 || i === 3 ? "'Courier New', monospace" : "system-ui, sans-serif"}>{val}</text>
                    }
                </g>
            ))}

            {/* ── 04 OPERATIONS 2×3 grid ── */}
            <text x="14" y="980" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · ARITHMETIC OPERATIONS</text>
            <line x1="14" y1="985" x2="406" y2="985" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, sym: "+", lbl: "Addition", eq: "5.5+2.1 =", res: "7.6", fill: "url(#boxGrad)", sc: "#34d399", lc: "#86efac", fs: 32 },
                { col: 1, row: 0, sym: "−", lbl: "Subtraction", eq: "9.0−4.2 =", res: "4.8", fill: "url(#boxGrad)", sc: "#ef4444", lc: "#fca5a5", fs: 32 },
                { col: 2, row: 0, sym: "×", lbl: "Multiply", eq: "2.5*4.0 =", res: "10.0", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 30 },
                { col: 0, row: 1, sym: "/", lbl: "Division", eq: "7.0/2.0 =", res: "3.5", fill: "url(#boxGrad)", sc: "#c084fc", lc: "#d8b4fe", fs: 24 },
                { col: 1, row: 1, sym: "%", lbl: "Modulo", eq: "7.5%2.0 =", res: "1.5", fill: "url(#boxGrad)", sc: "#fcd34d", lc: "#fde68a", fs: 32 },
                { col: 2, row: 1, sym: "**", lbl: "Power", eq: "2.0**3 =", res: "8.0", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 24 },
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
