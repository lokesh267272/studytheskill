"use client";

import { useEffect, useState } from "react";

/**
 * BitwiseOperatorsAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 780"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1500" — stacked single-column layout
 *
 * SVG-based animation matching the site's code-editor visual style.
 * Highlights binary representations to show how bitwise ops work at the bit level.
 */
export default function BitwiseOperatorsAnimation() {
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

    const vb = isMobile ? "0 0 420 1500" : "0 0 960 780";

    return (
        <div className="w-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }}
                fontFamily="system-ui, sans-serif"
            >
                <defs>
                    <linearGradient id="bwBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="bwLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="bwGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <style>{`
          .bw-pulse  { animation: bwPulse 2s ease-in-out infinite; }
          .bw-pulse2 { animation: bwPulse 2s ease-in-out infinite 0.3s; }
          .bw-pulse3 { animation: bwPulse 2s ease-in-out infinite 0.6s; }
          @keyframes bwPulse { 0%,100%{opacity:.6} 50%{opacity:1} }
          .bw-blink  { animation: bwBlink 1.2s step-end infinite; }
          @keyframes bwBlink { 0%,100%{opacity:1} 50%{opacity:0} }
        `}</style>
                </defs>

                {isMobile ? <MobileLayout /> : <DesktopLayout />}
            </svg>
        </div>
    );
}

/* Helper: render a 4-bit binary row with colored 1s and dim 0s */
function BinaryBits({ x, y, bits, size = 18 }: { x: number | string; y: number | string; bits: string; size?: number }) {
    const nx = Number(x);
    const ny = Number(y);
    const gap = size + 4;
    return (
        <g>
            {bits.split("").map((b, i) => (
                <g key={i}>
                    <rect x={nx + i * gap} y={ny} width={size} height={size} rx="3"
                        fill={b === "1" ? "#0ea5e9" : "#1e293b"} stroke={b === "1" ? "#38bdf8" : "#334155"} strokeWidth="1" />
                    <text x={nx + i * gap + size / 2} y={ny + size / 2 + 4} textAnchor="middle"
                        fontSize="11" fill={b === "1" ? "#ffffff" : "#475569"} fontWeight="bold" fontFamily="'Courier New', monospace">{b}</text>
                </g>
            ))}
        </g>
    );
}

/* ================================================================
   DESKTOP  960 × 780
   ================================================================ */
function DesktopLayout() {
    return (
        <g>
            <rect width="960" height="780" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680, 748].map(y => (
                    <line key={y} x1="0" y1={y} x2="960" y2={y} />
                ))}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="780" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="20" y="18" width="148" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="94" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 4 · OPERATORS</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">BITWISE OPERATORS</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · binary</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#bwLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="bw-pulse">{"&  |  ^"}</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="bw-pulse2">{"~  <<  >>"}</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="bw-pulse3">0 1 0 1</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">Bitwise operators work on the </text>
            <text x="365" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">binary representation</text>
            <text x="555" y="146" fontSize="14" fill="#e2e8f0"> of integers (individual bits).</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Python provides </text>
            <text x="172" y="166" fontSize="13" fill="#34d399" fontWeight="bold">6 bitwise operators</text>
            <text x="342" y="166" fontSize="13" fill="#94a3b8">{": &  |  ^  ~  <<  >>  — useful for low-level and performance code."}</text>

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
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">bitwise_ops.py</text>

            <text x="50" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Bitwise operators  (a=5, b=3)</text>
            <text x="50" y="296" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">a</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#64748b">   # 0101</tspan></text>
            <text x="50" y="316" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">b</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">3</tspan><tspan fill="#64748b">   # 0011</tspan></text>
            <text x="50" y="344" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#34d399">&amp;</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 1  (AND)</tspan></text>
            <text x="50" y="364" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#f59e0b">|</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 7  (OR)</tspan></text>
            <text x="50" y="384" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#60a5fa">^</tspan><tspan fill="#e2e8f0"> b)   </tspan><tspan fill="#64748b"># 6  (XOR)</tspan></text>
            <text x="50" y="404" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#ef4444">~</tspan><tspan fill="#e2e8f0">a)     </tspan><tspan fill="#64748b"># -6 (NOT)</tspan></text>
            <text x="50" y="424" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#06b6d4">{"<<"}</tspan><tspan fill="#e2e8f0"> 1)  </tspan><tspan fill="#64748b"># 10 (Left Shift)</tspan></text>
            <text x="50" y="444" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ec4899">{">>"}</tspan><tspan fill="#e2e8f0"> 1)  </tspan><tspan fill="#64748b"># 2  (Right Shift)</tspan></text>

            {/* Terminal */}
            <rect x="30" y="455" width="430" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="478" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="478" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">1  7  6  -6  10  2</text>
            <rect x="220" y="466" width="8" height="15" fill="#34d399" className="bw-blink" />

            {/* ── 02b BINARY VISUALISATION ── */}
            <rect x="478" y="219" width="452" height="272" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="500" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">BINARY BREAKDOWN (a=5, b=3)</text>

            {/* a = 5 → 0101 */}
            <text x="500" y="270" fontSize="12" fill="#94a3b8">a = 5 →</text>
            <BinaryBits x="570" y="256" bits="0101" />
            {/* b = 3 → 0011 */}
            <text x="500" y="298" fontSize="12" fill="#94a3b8">b = 3 →</text>
            <BinaryBits x="570" y="284" bits="0011" />

            {/* Separator */}
            <line x1="492" y1="310" x2="918" y2="310" stroke="#334155" strokeWidth="1" />

            {/* AND: 0101 & 0011 = 0001 */}
            <rect x="492" y="318" width="424" height="38" rx="5" fill="#1e293b" />
            <rect x="492" y="318" width="5" height="38" rx="2" fill="#34d399" />
            <text x="512" y="337" fontSize="12" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">&amp;</text>
            <text x="530" y="337" fontSize="12" fill="#e2e8f0">AND</text>
            <BinaryBits x="588" y="324" bits="0101" size={16} />
            <text x="666" y="340" fontSize="11" fill="#64748b">&amp;</text>
            <BinaryBits x="682" y="324" bits="0011" size={16} />
            <text x="760" y="340" fontSize="11" fill="#64748b">=</text>
            <BinaryBits x="776" y="324" bits="0001" size={16} />
            <text x="870" y="340" fontSize="14" fill="#34d399" fontWeight="bold">→ 1</text>

            {/* OR: 0101 | 0011 = 0111 */}
            <rect x="492" y="362" width="424" height="38" rx="5" fill="#0f172a" />
            <rect x="492" y="362" width="5" height="38" rx="2" fill="#f59e0b" />
            <text x="512" y="381" fontSize="12" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">|</text>
            <text x="530" y="381" fontSize="12" fill="#e2e8f0">OR</text>
            <BinaryBits x="588" y="368" bits="0101" size={16} />
            <text x="666" y="384" fontSize="11" fill="#64748b">|</text>
            <BinaryBits x="682" y="368" bits="0011" size={16} />
            <text x="760" y="384" fontSize="11" fill="#64748b">=</text>
            <BinaryBits x="776" y="368" bits="0111" size={16} />
            <text x="870" y="384" fontSize="14" fill="#f59e0b" fontWeight="bold">→ 7</text>

            {/* XOR: 0101 ^ 0011 = 0110 */}
            <rect x="492" y="406" width="424" height="38" rx="5" fill="#1e293b" />
            <rect x="492" y="406" width="5" height="38" rx="2" fill="#60a5fa" />
            <text x="512" y="425" fontSize="12" fill="#60a5fa" fontWeight="bold" fontFamily="'Courier New', monospace">^</text>
            <text x="530" y="425" fontSize="12" fill="#e2e8f0">XOR</text>
            <BinaryBits x="588" y="412" bits="0101" size={16} />
            <text x="666" y="428" fontSize="11" fill="#64748b">^</text>
            <BinaryBits x="682" y="412" bits="0011" size={16} />
            <text x="760" y="428" fontSize="11" fill="#64748b">=</text>
            <BinaryBits x="776" y="412" bits="0110" size={16} />
            <text x="870" y="428" fontSize="14" fill="#60a5fa" fontWeight="bold">→ 6</text>

            {/* NOT: ~0101 */}
            <rect x="492" y="450" width="424" height="38" rx="5" fill="#0f172a" />
            <rect x="492" y="450" width="5" height="38" rx="2" fill="#ef4444" />
            <text x="512" y="469" fontSize="12" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">~</text>
            <text x="530" y="469" fontSize="12" fill="#e2e8f0">NOT</text>
            <text x="588" y="469" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">~5 flips all bits → </text>
            <text x="790" y="469" fontSize="14" fill="#ef4444" fontWeight="bold">-6</text>
            <text x="820" y="469" fontSize="11" fill="#64748b">(two's complement)</text>

            {/* ── 03 OPERATOR CARDS ── */}
            <text x="30" y="528" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL BITWISE OPERATORS</text>
            <line x1="30" y1="532" x2="930" y2="532" stroke="#e2e8f0" strokeWidth="1" />

            {[
                { x: 30, sym: "&", lbl: "AND", desc: "1 if both 1", ex: "5 & 3", res: "1", sc: "#34d399", lc: "#86efac" },
                { x: 185, sym: "|", lbl: "OR", desc: "1 if either 1", ex: "5 | 3", res: "7", sc: "#f59e0b", lc: "#fde68a" },
                { x: 340, sym: "^", lbl: "XOR", desc: "1 if different", ex: "5 ^ 3", res: "6", sc: "#60a5fa", lc: "#93c5fd" },
                { x: 495, sym: "~", lbl: "NOT", desc: "Flip all bits", ex: "~5", res: "-6", sc: "#ef4444", lc: "#fca5a5" },
                { x: 650, sym: "<<", lbl: "L-Shift", desc: "Multiply by 2ⁿ", ex: "5<<1", res: "10", sc: "#06b6d4", lc: "#a5f3fc" },
                { x: 805, sym: ">>", lbl: "R-Shift", desc: "Divide by 2ⁿ", ex: "5>>1", res: "2", sc: "#ec4899", lc: "#f9a8d4" },
            ].map(({ x, sym, lbl, desc, ex, res, sc, lc }, i) => (
                <g key={i}>
                    <rect x={x} y="545" width="140" height="115" rx="8" fill="url(#bwBoxGrad)" stroke={sc} strokeWidth="2" filter="url(#bwGlowSm)" />
                    <text x={x + 70} y="576" textAnchor="middle" fontSize="26" fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                    <text x={x + 70} y="596" textAnchor="middle" fontSize="12" fill={lc} fontWeight="bold">{lbl}</text>
                    <text x={x + 70} y="614" textAnchor="middle" fontSize="10" fill="#94a3b8">{desc}</text>
                    <text x={x + 70} y="634" textAnchor="middle" fontSize="12" fill="#e2e8f0" fontFamily="'Courier New', monospace">{ex}</text>
                    <text x={x + 70} y="652" textAnchor="middle" fontSize="16" fill={sc} fontWeight="bold">{res}</text>
                </g>
            ))}

            {/* ── 04 KEY RULES ── */}
            <text x="30" y="698" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="30" y1="702" x2="930" y2="702" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="30" y="710" width="290" height="60" rx="6" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
            <rect x="30" y="710" width="5" height="60" rx="2" fill="#06b6d4" />
            <text x="50" y="730" fontSize="12" fill="#22d3ee" fontWeight="bold">{"<< shifts left (× 2ⁿ)"}</text>
            <text x="50" y="748" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">{"5 << 1 → 10"}</text>
            <text x="170" y="748" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">{"5 << 2 → 20"}</text>

            <rect x="335" y="710" width="290" height="60" rx="6" fill="#0f172a" stroke="#ec4899" strokeWidth="1.5" />
            <rect x="335" y="710" width="5" height="60" rx="2" fill="#ec4899" />
            <text x="355" y="730" fontSize="12" fill="#f9a8d4" fontWeight="bold">{">> shifts right (÷ 2ⁿ)"}</text>
            <text x="355" y="748" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">{"5 >> 1 → 2"}</text>
            <text x="475" y="748" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">{"20 >> 2 → 5"}</text>

            <rect x="640" y="710" width="290" height="60" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="640" y="710" width="5" height="60" rx="2" fill="#ef4444" />
            <text x="660" y="730" fontSize="12" fill="#fca5a5" fontWeight="bold">~ uses two's complement</text>
            <text x="660" y="748" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">~n = -(n+1)</text>
            <text x="775" y="748" fontSize="12" fill="#94a3b8">always negative</text>
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1500  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            <rect width="420" height="1500" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280, 1360, 1440].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1500" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="180" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="102" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 4 · OPERATORS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0f172a" letterSpacing="2">BITWISE</text>
            <text x="210" y="94" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0f172a" letterSpacing="2">OPERATORS</text>
            <text x="210" y="114" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="4" fontWeight="bold">PYTHON · binary</text>
            <line x1="40" y1="124" x2="380" y2="124" stroke="url(#bwLineGrad)" strokeWidth="1" />

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="152" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="157" x2="406" y2="157" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="167" width="392" height="80" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="167" width="5" height="80" rx="2" fill="#0ea5e9" />
            <text x="26" y="190" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="190" fontSize="13" fill="#e2e8f0">Bitwise operators work on</text>
            <text x="26" y="210" fontSize="13" fill="#fbbf24" fontWeight="bold">binary representations</text>
            <text x="220" y="210" fontSize="13" fill="#e2e8f0"> of integers.</text>
            <text x="26" y="230" fontSize="12" fill="#94a3b8">6 operators: </text>
            <text x="100" y="230" fontSize="12" fill="#34d399" fontWeight="bold">{"&  |  ^  ~  <<  >>"}</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="278" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="283" x2="406" y2="283" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="293" width="392" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="293" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="311" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="309" r="6" fill="#ef4444" />
            <circle cx="50" cy="309" r="6" fill="#f59e0b" />
            <circle cx="68" cy="309" r="6" fill="#10b981" />
            <text x="210" y="313" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">bitwise_ops.py</text>

            <text x="30" y="346" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># a=5 (0101), b=3 (0011)</text>
            <text x="30" y="368" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">a</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#64748b">  # 0101</tspan></text>
            <text x="30" y="388" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">b</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">3</tspan><tspan fill="#64748b">  # 0011</tspan></text>
            <text x="30" y="414" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#34d399">&amp;</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 1</tspan></text>
            <text x="30" y="434" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#f59e0b">|</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 7</tspan></text>
            <text x="30" y="454" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#60a5fa">^</tspan><tspan fill="#e2e8f0"> b)  </tspan><tspan fill="#64748b"># 6</tspan></text>
            <text x="30" y="474" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#ef4444">~</tspan><tspan fill="#e2e8f0">a)   </tspan><tspan fill="#64748b"># -6</tspan></text>
            <text x="30" y="494" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#06b6d4">{"<<"}</tspan><tspan fill="#e2e8f0"> 1) </tspan><tspan fill="#64748b"># 10</tspan></text>
            <text x="30" y="514" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(a </tspan><tspan fill="#ec4899">{">>"}</tspan><tspan fill="#e2e8f0"> 1) </tspan><tspan fill="#64748b"># 2</tspan></text>

            {/* Terminal */}
            <rect x="14" y="530" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="553" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="553" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">1  7  6  -6  10  2</text>
            <rect x="220" y="541" width="8" height="16" fill="#34d399" className="bw-blink" />

            {/* ── BINARY BREAKDOWN ── */}
            <text x="14" y="600" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">BINARY BREAKDOWN (a=5, b=3)</text>
            <line x1="14" y1="605" x2="406" y2="605" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="615" width="392" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {/* a & b binary */}
            <text x="30" y="638" fontSize="12" fill="#94a3b8">a = 5 →</text>
            <BinaryBits x="100" y="624" bits="0101" />
            <text x="30" y="662" fontSize="12" fill="#94a3b8">b = 3 →</text>
            <BinaryBits x="100" y="648" bits="0011" />
            <line x1="24" y1="672" x2="396" y2="672" stroke="#334155" strokeWidth="1" />

            {/* AND */}
            <rect x="24" y="680" width="372" height="30" rx="4" fill="#1e293b" />
            <text x="38" y="700" fontSize="12" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">&amp; AND</text>
            <BinaryBits x="120" y="685" bits="0001" size={16} />
            <text x="210" y="700" fontSize="12" fill="#34d399" fontWeight="bold">→ 1</text>

            {/* OR */}
            <rect x="24" y="716" width="372" height="30" rx="4" fill="#0f172a" />
            <text x="38" y="736" fontSize="12" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">| OR</text>
            <BinaryBits x="120" y="721" bits="0111" size={16} />
            <text x="210" y="736" fontSize="12" fill="#f59e0b" fontWeight="bold">→ 7</text>

            {/* XOR */}
            <rect x="24" y="752" width="372" height="30" rx="4" fill="#1e293b" />
            <text x="38" y="772" fontSize="12" fill="#60a5fa" fontWeight="bold" fontFamily="'Courier New', monospace">^ XOR</text>
            <BinaryBits x="120" y="757" bits="0110" size={16} />
            <text x="210" y="772" fontSize="12" fill="#60a5fa" fontWeight="bold">→ 6</text>

            {/* NOT */}
            <rect x="24" y="788" width="372" height="30" rx="4" fill="#0f172a" />
            <text x="38" y="808" fontSize="12" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">~ NOT</text>
            <text x="120" y="808" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">~5 flips → </text>
            <text x="230" y="808" fontSize="12" fill="#ef4444" fontWeight="bold">-6</text>

            {/* Shifts */}
            <rect x="24" y="824" width="372" height="30" rx="4" fill="#1e293b" />
            <text x="38" y="844" fontSize="12" fill="#06b6d4" fontWeight="bold" fontFamily="'Courier New', monospace">{"<<"}</text>
            <text x="66" y="844" fontSize="12" fill="#e2e8f0">{"5<<1 = "}</text>
            <text x="130" y="844" fontSize="12" fill="#06b6d4" fontWeight="bold">10</text>
            <text x="190" y="844" fontSize="12" fill="#ec4899" fontWeight="bold" fontFamily="'Courier New', monospace">{">>"}</text>
            <text x="218" y="844" fontSize="12" fill="#e2e8f0">{"5>>1 = "}</text>
            <text x="285" y="844" fontSize="12" fill="#ec4899" fontWeight="bold">2</text>

            {/* ── 03 OPERATOR CARDS 2×3 ── */}
            <text x="14" y="910" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · ALL OPERATORS</text>
            <line x1="14" y1="915" x2="406" y2="915" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, sym: "&", lbl: "AND", desc: "Both 1→1", ex: "5&3", res: "1", sc: "#34d399", lc: "#86efac" },
                { col: 1, row: 0, sym: "|", lbl: "OR", desc: "Either 1→1", ex: "5|3", res: "7", sc: "#f59e0b", lc: "#fde68a" },
                { col: 2, row: 0, sym: "^", lbl: "XOR", desc: "Diff→1", ex: "5^3", res: "6", sc: "#60a5fa", lc: "#93c5fd" },
                { col: 0, row: 1, sym: "~", lbl: "NOT", desc: "Flip bits", ex: "~5", res: "-6", sc: "#ef4444", lc: "#fca5a5" },
                { col: 1, row: 1, sym: "<<", lbl: "L-Shift", desc: "× 2ⁿ", ex: "5<<1", res: "10", sc: "#06b6d4", lc: "#a5f3fc" },
                { col: 2, row: 1, sym: ">>", lbl: "R-Shift", desc: "÷ 2ⁿ", ex: "5>>1", res: "2", sc: "#ec4899", lc: "#f9a8d4" },
            ].map(({ col: c, row, sym, lbl, desc, ex, res, sc, lc }, i) => {
                const bw = 122, gap = 14, bx = 14 + c * (bw + gap), by = 928 + row * 120;
                const cx = bx + bw / 2;
                return (
                    <g key={i}>
                        <rect x={bx} y={by} width={bw} height="110" rx="8" fill="url(#bwBoxGrad)" stroke={sc} strokeWidth="2" filter="url(#bwGlowSm)" />
                        <text x={cx} y={by + 30} textAnchor="middle" fontSize="24" fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{sym}</text>
                        <text x={cx} y={by + 48} textAnchor="middle" fontSize="12" fill={lc} fontWeight="bold">{lbl}</text>
                        <text x={cx} y={by + 64} textAnchor="middle" fontSize="10" fill="#94a3b8">{desc}</text>
                        <text x={cx} y={by + 82} textAnchor="middle" fontSize="12" fill="#e2e8f0" fontFamily="'Courier New', monospace">{ex}</text>
                        <text x={cx} y={by + 100} textAnchor="middle" fontSize="16" fill={sc} fontWeight="bold">{res}</text>
                    </g>
                );
            })}

            {/* ── 04 KEY RULES ── */}
            <text x="14" y="1200" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="14" y1="1205" x2="406" y2="1205" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="1215" width="392" height="52" rx="6" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
            <rect x="14" y="1215" width="5" height="52" rx="2" fill="#06b6d4" />
            <text x="30" y="1236" fontSize="12" fill="#22d3ee" fontWeight="bold">{"<< shifts left (× 2ⁿ)"}</text>
            <text x="30" y="1254" fontSize="11" fill="#94a3b8" fontFamily="'Courier New', monospace">{"5<<1→10  5<<2→20"}</text>

            <rect x="14" y="1275" width="392" height="52" rx="6" fill="#0f172a" stroke="#ec4899" strokeWidth="1.5" />
            <rect x="14" y="1275" width="5" height="52" rx="2" fill="#ec4899" />
            <text x="30" y="1296" fontSize="12" fill="#f9a8d4" fontWeight="bold">{">> shifts right (÷ 2ⁿ)"}</text>
            <text x="30" y="1314" fontSize="11" fill="#94a3b8" fontFamily="'Courier New', monospace">{"5>>1→2  20>>2→5"}</text>

            <rect x="14" y="1335" width="392" height="52" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="14" y="1335" width="5" height="52" rx="2" fill="#ef4444" />
            <text x="30" y="1356" fontSize="12" fill="#fca5a5" fontWeight="bold">~ uses two's complement</text>
            <text x="30" y="1374" fontSize="11" fill="#94a3b8" fontFamily="'Courier New', monospace">~n = -(n+1), always negative</text>
        </g>
    );
}
