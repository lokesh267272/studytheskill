"use client";

import { useEffect, useState } from "react";

/**
 * LogicalOperatorsAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 780"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1450" — stacked single-column layout
 *
 * SVG-based animation matching the site's code-editor visual style.
 */
export default function LogicalOperatorsAnimation() {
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

    const vb = isMobile ? "0 0 420 1450" : "0 0 960 780";

    return (
        <div className="w-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }}
                fontFamily="system-ui, sans-serif"
            >
                <defs>
                    <linearGradient id="logBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="logLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="logGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <style>{`
          .log-pulse  { animation: logPulse 2s ease-in-out infinite; }
          .log-pulse2 { animation: logPulse 2s ease-in-out infinite 0.3s; }
          .log-pulse3 { animation: logPulse 2s ease-in-out infinite 0.6s; }
          @keyframes logPulse { 0%,100%{opacity:.6} 50%{opacity:1} }
          .log-blink  { animation: logBlink 1.2s step-end infinite; }
          @keyframes logBlink { 0%,100%{opacity:1} 50%{opacity:0} }
        `}</style>
                </defs>

                {isMobile ? <MobileLayout /> : <DesktopLayout />}
            </svg>
        </div>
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
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">LOGICAL OPERATORS</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · and · or · not</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#logLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="log-pulse">and</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="log-pulse2">or</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="log-pulse3">not</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">Logical operators </text>
            <text x="245" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">combine boolean expressions</text>
            <text x="510" y="146" fontSize="14" fill="#e2e8f0"> into a single True/False result.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Python has </text>
            <text x="128" y="166" fontSize="13" fill="#34d399" fontWeight="bold">3 logical operators</text>
            <text x="295" y="166" fontSize="13" fill="#94a3b8">: </text>
            <text x="307" y="166" fontSize="13" fill="#a855f7" fontWeight="bold" fontFamily="'Courier New', monospace">and</text>
            <text x="342" y="166" fontSize="13" fill="#94a3b8"> · </text>
            <text x="357" y="166" fontSize="13" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">or</text>
            <text x="380" y="166" fontSize="13" fill="#94a3b8"> · </text>
            <text x="395" y="166" fontSize="13" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">not</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="30" y="219" width="430" height="210" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" />
            <circle cx="72" cy="235" r="6" fill="#f59e0b" />
            <circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">logical_ops.py</text>

            <text x="50" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Logical operators</text>
            <text x="50" y="296" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan></text>
            <text x="50" y="316" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">y</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">3</tspan></text>

            <text x="50" y="344" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{">"}5 </tspan><tspan fill="#a855f7" fontWeight="bold">and</tspan><tspan fill="#e2e8f0"> y{"<"}10)  </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="50" y="364" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{">"}5 </tspan><tspan fill="#f59e0b" fontWeight="bold">or</tspan><tspan fill="#e2e8f0">  y{">"}10)  </tspan><tspan fill="#64748b"># True</tspan></text>
            <text x="50" y="384" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#ef4444" fontWeight="bold">not</tspan><tspan fill="#e2e8f0"> x{">"}5)        </tspan><tspan fill="#64748b"># False</tspan></text>

            <text x="50" y="412" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{"<"}5 </tspan><tspan fill="#a855f7" fontWeight="bold">and</tspan><tspan fill="#e2e8f0"> y{"<"}10)  </tspan><tspan fill="#64748b"># False</tspan></text>

            {/* Terminal */}
            <rect x="30" y="435" width="430" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="458" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="458" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#34d399">True</tspan><tspan fill="#64748b">  </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b">  </tspan><tspan fill="#ef4444">False</tspan><tspan fill="#64748b">  </tspan><tspan fill="#ef4444">False</tspan></text>
            <rect x="280" y="446" width="8" height="15" fill="#34d399" className="log-blink" />

            {/* ── 02b OPERATOR CARDS ── */}
            <rect x="478" y="219" width="452" height="252" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="500" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">THE THREE LOGICAL OPERATORS</text>

            {/* AND card */}
            <rect x="492" y="256" width="424" height="68" rx="8" fill="#1e293b" />
            <rect x="492" y="256" width="6" height="68" rx="3" fill="#a855f7" />
            <rect x="512" y="264" width="50" height="24" rx="6" fill="#a855f722" />
            <text x="537" y="281" textAnchor="middle" fontSize="15" fill="#a855f7" fontWeight="bold" fontFamily="'Courier New', monospace">and</text>
            <text x="578" y="281" fontSize="13" fill="#e2e8f0">Both must be True → True</text>
            <text x="512" y="310" fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace"><tspan fill="#34d399">True</tspan> and <tspan fill="#34d399">True</tspan>  → <tspan fill="#34d399" fontWeight="bold">True</tspan></text>
            <text x="730" y="310" fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace"><tspan fill="#34d399">True</tspan> and <tspan fill="#ef4444">False</tspan> → <tspan fill="#ef4444" fontWeight="bold">False</tspan></text>

            {/* OR card */}
            <rect x="492" y="332" width="424" height="68" rx="8" fill="#0f172a" />
            <rect x="492" y="332" width="6" height="68" rx="3" fill="#f59e0b" />
            <rect x="512" y="340" width="36" height="24" rx="6" fill="#f59e0b22" />
            <text x="530" y="357" textAnchor="middle" fontSize="15" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">or</text>
            <text x="564" y="357" fontSize="13" fill="#e2e8f0">At least one must be True → True</text>
            <text x="512" y="386" fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace"><tspan fill="#ef4444">False</tspan> or <tspan fill="#34d399">True</tspan>  → <tspan fill="#34d399" fontWeight="bold">True</tspan></text>
            <text x="730" y="386" fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace"><tspan fill="#ef4444">False</tspan> or <tspan fill="#ef4444">False</tspan> → <tspan fill="#ef4444" fontWeight="bold">False</tspan></text>

            {/* NOT card */}
            <rect x="492" y="408" width="424" height="56" rx="8" fill="#1e293b" />
            <rect x="492" y="408" width="6" height="56" rx="3" fill="#ef4444" />
            <rect x="512" y="416" width="44" height="24" rx="6" fill="#ef444422" />
            <text x="534" y="433" textAnchor="middle" fontSize="15" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">not</text>
            <text x="572" y="433" fontSize="13" fill="#e2e8f0">Flips the boolean value</text>
            <text x="512" y="452" fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace">not <tspan fill="#34d399">True</tspan> → <tspan fill="#ef4444" fontWeight="bold">False</tspan></text>
            <text x="700" y="452" fontSize="13" fill="#94a3b8" fontFamily="'Courier New', monospace">not <tspan fill="#ef4444">False</tspan> → <tspan fill="#34d399" fontWeight="bold">True</tspan></text>

            {/* ── 03 TRUTH TABLES ── */}
            <text x="30" y="506" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TRUTH TABLES</text>
            <line x1="30" y1="510" x2="930" y2="510" stroke="#e2e8f0" strokeWidth="1" />

            {/* AND truth table */}
            <rect x="30" y="520" width="290" height="170" rx="8" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
            <rect x="30" y="520" width="290" height="30" rx="8" fill="#1e293b" />
            <rect x="30" y="542" width="290" height="8" fill="#1e293b" />
            <text x="175" y="541" textAnchor="middle" fontSize="14" fill="#a855f7" fontWeight="bold" fontFamily="'Courier New', monospace">and</text>

            {/* AND header */}
            <rect x="42" y="556" width="266" height="22" rx="4" fill="#1e293b" />
            <text x="82" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">A</text>
            <text x="155" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">B</text>
            <text x="245" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">A and B</text>

            {[
                { a: "True", b: "True", r: "True", rc: "#34d399", bg: "#0f172a" },
                { a: "True", b: "False", r: "False", rc: "#ef4444", bg: "#1e293b" },
                { a: "False", b: "True", r: "False", rc: "#ef4444", bg: "#0f172a" },
                { a: "False", b: "False", r: "False", rc: "#ef4444", bg: "#1e293b" },
            ].map(({ a, b, r, rc, bg }, i) => {
                const y = 582 + i * 26;
                return (
                    <g key={`and-${i}`}>
                        <rect x="42" y={y} width="266" height="26" rx="3" fill={bg} />
                        <text x="82" y={y + 17} textAnchor="middle" fontSize="13" fill={a === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{a}</text>
                        <text x="155" y={y + 17} textAnchor="middle" fontSize="13" fill={b === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{b}</text>
                        <rect x="210" y={y + 3} width="70" height="20" rx="10" fill={r === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="245" y={y + 17} textAnchor="middle" fontSize="12" fill={rc} fontWeight="bold">{r}</text>
                    </g>
                );
            })}

            {/* OR truth table */}
            <rect x="335" y="520" width="290" height="170" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="335" y="520" width="290" height="30" rx="8" fill="#1e293b" />
            <rect x="335" y="542" width="290" height="8" fill="#1e293b" />
            <text x="480" y="541" textAnchor="middle" fontSize="14" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">or</text>

            <rect x="347" y="556" width="266" height="22" rx="4" fill="#1e293b" />
            <text x="387" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">A</text>
            <text x="460" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">B</text>
            <text x="550" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">A or B</text>

            {[
                { a: "True", b: "True", r: "True", rc: "#34d399", bg: "#0f172a" },
                { a: "True", b: "False", r: "True", rc: "#34d399", bg: "#1e293b" },
                { a: "False", b: "True", r: "True", rc: "#34d399", bg: "#0f172a" },
                { a: "False", b: "False", r: "False", rc: "#ef4444", bg: "#1e293b" },
            ].map(({ a, b, r, rc, bg }, i) => {
                const y = 582 + i * 26;
                return (
                    <g key={`or-${i}`}>
                        <rect x="347" y={y} width="266" height="26" rx="3" fill={bg} />
                        <text x="387" y={y + 17} textAnchor="middle" fontSize="13" fill={a === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{a}</text>
                        <text x="460" y={y + 17} textAnchor="middle" fontSize="13" fill={b === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{b}</text>
                        <rect x="515" y={y + 3} width="70" height="20" rx="10" fill={r === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="550" y={y + 17} textAnchor="middle" fontSize="12" fill={rc} fontWeight="bold">{r}</text>
                    </g>
                );
            })}

            {/* NOT truth table */}
            <rect x="640" y="520" width="290" height="170" rx="8" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="640" y="520" width="290" height="30" rx="8" fill="#1e293b" />
            <rect x="640" y="542" width="290" height="8" fill="#1e293b" />
            <text x="785" y="541" textAnchor="middle" fontSize="14" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">not</text>

            <rect x="652" y="556" width="266" height="22" rx="4" fill="#1e293b" />
            <text x="720" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">A</text>
            <text x="845" y="571" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">not A</text>

            {[
                { a: "True", r: "False", rc: "#ef4444", bg: "#0f172a" },
                { a: "False", r: "True", rc: "#34d399", bg: "#1e293b" },
            ].map(({ a, r, rc, bg }, i) => {
                const y = 582 + i * 26;
                return (
                    <g key={`not-${i}`}>
                        <rect x="652" y={y} width="266" height="26" rx="3" fill={bg} />
                        <text x="720" y={y + 17} textAnchor="middle" fontSize="13" fill={a === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{a}</text>
                        <rect x="810" y={y + 3} width="70" height="20" rx="10" fill={r === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="845" y={y + 17} textAnchor="middle" fontSize="12" fill={rc} fontWeight="bold">{r}</text>
                    </g>
                );
            })}

            {/* ── 04 KEY RULES ── */}
            <text x="30" y="722" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="30" y1="726" x2="930" y2="726" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="30" y="734" width="290" height="40" rx="6" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
            <rect x="30" y="734" width="5" height="40" rx="2" fill="#a855f7" />
            <text x="50" y="750" fontSize="12" fill="#c084fc" fontWeight="bold">and → both must be True</text>
            <text x="50" y="766" fontSize="11" fill="#94a3b8">False if either side is False</text>

            <rect x="335" y="734" width="290" height="40" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="335" y="734" width="5" height="40" rx="2" fill="#f59e0b" />
            <text x="355" y="750" fontSize="12" fill="#fbbf24" fontWeight="bold">or → at least one True</text>
            <text x="355" y="766" fontSize="11" fill="#94a3b8">False only if both are False</text>

            <rect x="640" y="734" width="290" height="40" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="640" y="734" width="5" height="40" rx="2" fill="#ef4444" />
            <text x="660" y="750" fontSize="12" fill="#fca5a5" fontWeight="bold">not → flips the value</text>
            <text x="660" y="766" fontSize="11" fill="#94a3b8">True becomes False and vice versa</text>
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1450  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            <rect width="420" height="1450" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280, 1360].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1450" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="180" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="102" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 4 · OPERATORS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0f172a" letterSpacing="2">LOGICAL</text>
            <text x="210" y="94" textAnchor="middle" fontSize="26" fontWeight="800" fill="#0f172a" letterSpacing="2">OPERATORS</text>
            <text x="210" y="114" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="4" fontWeight="bold">and · or · not</text>
            <line x1="40" y1="124" x2="380" y2="124" stroke="url(#logLineGrad)" strokeWidth="1" />

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="152" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="157" x2="406" y2="157" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="167" width="392" height="80" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="167" width="5" height="80" rx="2" fill="#0ea5e9" />
            <text x="26" y="190" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="190" fontSize="13" fill="#e2e8f0">Logical operators</text>
            <text x="26" y="210" fontSize="13" fill="#fbbf24" fontWeight="bold">combine boolean expressions</text>
            <text x="26" y="230" fontSize="12" fill="#94a3b8">3 operators: </text>
            <text x="100" y="230" fontSize="12" fill="#a855f7" fontWeight="bold">and</text>
            <text x="130" y="230" fontSize="12" fill="#94a3b8"> · </text>
            <text x="140" y="230" fontSize="12" fill="#f59e0b" fontWeight="bold">or</text>
            <text x="158" y="230" fontSize="12" fill="#94a3b8"> · </text>
            <text x="168" y="230" fontSize="12" fill="#ef4444" fontWeight="bold">not</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="278" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="283" x2="406" y2="283" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="293" width="392" height="240" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="293" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="311" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="309" r="6" fill="#ef4444" />
            <circle cx="50" cy="309" r="6" fill="#f59e0b" />
            <circle cx="68" cy="309" r="6" fill="#10b981" />
            <text x="210" y="313" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">logical_ops.py</text>

            <text x="30" y="348" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Logical operators</text>
            <text x="30" y="370" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">10</tspan><tspan fill="#e2e8f0">;  </tspan><tspan fill="#38bdf8">y</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">3</tspan></text>

            <text x="30" y="396" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{">"}5 </tspan><tspan fill="#a855f7" fontWeight="bold">and</tspan><tspan fill="#e2e8f0"> y{"<"}10)</tspan></text>
            <text x="300" y="396" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># True</text>
            <text x="30" y="418" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{">"}5 </tspan><tspan fill="#f59e0b" fontWeight="bold">or</tspan><tspan fill="#e2e8f0">  y{">"}10)</tspan></text>
            <text x="300" y="418" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># True</text>
            <text x="30" y="440" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#ef4444" fontWeight="bold">not</tspan><tspan fill="#e2e8f0"> x{">"}5)</tspan></text>
            <text x="300" y="440" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># False</text>
            <text x="30" y="462" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{"<"}5 </tspan><tspan fill="#a855f7" fontWeight="bold">and</tspan><tspan fill="#e2e8f0"> y{"<"}10)</tspan></text>
            <text x="300" y="462" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># False</text>

            <text x="30" y="490" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(x{"<"}5 </tspan><tspan fill="#f59e0b" fontWeight="bold">or</tspan><tspan fill="#e2e8f0">  y{">"}10)</tspan></text>
            <text x="300" y="490" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># False</text>
            <text x="30" y="512" fontSize="13" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#ef4444" fontWeight="bold">not</tspan><tspan fill="#e2e8f0"> x{"<"}5)</tspan></text>
            <text x="300" y="512" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># True</text>

            {/* Terminal */}
            <rect x="14" y="540" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="563" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="563" fontSize="12" fontFamily="'Courier New', monospace"><tspan fill="#34d399">True</tspan><tspan fill="#64748b"> </tspan><tspan fill="#34d399">True</tspan><tspan fill="#64748b"> </tspan><tspan fill="#ef4444">False</tspan><tspan fill="#64748b"> </tspan><tspan fill="#ef4444">False</tspan><tspan fill="#64748b"> </tspan><tspan fill="#ef4444">False</tspan><tspan fill="#64748b"> </tspan><tspan fill="#34d399">True</tspan></text>
            <rect x="360" y="551" width="8" height="16" fill="#34d399" className="log-blink" />

            {/* ── OPERATOR EXPLAINERS ── */}
            <text x="14" y="610" fontSize="12" fill="#38bdf8" fontWeight="bold" letterSpacing="1">THE THREE LOGICAL OPERATORS</text>
            <line x1="14" y1="615" x2="406" y2="615" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="625" width="392" height="210" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

            {/* AND */}
            <rect x="24" y="635" width="372" height="58" rx="6" fill="#1e293b" />
            <rect x="24" y="635" width="5" height="58" rx="2" fill="#a855f7" />
            <rect x="40" y="641" width="44" height="22" rx="5" fill="#a855f722" />
            <text x="62" y="656" textAnchor="middle" fontSize="14" fill="#a855f7" fontWeight="bold" fontFamily="'Courier New', monospace">and</text>
            <text x="96" y="656" fontSize="12" fill="#e2e8f0">Both must be True</text>
            <text x="40" y="680" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace"><tspan fill="#34d399">T</tspan> and <tspan fill="#34d399">T</tspan>→<tspan fill="#34d399">T</tspan>  <tspan fill="#34d399">T</tspan> and <tspan fill="#ef4444">F</tspan>→<tspan fill="#ef4444">F</tspan></text>

            {/* OR */}
            <rect x="24" y="701" width="372" height="58" rx="6" fill="#0f172a" />
            <rect x="24" y="701" width="5" height="58" rx="2" fill="#f59e0b" />
            <rect x="40" y="707" width="34" height="22" rx="5" fill="#f59e0b22" />
            <text x="57" y="722" textAnchor="middle" fontSize="14" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">or</text>
            <text x="86" y="722" fontSize="12" fill="#e2e8f0">At least one True</text>
            <text x="40" y="746" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace"><tspan fill="#ef4444">F</tspan> or <tspan fill="#34d399">T</tspan>→<tspan fill="#34d399">T</tspan>  <tspan fill="#ef4444">F</tspan> or <tspan fill="#ef4444">F</tspan>→<tspan fill="#ef4444">F</tspan></text>

            {/* NOT */}
            <rect x="24" y="767" width="372" height="52" rx="6" fill="#1e293b" />
            <rect x="24" y="767" width="5" height="52" rx="2" fill="#ef4444" />
            <rect x="40" y="773" width="40" height="22" rx="5" fill="#ef444422" />
            <text x="60" y="788" textAnchor="middle" fontSize="14" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">not</text>
            <text x="92" y="788" fontSize="12" fill="#e2e8f0">Flips the value</text>
            <text x="40" y="808" fontSize="12" fill="#94a3b8" fontFamily="'Courier New', monospace">not <tspan fill="#34d399">T</tspan>→<tspan fill="#ef4444">F</tspan>  not <tspan fill="#ef4444">F</tspan>→<tspan fill="#34d399">T</tspan></text>

            {/* ── 03 TRUTH TABLES ── */}
            <text x="14" y="870" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TRUTH TABLES</text>
            <line x1="14" y1="875" x2="406" y2="875" stroke="#e2e8f0" strokeWidth="1" />

            {/* AND table */}
            <rect x="14" y="885" width="392" height="155" rx="8" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
            <rect x="14" y="885" width="392" height="28" rx="8" fill="#1e293b" />
            <rect x="14" y="905" width="392" height="8" fill="#1e293b" />
            <text x="210" y="904" textAnchor="middle" fontSize="13" fill="#a855f7" fontWeight="bold" fontFamily="'Courier New', monospace">and</text>
            <rect x="26" y="918" width="368" height="20" rx="4" fill="#1e293b" />
            <text x="80" y="932" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">A</text>
            <text x="200" y="932" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">B</text>
            <text x="330" y="932" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">A and B</text>
            {[
                { a: "True", b: "True", r: "True", rc: "#34d399", bg: "#0f172a" },
                { a: "True", b: "False", r: "False", rc: "#ef4444", bg: "#1e293b" },
                { a: "False", b: "True", r: "False", rc: "#ef4444", bg: "#0f172a" },
                { a: "False", b: "False", r: "False", rc: "#ef4444", bg: "#1e293b" },
            ].map(({ a, b, r, rc, bg }, i) => {
                const y = 942 + i * 24;
                return (
                    <g key={`m-and-${i}`}>
                        <rect x="26" y={y} width="368" height="24" rx="3" fill={bg} />
                        <text x="80" y={y + 16} textAnchor="middle" fontSize="12" fill={a === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{a}</text>
                        <text x="200" y={y + 16} textAnchor="middle" fontSize="12" fill={b === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{b}</text>
                        <rect x="295" y={y + 2} width="65" height="20" rx="10" fill={r === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="328" y={y + 16} textAnchor="middle" fontSize="11" fill={rc} fontWeight="bold">{r}</text>
                    </g>
                );
            })}

            {/* OR table */}
            <rect x="14" y="1050" width="392" height="155" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="14" y="1050" width="392" height="28" rx="8" fill="#1e293b" />
            <rect x="14" y="1070" width="392" height="8" fill="#1e293b" />
            <text x="210" y="1069" textAnchor="middle" fontSize="13" fill="#f59e0b" fontWeight="bold" fontFamily="'Courier New', monospace">or</text>
            <rect x="26" y="1083" width="368" height="20" rx="4" fill="#1e293b" />
            <text x="80" y="1097" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">A</text>
            <text x="200" y="1097" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">B</text>
            <text x="330" y="1097" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">A or B</text>
            {[
                { a: "True", b: "True", r: "True", rc: "#34d399", bg: "#0f172a" },
                { a: "True", b: "False", r: "True", rc: "#34d399", bg: "#1e293b" },
                { a: "False", b: "True", r: "True", rc: "#34d399", bg: "#0f172a" },
                { a: "False", b: "False", r: "False", rc: "#ef4444", bg: "#1e293b" },
            ].map(({ a, b, r, rc, bg }, i) => {
                const y = 1107 + i * 24;
                return (
                    <g key={`m-or-${i}`}>
                        <rect x="26" y={y} width="368" height="24" rx="3" fill={bg} />
                        <text x="80" y={y + 16} textAnchor="middle" fontSize="12" fill={a === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{a}</text>
                        <text x="200" y={y + 16} textAnchor="middle" fontSize="12" fill={b === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{b}</text>
                        <rect x="295" y={y + 2} width="65" height="20" rx="10" fill={r === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="328" y={y + 16} textAnchor="middle" fontSize="11" fill={rc} fontWeight="bold">{r}</text>
                    </g>
                );
            })}

            {/* NOT table */}
            <rect x="14" y="1215" width="392" height="110" rx="8" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="14" y="1215" width="392" height="28" rx="8" fill="#1e293b" />
            <rect x="14" y="1235" width="392" height="8" fill="#1e293b" />
            <text x="210" y="1234" textAnchor="middle" fontSize="13" fill="#ef4444" fontWeight="bold" fontFamily="'Courier New', monospace">not</text>
            <rect x="26" y="1248" width="368" height="20" rx="4" fill="#1e293b" />
            <text x="130" y="1262" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">A</text>
            <text x="300" y="1262" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">not A</text>
            {[
                { a: "True", r: "False", rc: "#ef4444", bg: "#0f172a" },
                { a: "False", r: "True", rc: "#34d399", bg: "#1e293b" },
            ].map(({ a, r, rc, bg }, i) => {
                const y = 1272 + i * 24;
                return (
                    <g key={`m-not-${i}`}>
                        <rect x="26" y={y} width="368" height="24" rx="3" fill={bg} />
                        <text x="130" y={y + 16} textAnchor="middle" fontSize="12" fill={a === "True" ? "#34d399" : "#ef4444"} fontFamily="'Courier New', monospace">{a}</text>
                        <rect x="265" y={y + 2} width="65" height="20" rx="10" fill={r === "True" ? "#064e3b" : "#7f1d1d"} />
                        <text x="298" y={y + 16} textAnchor="middle" fontSize="11" fill={rc} fontWeight="bold">{r}</text>
                    </g>
                );
            })}

            {/* ── 04 KEY RULES ── */}
            <text x="14" y="1360" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · KEY RULES</text>
            <line x1="14" y1="1365" x2="406" y2="1365" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="1375" width="185" height="38" rx="6" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
            <rect x="14" y="1375" width="4" height="38" rx="2" fill="#a855f7" />
            <text x="28" y="1398" fontSize="11" fill="#c084fc" fontWeight="bold">and: both True</text>

            <rect x="209" y="1375" width="100" height="38" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="209" y="1375" width="4" height="38" rx="2" fill="#f59e0b" />
            <text x="223" y="1398" fontSize="11" fill="#fbbf24" fontWeight="bold">or: any True</text>

            <rect x="319" y="1375" width="87" height="38" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="319" y="1375" width="4" height="38" rx="2" fill="#ef4444" />
            <text x="333" y="1398" fontSize="11" fill="#fca5a5" fontWeight="bold">not: flips</text>
        </g>
    );
}
