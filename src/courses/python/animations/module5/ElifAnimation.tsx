"use client";

import { useEffect, useState } from "react";

/**
 * ElifAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 860"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1600" — stacked single-column layout
 *
 * SVG-based animation matching the site's code-editor visual style.
 * Sections: Definition, Code Editor, Terminal Output, Flow Structure, Key Rules, Syntax Ref.
 */
export default function ElifAnimation() {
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

    const vb = isMobile ? "0 0 420 1600" : "0 0 960 860";

    return (
        <div className="w-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }}
                fontFamily="system-ui, sans-serif"
            >
                <defs>
                    <linearGradient id="elfBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="elfLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="elfGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <marker id="elfArrowGreen" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
                    </marker>
                    <marker id="elfArrowAmber" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
                    </marker>
                    <marker id="elfArrowRed" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f87171" />
                    </marker>
                    <marker id="elfArrowSlate" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
                    </marker>
                    <style>{`
            .elf-pulse  { animation: elfPulse 2s ease-in-out infinite; }
            .elf-pulse2 { animation: elfPulse 2s ease-in-out infinite 0.3s; }
            .elf-pulse3 { animation: elfPulse 2s ease-in-out infinite 0.6s; }
            @keyframes elfPulse { 0%,100%{opacity:.55} 50%{opacity:1} }
            .elf-blink  { animation: elfBlink 1.2s step-end infinite; }
            @keyframes elfBlink { 0%,100%{opacity:1} 50%{opacity:0} }
            .elf-glow-diamond { animation: elfGlowD 2.5s ease-in-out infinite; }
            .elf-glow-diamond2 { animation: elfGlowD 2.5s ease-in-out infinite 1s; }
            @keyframes elfGlowD { 0%,100%{filter:drop-shadow(0 0 4px #38bdf8)} 50%{filter:drop-shadow(0 0 12px #38bdf8)} }
          `}</style>
                </defs>

                {isMobile ? <MobileLayout /> : <DesktopLayout />}
            </svg>
        </div>
    );
}

/* ================================================================
   DESKTOP  960 × 860
   ================================================================ */
function DesktopLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="960" height="860" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680, 748, 816].map(y => (
                    <line key={y} x1="0" y1={y} x2="960" y2={y} />
                ))}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="860" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="20" y="18" width="210" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="125" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 5 · CONDITIONALS</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">ELIF STATEMENT</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · multi-branch</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#elfLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="elf-pulse">if:</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="elf-pulse2">elif:</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="elf-pulse3">else:</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">The elif keyword lets you check </text>
            <text x="370" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">multiple conditions</text>
            <text x="530" y="146" fontSize="14" fill="#e2e8f0"> in sequence (short for "else if").</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Python checks each condition top-to-bottom. The </text>
            <text x="352" y="166" fontSize="13" fill="#34d399" fontWeight="bold">first True</text>
            <text x="425" y="166" fontSize="13" fill="#94a3b8"> branch runs; remaining branches are skipped entirely.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="30" y="219" width="430" height="312" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" />
            <circle cx="72" cy="235" r="6" fill="#f59e0b" />
            <circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">grading.py</text>

            {/* Line numbers */}
            <text x="48" y="272" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">1</text>
            <text x="48" y="296" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">2</text>
            <text x="48" y="320" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">3</text>
            <text x="48" y="344" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">4</text>
            <text x="48" y="368" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">5</text>
            <text x="48" y="392" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">6</text>
            <text x="48" y="416" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">7</text>
            <text x="48" y="440" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">8</text>
            <text x="48" y="464" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">9</text>
            <text x="42" y="488" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">10</text>
            <text x="42" y="512" fontSize="12" fill="#475569" fontFamily="'Courier New', monospace">11</text>

            {/* Code content */}
            <text x="70" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Grade checker</text>
            <text x="70" y="296" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#38bdf8">score</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">75</tspan>
            </text>
            <text x="70" y="320" fontSize="14" fontFamily="'Courier New', monospace"> </text>
            <text x="70" y="344" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> score </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">90</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="368" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: A"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="392" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> score </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">70</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="416" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: B"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="440" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> score </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">50</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="464" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: C"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="488" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="512" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: F"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>

            {/* Indentation indicators */}
            <rect x="87" y="357" width="3" height="16" rx="1" fill="#34d399" opacity="0.4" />
            <rect x="87" y="405" width="3" height="16" rx="1" fill="#fbbf24" opacity="0.4" />
            <rect x="87" y="453" width="3" height="16" rx="1" fill="#f59e0b" opacity="0.4" />
            <rect x="87" y="501" width="3" height="16" rx="1" fill="#ef4444" opacity="0.4" />

            {/* ── 03 TERMINAL OUTPUT ── */}
            <text x="30" y="558" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="30" y1="561" x2="460" y2="561" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="568" width="430" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="591" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="591" fontSize="13" fill="#fbbf24" fontFamily="'Courier New', monospace">Grade: B</text>
            <rect x="148" y="581" width="8" height="15" fill="#34d399" className="elf-blink" />

            {/* ── 04 FLOW STRUCTURE (right side) ── */}
            <text x="490" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="490" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="490" y="219" width="440" height="396" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="510" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">HOW IF/ELIF/ELSE WORKS</text>

            {/* Start node */}
            <rect x="660" y="256" width="80" height="26" rx="13" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="700" y="273" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">START</text>

            {/* Arrow: Start → Condition 1 */}
            <line x1="700" y1="282" x2="700" y2="300" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />

            {/* Condition 1: score >= 90 — center at 700 */}
            <g className="elf-glow-diamond">
                <polygon points="700,304 755,332 700,360 645,332" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="700" y="330" textAnchor="middle" fontSize="10" fill="#38bdf8" fontWeight="bold">score {">="} 90</text>
                <text x="700" y="344" textAnchor="middle" fontSize="8" fill="#7dd3fc">if</text>
            </g>

            {/* True → Grade A */}
            <line x1="645" y1="332" x2="590" y2="332" stroke="#34d399" strokeWidth="2" />
            <line x1="590" y1="332" x2="590" y2="352" stroke="#34d399" strokeWidth="2" markerEnd="url(#elfArrowGreen)" />
            <rect x="600" y="318" width="40" height="16" rx="8" fill="#064e3b" />
            <text x="620" y="330" textAnchor="middle" fontSize="9" fill="#34d399" fontWeight="bold" className="elf-pulse">TRUE</text>
            <rect x="540" y="356" width="100" height="30" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="590" y="376" textAnchor="middle" fontSize="11" fill="#86efac" fontWeight="bold">Grade: A</text>

            {/* False → Condition 2 */}
            <line x1="755" y1="332" x2="790" y2="332" stroke="#f87171" strokeWidth="2" />
            <line x1="790" y1="332" x2="790" y2="370" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />
            <rect x="760" y="318" width="48" height="16" rx="8" fill="#7f1d1d" />
            <text x="784" y="330" textAnchor="middle" fontSize="9" fill="#fca5a5" fontWeight="bold">FALSE</text>

            {/* Condition 2: score >= 70 — center at 790 */}
            <g className="elf-glow-diamond2">
                <polygon points="790,374 845,402 790,430 735,402" fill="#0c4a6e" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="790" y="400" textAnchor="middle" fontSize="10" fill="#fbbf24" fontWeight="bold">score {">="} 70</text>
                <text x="790" y="414" textAnchor="middle" fontSize="8" fill="#fde68a">elif</text>
            </g>

            {/* True → Grade B */}
            <line x1="735" y1="402" x2="590" y2="402" stroke="#fbbf24" strokeWidth="2" />
            <line x1="590" y1="402" x2="590" y2="418" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#elfArrowAmber)" />
            <rect x="660" y="388" width="40" height="16" rx="8" fill="#422006" />
            <text x="680" y="400" textAnchor="middle" fontSize="9" fill="#fbbf24" fontWeight="bold" className="elf-pulse2">TRUE</text>
            <rect x="540" y="422" width="100" height="30" rx="6" fill="#422006" stroke="#fbbf24" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="590" y="442" textAnchor="middle" fontSize="11" fill="#fde68a" fontWeight="bold">Grade: B</text>

            {/* False → Condition 3 */}
            <line x1="845" y1="402" x2="870" y2="402" stroke="#f87171" strokeWidth="2" />
            <line x1="870" y1="402" x2="870" y2="436" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />
            <rect x="848" y="388" width="44" height="16" rx="8" fill="#7f1d1d" />
            <text x="870" y="400" textAnchor="middle" fontSize="9" fill="#fca5a5" fontWeight="bold">FALSE</text>

            {/* Condition 3: score >= 50 — center at 870 */}
            <g className="elf-glow-diamond">
                <polygon points="870,440 920,466 870,492 820,466" fill="#0c4a6e" stroke="#06b6d4" strokeWidth="1.5" />
                <text x="870" y="464" textAnchor="middle" fontSize="10" fill="#06b6d4" fontWeight="bold">score {">="} 50</text>
                <text x="870" y="478" textAnchor="middle" fontSize="8" fill="#a5f3fc">elif</text>
            </g>

            {/* True → Grade C */}
            <line x1="820" y1="466" x2="590" y2="466" stroke="#06b6d4" strokeWidth="2" />
            <line x1="590" y1="466" x2="590" y2="486" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#elfArrowSlate)" />
            <rect x="740" y="452" width="40" height="16" rx="8" fill="#083344" />
            <text x="760" y="464" textAnchor="middle" fontSize="9" fill="#06b6d4" fontWeight="bold" className="elf-pulse3">TRUE</text>
            <rect x="540" y="490" width="100" height="30" rx="6" fill="#083344" stroke="#06b6d4" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="590" y="510" textAnchor="middle" fontSize="11" fill="#a5f3fc" fontWeight="bold">Grade: C</text>

            {/* False → else block */}
            <line x1="870" y1="492" x2="870" y2="522" stroke="#f87171" strokeWidth="2" markerEnd="url(#elfArrowRed)" />
            <text x="878" y="514" fontSize="9" fill="#fca5a5" fontWeight="bold">FALSE</text>

            {/* Else block → Grade F */}
            <rect x="820" y="526" width="100" height="30" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="870" y="539" textAnchor="middle" fontSize="8" fill="#fca5a5">else</text>
            <text x="870" y="551" textAnchor="middle" fontSize="11" fill="#fecaca" fontWeight="bold">Grade: F</text>

            {/* Merge arrows → Continue */}
            <line x1="590" y1="386" x2="590" y2="402" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="590" y1="452" x2="590" y2="466" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="590" y1="520" x2="590" y2="570" stroke="#06b6d4" strokeWidth="1" />
            <line x1="590" y1="570" x2="700" y2="570" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="870" y1="556" x2="870" y2="570" stroke="#f87171" strokeWidth="1" />
            <line x1="870" y1="570" x2="700" y2="570" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="700" y1="570" x2="700" y2="588" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />

            {/* Continue node */}
            <rect x="655" y="592" width="90" height="26" rx="13" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="700" y="609" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>

            {/* ── 05 KEY RULES ── */}
            <text x="30" y="640" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="30" y1="643" x2="930" y2="643" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="30" y="654" width="290" height="48" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
            <rect x="30" y="654" width="5" height="48" rx="2" fill="#fbbf24" />
            <text x="50" y="672" fontSize="12" fill="#fde68a" fontWeight="bold">elif = else if</text>
            <text x="50" y="690" fontSize="11" fill="#94a3b8">Checks another condition if previous was False</text>

            <rect x="335" y="654" width="290" height="48" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="335" y="654" width="5" height="48" rx="2" fill="#34d399" />
            <text x="355" y="672" fontSize="12" fill="#86efac" fontWeight="bold">First True wins</text>
            <text x="355" y="690" fontSize="11" fill="#94a3b8">Only the first matching branch executes</text>

            <rect x="640" y="654" width="290" height="48" rx="6" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
            <rect x="640" y="654" width="5" height="48" rx="2" fill="#c084fc" />
            <text x="660" y="672" fontSize="12" fill="#d8b4fe" fontWeight="bold">Unlimited elif branches</text>
            <text x="660" y="690" fontSize="11" fill="#94a3b8">You can chain as many elif as needed</text>

            {/* ── 06 SYNTAX REFERENCE ── */}
            <text x="30" y="738" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="30" y1="741" x2="930" y2="741" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="30" y="750" width="900" height="100" rx="8" fill="url(#elfBoxGrad)" stroke="#38bdf8" strokeWidth="2" filter="url(#elfGlowSm)" />
            <text x="50" y="776" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">condition_1</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="50" y="796" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # block A</tspan>
            </text>
            <text x="50" y="816" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24" fontStyle="italic">condition_2</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="50" y="836" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # block B</tspan>
            </text>

            {/* Right side syntax */}
            <text x="460" y="776" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#06b6d4" fontStyle="italic">condition_3</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="460" y="796" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # block C</tspan>
            </text>
            <text x="460" y="816" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="460" y="836" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # default block</tspan>
            </text>

            {/* Annotations */}
            <line x1="310" y1="776" x2="370" y2="776" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 3" />
            <text x="378" y="780" fontSize="10" fill="#38bdf8">← checked first</text>
            <line x1="310" y1="816" x2="370" y2="816" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" />
            <text x="378" y="820" fontSize="10" fill="#fbbf24">← checked if first is False</text>
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1600  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="420" height="1600" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280, 1360, 1440, 1520].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1600" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="210" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="117" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 5 · CONDITIONALS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">ELIF</text>
            <text x="210" y="92" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">STATEMENT</text>
            <text x="210" y="110" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · multi-branch</text>
            <line x1="40" y1="120" x2="380" y2="120" stroke="url(#elfLineGrad)" strokeWidth="1" />
            <text x="360" y="136" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="elf-pulse">if:</text>
            <text x="360" y="148" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="elf-pulse2">elif:</text>
            <text x="360" y="160" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="elf-pulse3">else:</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="184" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="189" x2="406" y2="189" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="199" width="392" height="76" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="199" width="5" height="76" rx="2" fill="#0ea5e9" />
            <text x="26" y="220" fontSize="12" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="220" fontSize="12" fill="#e2e8f0">elif lets you check</text>
            <text x="26" y="238" fontSize="12" fill="#fbbf24" fontWeight="bold">multiple conditions</text>
            <text x="180" y="238" fontSize="12" fill="#e2e8f0"> in sequence.</text>
            <text x="26" y="258" fontSize="11" fill="#94a3b8">The </text>
            <text x="48" y="258" fontSize="11" fill="#34d399" fontWeight="bold">first True</text>
            <text x="110" y="258" fontSize="11" fill="#94a3b8"> branch runs; rest are skipped.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="310" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="315" x2="406" y2="315" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="14" y="325" width="392" height="320" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="325" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="343" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="341" r="6" fill="#ef4444" />
            <circle cx="50" cy="341" r="6" fill="#f59e0b" />
            <circle cx="68" cy="341" r="6" fill="#10b981" />
            <text x="210" y="345" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">grading.py</text>

            {/* Line numbers */}
            <text x="28" y="378" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">1</text>
            <text x="28" y="400" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">2</text>
            <text x="28" y="422" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">3</text>
            <text x="28" y="444" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">4</text>
            <text x="28" y="466" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">5</text>
            <text x="28" y="488" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">6</text>
            <text x="28" y="510" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">7</text>
            <text x="28" y="532" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">8</text>
            <text x="28" y="554" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">9</text>
            <text x="22" y="576" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">10</text>
            <text x="22" y="598" fontSize="11" fill="#475569" fontFamily="'Courier New', monospace">11</text>

            {/* Code content */}
            <text x="48" y="378" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># Grade checker</text>
            <text x="48" y="400" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#38bdf8">score</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">75</tspan>
            </text>
            <text x="48" y="422" fontSize="13" fontFamily="'Courier New', monospace"> </text>
            <text x="48" y="444" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> score </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">90</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="466" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: A"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="488" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> score </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">70</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="510" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: B"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="532" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> score </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">50</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="554" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: C"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="576" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="598" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Grade: F"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>

            {/* Indentation indicators */}
            <rect x="64" y="455" width="3" height="14" rx="1" fill="#34d399" opacity="0.4" />
            <rect x="64" y="499" width="3" height="14" rx="1" fill="#fbbf24" opacity="0.4" />
            <rect x="64" y="543" width="3" height="14" rx="1" fill="#f59e0b" opacity="0.4" />
            <rect x="64" y="587" width="3" height="14" rx="1" fill="#ef4444" opacity="0.4" />

            {/* ── 03 TERMINAL OUTPUT ── */}
            <text x="14" y="675" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="14" y1="680" x2="406" y2="680" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="688" width="392" height="36" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="711" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="711" fontSize="13" fill="#fbbf24" fontFamily="'Courier New', monospace">Grade: B</text>
            <rect x="128" y="701" width="8" height="14" fill="#34d399" className="elf-blink" />

            {/* ── 04 FLOW STRUCTURE ── */}
            <text x="14" y="760" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="14" y1="765" x2="406" y2="765" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="773" width="392" height="440" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="30" y="797" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">HOW IF/ELIF/ELSE WORKS</text>

            {/* Start node */}
            <rect x="160" y="812" width="80" height="24" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="200" y="828" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">START</text>

            {/* Arrow: Start → Condition 1 */}
            <line x1="200" y1="836" x2="200" y2="852" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />

            {/* Condition 1 — center at 200 */}
            <g className="elf-glow-diamond">
                <polygon points="200,856 255,882 200,908 145,882" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="200" y="880" textAnchor="middle" fontSize="10" fill="#38bdf8" fontWeight="bold">score {">="} 90</text>
                <text x="200" y="894" textAnchor="middle" fontSize="8" fill="#7dd3fc">if</text>
            </g>

            {/* True → Grade A */}
            <line x1="145" y1="882" x2="80" y2="882" stroke="#34d399" strokeWidth="2" />
            <line x1="80" y1="882" x2="80" y2="904" stroke="#34d399" strokeWidth="2" markerEnd="url(#elfArrowGreen)" />
            <rect x="96" y="868" width="40" height="16" rx="8" fill="#064e3b" />
            <text x="116" y="880" textAnchor="middle" fontSize="9" fill="#34d399" fontWeight="bold" className="elf-pulse">TRUE</text>
            <rect x="36" y="908" width="88" height="28" rx="5" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="80" y="927" textAnchor="middle" fontSize="10" fill="#86efac" fontWeight="bold">Grade: A</text>

            {/* False → Condition 2 */}
            <line x1="255" y1="882" x2="300" y2="882" stroke="#f87171" strokeWidth="2" />
            <line x1="300" y1="882" x2="300" y2="920" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />
            <rect x="260" y="868" width="44" height="16" rx="8" fill="#7f1d1d" />
            <text x="282" y="880" textAnchor="middle" fontSize="9" fill="#fca5a5" fontWeight="bold">FALSE</text>

            {/* Condition 2 — center at 300 */}
            <g className="elf-glow-diamond2">
                <polygon points="300,924 355,950 300,976 245,950" fill="#0c4a6e" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="300" y="948" textAnchor="middle" fontSize="10" fill="#fbbf24" fontWeight="bold">score {">="} 70</text>
                <text x="300" y="962" textAnchor="middle" fontSize="8" fill="#fde68a">elif</text>
            </g>

            {/* True → Grade B */}
            <line x1="245" y1="950" x2="80" y2="950" stroke="#fbbf24" strokeWidth="2" />
            <line x1="80" y1="950" x2="80" y2="970" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#elfArrowAmber)" />
            <rect x="160" y="936" width="40" height="16" rx="8" fill="#422006" />
            <text x="180" y="948" textAnchor="middle" fontSize="9" fill="#fbbf24" fontWeight="bold" className="elf-pulse2">TRUE</text>
            <rect x="36" y="974" width="88" height="28" rx="5" fill="#422006" stroke="#fbbf24" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="80" y="993" textAnchor="middle" fontSize="10" fill="#fde68a" fontWeight="bold">Grade: B</text>

            {/* False → Condition 3 */}
            <line x1="355" y1="950" x2="370" y2="950" stroke="#f87171" strokeWidth="2" />
            <line x1="370" y1="950" x2="370" y2="988" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />
            <text x="374" y="976" fontSize="9" fill="#fca5a5" fontWeight="bold">F</text>

            {/* Condition 3 — center at 350, half-width 45 → right edge 395 */}
            <g className="elf-glow-diamond">
                <polygon points="350,992 395,1018 350,1044 305,1018" fill="#0c4a6e" stroke="#06b6d4" strokeWidth="1.5" />
                <text x="350" y="1016" textAnchor="middle" fontSize="10" fill="#06b6d4" fontWeight="bold">score {">="} 50</text>
                <text x="350" y="1030" textAnchor="middle" fontSize="8" fill="#a5f3fc">elif</text>
            </g>

            {/* True → Grade C */}
            <line x1="305" y1="1018" x2="80" y2="1018" stroke="#06b6d4" strokeWidth="2" />
            <line x1="80" y1="1018" x2="80" y2="1038" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#elfArrowSlate)" />
            <rect x="190" y="1004" width="40" height="16" rx="8" fill="#083344" />
            <text x="210" y="1016" textAnchor="middle" fontSize="9" fill="#06b6d4" fontWeight="bold" className="elf-pulse3">TRUE</text>
            <rect x="36" y="1042" width="88" height="28" rx="5" fill="#083344" stroke="#06b6d4" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="80" y="1061" textAnchor="middle" fontSize="10" fill="#a5f3fc" fontWeight="bold">Grade: C</text>

            {/* False → else */}
            <line x1="350" y1="1044" x2="350" y2="1074" stroke="#f87171" strokeWidth="2" markerEnd="url(#elfArrowRed)" />
            <text x="356" y="1066" fontSize="9" fill="#fca5a5" fontWeight="bold">F</text>

            {/* Else block — x=310 w=80 → right edge 390, within 406 */}
            <rect x="310" y="1078" width="80" height="28" rx="5" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.5" filter="url(#elfGlowSm)" />
            <text x="350" y="1090" textAnchor="middle" fontSize="8" fill="#fca5a5">else</text>
            <text x="350" y="1101" textAnchor="middle" fontSize="10" fill="#fecaca" fontWeight="bold">Grade: F</text>

            {/* Merge → Continue */}
            <line x1="80" y1="936" x2="80" y2="950" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="80" y1="1002" x2="80" y2="1018" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="80" y1="1070" x2="80" y2="1118" stroke="#06b6d4" strokeWidth="1" />
            <line x1="80" y1="1118" x2="200" y2="1118" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="350" y1="1106" x2="350" y2="1118" stroke="#f87171" strokeWidth="1" />
            <line x1="350" y1="1118" x2="200" y2="1118" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="200" y1="1118" x2="200" y2="1140" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#elfArrowSlate)" />

            {/* Continue node */}
            <rect x="155" y="1144" width="90" height="24" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="200" y="1160" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>

            {/* ── 05 KEY RULES ── */}
            <text x="14" y="1220" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="14" y1="1225" x2="406" y2="1225" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="1233" width="392" height="40" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
            <rect x="14" y="1233" width="5" height="40" rx="2" fill="#fbbf24" />
            <text x="30" y="1250" fontSize="11" fill="#fde68a" fontWeight="bold">elif = else if</text>
            <text x="30" y="1265" fontSize="10" fill="#94a3b8">Checks another condition if previous was False</text>

            <rect x="14" y="1282" width="392" height="40" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="14" y="1282" width="5" height="40" rx="2" fill="#34d399" />
            <text x="30" y="1299" fontSize="11" fill="#86efac" fontWeight="bold">First True wins</text>
            <text x="30" y="1314" fontSize="10" fill="#94a3b8">Only the first matching branch executes</text>

            <rect x="14" y="1331" width="392" height="40" rx="6" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
            <rect x="14" y="1331" width="5" height="40" rx="2" fill="#c084fc" />
            <text x="30" y="1348" fontSize="11" fill="#d8b4fe" fontWeight="bold">Unlimited elif branches</text>
            <text x="30" y="1363" fontSize="10" fill="#94a3b8">You can chain as many elif as needed</text>

            {/* ── 06 SYNTAX REFERENCE ── */}
            <text x="14" y="1405" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="14" y1="1410" x2="406" y2="1410" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="1418" width="392" height="138" rx="8" fill="url(#elfBoxGrad)" stroke="#38bdf8" strokeWidth="2" filter="url(#elfGlowSm)" />
            <text x="30" y="1442" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">cond_1</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1462" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # block A</tspan>
            </text>
            <text x="30" y="1482" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">elif</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24" fontStyle="italic">cond_2</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1502" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # block B</tspan>
            </text>
            <text x="30" y="1522" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1542" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#64748b" fontStyle="italic">    # default</tspan>
            </text>

            {/* Annotations */}
            <text x="210" y="1442" fontSize="10" fill="#38bdf8">← checked first</text>
            <text x="210" y="1482" fontSize="10" fill="#fbbf24">← checked next</text>
            <text x="210" y="1522" fontSize="10" fill="#f87171">← fallback</text>
        </g>
    );
}
