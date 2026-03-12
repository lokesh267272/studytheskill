"use client";

import { useEffect, useState } from "react";

/**
 * ArithmeticOperatorsAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 750"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1350" — stacked single-column layout
 *
 * Fully self-contained SVG animation matching the site's code-editor visual style.
 */
export default function ArithmeticOperatorsAnimation() {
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

    const vb = isMobile ? "0 0 420 1350" : "0 0 960 750";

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
                    <linearGradient id="opBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="opLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>

                    {/* ── Filters ── */}
                    <filter id="opGlow">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <filter id="opGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>

                    {/* ── Keyframe animations ── */}
                    <style>{`
          .op-pulse  { animation: opPulse  2s ease-in-out infinite; }
          .op-pulse2 { animation: opPulse  2s ease-in-out infinite 0.3s; }
          .op-pulse3 { animation: opPulse  2s ease-in-out infinite 0.6s; }
          @keyframes opPulse  { 0%,100%{opacity:.6} 50%{opacity:1} }
          .op-floaty { animation: opFloaty 3s ease-in-out infinite; }
          @keyframes opFloaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
          .op-blink  { animation: opBlink  1.2s step-end infinite; }
          @keyframes opBlink  { 0%,100%{opacity:1} 50%{opacity:0} }
        `}</style>
                </defs>

                {isMobile ? <MobileLayout /> : <DesktopLayout />}
            </svg>
        </div>
    );
}

/* ================================================================
   DESKTOP  960 × 750
   ================================================================ */
function DesktopLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="960" height="750" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680].map(y => (
                    <line key={y} x1="0" y1={y} x2="960" y2={y} />
                ))}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="750" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="20" y="18" width="148" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="94" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 4 · OPERATORS</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">ARITHMETIC OPERATORS</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · math</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#opLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="op-pulse">+  −  *</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="op-pulse2">/  //  %</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="op-pulse3">**  =  ()</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">Arithmetic operators perform </text>
            <text x="330" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">mathematical calculations</text>
            <text x="545" y="146" fontSize="14" fill="#e2e8f0"> on numeric values.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Python supports </text>
            <text x="172" y="166" fontSize="13" fill="#34d399" fontWeight="bold">7 arithmetic operators</text>
            <text x="345" y="166" fontSize="13" fill="#94a3b8">: +  −  *  /  //  %  **</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor window */}
            <rect x="30" y="219" width="430" height="230" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" />
            <circle cx="72" cy="235" r="6" fill="#f59e0b" />
            <circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">arithmetic_operators.py</text>

            <text x="50" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Arithmetic operators in Python</text>
            <text x="50" y="296" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">a</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="50" y="316" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">b</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">3</tspan></text>
            <text x="50" y="340" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#34d399">+</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 13</tspan></text>
            <text x="50" y="360" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ef4444">-</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 7</tspan></text>
            <text x="50" y="380" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#60a5fa">*</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 30</tspan></text>
            <text x="50" y="400" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#f59e0b">/</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 3.333…</tspan></text>
            <text x="50" y="420" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#06b6d4">//</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 3</tspan></text>
            <text x="50" y="440" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ec4899">%</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 1</tspan></text>

            {/* Terminal output */}
            <rect x="30" y="455" width="430" height="40" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="480" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="480" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">13  7  30  3.333…  3  1</text>
            <rect x="285" y="468" width="8" height="15" fill="#34d399" className="op-blink" />

            {/* ── 02b OPERATOR REFERENCE TABLE ── */}
            <rect x="478" y="219" width="452" height="276" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="500" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">OPERATOR REFERENCE</text>

            {/* Table header */}
            <rect x="490" y="252" width="428" height="26" rx="4" fill="#1e293b" />
            <text x="520" y="269" fontSize="11" fill="#64748b" fontWeight="bold">SYMBOL</text>
            <text x="600" y="269" fontSize="11" fill="#64748b" fontWeight="bold">NAME</text>
            <text x="740" y="269" fontSize="11" fill="#64748b" fontWeight="bold">EXAMPLE</text>
            <text x="880" y="269" fontSize="11" fill="#64748b" fontWeight="bold">RESULT</text>

            {/* Table rows */}
            {[
                { sym: "+", name: "Addition", ex: "10 + 3", res: "13", col: "#34d399", bg: "#0f172a" },
                { sym: "−", name: "Subtraction", ex: "10 - 3", res: "7", col: "#ef4444", bg: "#1e293b" },
                { sym: "*", name: "Multiplication", ex: "10 * 3", res: "30", col: "#60a5fa", bg: "#0f172a" },
                { sym: "/", name: "Division", ex: "10 / 3", res: "3.33…", col: "#f59e0b", bg: "#1e293b" },
                { sym: "//", name: "Floor Division", ex: "10 // 3", res: "3", col: "#06b6d4", bg: "#0f172a" },
                { sym: "%", name: "Modulus", ex: "10 % 3", res: "1", col: "#ec4899", bg: "#1e293b" },
                { sym: "**", name: "Exponentiation", ex: "2 ** 4", res: "16", col: "#a855f7", bg: "#0f172a" },
            ].map(({ sym, name, ex, res, col, bg }, i) => {
                const y = 284 + i * 28;
                return (
                    <g key={i}>
                        <rect x="490" y={y} width="428" height="28" rx="4" fill={bg} />
                        <text x="530" y={y + 18} textAnchor="middle" fontSize="16" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x="600" y={y + 18} fontSize="13" fill="#e2e8f0">{name}</text>
                        <text x="740" y={y + 18} fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace">{ex}</text>
                        <text x="890" y={y + 18} textAnchor="middle" fontSize="14" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{res}</text>
                    </g>
                );
            })}

            {/* ── 03 OPERATOR CARDS ── */}
            <text x="30" y="528" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL OPERATORS AT A GLANCE</text>
            <line x1="30" y1="532" x2="930" y2="532" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { x: 30, sym: "+", lbl: "Addition", eq: "5 + 3 =", res: "8", sc: "#34d399", lc: "#86efac", fs: 28 },
                { x: 163, sym: "−", lbl: "Subtraction", eq: "10 − 4 =", res: "6", sc: "#ef4444", lc: "#fca5a5", fs: 28 },
                { x: 296, sym: "×", lbl: "Multiply", eq: "3 * 7 =", res: "21", sc: "#60a5fa", lc: "#93c5fd", fs: 28 },
                { x: 429, sym: "/", lbl: "Division", eq: "10 / 3 =", res: "3.33…", sc: "#f59e0b", lc: "#fde68a", fs: 24 },
                { x: 562, sym: "//", lbl: "Floor Div", eq: "10 // 3 =", res: "3", sc: "#06b6d4", lc: "#a5f3fc", fs: 22 },
                { x: 695, sym: "%", lbl: "Modulus", eq: "10 % 3 =", res: "1", sc: "#ec4899", lc: "#f9a8d4", fs: 28 },
                { x: 828, sym: "**", lbl: "Power", eq: "2 ** 4 =", res: "16", sc: "#a855f7", lc: "#d8b4fe", fs: 22 },
            ].map(({ x, sym, lbl, eq, res, sc, lc, fs }, i) => (
                <g key={i}>
                    <rect x={x} y="545" width="120" height="100" rx="8" fill="url(#opBoxGrad)" stroke={sc} strokeWidth="2" filter="url(#opGlowSm)" />
                    <text x={x + 60} y="575" textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                    <text x={x + 60} y="595" textAnchor="middle" fontSize="11" fill={lc}>{lbl}</text>
                    <text x={x + 60} y="614" textAnchor="middle" fontSize="12" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq}</text>
                    <text x={x + 60} y="634" textAnchor="middle" fontSize="15" fill={sc} fontWeight="bold">{res}</text>
                </g>
            ))}

            {/* ── 04 KEY RULES ── */}
            <text x="30" y="680" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="30" y1="684" x2="930" y2="684" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="692" width="440" height="46" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="30" y="692" width="5" height="46" rx="2" fill="#f59e0b" />
            <text x="50" y="711" fontSize="13" fill="#fbbf24" fontWeight="bold">/ always returns a float</text>
            <text x="50" y="728" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">10 / 2 → <tspan fill="#fbbf24">5.0</tspan>  (not 5)</text>

            <rect x="490" y="692" width="440" height="46" rx="6" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
            <rect x="490" y="692" width="5" height="46" rx="2" fill="#06b6d4" />
            <text x="510" y="711" fontSize="13" fill="#22d3ee" fontWeight="bold">// drops the decimal</text>
            <text x="510" y="728" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">10 // 3 → <tspan fill="#22d3ee">3</tspan>  (not 3.33…)</text>
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1350  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="420" height="1350" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1350" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="180" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="102" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 4 · OPERATORS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">ARITHMETIC</text>
            <text x="210" y="90" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">OPERATORS</text>
            <text x="210" y="108" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · math</text>
            <line x1="40" y1="118" x2="380" y2="118" stroke="url(#opLineGrad)" strokeWidth="1" />
            <text x="360" y="134" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="op-pulse">+  −  *</text>
            <text x="360" y="146" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="op-pulse2">/  //  %</text>
            <text x="360" y="158" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="op-pulse3">**  =  ()</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="182" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="187" x2="406" y2="187" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="197" width="392" height="80" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="197" width="5" height="80" rx="2" fill="#0ea5e9" />
            <text x="26" y="220" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="220" fontSize="13" fill="#e2e8f0">Arithmetic operators perform</text>
            <text x="26" y="240" fontSize="13" fill="#fbbf24" fontWeight="bold">mathematical calculations</text>
            <text x="230" y="240" fontSize="13" fill="#e2e8f0"> on numbers.</text>
            <text x="26" y="260" fontSize="12" fill="#94a3b8">Python supports </text>
            <text x="130" y="260" fontSize="12" fill="#34d399" fontWeight="bold">7 operators</text>
            <text x="210" y="260" fontSize="12" fill="#94a3b8">: + − * / // % **</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="308" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="313" x2="406" y2="313" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="14" y="323" width="392" height="265" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="323" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="341" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="339" r="6" fill="#ef4444" />
            <circle cx="50" cy="339" r="6" fill="#f59e0b" />
            <circle cx="68" cy="339" r="6" fill="#10b981" />
            <text x="210" y="343" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">arithmetic_operators.py</text>

            <text x="30" y="375" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Arithmetic operators</text>
            <text x="30" y="398" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">a</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="30" y="418" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">b</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">3</tspan></text>
            <text x="30" y="442" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#34d399">+</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 13</tspan></text>
            <text x="30" y="462" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ef4444">-</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 7</tspan></text>
            <text x="30" y="482" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#60a5fa">*</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 30</tspan></text>
            <text x="30" y="502" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#f59e0b">/</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 3.33…</tspan></text>
            <text x="30" y="522" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#06b6d4">//</tspan><tspan fill="#e2e8f0"> b) </tspan><tspan fill="#64748b"># 3</tspan></text>
            <text x="30" y="542" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ec4899">%</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 1</tspan></text>
            <text x="30" y="562" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#a855f7">**</tspan><tspan fill="#e2e8f0"> b) </tspan><tspan fill="#64748b"># 1000</tspan></text>

            {/* Terminal */}
            <rect x="14" y="595" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="618" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="618" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">13  7  30  3.33…  3  1  1000</text>
            <rect x="338" y="606" width="8" height="16" fill="#34d399" className="op-blink" />

            {/* ── OPERATOR REFERENCE ── */}
            <text x="14" y="665" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">OPERATOR REFERENCE</text>
            <line x1="14" y1="670" x2="406" y2="670" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="680" width="392" height="240" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {/* Table header */}
            <rect x="22" y="688" width="376" height="24" rx="4" fill="#1e293b" />
            <text x="52" y="704" fontSize="10" fill="#64748b" fontWeight="bold">SYM</text>
            <text x="110" y="704" fontSize="10" fill="#64748b" fontWeight="bold">NAME</text>
            <text x="240" y="704" fontSize="10" fill="#64748b" fontWeight="bold">EXAMPLE</text>
            <text x="360" y="704" fontSize="10" fill="#64748b" fontWeight="bold">RES</text>

            {[
                { sym: "+", name: "Addition", ex: "10 + 3", res: "13", col: "#34d399", bg: "#0f172a" },
                { sym: "−", name: "Subtraction", ex: "10 - 3", res: "7", col: "#ef4444", bg: "#1e293b" },
                { sym: "*", name: "Multiply", ex: "10 * 3", res: "30", col: "#60a5fa", bg: "#0f172a" },
                { sym: "/", name: "Division", ex: "10 / 3", res: "3.33…", col: "#f59e0b", bg: "#1e293b" },
                { sym: "//", name: "Floor Div", ex: "10 // 3", res: "3", col: "#06b6d4", bg: "#0f172a" },
                { sym: "%", name: "Modulus", ex: "10 % 3", res: "1", col: "#ec4899", bg: "#1e293b" },
                { sym: "**", name: "Power", ex: "2 ** 4", res: "16", col: "#a855f7", bg: "#0f172a" },
            ].map(({ sym, name, ex, res, col, bg }, i) => {
                const y = 718 + i * 28;
                return (
                    <g key={i}>
                        <rect x="22" y={y} width="376" height="28" rx="4" fill={bg} />
                        <text x="52" y={y + 18} textAnchor="middle" fontSize="15" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x="110" y={y + 18} fontSize="12" fill="#e2e8f0">{name}</text>
                        <text x="240" y={y + 18} fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">{ex}</text>
                        <text x="360" y={y + 18} textAnchor="middle" fontSize="13" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{res}</text>
                    </g>
                );
            })}

            {/* ── 03 OPERATOR CARDS 2x4 grid ── */}
            <text x="14" y="960" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL OPERATORS</text>
            <line x1="14" y1="965" x2="406" y2="965" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, sym: "+", lbl: "Addition", eq: "5 + 3 =", res: "8", sc: "#34d399", lc: "#86efac", fs: 28 },
                { col: 1, row: 0, sym: "−", lbl: "Subtract", eq: "10 − 4 =", res: "6", sc: "#ef4444", lc: "#fca5a5", fs: 28 },
                { col: 2, row: 0, sym: "×", lbl: "Multiply", eq: "3 * 7 =", res: "21", sc: "#60a5fa", lc: "#93c5fd", fs: 28 },
                { col: 0, row: 1, sym: "/", lbl: "Division", eq: "10 / 3 =", res: "3.33…", sc: "#f59e0b", lc: "#fde68a", fs: 24 },
                { col: 1, row: 1, sym: "//", lbl: "Floor Div", eq: "10//3 =", res: "3", sc: "#06b6d4", lc: "#a5f3fc", fs: 22 },
                { col: 2, row: 1, sym: "%", lbl: "Modulus", eq: "10 % 3 =", res: "1", sc: "#ec4899", lc: "#f9a8d4", fs: 28 },
                { col: 0, row: 2, sym: "**", lbl: "Power", eq: "2 ** 4 =", res: "16", sc: "#a855f7", lc: "#d8b4fe", fs: 22 },
            ].map(({ col: c, row, sym, lbl, eq, res, sc, lc, fs }, i) => {
                const bw = 122, gap = 14, bx = 14 + c * (bw + gap), by = 978 + row * 110;
                const cx = bx + bw / 2;
                return (
                    <g key={i}>
                        <rect x={bx} y={by} width={bw} height="100" rx="8" fill="url(#opBoxGrad)" stroke={sc} strokeWidth="2" filter="url(#opGlowSm)" />
                        <text x={cx} y={by + 30} textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x={cx} y={by + 50} textAnchor="middle" fontSize="12" fill={lc}>{lbl}</text>
                        <text x={cx} y={by + 70} textAnchor="middle" fontSize="12" fill="#e2e8f0" fontFamily="'Courier New', monospace">{eq}</text>
                        <text x={cx} y={by + 88} textAnchor="middle" fontSize="15" fill={sc} fontWeight="bold">{res}</text>
                    </g>
                );
            })}

            {/* ── 04 KEY RULES ── */}
            <text x="14" y="1316" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="14" y1="1320" x2="406" y2="1320" stroke="#e2e8f0" strokeWidth="1" />
        </g>
    );
}
