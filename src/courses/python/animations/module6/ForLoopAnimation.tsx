"use client";

import { useEffect, useState, useCallback } from "react";

/* ── Animation step definition ── */
interface Step { x: number; y: number; val: string; dur: number; iter: number; phase: string; }

const mkSteps = (
    S: [number, number], I: [number, number], C: [number, number], B: [number, number],
    Inc: [number, number], LR: [number, number], LU: [number, number], F: [number, number], E: [number, number]
): Step[] => {
    const iteration = (i: number): Step[] => [
        { x: C[0], y: C[1], val: `i=${i}`, dur: 550, iter: i, phase: 'check' },
        { x: B[0], y: B[1], val: `${i}`, dur: 600, iter: i, phase: 'body' },
        { x: Inc[0], y: Inc[1], val: `i=${i + 1}`, dur: 380, iter: i + 1, phase: 'incr' },
        { x: LR[0], y: LR[1], val: `i=${i + 1}`, dur: 260, iter: i + 1, phase: 'loop' },
        { x: LU[0], y: LU[1], val: `i=${i + 1}`, dur: 260, iter: i + 1, phase: 'loop' },
    ];
    return [
        { x: S[0], y: S[1], val: '', dur: 700, iter: 0, phase: 'start' },
        { x: I[0], y: I[1], val: 'i=0', dur: 600, iter: 0, phase: 'init' },
        ...iteration(0), ...iteration(1), ...iteration(2), ...iteration(3), ...iteration(4),
        { x: C[0], y: C[1], val: 'i=5', dur: 650, iter: 5, phase: 'fail' },
        { x: F[0], y: F[1], val: '', dur: 500, iter: 5, phase: 'false' },
        { x: E[0], y: E[1], val: '✓', dur: 2200, iter: 5, phase: 'end' },
    ];
};

const D = mkSteps([710, 276], [710, 328], [710, 408], [710, 500], [710, 558], [820, 558], [820, 408], [570, 408], [570, 566]);
const M = mkSteps([210, 772], [210, 824], [210, 898], [210, 984], [210, 1040], [310, 1040], [310, 898], [80, 898], [83, 1090]);

export default function ForLoopAnimation() {
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth < 600 : false
    );
    const [si, setSi] = useState(0);
    const steps = isMobile ? M : D;
    const s = steps[si % steps.length];

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 599px)");
        const handler = (e: MediaQueryListEvent) => { setIsMobile(e.matches); setSi(0); };
        mq.addEventListener("change", handler);
        setIsMobile(mq.matches);
        return () => mq.removeEventListener("change", handler);
    }, []);

    useEffect(() => {
        const t = setTimeout(() => setSi(i => (i + 1) % steps.length), s.dur);
        return () => clearTimeout(t);
    }, [si, steps, s.dur]);

    const vb = isMobile ? "0 0 420 1500" : "0 0 960 820";

    /* Determine which code line to highlight (1-indexed line in editor) */
    const hlLine = s.phase === 'check' || s.phase === 'fail' ? 3
        : s.phase === 'body' ? 4
            : s.phase === 'incr' ? 3
                : s.phase === 'end' ? 6 : 0;

    return (
        <div className="w-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }} fontFamily="system-ui, sans-serif">
                <defs>
                    <linearGradient id="flBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" /><stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="flLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" /><stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" /><stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="flGlow"><feGaussianBlur stdDeviation="3" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    <filter id="flGlowSm"><feGaussianBlur stdDeviation="2" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    <filter id="flOrbGlow"><feGaussianBlur stdDeviation="6" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    <marker id="flAS" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#94a3b8" /></marker>
                    <marker id="flAP" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#a78bfa" /></marker>
                    <marker id="flAG" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#34d399" /></marker>
                    <marker id="flAR" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#f87171" /></marker>
                    <style>{`
                        .fl-pulse{animation:flP 2s ease-in-out infinite}.fl-pulse2{animation:flP 2s ease-in-out infinite .3s}.fl-pulse3{animation:flP 2s ease-in-out infinite .6s}
                        @keyframes flP{0%,100%{opacity:.55}50%{opacity:1}}
                        .fl-blink{animation:flB 1.2s step-end infinite}@keyframes flB{0%,100%{opacity:1}50%{opacity:0}}
                        .fl-glow-d{animation:flGD 2.5s ease-in-out infinite}@keyframes flGD{0%,100%{filter:drop-shadow(0 0 4px #a78bfa)}50%{filter:drop-shadow(0 0 12px #a78bfa)}}
                        .fl-loop-arrow{animation:flLA 2s ease-in-out infinite}@keyframes flLA{0%,100%{stroke-dashoffset:0}50%{stroke-dashoffset:16}}
                    `}</style>
                </defs>
                {isMobile ? <MobileLayout s={s} hlLine={hlLine} /> : <DesktopLayout s={s} hlLine={hlLine} />}
            </svg>
        </div>
    );
}

/* ── Traveling orb component ── */
function TravelingOrb({ x, y, val, phase }: { x: number; y: number; val: string; phase: string }) {
    const color = phase === 'body' ? '#34d399' : phase === 'fail' || phase === 'false' ? '#f87171'
        : phase === 'incr' || phase === 'loop' ? '#a78bfa' : '#fbbf24';
    return (
        <g style={{ transform: `translate(${x}px,${y}px)`, transition: 'transform 0.35s cubic-bezier(.4,0,.2,1)', willChange: 'transform' }}>
            <circle r="18" fill={color} opacity="0.12" />
            <circle r="12" fill={color} opacity="0.25" />
            <circle r="8" fill={color} opacity="0.95" filter="url(#flOrbGlow)" />
            {val && <text textAnchor="middle" dy="3.5" fontSize="7" fill="#0f172a" fontWeight="bold" fontFamily="'Courier New',monospace">{val}</text>}
        </g>
    );
}

/* ================================================================
   DESKTOP  960 × 820
   ================================================================ */
function DesktopLayout({ s, hlLine }: { s: Step; hlLine: number }) {
    /* Completed output lines */
    const outputLines = Array.from({ length: Math.min(s.iter, 5) }, (_, i) => i);
    const showDone = s.phase === 'end';

    return (
        <g>
            <rect width="960" height="820" fill="#ffffff" />
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680, 748].map(y => <line key={y} x1="0" y1={y} x2="960" y2={y} />)}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => <line key={x} x1={x} y1="0" x2={x} y2="820" />)}
            </g>

            {/* HEADER */}
            <rect x="20" y="18" width="250" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="145" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 6 · CONTROL STATEMENTS</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">FOR LOOP</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · iteration</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#flLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New',monospace" opacity=".6" className="fl-pulse">for:</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New',monospace" opacity=".5" className="fl-pulse2">in:</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New',monospace" opacity=".4" className="fl-pulse3">range:</text>

            {/* 01 DEFINITION */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#a78bfa" />
            <text x="52" y="146" fontSize="13" fill="#a78bfa" fontFamily="'Courier New',monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">The for loop </text>
            <text x="182" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">repeats code once for each item</text>
            <text x="488" y="146" fontSize="14" fill="#e2e8f0"> in a sequence.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">Use </text>
            <text x="82" y="166" fontSize="13" fill="#c084fc" fontWeight="bold">range(n)</text>
            <text x="150" y="166" fontSize="13" fill="#94a3b8"> to generate numbers from </text>
            <text x="338" y="166" fontSize="13" fill="#34d399" fontWeight="bold">0</text>
            <text x="350" y="166" fontSize="13" fill="#94a3b8"> to </text>
            <text x="375" y="166" fontSize="13" fill="#34d399" fontWeight="bold">n − 1</text>
            <text x="412" y="166" fontSize="13" fill="#94a3b8">. Indentation (4 spaces) defines the body.</text>

            {/* 02 PYTHON CODE */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="30" y="219" width="430" height="230" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" /><circle cx="72" cy="235" r="6" fill="#f59e0b" /><circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="500">for_loop.py</text>

            {/* Active line highlight */}
            {hlLine === 3 && <rect x="36" y="306" width="418" height="20" rx="3" fill={s.phase === 'fail' ? "#7f1d1d" : "#1e1b4b"} opacity="0.5" style={{ transition: 'all 0.3s' }} />}
            {hlLine === 4 && <rect x="36" y="330" width="418" height="20" rx="3" fill="#064e3b" opacity="0.5" style={{ transition: 'all 0.3s' }} />}
            {hlLine === 6 && <rect x="36" y="378" width="418" height="20" rx="3" fill="#1e1b4b" opacity="0.5" style={{ transition: 'all 0.3s' }} />}

            {/* Line numbers */}
            {[272, 296, 320, 344, 368, 392, 416].map((y, i) => <text key={i} x="48" y={y} fontSize="12" fill="#475569" fontFamily="'Courier New',monospace">{i + 1}</text>)}

            {/* Code */}
            <text x="70" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New',monospace"># Print numbers 0 to 4</text>
            <text x="70" y="296" fontSize="14" fontFamily="'Courier New',monospace"> </text>
            <text x="70" y="320" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">for</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8">i</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#c084fc" fontWeight="bold">in</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#c084fc">range</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#e2e8f0">):</tspan>
            </text>
            <text x="104" y="344" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#38bdf8">i</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="368" fontSize="14" fontFamily="'Courier New',monospace"> </text>
            <text x="70" y="392" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Done!"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="416" fontSize="14" fontFamily="'Courier New',monospace"> </text>
            <rect x="87" y="333" width="3" height="16" rx="1" fill="#a78bfa" opacity=".4" />

            {/* 03 TERMINAL OUTPUT (progressive) */}
            <text x="30" y="474" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="30" y1="477" x2="460" y2="477" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="484" width="430" height="100" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="504" fontSize="13" fill="#64748b" fontFamily="'Courier New',monospace">$</text>
            {outputLines.map((v, i) => (
                <text key={v} x="65" y={504 + i * 16} fontSize="13" fill="#34d399" fontFamily="'Courier New',monospace"
                    style={{ opacity: 1, transition: 'opacity 0.3s' }}>{v}</text>
            ))}
            {showDone && <text x="65" y={504 + Math.min(s.iter, 5) * 16} fontSize="13" fill="#e2e8f0" fontFamily="'Courier New',monospace">Done!</text>}
            <rect x={showDone ? 118 : 78} y={494 + Math.min(s.iter, 5) * 16} width="8" height="15" fill="#34d399" className="fl-blink" />

            {/* 04 FLOW STRUCTURE */}
            <text x="490" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="490" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="490" y="219" width="440" height="365" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="510" y="243" fontSize="11" fill="#a78bfa" fontWeight="bold" letterSpacing="1">HOW FOR LOOP WORKS</text>

            {/* Iteration counter badge */}
            <rect x="830" y="230" width="90" height="22" rx="6" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1" />
            <text x="875" y="245" textAnchor="middle" fontSize="10" fill="#c4b5fd" fontWeight="bold" fontFamily="'Courier New',monospace"
                style={{ transition: 'all 0.3s' }}>iter {Math.min(s.iter, 5)}/5</text>

            {/* START */}
            <rect x="670" y="258" width="80" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'start' ? "#fbbf24" : "#64748b"} strokeWidth="1.5" />
            <text x="710" y="276" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold">START</text>
            <line x1="710" y1="286" x2="710" y2="308" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#flAS)" />

            {/* Init */}
            <rect x="660" y="312" width="100" height="32" rx="6" fill="#1e293b" stroke={s.phase === 'init' ? "#fbbf24" : "#38bdf8"} strokeWidth="1.5" />
            <text x="710" y="332" textAnchor="middle" fontSize="11" fill="#38bdf8" fontFamily="'Courier New',monospace" fontWeight="bold">i = 0</text>
            <text x="770" y="332" fontSize="9" fill="#64748b">(init)</text>
            <line x1="710" y1="344" x2="710" y2="368" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#flAS)" />

            {/* Condition diamond */}
            <g className="fl-glow-d">
                <polygon points="710,370 780,408 710,446 640,408" fill={s.phase === 'fail' ? "#7f1d1d" : "#1e1b4b"}
                    stroke={s.phase === 'fail' ? "#f87171" : "#a78bfa"} strokeWidth="2" style={{ transition: 'all 0.3s' }} />
                <text x="710" y="404" textAnchor="middle" fontSize="11" fill={s.phase === 'fail' ? "#fca5a5" : "#a78bfa"} fontWeight="bold">{"i < 5 ?"}</text>
                <text x="710" y="418" textAnchor="middle" fontSize="9" fill="#c4b5fd">condition</text>
            </g>

            {/* TRUE branch */}
            <line x1="710" y1="446" x2="710" y2="474" stroke="#34d399" strokeWidth="2" markerEnd="url(#flAG)" />
            <rect x="691" y="448" width="48" height="18" rx="9" fill="#064e3b" />
            <text x="715" y="461" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold" className="fl-pulse">TRUE</text>

            {/* Body */}
            <rect x="655" y="478" width="110" height="44" rx="6" fill={s.phase === 'body' ? "#065f46" : "#064e3b"}
                stroke="#34d399" strokeWidth="1.5" filter="url(#flGlowSm)" style={{ transition: 'fill 0.3s' }} />
            <text x="710" y="498" textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="bold">loop body</text>
            <text x="710" y="514" textAnchor="middle" fontSize="10" fill="#86efac" fontFamily="'Courier New',monospace">print(i)</text>

            {/* Arrow → increment */}
            <line x1="710" y1="522" x2="710" y2="540" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#flAP)" />

            {/* Increment */}
            <rect x="660" y="544" width="100" height="28" rx="6" fill={s.phase === 'incr' ? "#2e1065" : "#1e1b4b"}
                stroke="#a78bfa" strokeWidth="1.5" style={{ transition: 'fill 0.3s' }} />
            <text x="710" y="562" textAnchor="middle" fontSize="11" fill="#c4b5fd" fontFamily="'Courier New',monospace" fontWeight="bold">i += 1</text>

            {/* Loopback */}
            <line x1="760" y1="558" x2="820" y2="558" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="6 3" className="fl-loop-arrow" />
            <line x1="820" y1="558" x2="820" y2="408" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="6 3" className="fl-loop-arrow" />
            <line x1="820" y1="408" x2="783" y2="408" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#flAP)" className="fl-loop-arrow" />
            <text x="830" y="486" fontSize="9" fill="#a78bfa" fontWeight="bold" className="fl-pulse2">REPEAT</text>

            {/* FALSE branch */}
            <line x1="640" y1="408" x2="570" y2="408" stroke="#f87171" strokeWidth="2" />
            <line x1="570" y1="408" x2="570" y2="548" stroke="#f87171" strokeWidth="2" markerEnd="url(#flAR)" />
            <rect x="559" y="390" width="52" height="18" rx="9" fill="#7f1d1d" />
            <text x="585" y="403" textAnchor="middle" fontSize="10" fill="#fca5a5" fontWeight="bold" className="fl-pulse2">FALSE</text>

            {/* CONTINUE */}
            <rect x="525" y="552" width="90" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'end' ? "#34d399" : "#64748b"} strokeWidth="1.5" />
            <text x="570" y="570" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>

            {/* === TRAVELING ORB === */}
            <TravelingOrb x={s.x} y={s.y} val={s.val} phase={s.phase} />

            {/* 05 KEY RULES */}
            <text x="30" y="610" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="30" y1="613" x2="930" y2="613" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="624" width="290" height="48" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
            <rect x="30" y="624" width="5" height="48" rx="2" fill="#a78bfa" />
            <text x="50" y="642" fontSize="12" fill="#c4b5fd" fontWeight="bold">for + in = pair</text>
            <text x="50" y="660" fontSize="11" fill="#94a3b8" fontFamily="'Courier New',monospace"><tspan fill="#c084fc">for</tspan> i <tspan fill="#c084fc">in</tspan> sequence:</text>
            <rect x="335" y="624" width="290" height="48" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="335" y="624" width="5" height="48" rx="2" fill="#34d399" />
            <text x="355" y="642" fontSize="12" fill="#86efac" fontWeight="bold">Body = indented 4 spaces</text>
            <text x="355" y="660" fontSize="11" fill="#94a3b8">Everything inside the loop is indented</text>
            <rect x="640" y="624" width="290" height="48" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
            <rect x="640" y="624" width="5" height="48" rx="2" fill="#fbbf24" />
            <text x="660" y="642" fontSize="12" fill="#fde68a" fontWeight="bold">range(n) → 0 to n − 1</text>
            <text x="660" y="660" fontSize="11" fill="#94a3b8">range(5) gives 0, 1, 2, 3, 4</text>

            {/* 06 SYNTAX REFERENCE */}
            <text x="30" y="706" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="30" y1="709" x2="930" y2="709" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="718" width="900" height="88" rx="8" fill="url(#flBoxGrad)" stroke="#a78bfa" strokeWidth="2" filter="url(#flGlowSm)" />
            <text x="50" y="744" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">for</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">variable</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#c084fc" fontWeight="bold">in</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">sequence</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="50" y="764" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># loop body (runs each iteration)</tspan>
            </text>
            <text x="50" y="790" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#64748b" fontStyle="italic"># code after loop (runs once, when loop ends)</tspan>
            </text>
            <line x1="500" y1="744" x2="560" y2="744" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4 3" />
            <text x="570" y="748" fontSize="11" fill="#a78bfa">← variable gets each item from sequence</text>
            <line x1="500" y1="764" x2="560" y2="764" stroke="#34d399" strokeWidth="1" strokeDasharray="4 3" />
            <text x="570" y="768" fontSize="11" fill="#34d399">← runs once per iteration</text>
            <line x1="500" y1="790" x2="560" y2="790" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
            <text x="570" y="794" fontSize="11" fill="#94a3b8">← resumes after loop finishes</text>
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1500
   ================================================================ */
function MobileLayout({ s, hlLine }: { s: Step; hlLine: number }) {
    const outputLines = Array.from({ length: Math.min(s.iter, 5) }, (_, i) => i);
    const showDone = s.phase === 'end';

    return (
        <g>
            <rect width="420" height="1500" fill="#ffffff" />
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280, 1360, 1440].map(y => <line key={y} x1="0" y1={y} x2="420" y2={y} />)}
                {[105, 210, 315].map(x => <line key={x} x1={x} y1="0" x2={x} y2="1500" />)}
            </g>

            {/* HEADER */}
            <rect x="12" y="14" width="250" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="137" y="31" textAnchor="middle" fontSize="12" fill="#64748b" fontWeight="bold">MODULE 6 · CONTROL STATEMENTS</text>
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">FOR LOOP</text>
            <text x="210" y="92" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · iteration</text>
            <line x1="40" y1="102" x2="380" y2="102" stroke="url(#flLineGrad)" strokeWidth="1" />

            {/* 01 DEFINITION */}
            <text x="14" y="130" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="135" x2="406" y2="135" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="143" width="392" height="76" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
            <rect x="14" y="143" width="5" height="76" rx="2" fill="#a78bfa" />
            <text x="26" y="164" fontSize="12" fill="#a78bfa" fontFamily="'Courier New',monospace">def:</text>
            <text x="60" y="164" fontSize="12" fill="#e2e8f0">The for loop</text>
            <text x="26" y="182" fontSize="12" fill="#fbbf24" fontWeight="bold">repeats code once per item</text>
            <text x="222" y="182" fontSize="12" fill="#e2e8f0"> in a sequence.</text>
            <text x="26" y="204" fontSize="11" fill="#94a3b8">Use </text>
            <text x="50" y="204" fontSize="11" fill="#c084fc" fontWeight="bold">range(n)</text>
            <text x="116" y="204" fontSize="11" fill="#94a3b8"> → numbers </text>
            <text x="190" y="204" fontSize="11" fill="#34d399" fontWeight="bold">0</text>
            <text x="200" y="204" fontSize="11" fill="#94a3b8"> to </text>
            <text x="220" y="204" fontSize="11" fill="#34d399" fontWeight="bold">n − 1</text>

            {/* 02 CODE EDITOR */}
            <text x="14" y="248" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="253" x2="406" y2="253" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="261" width="392" height="230" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="261" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="281" width="392" height="12" fill="#1e293b" />
            <circle cx="32" cy="277" r="6" fill="#ef4444" /><circle cx="50" cy="277" r="6" fill="#f59e0b" /><circle cx="68" cy="277" r="6" fill="#10b981" />
            <text x="210" y="281" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="500">for_loop.py</text>
            {hlLine === 3 && <rect x="20" y="346" width="380" height="18" rx="3" fill={s.phase === 'fail' ? "#7f1d1d" : "#1e1b4b"} opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 4 && <rect x="20" y="368" width="380" height="18" rx="3" fill="#064e3b" opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 6 && <rect x="20" y="412" width="380" height="18" rx="3" fill="#1e1b4b" opacity=".5" style={{ transition: 'all .3s' }} />}
            {[312, 334, 356, 378, 400, 422, 444].map((y, i) => <text key={i} x="28" y={y} fontSize="11" fill="#475569" fontFamily="'Courier New',monospace">{i + 1}</text>)}
            <text x="48" y="312" fontSize="12" fill="#64748b" fontFamily="'Courier New',monospace"># Print numbers 0 to 4</text>
            <text x="48" y="334" fontSize="13" fontFamily="'Courier New',monospace"> </text>
            <text x="48" y="356" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">for</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8">i</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#c084fc" fontWeight="bold">in</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#c084fc">range</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#e2e8f0">):</tspan>
            </text>
            <text x="80" y="378" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#38bdf8">i</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="400" fontSize="13" fontFamily="'Courier New',monospace"> </text>
            <text x="48" y="422" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Done!"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="444" fontSize="13" fontFamily="'Courier New',monospace"> </text>
            <rect x="64" y="367" width="3" height="14" rx="1" fill="#a78bfa" opacity=".4" />

            {/* 03 TERMINAL */}
            <text x="14" y="518" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="14" y1="523" x2="406" y2="523" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="531" width="392" height="100" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="551" fontSize="13" fill="#64748b" fontFamily="'Courier New',monospace">$</text>
            {outputLines.map((v, i) => <text key={v} x="44" y={551 + i * 16} fontSize="13" fill="#34d399" fontFamily="'Courier New',monospace">{v}</text>)}
            {showDone && <text x="44" y={551 + Math.min(s.iter, 5) * 16} fontSize="13" fill="#e2e8f0" fontFamily="'Courier New',monospace">Done!</text>}
            <rect x={showDone ? 98 : 58} y={541 + Math.min(s.iter, 5) * 16} width="8" height="14" fill="#34d399" className="fl-blink" />

            {/* 04 FLOW STRUCTURE */}
            <text x="14" y="666" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="14" y1="671" x2="406" y2="671" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="679" width="392" height="440" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="30" y="703" fontSize="11" fill="#a78bfa" fontWeight="bold" letterSpacing="1">HOW FOR LOOP WORKS</text>
            <rect x="290" y="690" width="90" height="22" rx="6" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1" />
            <text x="335" y="705" textAnchor="middle" fontSize="10" fill="#c4b5fd" fontWeight="bold" fontFamily="'Courier New',monospace">iter {Math.min(s.iter, 5)}/5</text>

            {/* START */}
            <rect x="170" y="718" width="80" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'start' ? "#fbbf24" : "#64748b"} strokeWidth="1.5" />
            <text x="210" y="736" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold">START</text>
            <line x1="210" y1="746" x2="210" y2="766" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#flAS)" />

            {/* Init */}
            <rect x="160" y="770" width="100" height="28" rx="6" fill="#1e293b" stroke={s.phase === 'init' ? "#fbbf24" : "#38bdf8"} strokeWidth="1.5" />
            <text x="210" y="788" textAnchor="middle" fontSize="11" fill="#38bdf8" fontFamily="'Courier New',monospace" fontWeight="bold">i = 0</text>
            <line x1="210" y1="798" x2="210" y2="842" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#flAS)" />

            {/* Condition */}
            <g className="fl-glow-d">
                <polygon points="210,846 278,898 210,950 142,898" fill={s.phase === 'fail' ? "#7f1d1d" : "#1e1b4b"}
                    stroke={s.phase === 'fail' ? "#f87171" : "#a78bfa"} strokeWidth="2" style={{ transition: 'all .3s' }} />
                <text x="210" y="895" textAnchor="middle" fontSize="11" fill={s.phase === 'fail' ? "#fca5a5" : "#a78bfa"} fontWeight="bold">{"i < 5 ?"}</text>
                <text x="210" y="909" textAnchor="middle" fontSize="9" fill="#c4b5fd">condition</text>
            </g>

            {/* TRUE */}
            <line x1="210" y1="950" x2="210" y2="958" stroke="#34d399" strokeWidth="2" markerEnd="url(#flAG)" />
            <rect x="191" y="936" width="48" height="18" rx="9" fill="#064e3b" />
            <text x="215" y="949" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold" className="fl-pulse">TRUE</text>

            {/* Body */}
            <rect x="155" y="962" width="110" height="44" rx="6" fill={s.phase === 'body' ? "#065f46" : "#064e3b"}
                stroke="#34d399" strokeWidth="1.5" filter="url(#flGlowSm)" style={{ transition: 'fill .3s' }} />
            <text x="210" y="982" textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="bold">loop body</text>
            <text x="210" y="998" textAnchor="middle" fontSize="9" fill="#86efac" fontFamily="'Courier New',monospace">print(i)</text>
            <line x1="210" y1="1006" x2="210" y2="1022" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#flAP)" />

            {/* Increment */}
            <rect x="160" y="1026" width="100" height="28" rx="6" fill={s.phase === 'incr' ? "#2e1065" : "#1e1b4b"}
                stroke="#a78bfa" strokeWidth="1.5" style={{ transition: 'fill .3s' }} />
            <text x="210" y="1044" textAnchor="middle" fontSize="11" fill="#c4b5fd" fontFamily="'Courier New',monospace" fontWeight="bold">i += 1</text>

            {/* Loopback */}
            <line x1="260" y1="1040" x2="310" y2="1040" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="6 3" className="fl-loop-arrow" />
            <line x1="310" y1="1040" x2="310" y2="898" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="6 3" className="fl-loop-arrow" />
            <line x1="310" y1="898" x2="280" y2="898" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#flAP)" className="fl-loop-arrow" />
            <text x="318" y="972" fontSize="9" fill="#a78bfa" fontWeight="bold" className="fl-pulse2">REPEAT</text>

            {/* FALSE */}
            <line x1="142" y1="898" x2="80" y2="898" stroke="#f87171" strokeWidth="2" />
            <line x1="80" y1="898" x2="80" y2="1072" stroke="#f87171" strokeWidth="2" markerEnd="url(#flAR)" />
            <rect x="62" y="880" width="52" height="18" rx="9" fill="#7f1d1d" />
            <text x="88" y="893" textAnchor="middle" fontSize="10" fill="#fca5a5" fontWeight="bold" className="fl-pulse2">FALSE</text>

            {/* CONTINUE */}
            <rect x="38" y="1076" width="90" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'end' ? "#34d399" : "#64748b"} strokeWidth="1.5" />
            <text x="83" y="1094" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>

            {/* TRAVELING ORB */}
            <TravelingOrb x={s.x} y={s.y} val={s.val} phase={s.phase} />

            {/* 05 KEY RULES */}
            <text x="14" y="1154" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="14" y1="1159" x2="406" y2="1159" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="1167" width="392" height="42" rx="6" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
            <rect x="14" y="1167" width="5" height="42" rx="2" fill="#a78bfa" />
            <text x="30" y="1184" fontSize="11" fill="#c4b5fd" fontWeight="bold">for + in = pair</text>
            <text x="30" y="1200" fontSize="10" fill="#94a3b8" fontFamily="'Courier New',monospace"><tspan fill="#c084fc">for</tspan> i <tspan fill="#c084fc">in</tspan> sequence:</text>
            <rect x="14" y="1218" width="392" height="42" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="14" y="1218" width="5" height="42" rx="2" fill="#34d399" />
            <text x="30" y="1235" fontSize="11" fill="#86efac" fontWeight="bold">Body = indented 4 spaces</text>
            <text x="30" y="1251" fontSize="10" fill="#94a3b8">Everything inside the loop is indented</text>
            <rect x="14" y="1269" width="392" height="42" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
            <rect x="14" y="1269" width="5" height="42" rx="2" fill="#fbbf24" />
            <text x="30" y="1286" fontSize="11" fill="#fde68a" fontWeight="bold">range(n) → 0 to n − 1</text>
            <text x="30" y="1302" fontSize="10" fill="#94a3b8">range(5) gives 0, 1, 2, 3, 4</text>

            {/* 06 SYNTAX */}
            <text x="14" y="1346" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="14" y1="1351" x2="406" y2="1351" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="1359" width="392" height="88" rx="8" fill="url(#flBoxGrad)" stroke="#a78bfa" strokeWidth="2" filter="url(#flGlowSm)" />
            <text x="30" y="1384" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">for</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">variable</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#c084fc" fontWeight="bold">in</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">sequence</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1404" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># loop body (each iteration)</tspan>
            </text>
            <text x="30" y="1430" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#64748b" fontStyle="italic"># after loop (runs once)</tspan>
            </text>
            <text x="260" y="1384" fontSize="10" fill="#a78bfa">← variable gets each item</text>
            <text x="260" y="1404" fontSize="10" fill="#34d399">← runs once per iteration</text>
            <text x="260" y="1430" fontSize="10" fill="#94a3b8">← resumes after loop</text>
        </g>
    );
}
