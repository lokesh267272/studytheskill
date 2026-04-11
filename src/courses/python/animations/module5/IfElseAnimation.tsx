"use client";

import { useEffect, useState } from "react";

/**
 * IfElseAnimation
 * – Desktop (≥ 600 px) : viewBox="0 0 960 820"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1500" — stacked single-column layout
 *
 * SVG-based animation matching the site's code-editor visual style.
 * Sections: Definition, Code Editor, Terminal Output, Flow Structure.
 */
export default function IfElseAnimation() {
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

    const vb = isMobile ? "0 0 420 1500" : "0 0 960 820";

    return (
        <div className="w-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }}
                fontFamily="system-ui, sans-serif"
            >
                <defs>
                    <linearGradient id="ifeBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="ifeLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                        <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="ifeGreenArrow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="ifeRedArrow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f87171" />
                        <stop offset="100%" stopColor="#dc2626" />
                    </linearGradient>
                    <filter id="ifeGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <filter id="ifeGlowSm">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <marker id="ifeArrowGreen" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
                    </marker>
                    <marker id="ifeArrowRed" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f87171" />
                    </marker>
                    <marker id="ifeArrowSlate" viewBox="0 0 10 10" refX="10" refY="5"
                        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
                    </marker>
                    <style>{`
            .ife-pulse  { animation: ifePulse 2s ease-in-out infinite; }
            .ife-pulse2 { animation: ifePulse 2s ease-in-out infinite 0.3s; }
            .ife-pulse3 { animation: ifePulse 2s ease-in-out infinite 0.6s; }
            @keyframes ifePulse { 0%,100%{opacity:.55} 50%{opacity:1} }
            .ife-blink  { animation: ifeBlink 1.2s step-end infinite; }
            @keyframes ifeBlink { 0%,100%{opacity:1} 50%{opacity:0} }
            .ife-glow-diamond { animation: ifeGlowD 2.5s ease-in-out infinite; }
            @keyframes ifeGlowD { 0%,100%{filter:drop-shadow(0 0 4px #38bdf8)} 50%{filter:drop-shadow(0 0 12px #38bdf8)} }
          `}</style>
                </defs>

                {isMobile ? <MobileLayout /> : <DesktopLayout />}
            </svg>
        </div>
    );
}

/* ================================================================
   DESKTOP  960 × 820
   ================================================================ */
function DesktopLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="960" height="820" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680, 748].map(y => (
                    <line key={y} x1="0" y1={y} x2="960" y2={y} />
                ))}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="820" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="20" y="18" width="210" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="125" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 5 · CONDITIONALS</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">IF / ELSE STATEMENT</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · control flow</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#ifeLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="ife-pulse">if:</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="ife-pulse2">else:</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="ife-pulse3">elif:</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">The if/else statement lets Python </text>
            <text x="378" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">choose between two paths</text>
            <text x="590" y="146" fontSize="14" fill="#e2e8f0"> based on a condition.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">If the condition is </text>
            <text x="182" y="166" fontSize="13" fill="#34d399" fontWeight="bold">True</text>
            <text x="215" y="166" fontSize="13" fill="#94a3b8">, the if block runs. If </text>
            <text x="370" y="166" fontSize="13" fill="#ef4444" fontWeight="bold">False</text>
            <text x="408" y="166" fontSize="13" fill="#94a3b8">, the else block runs. Indentation (4 spaces) defines each block.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="30" y="219" width="430" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" />
            <circle cx="72" cy="235" r="6" fill="#f59e0b" />
            <circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">if_else.py</text>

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

            {/* Code content */}
            <text x="70" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Check if someone is an adult</text>
            <text x="70" y="296" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#38bdf8">age</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">18</tspan>
            </text>
            <text x="70" y="320" fontSize="14" fontFamily="'Courier New', monospace"> </text>
            <text x="70" y="344" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> age </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">18</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="368" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Adult"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="392" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="416" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Minor"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="440" fontSize="14" fontFamily="'Courier New', monospace"> </text>
            <text x="70" y="464" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Done!"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>

            {/* Indentation indicators */}
            <rect x="87" y="357" width="3" height="16" rx="1" fill="#34d399" opacity="0.4" />
            <rect x="87" y="405" width="3" height="16" rx="1" fill="#ef4444" opacity="0.4" />

            {/* ── 03 TERMINAL OUTPUT ── */}
            <text x="30" y="506" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="30" y1="509" x2="460" y2="509" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="516" width="430" height="50" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="540" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="540" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">Adult</text>
            <text x="65" y="556" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New', monospace">Done!</text>
            <rect x="108" y="546" width="8" height="15" fill="#34d399" className="ife-blink" />

            {/* ── 02b FLOW STRUCTURE (right side) ── */}
            <text x="490" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="490" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="490" y="219" width="440" height="350" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="510" y="243" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">HOW IF/ELSE WORKS</text>

            {/* Start node */}
            <rect x="665" y="258" width="80" height="28" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="705" y="276" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold">START</text>

            {/* Arrow: Start → Condition */}
            <line x1="705" y1="286" x2="705" y2="308" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#ifeArrowSlate)" />

            {/* Condition diamond */}
            <g className="ife-glow-diamond">
                <polygon points="705,310 775,348 705,386 635,348" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
                <text x="705" y="344" textAnchor="middle" fontSize="11" fill="#38bdf8" fontWeight="bold">age {">="} 18</text>
                <text x="705" y="358" textAnchor="middle" fontSize="9" fill="#7dd3fc">condition</text>
            </g>

            {/* True branch (left) */}
            <line x1="635" y1="348" x2="570" y2="348" stroke="#34d399" strokeWidth="2" />
            <line x1="570" y1="348" x2="570" y2="408" stroke="#34d399" strokeWidth="2" markerEnd="url(#ifeArrowGreen)" />
            <rect x="555" y="330" width="48" height="18" rx="9" fill="#064e3b" />
            <text x="579" y="343" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold" className="ife-pulse">TRUE</text>

            {/* True block */}
            <rect x="520" y="412" width="100" height="44" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" filter="url(#ifeGlowSm)" />
            <text x="570" y="432" textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="bold">if block</text>
            <text x="570" y="448" textAnchor="middle" fontSize="10" fill="#86efac" fontFamily="'Courier New', monospace">print("Adult")</text>

            {/* False branch (right) */}
            <line x1="775" y1="348" x2="840" y2="348" stroke="#f87171" strokeWidth="2" />
            <line x1="840" y1="348" x2="840" y2="408" stroke="#f87171" strokeWidth="2" markerEnd="url(#ifeArrowRed)" />
            <rect x="807" y="330" width="52" height="18" rx="9" fill="#7f1d1d" />
            <text x="833" y="343" textAnchor="middle" fontSize="10" fill="#fca5a5" fontWeight="bold" className="ife-pulse2">FALSE</text>

            {/* False block */}
            <rect x="790" y="412" width="100" height="44" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.5" filter="url(#ifeGlowSm)" />
            <text x="840" y="432" textAnchor="middle" fontSize="11" fill="#fca5a5" fontWeight="bold">else block</text>
            <text x="840" y="448" textAnchor="middle" fontSize="10" fill="#fecaca" fontFamily="'Courier New', monospace">print("Minor")</text>

            {/* Merge arrows → Continue */}
            <line x1="570" y1="456" x2="570" y2="494" stroke="#34d399" strokeWidth="1.5" />
            <line x1="570" y1="494" x2="705" y2="494" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="840" y1="456" x2="840" y2="494" stroke="#f87171" strokeWidth="1.5" />
            <line x1="840" y1="494" x2="705" y2="494" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="705" y1="494" x2="705" y2="518" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#ifeArrowSlate)" />

            {/* Continue node */}
            <rect x="660" y="520" width="90" height="28" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="705" y="538" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>
            <text x="705" y="558" textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="'Courier New', monospace">print("Done!")</text>

            {/* ── 05 KEY RULES ── */}
            <text x="30" y="600" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="30" y1="603" x2="930" y2="603" stroke="#e2e8f0" strokeWidth="1" />

            {/* Rule 1 */}
            <rect x="30" y="614" width="290" height="48" rx="6" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
            <rect x="30" y="614" width="5" height="48" rx="2" fill="#c084fc" />
            <text x="50" y="632" fontSize="12" fill="#d8b4fe" fontWeight="bold">Colon is required</text>
            <text x="50" y="650" fontSize="11" fill="#94a3b8" fontFamily="'Courier New', monospace">if condition<tspan fill="#fbbf24" fontWeight="bold">:</tspan>  else<tspan fill="#fbbf24" fontWeight="bold">:</tspan></text>

            {/* Rule 2 */}
            <rect x="335" y="614" width="290" height="48" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="335" y="614" width="5" height="48" rx="2" fill="#34d399" />
            <text x="355" y="632" fontSize="12" fill="#86efac" fontWeight="bold">Indentation = 4 spaces</text>
            <text x="355" y="650" fontSize="11" fill="#94a3b8">Block body must be indented equally</text>

            {/* Rule 3 */}
            <rect x="640" y="614" width="290" height="48" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="640" y="614" width="5" height="48" rx="2" fill="#f59e0b" />
            <text x="660" y="632" fontSize="12" fill="#fde68a" fontWeight="bold">Only one branch runs</text>
            <text x="660" y="650" fontSize="11" fill="#94a3b8">Either if or else, never both</text>

            {/* ── 06 SYNTAX REFERENCE ── */}
            <text x="30" y="698" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="30" y1="701" x2="930" y2="701" stroke="#e2e8f0" strokeWidth="1" />

            {/* Syntax card */}
            <rect x="30" y="710" width="900" height="96" rx="8" fill="url(#ifeBoxGrad)" stroke="#38bdf8" strokeWidth="2" filter="url(#ifeGlowSm)" />
            <text x="50" y="736" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">condition</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="50" y="756" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># code when True</tspan>
            </text>
            <text x="50" y="776" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="50" y="796" fontSize="14" fontFamily="'Courier New', monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># code when False</tspan>
            </text>

            {/* Annotations */}
            <line x1="460" y1="736" x2="520" y2="736" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 3" />
            <text x="530" y="740" fontSize="11" fill="#38bdf8">← condition evaluates to True/False</text>
            <line x1="460" y1="756" x2="520" y2="756" stroke="#34d399" strokeWidth="1" strokeDasharray="4 3" />
            <text x="530" y="760" fontSize="11" fill="#34d399">← runs when condition is True</text>
            <line x1="460" y1="796" x2="520" y2="796" stroke="#f87171" strokeWidth="1" strokeDasharray="4 3" />
            <text x="530" y="800" fontSize="11" fill="#f87171">← runs when condition is False</text>
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1500  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            {/* Background */}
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
            <rect x="12" y="14" width="210" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="117" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 5 · CONDITIONALS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">IF / ELSE</text>
            <text x="210" y="92" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">STATEMENT</text>
            <text x="210" y="110" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · control flow</text>
            <line x1="40" y1="120" x2="380" y2="120" stroke="url(#ifeLineGrad)" strokeWidth="1" />
            <text x="360" y="136" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="ife-pulse">if:</text>
            <text x="360" y="148" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="ife-pulse2">else:</text>
            <text x="360" y="160" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="ife-pulse3">elif:</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="184" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="189" x2="406" y2="189" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="199" width="392" height="76" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="199" width="5" height="76" rx="2" fill="#0ea5e9" />
            <text x="26" y="220" fontSize="12" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="60" y="220" fontSize="12" fill="#e2e8f0">The if/else statement lets</text>
            <text x="26" y="238" fontSize="12" fill="#e2e8f0">Python </text>
            <text x="80" y="238" fontSize="12" fill="#fbbf24" fontWeight="bold">choose between two paths.</text>
            <text x="26" y="258" fontSize="11" fill="#94a3b8">If </text>
            <text x="40" y="258" fontSize="11" fill="#34d399" fontWeight="bold">True</text>
            <text x="68" y="258" fontSize="11" fill="#94a3b8"> → if block. If </text>
            <text x="162" y="258" fontSize="11" fill="#ef4444" fontWeight="bold">False</text>
            <text x="197" y="258" fontSize="11" fill="#94a3b8"> → else block.</text>

            {/* ── 02 PYTHON CODE ── */}
            <text x="14" y="310" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="315" x2="406" y2="315" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="14" y="325" width="392" height="280" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="325" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="343" width="392" height="14" fill="#1e293b" />
            <circle cx="32" cy="341" r="6" fill="#ef4444" />
            <circle cx="50" cy="341" r="6" fill="#f59e0b" />
            <circle cx="68" cy="341" r="6" fill="#10b981" />
            <text x="210" y="345" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">if_else.py</text>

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

            {/* Code content */}
            <text x="48" y="378" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># Check if adult</text>
            <text x="48" y="400" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#38bdf8">age</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">18</tspan>
            </text>
            <text x="48" y="422" fontSize="13" fontFamily="'Courier New', monospace"> </text>
            <text x="48" y="444" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> age </tspan><tspan fill="#34d399">{">="}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">18</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="466" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Adult"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="488" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="510" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Minor"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="532" fontSize="13" fontFamily="'Courier New', monospace"> </text>
            <text x="48" y="554" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Done!"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>

            {/* Indentation indicators */}
            <rect x="64" y="455" width="3" height="14" rx="1" fill="#34d399" opacity="0.4" />
            <rect x="64" y="499" width="3" height="14" rx="1" fill="#ef4444" opacity="0.4" />

            {/* ── 03 TERMINAL OUTPUT ── */}
            <text x="14" y="635" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="14" y1="640" x2="406" y2="640" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="648" width="392" height="48" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="670" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="44" y="670" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">Adult</text>
            <text x="44" y="688" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New', monospace">Done!</text>
            <rect x="88" y="678" width="8" height="14" fill="#34d399" className="ife-blink" />

            {/* ── 04 FLOW STRUCTURE ── */}
            <text x="14" y="730" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="14" y1="735" x2="406" y2="735" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="743" width="392" height="380" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="30" y="767" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">HOW IF/ELSE WORKS</text>

            {/* Start node */}
            <rect x="170" y="782" width="80" height="28" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="210" y="800" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold">START</text>

            {/* Arrow: Start → Condition */}
            <line x1="210" y1="810" x2="210" y2="830" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#ifeArrowSlate)" />

            {/* Condition diamond */}
            <g className="ife-glow-diamond">
                <polygon points="210,834 278,870 210,906 142,870" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
                <text x="210" y="867" textAnchor="middle" fontSize="11" fill="#38bdf8" fontWeight="bold">age {">="} 18</text>
                <text x="210" y="881" textAnchor="middle" fontSize="9" fill="#7dd3fc">condition</text>
            </g>

            {/* True branch (left) */}
            <line x1="142" y1="870" x2="90" y2="870" stroke="#34d399" strokeWidth="2" />
            <line x1="90" y1="870" x2="90" y2="924" stroke="#34d399" strokeWidth="2" markerEnd="url(#ifeArrowGreen)" />
            <rect x="60" y="852" width="48" height="18" rx="9" fill="#064e3b" />
            <text x="84" y="865" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold" className="ife-pulse">TRUE</text>

            {/* True block */}
            <rect x="40" y="928" width="100" height="44" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" filter="url(#ifeGlowSm)" />
            <text x="90" y="948" textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="bold">if block</text>
            <text x="90" y="964" textAnchor="middle" fontSize="9" fill="#86efac" fontFamily="'Courier New', monospace">print("Adult")</text>

            {/* False branch (right) */}
            <line x1="278" y1="870" x2="330" y2="870" stroke="#f87171" strokeWidth="2" />
            <line x1="330" y1="870" x2="330" y2="924" stroke="#f87171" strokeWidth="2" markerEnd="url(#ifeArrowRed)" />
            <rect x="304" y="852" width="52" height="18" rx="9" fill="#7f1d1d" />
            <text x="330" y="865" textAnchor="middle" fontSize="10" fill="#fca5a5" fontWeight="bold" className="ife-pulse2">FALSE</text>

            {/* False block */}
            <rect x="280" y="928" width="100" height="44" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.5" filter="url(#ifeGlowSm)" />
            <text x="330" y="948" textAnchor="middle" fontSize="11" fill="#fca5a5" fontWeight="bold">else block</text>
            <text x="330" y="964" textAnchor="middle" fontSize="9" fill="#fecaca" fontFamily="'Courier New', monospace">print("Minor")</text>

            {/* Merge arrows → Continue */}
            <line x1="90" y1="972" x2="90" y2="1006" stroke="#34d399" strokeWidth="1.5" />
            <line x1="90" y1="1006" x2="210" y2="1006" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="330" y1="972" x2="330" y2="1006" stroke="#f87171" strokeWidth="1.5" />
            <line x1="330" y1="1006" x2="210" y2="1006" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="210" y1="1006" x2="210" y2="1030" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#ifeArrowSlate)" />

            {/* Continue node */}
            <rect x="165" y="1034" width="90" height="28" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <text x="210" y="1052" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>
            <text x="210" y="1076" textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="'Courier New', monospace">print("Done!")</text>

            {/* ── 05 KEY RULES ── */}
            <text x="14" y="1150" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="14" y1="1155" x2="406" y2="1155" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="1163" width="392" height="42" rx="6" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
            <rect x="14" y="1163" width="5" height="42" rx="2" fill="#c084fc" />
            <text x="30" y="1180" fontSize="11" fill="#d8b4fe" fontWeight="bold">Colon is required</text>
            <text x="30" y="1196" fontSize="10" fill="#94a3b8" fontFamily="'Courier New', monospace">if condition<tspan fill="#fbbf24" fontWeight="bold">:</tspan>  else<tspan fill="#fbbf24" fontWeight="bold">:</tspan></text>

            <rect x="14" y="1214" width="392" height="42" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="14" y="1214" width="5" height="42" rx="2" fill="#34d399" />
            <text x="30" y="1231" fontSize="11" fill="#86efac" fontWeight="bold">Indentation = 4 spaces</text>
            <text x="30" y="1247" fontSize="10" fill="#94a3b8">Block body must be indented equally</text>

            <rect x="14" y="1265" width="392" height="42" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="14" y="1265" width="5" height="42" rx="2" fill="#f59e0b" />
            <text x="30" y="1282" fontSize="11" fill="#fde68a" fontWeight="bold">Only one branch runs</text>
            <text x="30" y="1298" fontSize="10" fill="#94a3b8">Either if or else, never both</text>

            {/* ── 06 SYNTAX REFERENCE ── */}
            <text x="14" y="1340" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="14" y1="1345" x2="406" y2="1345" stroke="#e2e8f0" strokeWidth="1" />

            <rect x="14" y="1353" width="392" height="96" rx="8" fill="url(#ifeBoxGrad)" stroke="#38bdf8" strokeWidth="2" filter="url(#ifeGlowSm)" />
            <text x="30" y="1378" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">if</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">condition</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1398" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># True block</tspan>
            </text>
            <text x="30" y="1418" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#c084fc" fontWeight="bold">else</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1438" fontSize="13" fontFamily="'Courier New', monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># False block</tspan>
            </text>

            {/* Annotations */}
            <text x="220" y="1378" fontSize="10" fill="#38bdf8">← condition</text>
            <text x="220" y="1398" fontSize="10" fill="#34d399">← runs if True</text>
            <text x="220" y="1438" fontSize="10" fill="#f87171">← runs if False</text>
        </g>
    );
}
