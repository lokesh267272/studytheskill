"use client";

import { useEffect, useState } from "react";

/**
 * AssignmentOperatorsAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 750"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1400" — stacked single-column layout
 *
 * SVG-based animation matching the site's code-editor visual style.
 */
export default function AssignmentOperatorsAnimation() {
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

    const vb = isMobile ? "0 0 420 1400" : "0 0 960 750";

    return (
        <div className="w-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }}
                fontFamily="system-ui, sans-serif"
            >
                <defs>
                    <linearGradient id="asgBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="asgLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="asgGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <style>{`
          .asg-pulse  { animation: asgPulse  2s ease-in-out infinite; }
          .asg-pulse2 { animation: asgPulse  2s ease-in-out infinite 0.3s; }
          .asg-pulse3 { animation: asgPulse  2s ease-in-out infinite 0.6s; }
          @keyframes asgPulse  { 0%,100%{opacity:.6} 50%{opacity:1} }
          .asg-blink  { animation: asgBlink  1.2s step-end infinite; }
          @keyframes asgBlink  { 0%,100%{opacity:1} 50%{opacity:0} }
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
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">ASSIGNMENT OPERATORS</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · variables</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#asgLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="asg-pulse">=  +=  -=</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="asg-pulse2">*=  /=  //=</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="asg-pulse3">%=  **=</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">Assignment operators </text>
            <text x="260" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">store or update</text>
            <text x="395" y="146" fontSize="14" fill="#e2e8f0"> values in variables.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Compound operators like </text>
            <text x="230" y="166" fontSize="13" fill="#34d399" fontWeight="bold">+=  -=  *=</text>
            <text x="330" y="166" fontSize="13" fill="#94a3b8"> combine an operation with assignment in one step.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor — Basic assignment */}
            <rect x="30" y="219" width="430" height="200" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" />
            <circle cx="72" cy="235" r="6" fill="#f59e0b" />
            <circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">assignment_ops.py</text>

            <text x="50" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Basic assignment</text>
            <text x="50" y="296" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="50" y="316" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x)        </tspan><tspan fill="#64748b"># 10</tspan></text>

            <text x="50" y="344" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Compound assignment</text>
            <text x="50" y="368" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#34d399">+=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#e2e8f0">         </tspan><tspan fill="#64748b"># x = x + 5  → 15</tspan></text>
            <text x="50" y="388" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#ef4444">-=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">3</tspan><tspan fill="#e2e8f0">         </tspan><tspan fill="#64748b"># x = x - 3  → 12</tspan></text>
            <text x="50" y="408" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#60a5fa">*=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">2</tspan><tspan fill="#e2e8f0">         </tspan><tspan fill="#64748b"># x = x * 2  → 24</tspan></text>

            {/* Terminal output */}
            <rect x="30" y="425" width="430" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="448" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="448" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">x = 24</text>
            <rect x="120" y="437" width="8" height="15" fill="#34d399" className="asg-blink" />

            {/* ── 02b HOW IT WORKS — visual flow ── */}
            <rect x="478" y="219" width="452" height="242" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="500" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">HOW x += 5 WORKS</text>

            {/* Step 1: Read */}
            <rect x="492" y="258" width="424" height="52" rx="6" fill="#1e293b" />
            <rect x="492" y="258" width="5" height="52" rx="2" fill="#f59e0b" />
            <text x="512" y="278" fontSize="12" fill="#f59e0b" fontWeight="bold">STEP 1 · Read current value</text>
            <text x="512" y="298" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan>  →  <tspan fill="#fbbf24">10</tspan></text>

            {/* Step 2: Compute */}
            <rect x="492" y="318" width="424" height="52" rx="6" fill="#0f172a" />
            <rect x="492" y="318" width="5" height="52" rx="2" fill="#34d399" />
            <text x="512" y="338" fontSize="12" fill="#34d399" fontWeight="bold">STEP 2 · Compute new value</text>
            <text x="512" y="358" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace"><tspan fill="#fbbf24">10</tspan> + <tspan fill="#fbbf24">5</tspan>  =  <tspan fill="#34d399" fontWeight="bold">15</tspan></text>

            {/* Step 3: Assign */}
            <rect x="492" y="378" width="424" height="52" rx="6" fill="#1e293b" />
            <rect x="492" y="378" width="5" height="52" rx="2" fill="#a855f7" />
            <text x="512" y="398" fontSize="12" fill="#c084fc" fontWeight="bold">STEP 3 · Reassign to variable</text>
            <text x="512" y="418" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan>  =  <tspan fill="#34d399" fontWeight="bold">15</tspan></text>

            {/* Arrow flow */}
            <line x1="700" y1="310" x2="700" y2="318" stroke="#475569" strokeWidth="1.5" />
            <polygon points="700,318 696,312 704,312" fill="#475569" />
            <line x1="700" y1="370" x2="700" y2="378" stroke="#475569" strokeWidth="1.5" />
            <polygon points="700,378 696,372 704,372" fill="#475569" />

            {/* ── 03 OPERATOR REFERENCE TABLE ── */}
            <text x="30" y="498" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL ASSIGNMENT OPERATORS</text>
            <line x1="30" y1="502" x2="930" y2="502" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="510" width="900" height="232" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {/* Table header */}
            <rect x="42" y="518" width="876" height="26" rx="4" fill="#1e293b" />
            <text x="82" y="535" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">OPERATOR</text>
            <text x="200" y="535" fontSize="11" fill="#64748b" fontWeight="bold">NAME</text>
            <text x="400" y="535" fontSize="11" fill="#64748b" fontWeight="bold">EQUIVALENT TO</text>
            <text x="620" y="535" fontSize="11" fill="#64748b" fontWeight="bold">EXAMPLE</text>
            <text x="850" y="535" fontSize="11" fill="#64748b" fontWeight="bold">RESULT</text>

            {[
                { sym: "=", name: "Assign", equiv: "x = value", ex: "x = 10", res: "10", col: "#fbbf24", bg: "#0f172a" },
                { sym: "+=", name: "Add & assign", equiv: "x = x + n", ex: "x += 5", res: "15", col: "#34d399", bg: "#1e293b" },
                { sym: "-=", name: "Subtract & assign", equiv: "x = x - n", ex: "x -= 3", res: "12", col: "#ef4444", bg: "#0f172a" },
                { sym: "*=", name: "Multiply & assign", equiv: "x = x * n", ex: "x *= 2", res: "24", col: "#60a5fa", bg: "#1e293b" },
                { sym: "/=", name: "Divide & assign", equiv: "x = x / n", ex: "x /= 4", res: "6.0", col: "#f59e0b", bg: "#0f172a" },
                { sym: "//=", name: "Floor div & assign", equiv: "x = x // n", ex: "x //= 2", res: "3", col: "#06b6d4", bg: "#1e293b" },
                { sym: "%=", name: "Modulus & assign", equiv: "x = x % n", ex: "x %= 2", res: "1", col: "#ec4899", bg: "#0f172a" },
                { sym: "**=", name: "Power & assign", equiv: "x = x ** n", ex: "x **= 3", res: "8", col: "#a855f7", bg: "#1e293b" },
            ].map(({ sym, name, equiv, ex, res, col, bg }, i) => {
                const y = 550 + i * 24;
                return (
                    <g key={i}>
                        <rect x="42" y={y} width="876" height="24" rx="3" fill={bg} />
                        <text x="82" y={y + 16} textAnchor="middle" fontSize="15" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x="200" y={y + 16} fontSize="12" fill="#e2e8f0">{name}</text>
                        <text x="400" y={y + 16} fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">{equiv}</text>
                        <text x="620" y={y + 16} fontSize="13" fill="#e2e8f0" fontFamily="'Courier New', monospace">{ex}</text>
                        <text x="860" y={y + 16} textAnchor="middle" fontSize="14" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{res}</text>
                    </g>
                );
            })}
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1400  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="420" height="1400" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280, 1360].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1400" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="180" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="102" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 4 · OPERATORS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">ASSIGNMENT</text>
            <text x="210" y="92" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">OPERATORS</text>
            <text x="210" y="110" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · variables</text>
            <line x1="40" y1="120" x2="380" y2="120" stroke="url(#asgLineGrad)" strokeWidth="1" />
            <text x="360" y="136" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="asg-pulse">=  +=  -=</text>
            <text x="360" y="148" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="asg-pulse2">*=  /=  //=</text>
            <text x="360" y="160" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="asg-pulse3">%=  **=</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="184" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="189" x2="406" y2="189" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="199" width="392" height="80" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="199" width="5" height="80" rx="2" fill="#0ea5e9" />
            <text x="26" y="222" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="222" fontSize="13" fill="#e2e8f0">Assignment operators</text>
            <text x="26" y="242" fontSize="13" fill="#fbbf24" fontWeight="bold">store or update</text>
            <text x="148" y="242" fontSize="13" fill="#e2e8f0"> values in variables.</text>
            <text x="26" y="262" fontSize="12" fill="#94a3b8">Compound ops like </text>
            <text x="148" y="262" fontSize="12" fill="#34d399" fontWeight="bold">+=  -=  *=</text>
            <text x="238" y="262" fontSize="12" fill="#94a3b8"> do both at once.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="310" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="315" x2="406" y2="315" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="14" y="325" width="392" height="240" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="325" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="343" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="341" r="6" fill="#ef4444" />
            <circle cx="50" cy="341" r="6" fill="#f59e0b" />
            <circle cx="68" cy="341" r="6" fill="#10b981" />
            <text x="210" y="345" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">assignment_ops.py</text>

            <text x="30" y="380" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Basic assignment</text>
            <text x="30" y="400" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="30" y="420" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x)      </tspan><tspan fill="#64748b"># 10</tspan></text>

            <text x="30" y="444" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Compound assignment</text>
            <text x="30" y="464" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#34d399">+=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#e2e8f0">   </tspan><tspan fill="#64748b"># x=x+5 → 15</tspan></text>
            <text x="30" y="484" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#ef4444">-=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">3</tspan><tspan fill="#e2e8f0">   </tspan><tspan fill="#64748b"># x=x-3 → 12</tspan></text>
            <text x="30" y="504" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#60a5fa">*=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">2</tspan><tspan fill="#e2e8f0">   </tspan><tspan fill="#64748b"># x=x*2 → 24</tspan></text>
            <text x="30" y="524" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#f59e0b">/=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">4</tspan><tspan fill="#e2e8f0">   </tspan><tspan fill="#64748b"># x=x/4 → 6.0</tspan></text>
            <text x="30" y="544" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#a855f7">**=</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">2</tspan><tspan fill="#e2e8f0">  </tspan><tspan fill="#64748b"># x=x**2 → 36.0</tspan></text>

            {/* Terminal */}
            <rect x="14" y="572" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="595" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="595" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">x = 36.0</text>
            <rect x="120" y="583" width="8" height="16" fill="#34d399" className="asg-blink" />

            {/* ── HOW IT WORKS ── */}
            <text x="14" y="640" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">HOW x += 5 WORKS</text>
            <line x1="14" y1="645" x2="406" y2="645" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="655" width="392" height="200" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {/* Step 1 */}
            <rect x="24" y="665" width="372" height="52" rx="6" fill="#1e293b" />
            <rect x="24" y="665" width="5" height="52" rx="2" fill="#f59e0b" />
            <text x="40" y="685" fontSize="12" fill="#f59e0b" fontWeight="bold">STEP 1 · Read current value</text>
            <text x="40" y="705" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan>  →  <tspan fill="#fbbf24">10</tspan></text>

            {/* Step 2 */}
            <rect x="24" y="725" width="372" height="52" rx="6" fill="#0f172a" />
            <rect x="24" y="725" width="5" height="52" rx="2" fill="#34d399" />
            <text x="40" y="745" fontSize="12" fill="#34d399" fontWeight="bold">STEP 2 · Compute new value</text>
            <text x="40" y="765" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace"><tspan fill="#fbbf24">10</tspan> + <tspan fill="#fbbf24">5</tspan>  =  <tspan fill="#34d399" fontWeight="bold">15</tspan></text>

            {/* Step 3 */}
            <rect x="24" y="785" width="372" height="52" rx="6" fill="#1e293b" />
            <rect x="24" y="785" width="5" height="52" rx="2" fill="#a855f7" />
            <text x="40" y="805" fontSize="12" fill="#c084fc" fontWeight="bold">STEP 3 · Reassign to variable</text>
            <text x="40" y="825" fontSize="14" fill="#e2e8f0" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan>  =  <tspan fill="#34d399" fontWeight="bold">15</tspan></text>

            {/* ── 03 OPERATOR REFERENCE ── */}
            <text x="14" y="890" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL OPERATORS</text>
            <line x1="14" y1="895" x2="406" y2="895" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="905" width="392" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {/* Table header */}
            <rect x="22" y="913" width="376" height="22" rx="4" fill="#1e293b" />
            <text x="52" y="928" fontSize="10" fill="#64748b" fontWeight="bold">OP</text>
            <text x="100" y="928" fontSize="10" fill="#64748b" fontWeight="bold">NAME</text>
            <text x="230" y="928" fontSize="10" fill="#64748b" fontWeight="bold">SAME AS</text>
            <text x="360" y="928" fontSize="10" fill="#64748b" fontWeight="bold">RES</text>

            {[
                { sym: "=", name: "Assign", equiv: "x = val", res: "10", col: "#fbbf24", bg: "#0f172a" },
                { sym: "+=", name: "Add & assign", equiv: "x = x+n", res: "15", col: "#34d399", bg: "#1e293b" },
                { sym: "-=", name: "Sub & assign", equiv: "x = x-n", res: "12", col: "#ef4444", bg: "#0f172a" },
                { sym: "*=", name: "Mul & assign", equiv: "x = x*n", res: "24", col: "#60a5fa", bg: "#1e293b" },
                { sym: "/=", name: "Div & assign", equiv: "x = x/n", res: "6.0", col: "#f59e0b", bg: "#0f172a" },
                { sym: "//=", name: "Floor & assign", equiv: "x = x//n", res: "3", col: "#06b6d4", bg: "#1e293b" },
                { sym: "%=", name: "Mod & assign", equiv: "x = x%n", res: "1", col: "#ec4899", bg: "#0f172a" },
                { sym: "**=", name: "Pow & assign", equiv: "x = x**n", res: "8", col: "#a855f7", bg: "#1e293b" },
            ].map(({ sym, name, equiv, res, col, bg }, i) => {
                const y = 942 + i * 26;
                return (
                    <g key={i}>
                        <rect x="22" y={y} width="376" height="26" rx="3" fill={bg} />
                        <text x="52" y={y + 17} textAnchor="middle" fontSize="14" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x="100" y={y + 17} fontSize="11" fill="#e2e8f0">{name}</text>
                        <text x="230" y={y + 17} fontSize="11" fill="#94a3b8" fontFamily="'Courier New', monospace">{equiv}</text>
                        <text x="368" y={y + 17} textAnchor="middle" fontSize="13" fill={col} fontWeight="bold" fontFamily="'Courier New', monospace">{res}</text>
                    </g>
                );
            })}

            {/* ── FOOTER ── */}
            <line x1="14" y1="1200" x2="406" y2="1200" stroke="#e2e8f0" strokeWidth="1" />
            <text x="210" y="1215" textAnchor="middle" fontSize="11" fill="#94a3b8">Python Visual Animation Series · Module 4</text>
            <text x="210" y="1230" textAnchor="middle" fontSize="11" fill="#94a3b8">=  +=  -=  *=  /=  //=  %=  **=</text>
        </g>
    );
}
