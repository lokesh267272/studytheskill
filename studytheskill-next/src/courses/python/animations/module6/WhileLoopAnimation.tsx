"use client";

import { useEffect, useState } from "react";

/* ── Step definition ── */
interface Step { x: number; y: number; val: string; dur: number; iter: number; phase: string; }

const mkSteps = (
    S: [number, number], I: [number, number], C: [number, number], B: [number, number],
    Inc: [number, number], LR: [number, number], LU: [number, number], F: [number, number], E: [number, number]
): Step[] => {
    const iteration = (i: number): Step[] => [
        { x: C[0], y: C[1], val: `c=${i}`, dur: 550, iter: i, phase: 'check' },
        { x: B[0], y: B[1], val: `${i}`, dur: 600, iter: i, phase: 'body' },
        { x: Inc[0], y: Inc[1], val: `c=${i + 1}`, dur: 380, iter: i + 1, phase: 'incr' },
        { x: LR[0], y: LR[1], val: `c=${i + 1}`, dur: 260, iter: i + 1, phase: 'loop' },
        { x: LU[0], y: LU[1], val: `c=${i + 1}`, dur: 260, iter: i + 1, phase: 'loop' },
    ];
    return [
        { x: S[0], y: S[1], val: '', dur: 700, iter: 0, phase: 'start' },
        { x: I[0], y: I[1], val: 'c=0', dur: 600, iter: 0, phase: 'init' },
        ...iteration(0), ...iteration(1), ...iteration(2), ...iteration(3), ...iteration(4),
        { x: C[0], y: C[1], val: 'c=5', dur: 650, iter: 5, phase: 'fail' },
        { x: F[0], y: F[1], val: '', dur: 500, iter: 5, phase: 'false' },
        { x: E[0], y: E[1], val: '✓', dur: 2200, iter: 5, phase: 'end' },
    ];
};

const D = mkSteps([710, 276], [710, 328], [710, 408], [710, 500], [710, 558], [820, 558], [820, 408], [570, 408], [570, 566]);
const M_ = mkSteps([210, 772], [210, 824], [210, 898], [210, 984], [210, 1040], [310, 1040], [310, 898], [80, 898], [83, 1090]);

export default function WhileLoopAnimation() {
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth < 600 : false
    );
    const [si, setSi] = useState(0);
    const steps = isMobile ? M_ : D;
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
    const hlLine = s.phase === 'check' || s.phase === 'fail' ? 3
        : s.phase === 'body' ? 4
            : s.phase === 'incr' ? 5
                : s.phase === 'end' ? 7 : 0;

    return (
        <div className="w-full">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox={vb}
                style={{ width: "100%", height: "auto", display: "block" }} fontFamily="system-ui, sans-serif">
                <defs>
                    <linearGradient id="wlBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" /><stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <linearGradient id="wlLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" /><stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                        <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" /><stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                    </linearGradient>
                    <filter id="wlGlow"><feGaussianBlur stdDeviation="3" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    <filter id="wlGlowSm"><feGaussianBlur stdDeviation="2" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    <filter id="wlOrbGlow"><feGaussianBlur stdDeviation="6" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    <marker id="wlAS" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#94a3b8" /></marker>
                    <marker id="wlAP" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#f59e0b" /></marker>
                    <marker id="wlAG" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#34d399" /></marker>
                    <marker id="wlAR" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0L10 5L0 10z" fill="#f87171" /></marker>
                    <style>{`
                        .wl-pulse{animation:wlP 2s ease-in-out infinite}.wl-pulse2{animation:wlP 2s ease-in-out infinite .3s}.wl-pulse3{animation:wlP 2s ease-in-out infinite .6s}
                        @keyframes wlP{0%,100%{opacity:.55}50%{opacity:1}}
                        .wl-blink{animation:wlB 1.2s step-end infinite}@keyframes wlB{0%,100%{opacity:1}50%{opacity:0}}
                        .wl-glow-d{animation:wlGD 2.5s ease-in-out infinite}@keyframes wlGD{0%,100%{filter:drop-shadow(0 0 4px #f59e0b)}50%{filter:drop-shadow(0 0 12px #f59e0b)}}
                        .wl-loop-arrow{animation:wlLA 2s ease-in-out infinite}@keyframes wlLA{0%,100%{stroke-dashoffset:0}50%{stroke-dashoffset:16}}
                    `}</style>
                </defs>
                {isMobile ? <MobileLayout s={s} hlLine={hlLine} /> : <DesktopLayout s={s} hlLine={hlLine} />}
            </svg>
        </div>
    );
}

/* ── Traveling orb ── */
function Orb({ x, y, val, phase }: { x: number; y: number; val: string; phase: string }) {
    const color = phase === 'body' ? '#34d399' : phase === 'fail' || phase === 'false' ? '#f87171'
        : phase === 'incr' || phase === 'loop' ? '#f59e0b' : '#38bdf8';
    return (
        <g style={{ transform: `translate(${x}px,${y}px)`, transition: 'transform 0.35s cubic-bezier(.4,0,.2,1)', willChange: 'transform' }}>
            <circle r="18" fill={color} opacity="0.12" />
            <circle r="12" fill={color} opacity="0.25" />
            <circle r="8" fill={color} opacity="0.95" filter="url(#wlOrbGlow)" />
            {val && <text textAnchor="middle" dy="3.5" fontSize="7" fill="#0f172a" fontWeight="bold" fontFamily="'Courier New',monospace">{val}</text>}
        </g>
    );
}

/* ================================================================
   DESKTOP  960 × 820
   ================================================================ */
function DesktopLayout({ s, hlLine }: { s: Step; hlLine: number }) {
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
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">WHILE LOOP</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · conditional iteration</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#wlLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New',monospace" opacity=".6" className="wl-pulse">while:</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New',monospace" opacity=".5" className="wl-pulse2">True:</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New',monospace" opacity=".4" className="wl-pulse3">break:</text>

            {/* 01 DEFINITION */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#f59e0b" />
            <text x="52" y="146" fontSize="13" fill="#f59e0b" fontFamily="'Courier New',monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">The while loop </text>
            <text x="210" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">repeats as long as a condition is True</text>
            <text x="550" y="146" fontSize="14" fill="#e2e8f0">.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">You must </text>
            <text x="124" y="166" fontSize="13" fill="#ef4444" fontWeight="bold">update the condition</text>
            <text x="295" y="166" fontSize="13" fill="#94a3b8"> inside the body, or it loops </text>
            <text x="540" y="166" fontSize="13" fill="#ef4444" fontWeight="bold">forever</text>
            <text x="590" y="166" fontSize="13" fill="#94a3b8">.</text>

            {/* 02 PYTHON CODE */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            {/* Code editor */}
            <rect x="30" y="219" width="430" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="219" width="430" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="239" width="430" height="12" fill="#1e293b" />
            <circle cx="52" cy="235" r="6" fill="#ef4444" /><circle cx="72" cy="235" r="6" fill="#f59e0b" /><circle cx="92" cy="235" r="6" fill="#10b981" />
            <text x="245" y="239" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="500">while_loop.py</text>

            {/* Active line highlight */}
            {hlLine === 3 && <rect x="36" y="306" width="418" height="20" rx="3" fill={s.phase === 'fail' ? "#7f1d1d" : "#422006"} opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 4 && <rect x="36" y="330" width="418" height="20" rx="3" fill="#064e3b" opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 5 && <rect x="36" y="354" width="418" height="20" rx="3" fill="#422006" opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 7 && <rect x="36" y="402" width="418" height="20" rx="3" fill="#422006" opacity=".5" style={{ transition: 'all .3s' }} />}

            {/* Line numbers */}
            {[272, 296, 320, 344, 368, 392, 416, 440, 464].map((y, i) => <text key={i} x="48" y={y} fontSize="12" fill="#475569" fontFamily="'Courier New',monospace">{i + 1}</text>)}

            {/* Code content */}
            <text x="70" y="272" fontSize="13" fill="#64748b" fontFamily="'Courier New',monospace"># Count from 0 to 4</text>
            <text x="70" y="296" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">0</tspan>
            </text>
            <text x="70" y="320" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">while</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#34d399">{"<"}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="104" y="344" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="104" y="368" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0"> += </tspan><tspan fill="#fbbf24">1</tspan>
            </text>
            <text x="70" y="392" fontSize="14" fontFamily="'Courier New',monospace"> </text>
            <text x="70" y="416" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Done!"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="70" y="440" fontSize="14" fontFamily="'Courier New',monospace"> </text>
            <text x="70" y="464" fontSize="14" fontFamily="'Courier New',monospace"> </text>

            {/* Indentation indicators */}
            <rect x="87" y="333" width="3" height="16" rx="1" fill="#f59e0b" opacity=".4" />
            <rect x="87" y="357" width="3" height="16" rx="1" fill="#f59e0b" opacity=".4" />

            {/* 03 TERMINAL OUTPUT */}
            <text x="30" y="506" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="30" y1="509" x2="460" y2="509" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="516" width="430" height="68" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="536" fontSize="13" fill="#64748b" fontFamily="'Courier New',monospace">$</text>
            {outputLines.map((v, i) => (
                <text key={v} x={65 + i * 20} y="536" fontSize="13" fill="#34d399" fontFamily="'Courier New',monospace">{v}</text>
            ))}
            {showDone && (
                <text x={65 + Math.min(s.iter, 5) * 20} y="536" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New',monospace">Done!</text>
            )}
            <text x="48" y="570" fontSize="11" fill="#475569" fontFamily="'Courier New',monospace">
                {s.iter > 0 && !showDone && `iterations: ${Math.min(s.iter, 5)}/5`}
                {showDone && 'Loop finished — 5 iterations completed'}
            </text>
            <rect x={showDone ? 65 + 5 * 20 + 50 : 65 + Math.min(s.iter, 5) * 20} y="526" width="8" height="15" fill="#34d399" className="wl-blink" />

            {/* 04 FLOW STRUCTURE */}
            <text x="490" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="490" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="490" y="219" width="440" height="365" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="510" y="243" fontSize="11" fill="#f59e0b" fontWeight="bold" letterSpacing="1">HOW WHILE LOOP WORKS</text>

            {/* Iteration counter */}
            <rect x="830" y="230" width="90" height="22" rx="6" fill="#422006" stroke="#f59e0b" strokeWidth="1" />
            <text x="875" y="245" textAnchor="middle" fontSize="10" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New',monospace"
                style={{ transition: 'all .3s' }}>iter {Math.min(s.iter, 5)}/5</text>

            {/* START */}
            <rect x="670" y="258" width="80" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'start' ? "#38bdf8" : "#64748b"} strokeWidth="1.5" />
            <text x="710" y="276" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold">START</text>
            <line x1="710" y1="286" x2="710" y2="308" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#wlAS)" />

            {/* Init: count = 0 */}
            <rect x="650" y="312" width="120" height="32" rx="6" fill="#1e293b" stroke={s.phase === 'init' ? "#38bdf8" : "#38bdf8"} strokeWidth="1.5" />
            <text x="710" y="332" textAnchor="middle" fontSize="11" fill="#38bdf8" fontFamily="'Courier New',monospace" fontWeight="bold">count = 0</text>
            <text x="780" y="332" fontSize="9" fill="#64748b">(init)</text>
            <line x1="710" y1="344" x2="710" y2="368" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#wlAS)" />

            {/* Condition diamond: count < 5? */}
            <g className="wl-glow-d">
                <polygon points="710,370 790,408 710,446 630,408" fill={s.phase === 'fail' ? "#7f1d1d" : "#422006"}
                    stroke={s.phase === 'fail' ? "#f87171" : "#f59e0b"} strokeWidth="2" style={{ transition: 'all .3s' }} />
                <text x="710" y="404" textAnchor="middle" fontSize="11" fill={s.phase === 'fail' ? "#fca5a5" : "#f59e0b"} fontWeight="bold">{"count < 5 ?"}</text>
                <text x="710" y="418" textAnchor="middle" fontSize="9" fill="#fde68a">condition</text>
            </g>

            {/* TRUE branch */}
            <line x1="710" y1="446" x2="710" y2="474" stroke="#34d399" strokeWidth="2" markerEnd="url(#wlAG)" />
            <rect x="691" y="448" width="48" height="18" rx="9" fill="#064e3b" />
            <text x="715" y="461" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold" className="wl-pulse">TRUE</text>

            {/* Body: print(count) */}
            <rect x="645" y="478" width="130" height="44" rx="6" fill={s.phase === 'body' ? "#065f46" : "#064e3b"}
                stroke="#34d399" strokeWidth="1.5" filter="url(#wlGlowSm)" style={{ transition: 'fill .3s' }} />
            <text x="710" y="498" textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="bold">loop body</text>
            <text x="710" y="514" textAnchor="middle" fontSize="10" fill="#86efac" fontFamily="'Courier New',monospace">print(count)</text>

            {/* Arrow → increment */}
            <line x1="710" y1="522" x2="710" y2="540" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#wlAP)" />

            {/* Increment: count += 1 */}
            <rect x="650" y="544" width="120" height="28" rx="6" fill={s.phase === 'incr' ? "#78350f" : "#422006"}
                stroke="#f59e0b" strokeWidth="1.5" style={{ transition: 'fill .3s' }} />
            <text x="710" y="562" textAnchor="middle" fontSize="11" fill="#fbbf24" fontFamily="'Courier New',monospace" fontWeight="bold">count += 1</text>

            {/* Loopback arrow */}
            <line x1="770" y1="558" x2="820" y2="558" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" className="wl-loop-arrow" />
            <line x1="820" y1="558" x2="820" y2="408" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" className="wl-loop-arrow" />
            <line x1="820" y1="408" x2="793" y2="408" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#wlAP)" className="wl-loop-arrow" />
            <text x="830" y="486" fontSize="9" fill="#f59e0b" fontWeight="bold" className="wl-pulse2">RE-CHECK</text>

            {/* FALSE branch */}
            <line x1="630" y1="408" x2="570" y2="408" stroke="#f87171" strokeWidth="2" />
            <line x1="570" y1="408" x2="570" y2="548" stroke="#f87171" strokeWidth="2" markerEnd="url(#wlAR)" />
            <rect x="559" y="390" width="52" height="18" rx="9" fill="#7f1d1d" />
            <text x="585" y="403" textAnchor="middle" fontSize="10" fill="#fca5a5" fontWeight="bold" className="wl-pulse2">FALSE</text>

            {/* CONTINUE */}
            <rect x="525" y="552" width="90" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'end' ? "#34d399" : "#64748b"} strokeWidth="1.5" />
            <text x="570" y="570" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>

            {/* ⚠ Warning callout: infinite loop danger */}
            <rect x="510" y="260" width="150" height="34" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1" opacity=".7" />
            <text x="518" y="275" fontSize="9" fill="#fca5a5" fontWeight="bold">⚠ Without count += 1</text>
            <text x="518" y="288" fontSize="9" fill="#fca5a5">→ infinite loop!</text>

            {/* TRAVELING ORB */}
            <Orb x={s.x} y={s.y} val={s.val} phase={s.phase} />

            {/* 05 KEY RULES */}
            <text x="30" y="610" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="30" y1="613" x2="930" y2="613" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="624" width="290" height="48" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="30" y="624" width="5" height="48" rx="2" fill="#f59e0b" />
            <text x="50" y="642" fontSize="12" fill="#fde68a" fontWeight="bold">Condition checked first</text>
            <text x="50" y="660" fontSize="11" fill="#94a3b8">Body runs only if condition is True</text>
            <rect x="335" y="624" width="290" height="48" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="335" y="624" width="5" height="48" rx="2" fill="#ef4444" />
            <text x="355" y="642" fontSize="12" fill="#fca5a5" fontWeight="bold">Update the condition!</text>
            <text x="355" y="660" fontSize="11" fill="#94a3b8">Otherwise → infinite loop (crash)</text>
            <rect x="640" y="624" width="290" height="48" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="640" y="624" width="5" height="48" rx="2" fill="#34d399" />
            <text x="660" y="642" fontSize="12" fill="#86efac" fontWeight="bold">Body = indented 4 spaces</text>
            <text x="660" y="660" fontSize="11" fill="#94a3b8">All loop statements must be indented</text>

            {/* 06 SYNTAX REFERENCE */}
            <text x="30" y="706" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="30" y1="709" x2="930" y2="709" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="718" width="900" height="88" rx="8" fill="url(#wlBoxGrad)" stroke="#f59e0b" strokeWidth="2" filter="url(#wlGlowSm)" />
            <text x="50" y="744" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">while</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">condition</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="50" y="764" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># loop body (runs while True)</tspan>
            </text>
            <text x="50" y="790" fontSize="14" fontFamily="'Courier New',monospace">
                <tspan fill="#64748b" fontStyle="italic"># code after loop (runs when condition becomes False)</tspan>
            </text>
            <line x1="500" y1="744" x2="560" y2="744" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 3" />
            <text x="570" y="748" fontSize="11" fill="#f59e0b">← re-evaluated before each iteration</text>
            <line x1="500" y1="764" x2="560" y2="764" stroke="#34d399" strokeWidth="1" strokeDasharray="4 3" />
            <text x="570" y="768" fontSize="11" fill="#34d399">← runs while condition is True</text>
            <line x1="500" y1="790" x2="560" y2="790" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
            <text x="570" y="794" fontSize="11" fill="#94a3b8">← resumes after condition becomes False</text>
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
            <text x="210" y="70" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" letterSpacing="2">WHILE LOOP</text>
            <text x="210" y="92" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · conditional iteration</text>
            <line x1="40" y1="102" x2="380" y2="102" stroke="url(#wlLineGrad)" strokeWidth="1" />

            {/* 01 DEFINITION */}
            <text x="14" y="130" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="135" x2="406" y2="135" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="143" width="392" height="76" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="14" y="143" width="5" height="76" rx="2" fill="#f59e0b" />
            <text x="26" y="164" fontSize="12" fill="#f59e0b" fontFamily="'Courier New',monospace">def:</text>
            <text x="60" y="164" fontSize="12" fill="#e2e8f0">The while loop</text>
            <text x="26" y="182" fontSize="12" fill="#fbbf24" fontWeight="bold">repeats while condition is True</text>
            <text x="26" y="204" fontSize="11" fill="#94a3b8">Must </text>
            <text x="56" y="204" fontSize="11" fill="#ef4444" fontWeight="bold">update condition</text>
            <text x="175" y="204" fontSize="11" fill="#94a3b8"> to avoid infinite loops.</text>

            {/* 02 CODE EDITOR */}
            <text x="14" y="248" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · PYTHON CODE</text>
            <line x1="14" y1="253" x2="406" y2="253" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="261" width="392" height="260" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="261" width="392" height="32" rx="8" fill="#1e293b" />
            <rect x="14" y="281" width="392" height="12" fill="#1e293b" />
            <circle cx="32" cy="277" r="6" fill="#ef4444" /><circle cx="50" cy="277" r="6" fill="#f59e0b" /><circle cx="68" cy="277" r="6" fill="#10b981" />
            <text x="210" y="281" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="500">while_loop.py</text>
            {hlLine === 3 && <rect x="20" y="346" width="380" height="18" rx="3" fill={s.phase === 'fail' ? "#7f1d1d" : "#422006"} opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 4 && <rect x="20" y="368" width="380" height="18" rx="3" fill="#064e3b" opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 5 && <rect x="20" y="390" width="380" height="18" rx="3" fill="#422006" opacity=".5" style={{ transition: 'all .3s' }} />}
            {hlLine === 7 && <rect x="20" y="434" width="380" height="18" rx="3" fill="#422006" opacity=".5" style={{ transition: 'all .3s' }} />}
            {[312, 334, 356, 378, 400, 422, 444, 466, 488].map((y, i) => <text key={i} x="28" y={y} fontSize="11" fill="#475569" fontFamily="'Courier New',monospace">{i + 1}</text>)}
            <text x="48" y="312" fontSize="12" fill="#64748b" fontFamily="'Courier New',monospace"># Count from 0 to 4</text>
            <text x="48" y="334" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#fbbf24">0</tspan>
            </text>
            <text x="48" y="356" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">while</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#34d399">{"<"}</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#fbbf24">5</tspan><tspan fill="#e2e8f0">:</tspan>
            </text>
            <text x="80" y="378" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="80" y="400" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#38bdf8">count</tspan><tspan fill="#e2e8f0"> += </tspan><tspan fill="#fbbf24">1</tspan>
            </text>
            <text x="48" y="422" fontSize="13" fontFamily="'Courier New',monospace"> </text>
            <text x="48" y="444" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#a5f3fc">"Done!"</tspan><tspan fill="#e2e8f0">)</tspan>
            </text>
            <text x="48" y="466" fontSize="13" fontFamily="'Courier New',monospace"> </text>
            <text x="48" y="488" fontSize="13" fontFamily="'Courier New',monospace"> </text>
            <rect x="64" y="367" width="3" height="14" rx="1" fill="#f59e0b" opacity=".4" />
            <rect x="64" y="389" width="3" height="14" rx="1" fill="#f59e0b" opacity=".4" />

            {/* 03 TERMINAL */}
            <text x="14" y="548" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · TERMINAL OUTPUT</text>
            <line x1="14" y1="553" x2="406" y2="553" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="561" width="392" height="60" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="581" fontSize="13" fill="#64748b" fontFamily="'Courier New',monospace">$</text>
            {outputLines.map((v, i) => <text key={v} x={44 + i * 20} y="581" fontSize="13" fill="#34d399" fontFamily="'Courier New',monospace">{v}</text>)}
            {showDone && <text x={44 + Math.min(s.iter, 5) * 20} y="581" fontSize="13" fill="#e2e8f0" fontFamily="'Courier New',monospace">Done!</text>}
            <rect x={showDone ? 44 + 5 * 20 + 50 : 44 + Math.min(s.iter, 5) * 20} y="571" width="8" height="14" fill="#34d399" className="wl-blink" />

            {/* 04 FLOW STRUCTURE */}
            <text x="14" y="656" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · FLOW STRUCTURE</text>
            <line x1="14" y1="661" x2="406" y2="661" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="669" width="392" height="460" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="30" y="693" fontSize="11" fill="#f59e0b" fontWeight="bold" letterSpacing="1">HOW WHILE LOOP WORKS</text>
            <rect x="290" y="680" width="90" height="22" rx="6" fill="#422006" stroke="#f59e0b" strokeWidth="1" />
            <text x="335" y="695" textAnchor="middle" fontSize="10" fill="#fbbf24" fontWeight="bold" fontFamily="'Courier New',monospace">iter {Math.min(s.iter, 5)}/5</text>

            {/* Warning */}
            <rect x="30" y="706" width="160" height="30" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1" opacity=".7" />
            <text x="38" y="720" fontSize="9" fill="#fca5a5" fontWeight="bold">⚠ Must update condition</text>
            <text x="38" y="730" fontSize="9" fill="#fca5a5">→ or infinite loop!</text>

            {/* START */}
            <rect x="170" y="748" width="80" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'start' ? "#38bdf8" : "#64748b"} strokeWidth="1.5" />
            <text x="210" y="766" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold">START</text>
            <line x1="210" y1="776" x2="210" y2="796" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#wlAS)" />

            {/* Init */}
            <rect x="150" y="800" width="120" height="28" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="210" y="818" textAnchor="middle" fontSize="11" fill="#38bdf8" fontFamily="'Courier New',monospace" fontWeight="bold">count = 0</text>
            <line x1="210" y1="828" x2="210" y2="848" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#wlAS)" />

            {/* Condition */}
            <g className="wl-glow-d">
                <polygon points="210,852 280,898 210,944 140,898" fill={s.phase === 'fail' ? "#7f1d1d" : "#422006"}
                    stroke={s.phase === 'fail' ? "#f87171" : "#f59e0b"} strokeWidth="2" style={{ transition: 'all .3s' }} />
                <text x="210" y="895" textAnchor="middle" fontSize="10" fill={s.phase === 'fail' ? "#fca5a5" : "#f59e0b"} fontWeight="bold">{"count < 5 ?"}</text>
                <text x="210" y="909" textAnchor="middle" fontSize="9" fill="#fde68a">condition</text>
            </g>

            {/* TRUE */}
            <line x1="210" y1="944" x2="210" y2="958" stroke="#34d399" strokeWidth="2" markerEnd="url(#wlAG)" />
            <rect x="191" y="930" width="48" height="18" rx="9" fill="#064e3b" />
            <text x="215" y="943" textAnchor="middle" fontSize="10" fill="#34d399" fontWeight="bold" className="wl-pulse">TRUE</text>

            {/* Body */}
            <rect x="145" y="962" width="130" height="44" rx="6" fill={s.phase === 'body' ? "#065f46" : "#064e3b"}
                stroke="#34d399" strokeWidth="1.5" filter="url(#wlGlowSm)" style={{ transition: 'fill .3s' }} />
            <text x="210" y="982" textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="bold">loop body</text>
            <text x="210" y="998" textAnchor="middle" fontSize="9" fill="#86efac" fontFamily="'Courier New',monospace">print(count)</text>
            <line x1="210" y1="1006" x2="210" y2="1022" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#wlAP)" />

            {/* Increment */}
            <rect x="150" y="1026" width="120" height="28" rx="6" fill={s.phase === 'incr' ? "#78350f" : "#422006"}
                stroke="#f59e0b" strokeWidth="1.5" style={{ transition: 'fill .3s' }} />
            <text x="210" y="1044" textAnchor="middle" fontSize="11" fill="#fbbf24" fontFamily="'Courier New',monospace" fontWeight="bold">count += 1</text>

            {/* Loopback */}
            <line x1="270" y1="1040" x2="310" y2="1040" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" className="wl-loop-arrow" />
            <line x1="310" y1="1040" x2="310" y2="898" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" className="wl-loop-arrow" />
            <line x1="310" y1="898" x2="282" y2="898" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#wlAP)" className="wl-loop-arrow" />
            <text x="318" y="972" fontSize="9" fill="#f59e0b" fontWeight="bold" className="wl-pulse2">RE-CHECK</text>

            {/* FALSE */}
            <line x1="140" y1="898" x2="80" y2="898" stroke="#f87171" strokeWidth="2" />
            <line x1="80" y1="898" x2="80" y2="1072" stroke="#f87171" strokeWidth="2" markerEnd="url(#wlAR)" />
            <rect x="62" y="880" width="52" height="18" rx="9" fill="#7f1d1d" />
            <text x="88" y="893" textAnchor="middle" fontSize="10" fill="#fca5a5" fontWeight="bold" className="wl-pulse2">FALSE</text>

            {/* CONTINUE */}
            <rect x="38" y="1076" width="90" height="28" rx="14" fill="#1e293b" stroke={s.phase === 'end' ? "#34d399" : "#64748b"} strokeWidth="1.5" />
            <text x="83" y="1094" textAnchor="middle" fontSize="11" fill="#94a3b8" fontWeight="bold">CONTINUE</text>

            {/* TRAVELING ORB */}
            <Orb x={s.x} y={s.y} val={s.val} phase={s.phase} />

            {/* 05 KEY RULES */}
            <text x="14" y="1164" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">05 · KEY RULES</text>
            <line x1="14" y1="1169" x2="406" y2="1169" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="1177" width="392" height="42" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="14" y="1177" width="5" height="42" rx="2" fill="#f59e0b" />
            <text x="30" y="1194" fontSize="11" fill="#fde68a" fontWeight="bold">Condition checked first</text>
            <text x="30" y="1210" fontSize="10" fill="#94a3b8">Body runs only if condition is True</text>
            <rect x="14" y="1228" width="392" height="42" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.5" />
            <rect x="14" y="1228" width="5" height="42" rx="2" fill="#ef4444" />
            <text x="30" y="1245" fontSize="11" fill="#fca5a5" fontWeight="bold">Update the condition!</text>
            <text x="30" y="1261" fontSize="10" fill="#94a3b8">Otherwise → infinite loop (crash)</text>
            <rect x="14" y="1279" width="392" height="42" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
            <rect x="14" y="1279" width="5" height="42" rx="2" fill="#34d399" />
            <text x="30" y="1296" fontSize="11" fill="#86efac" fontWeight="bold">Body = indented 4 spaces</text>
            <text x="30" y="1312" fontSize="10" fill="#94a3b8">All loop statements must be indented</text>

            {/* 06 SYNTAX */}
            <text x="14" y="1356" fontSize="12" fill="#64748b" fontWeight="bold" letterSpacing="2">06 · SYNTAX REFERENCE</text>
            <line x1="14" y1="1361" x2="406" y2="1361" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="1369" width="392" height="88" rx="8" fill="url(#wlBoxGrad)" stroke="#f59e0b" strokeWidth="2" filter="url(#wlGlowSm)" />
            <text x="30" y="1394" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#c084fc" fontWeight="bold">while</tspan><tspan fill="#e2e8f0"> </tspan><tspan fill="#38bdf8" fontStyle="italic">condition</tspan><tspan fill="#fbbf24" fontWeight="bold">:</tspan>
            </text>
            <text x="30" y="1414" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#e2e8f0">    </tspan><tspan fill="#64748b" fontStyle="italic"># body (runs while True)</tspan>
            </text>
            <text x="30" y="1440" fontSize="13" fontFamily="'Courier New',monospace">
                <tspan fill="#64748b" fontStyle="italic"># after loop (False)</tspan>
            </text>
            <text x="260" y="1394" fontSize="10" fill="#f59e0b">← re-evaluated each time</text>
            <text x="260" y="1414" fontSize="10" fill="#34d399">← runs while True</text>
            <text x="260" y="1440" fontSize="10" fill="#94a3b8">← resumes after False</text>
        </g>
    );
}
