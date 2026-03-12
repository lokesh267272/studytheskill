"use client";

import { useEffect, useState } from "react";

/**
 * ComparisonOperatorsAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 750"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1350" — stacked single-column layout
 *
 * SVG-based animation matching the site's code-editor visual style.
 */
export default function ComparisonOperatorsAnimation() {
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
                    <linearGradient id="cmpBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="cmpLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="cmpGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <style>{`
          .cmp-pulse  { animation: cmpPulse  2s ease-in-out infinite; }
          .cmp-pulse2 { animation: cmpPulse  2s ease-in-out infinite 0.3s; }
          .cmp-pulse3 { animation: cmpPulse  2s ease-in-out infinite 0.6s; }
          @keyframes cmpPulse  { 0%,100%{opacity:.6} 50%{opacity:1} }
          .cmp-blink  { animation: cmpBlink  1.2s step-end infinite; }
          @keyframes cmpBlink  { 0%,100%{opacity:1} 50%{opacity:0} }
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
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">COMPARISON OPERATORS</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · bool</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#cmpLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="cmp-pulse">==  !=</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="cmp-pulse2">{">"} {"<"}</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="cmp-pulse3">{">="} {"<="}</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">Comparison operators compare two values and return a </text>
            <text x="490" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">boolean</text>
            <text x="555" y="146" fontSize="14" fill="#e2e8f0"> (True or False).</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Python provides </text>
            <text x="172" y="166" fontSize="13" fill="#34d399" fontWeight="bold">6 comparison operators</text>
            <text x="355" y="166" fontSize="13" fill="#94a3b8">: ==  !=  {">"} {"<"} {">="} {"<="} — used in if statements and loops.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="30" y="219" width="430" height="230" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" />
            <circle cx="72" cy="235" r="6" fill="#f59e0b" />
            <circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">comparison_ops.py</text>

            <text x="50" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Comparison operators</text>
            <text x="50" y="296" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">a</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="50" y="316" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">b</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">5</tspan></text>
            <text x="50" y="340" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#34d399">==</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># False</tspan></text>
            <text x="50" y="360" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ef4444">!=</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="50" y="380" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#60a5fa">{">"}</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="50" y="400" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#f59e0b">{"<"}</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># False</tspan></text>
            <text x="50" y="420" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#06b6d4">{">="}</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="50" y="440" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ec4899">{"<="}</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># False</tspan></text>

            {/* Terminal output */}
            <rect x="30" y="455" width="430" height="40" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="480" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="480" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#ef4444">False</tspan><tspan fill="#64748b">  </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b">  </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b">  </tspan><tspan fill="#ef4444">False</tspan><tspan fill="#64748b">  </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b">  </tspan><tspan fill="#ef4444">False</tspan></text>
            <rect x="380" y="468" width="8" height="15" fill="#34d399" className="cmp-blink" />

            {/* ── 02b VISUAL COMPARISON — True vs False ── */}
            <rect x="478" y="219" width="452" height="276" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="500" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">VISUAL COMPARISON (a=10, b=5)</text>

            {/* Visual comparison rows */}
            {[
                { left: "10", sym: "==", right: "5", res: "False", resFill: "#ef4444", desc: "Are they equal?", col: "#34d399", bg: "#1e293b" },
                { left: "10", sym: "!=", right: "5", res: "True", resFill: "#34d399", desc: "Are they different?", col: "#ef4444", bg: "#0f172a" },
                { left: "10", sym: ">", right: "5", res: "True", resFill: "#34d399", desc: "Is left bigger?", col: "#60a5fa", bg: "#1e293b" },
                { left: "10", sym: "<", right: "5", res: "False", resFill: "#ef4444", desc: "Is left smaller?", col: "#f59e0b", bg: "#0f172a" },
                { left: "10", sym: ">=", right: "5", res: "True", resFill: "#34d399", desc: "Left bigger or equal?", col: "#06b6d4", bg: "#1e293b" },
                { left: "10", sym: "<=", right: "5", res: "False", resFill: "#ef4444", desc: "Left smaller or equal?", col: "#ec4899", bg: "#0f172a" },
            ].map(({ left, sym, right, res, resFill, desc, col, bg }, i) => {
                const y = 256 + i * 38;
                return (
                    <g key={i}>
                        <rect x="490" y={y} width="428" height="34" rx="5" fill={bg} />
                        {/* Left value */}
                        <text x="520" y={y + 22} fontSize="16" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace">{left}</text>
                        {/* Operator */}
                        <rect x="558" y={y + 4} width="36" height="26" rx="6" fill={`${col}22`} />
                        <text x="576" y={y + 22} textAnchor="middle" fontSize="15" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        {/* Right value */}
                        <text x="610" y={y + 22} fontSize="16" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace">{right}</text>
                        {/* Arrow */}
                        <text x="656" y={y + 22} fontSize="14" fill="#475569">→</text>
                        {/* Result badge */}
                        <rect x="680" y={y + 4} width="62" height="26" rx="13" fill={res === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="711" y={y + 22} textAnchor="middle" fontSize="13" fill={resFill} fontWeight="bold">{res}</text>
                        {/* Description */}
                        <text x="760" y={y + 22} fontSize="11" fill="#94a3b8">{desc}</text>
                    </g>
                );
            })}

            {/* ── 03 OPERATOR REFERENCE TABLE ── */}
            <text x="30" y="530" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL COMPARISON OPERATORS</text>
            <line x1="30" y1="534" x2="930" y2="534" stroke="#e2e8f0" strokeWidth="1" />

            {/* Operator cards in a row */}
            {[
                { sym: "==", lbl: "Equal to", ex: "5 == 5", res: "True", sc: "#34d399", lc: "#86efac", rc: "#064e3b" },
                { sym: "!=", lbl: "Not equal", ex: "5 != 3", res: "True", sc: "#ef4444", lc: "#fca5a5", rc: "#064e3b" },
                { sym: ">", lbl: "Greater", ex: "10 > 3", res: "True", sc: "#60a5fa", lc: "#93c5fd", rc: "#064e3b" },
                { sym: "<", lbl: "Less than", ex: "3 < 10", res: "True", sc: "#f59e0b", lc: "#fde68a", rc: "#064e3b" },
                { sym: ">=", lbl: "Greater/Eq", ex: "5 >= 5", res: "True", sc: "#06b6d4", lc: "#a5f3fc", rc: "#064e3b" },
                { sym: "<=", lbl: "Less/Equal", ex: "3 <= 10", res: "True", sc: "#ec4899", lc: "#f9a8d4", rc: "#064e3b" },
            ].map(({ sym, lbl, ex, res, sc, lc, rc }, i) => {
                const x = 30 + i * 152;
                return (
                    <g key={i}>
                        <rect x={x} y="547" width="140" height="110" rx="8" fill="url(#cmpBoxGrad)" stroke={sc} strokeWidth="2" filter="url(#cmpGlowSm)" />
                        <text x={x + 70} y="578" textAnchor="middle" fontSize="26" fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x={x + 70} y="596" textAnchor="middle" fontSize="11" fill={lc}>{lbl}</text>
                        <text x={x + 70} y="618" textAnchor="middle" fontSize="12" fill="#e2e8f0" fontFamily="'Courier New', monospace">{ex}</text>
                        {/* Result badge */}
                        <rect x={x + 35} y="626" width="70" height="22" rx="11" fill={rc} />
                        <text x={x + 70} y="642" textAnchor="middle" fontSize="13" fill="#34d399" fontWeight="bold">{res}</text>
                    </g>
                );
            })}

            {/* ── 04 KEY RULES ── */}
            <text x="30" y="692" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="30" y1="696" x2="930" y2="696" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="704" width="440" height="40" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="30" y="704" width="5" height="40" rx="2" fill="#ef4444" />
            <text x="50" y="720" fontSize="13" fill="#fca5a5" fontWeight="bold">== checks equality (not =)</text>
            <text x="50" y="736" fontSize="12" fill="#94a3b8">= is assignment, == is comparison</text>

            <rect x="490" y="704" width="440" height="40" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="490" y="704" width="5" height="40" rx="2" fill="#34d399" />
            <text x="510" y="720" fontSize="13" fill="#86efac" fontWeight="bold">Result is always bool</text>
            <text x="510" y="736" fontSize="12" fill="#94a3b8">Every comparison returns True or False</text>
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
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">COMPARISON</text>
            <text x="210" y="92" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">OPERATORS</text>
            <text x="210" y="110" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · bool</text>
            <line x1="40" y1="120" x2="380" y2="120" stroke="url(#cmpLineGrad)" strokeWidth="1" />
            <text x="360" y="136" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="cmp-pulse">==  !=</text>
            <text x="360" y="148" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="cmp-pulse2">{">"} {"<"}</text>
            <text x="360" y="160" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="cmp-pulse3">{">="} {"<="}</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="184" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="189" x2="406" y2="189" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="199" width="392" height="80" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="199" width="5" height="80" rx="2" fill="#0ea5e9" />
            <text x="26" y="222" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="222" fontSize="13" fill="#e2e8f0">Comparison operators compare</text>
            <text x="26" y="242" fontSize="13" fill="#e2e8f0">two values and return a </text>
            <text x="208" y="242" fontSize="13" fill="#fbbf24" fontWeight="bold">boolean.</text>
            <text x="26" y="262" fontSize="12" fill="#94a3b8">Python provides </text>
            <text x="130" y="262" fontSize="12" fill="#34d399" fontWeight="bold">6 operators</text>
            <text x="216" y="262" fontSize="12" fill="#94a3b8">: == != {">"} {"<"} {">="} {"<="}</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="310" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="315" x2="406" y2="315" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="14" y="325" width="392" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="325" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="343" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="341" r="6" fill="#ef4444" />
            <circle cx="50" cy="341" r="6" fill="#f59e0b" />
            <circle cx="68" cy="341" r="6" fill="#10b981" />
            <text x="210" y="345" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">comparison_ops.py</text>

            <text x="30" y="380" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Comparison operators</text>
            <text x="30" y="400" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">a</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="30" y="420" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">b</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">5</tspan></text>
            <text x="30" y="444" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#34d399">==</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># False</tspan></text>
            <text x="30" y="464" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ef4444">!=</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="30" y="484" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#60a5fa">{">"}</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="30" y="504" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#f59e0b">{"<"}</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># False</tspan></text>
            <text x="30" y="524" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#06b6d4">{">="}</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="30" y="544" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ec4899">{"<="}</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># False</tspan></text>

            {/* Terminal */}
            <rect x="14" y="592" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="615" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="615" fontSize="12" fontFamily="'Courier New', monospace"><tspan fill="#ef4444">False</tspan><tspan fill="#64748b"> </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b"> </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b"> </tspan><tspan fill="#ef4444">False</tspan><tspan fill="#64748b"> </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b"> </tspan><tspan fill="#ef4444">False</tspan></text>
            <rect x="350" y="603" width="8" height="16" fill="#34d399" className="cmp-blink" />

            {/* ── VISUAL COMPARISON ── */}
            <text x="14" y="660" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">VISUAL COMPARISON (a=10, b=5)</text>
            <line x1="14" y1="665" x2="406" y2="665" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="675" width="392" height="256" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {[
                { left: "10", sym: "==", right: "5", res: "False", resFill: "#ef4444", desc: "Equal?", col: "#34d399", bg: "#1e293b" },
                { left: "10", sym: "!=", right: "5", res: "True", resFill: "#34d399", desc: "Different?", col: "#ef4444", bg: "#0f172a" },
                { left: "10", sym: ">", right: "5", res: "True", resFill: "#34d399", desc: "Left bigger?", col: "#60a5fa", bg: "#1e293b" },
                { left: "10", sym: "<", right: "5", res: "False", resFill: "#ef4444", desc: "Left smaller?", col: "#f59e0b", bg: "#0f172a" },
                { left: "10", sym: ">=", right: "5", res: "True", resFill: "#34d399", desc: "Bigger/eq?", col: "#06b6d4", bg: "#1e293b" },
                { left: "10", sym: "<=", right: "5", res: "False", resFill: "#ef4444", desc: "Smaller/eq?", col: "#ec4899", bg: "#0f172a" },
            ].map(({ left, sym, right, res, resFill, desc, col, bg }, i) => {
                const y = 685 + i * 38;
                return (
                    <g key={i}>
                        <rect x="24" y={y} width="372" height="34" rx="5" fill={bg} />
                        <text x="50" y={y + 22} fontSize="15" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace">{left}</text>
                        <rect x="80" y={y + 4} width="34" height="26" rx="6" fill={`${col}22`} />
                        <text x="97" y={y + 22} textAnchor="middle" fontSize="14" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x="126" y={y + 22} fontSize="15" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New', monospace">{right}</text>
                        <text x="162" y={y + 22} fontSize="13" fill="#475569">→</text>
                        <rect x="182" y={y + 4} width="58" height="26" rx="13" fill={res === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="211" y={y + 22} textAnchor="middle" fontSize="12" fill={resFill} fontWeight="bold">{res}</text>
                        <text x="258" y={y + 22} fontSize="11" fill="#94a3b8">{desc}</text>
                    </g>
                );
            })}

            {/* ── 03 OPERATOR CARDS 2×3 ── */}
            <text x="14" y="965" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL OPERATORS</text>
            <line x1="14" y1="970" x2="406" y2="970" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, sym: "==", lbl: "Equal to", ex: "5 == 5", res: "True", sc: "#34d399", lc: "#86efac" },
                { col: 1, row: 0, sym: "!=", lbl: "Not equal", ex: "5 != 3", res: "True", sc: "#ef4444", lc: "#fca5a5" },
                { col: 2, row: 0, sym: ">", lbl: "Greater", ex: "10 > 3", res: "True", sc: "#60a5fa", lc: "#93c5fd" },
                { col: 0, row: 1, sym: "<", lbl: "Less than", ex: "3 < 10", res: "True", sc: "#f59e0b", lc: "#fde68a" },
                { col: 1, row: 1, sym: ">=", lbl: "Greater/Eq", ex: "5 >= 5", res: "True", sc: "#06b6d4", lc: "#a5f3fc" },
                { col: 2, row: 1, sym: "<=", lbl: "Less/Equal", ex: "3 <= 10", res: "True", sc: "#ec4899", lc: "#f9a8d4" },
            ].map(({ col: c, row, sym, lbl, ex, res, sc, lc }, i) => {
                const bw = 122, gap = 14, bx = 14 + c * (bw + gap), by = 983 + row * 115;
                const cx = bx + bw / 2;
                return (
                    <g key={i}>
                        <rect x={bx} y={by} width={bw} height="105" rx="8" fill="url(#cmpBoxGrad)" stroke={sc} strokeWidth="2" filter="url(#cmpGlowSm)" />
                        <text x={cx} y={by + 30} textAnchor="middle" fontSize="24" fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x={cx} y={by + 48} textAnchor="middle" fontSize="11" fill={lc}>{lbl}</text>
                        <text x={cx} y={by + 68} textAnchor="middle" fontSize="12" fill="#e2e8f0" fontFamily="'Courier New', monospace">{ex}</text>
                        <rect x={cx - 30} y={by + 76} width="60" height="20" rx="10" fill="#064e3b" />
                        <text x={cx} y={by + 90} textAnchor="middle" fontSize="12" fill="#34d399" fontWeight="bold">{res}</text>
                    </g>
                );
            })}

            {/* ── 04 KEY RULES ── */}
            <text x="14" y="1240" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="14" y1="1245" x2="406" y2="1245" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="1255" width="392" height="36" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="14" y="1255" width="5" height="36" rx="2" fill="#ef4444" />
            <text x="30" y="1278" fontSize="12" fill="#fca5a5" fontWeight="bold">== checks equality · = is assignment</text>

            <rect x="14" y="1298" width="392" height="36" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="14" y="1298" width="5" height="36" rx="2" fill="#34d399" />
            <text x="30" y="1321" fontSize="12" fill="#86efac" fontWeight="bold">Result is always bool: True or False</text>
        </g>
    );
}
