"use client";

import { useState, useEffect } from 'react';

/* ─────────────────────────────────────────────────────────
   Desktop SVG  (900 × 750)
   Timeline:  x=10 → x=20 → wire moves → garbage collected
   ───────────────────────────────────────────────────────── */

const DesktopSVG = () => {
    return (
        <svg viewBox="0 0 900 750" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="ra-grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.2} />
                </pattern>

                {/* Glows */}
                <filter id="ra-glow-violet">
                    <feDropShadow dx={0} dy={0} stdDeviation={10} floodColor="#8b5cf6" floodOpacity={0.5} />
                </filter>
                <filter id="ra-glow-emerald">
                    <feDropShadow dx={0} dy={0} stdDeviation={10} floodColor="#10b981" floodOpacity={0.5} />
                </filter>
                <filter id="ra-glow-cyan">
                    <feDropShadow dx={0} dy={0} stdDeviation={10} floodColor="#06b6d4" floodOpacity={0.5} />
                </filter>
                <filter id="ra-glow-red">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#ef4444" floodOpacity={0.4} />
                </filter>
                <filter id="ra-shadow">
                    <feDropShadow dx={0} dy={4} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.12} />
                </filter>

                {/* Gradients */}
                <linearGradient id="ra-val-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#064e3b" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ra-val2-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#083344" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ra-var-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2e1065" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ra-wire1-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <linearGradient id="ra-wire2-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
            </defs>

            <style>{`
                /* ── PHASE 1: x = 10 setup (0-2s) ── */
                @keyframes ra-appear {
                    0%   { opacity:0; transform:scale(0.5); }
                    60%  { opacity:1; transform:scale(1.08); }
                    100% { opacity:1; transform:scale(1); }
                }
                @keyframes ra-slide-in {
                    0%   { opacity:0; transform:translateX(-50px); }
                    100% { opacity:1; transform:translateX(0); }
                }
                @keyframes ra-wire-draw {
                    0%   { stroke-dashoffset:300; opacity:0; }
                    20%  { opacity:1; }
                    100% { stroke-dashoffset:0; opacity:1; }
                }

                /* ── PHASE 2: x = 20 code appears (3s) ── */
                @keyframes ra-code-highlight {
                    0%   { opacity:0; transform:translateY(6px); }
                    100% { opacity:1; transform:translateY(0); }
                }

                /* ── PHASE 3: New value 20 materialises (3.5-4.5s) ── */
                @keyframes ra-new-burst {
                    0%   { opacity:0; transform:scale(0); }
                    40%  { opacity:1; transform:scale(1.15); }
                    70%  { transform:scale(0.95); }
                    100% { opacity:1; transform:scale(1); }
                }
                @keyframes ra-ring-expand {
                    0%   { r:0; opacity:0.7; stroke-width:3; }
                    100% { r:90; opacity:0; stroke-width:1; }
                }
                @keyframes ra-text-pop {
                    0%   { opacity:0; transform:translateY(8px) scale(0.8); }
                    50%  { opacity:1; transform:translateY(-2px) scale(1.05); }
                    100% { opacity:1; transform:translateY(0) scale(1); }
                }

                /* ── PHASE 4: Wire unplugs & reconnects (5-6s) ── */
                @keyframes ra-wire-fade {
                    0%   { opacity:1; }
                    40%  { opacity:0.3; stroke:rgb(148,163,184); }
                    100% { opacity:0; }
                }
                @keyframes ra-wire2-draw {
                    0%   { stroke-dashoffset:350; opacity:0; }
                    20%  { opacity:1; }
                    100% { stroke-dashoffset:0; opacity:1; }
                }
                @keyframes ra-plug-spark {
                    0%   { opacity:0; r:2; }
                    30%  { opacity:1; r:8; }
                    100% { opacity:0; r:16; }
                }

                /* ── PHASE 5: Garbage collection (6.5-8s) ── */
                @keyframes ra-gray-out {
                    0%   { opacity:1; filter:none; }
                    100% { opacity:0.5; filter:grayscale(1) brightness(0.6); }
                }
                @keyframes ra-gc-text {
                    0%   { opacity:0; transform:translateY(6px); }
                    100% { opacity:1; transform:translateY(0); }
                }
                @keyframes ra-cross-draw {
                    0%   { stroke-dashoffset:200; }
                    100% { stroke-dashoffset:0; }
                }

                /* ── Continuous ── */
                @keyframes ra-float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
                @keyframes ra-pulse  { 0%,100%{opacity:0.4} 50%{opacity:0.9} }

                /* Phase classes */
                .ra-p1-val10   { animation: ra-appear 0.8s cubic-bezier(.17,.67,.35,1.2) 0.3s both; }
                .ra-p1-varx    { animation: ra-slide-in 0.6s ease-out 1.2s both; }
                .ra-p1-wire1   { animation: ra-wire-draw 0.7s ease-out 1.8s both; stroke-dasharray:300; stroke-dashoffset:300; }
                .ra-p1-code    { animation: ra-code-highlight 0.5s ease-out 0.8s both; }

                .ra-p2-code    { animation: ra-code-highlight 0.5s ease-out 3.2s both; }
                .ra-p2-arrow   { animation: ra-text-pop 0.4s ease-out 3.0s both; }

                .ra-p3-val20   { animation: ra-new-burst 0.9s cubic-bezier(.17,.67,.35,1.2) 3.8s both; }
                .ra-p3-ring    { animation: ra-ring-expand 0.8s ease-out 3.9s both; }
                .ra-p3-label   { animation: ra-text-pop 0.5s ease-out 4.4s both; }

                .ra-p4-wire1-die { animation: ra-wire-fade 0.7s ease-out 5.2s both; }
                .ra-p4-wire2     { animation: ra-wire2-draw 0.8s ease-out 5.6s both; stroke-dasharray:350; stroke-dashoffset:350; }
                .ra-p4-spark     { animation: ra-plug-spark 0.5s ease-out 5.5s both; }

                .ra-p5-gray    { animation: ra-gray-out 0.8s ease-out 6.8s both; }
                .ra-p5-gc      { animation: ra-gc-text 0.6s ease-out 7.2s both; }
                .ra-p5-cross   { animation: ra-cross-draw 0.5s ease-out 7.0s both; stroke-dasharray:200; stroke-dashoffset:200; }

                .ra-float-1 { animation: ra-float 5s ease-in-out infinite; }
                .ra-float-2 { animation: ra-float 5s ease-in-out 2s infinite; }

                .ra-title   { font-size:32px; font-weight:800; fill:#0f172a; font-family:system-ui,sans-serif; }
                .ra-sub     { font-size:16px; fill:#64748b; font-family:system-ui,sans-serif; }
                .ra-mono    { font-family:'Courier New',monospace; }
                .ra-binary  { font-size:11px; fill:#cbd5e1; font-family:'Courier New',monospace; opacity:0.25; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#ra-grid-d)" />

            {/* Title */}
            <text x={450} y={48} textAnchor="middle" className="ra-title">{"Reassigning Variables"}</text>
            <text x={450} y={76} textAnchor="middle" className="ra-sub">{"When you reassign, the label moves — it does not change the old value"}</text>

            {/* ═══════════════════════════════════════════════════
                MEMORY REGION BACKGROUND
               ═══════════════════════════════════════════════════ */}
            <rect x={360} y={100} width={510} height={460} rx={20} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.5} strokeDasharray="8 4" />
            <text x={615} y={125} textAnchor="middle" fontSize={12} fontWeight={700} fill="#94a3b8" fontFamily="system-ui,sans-serif" letterSpacing={2}>
                {"COMPUTER MEMORY"}
            </text>

            {/* ═══════════════════════════════════════════════════
                VARIABLE LABEL "x" (left side)
               ═══════════════════════════════════════════════════ */}
            <g className="ra-p1-varx">
                <rect x={80} y={265} width={140} height={110} rx={20} fill="url(#ra-var-grad)" stroke="#8b5cf6" strokeWidth={3} filter="url(#ra-glow-violet)" />
                <rect x={92} y={277} width={116} height={86} rx={14} fill="none" stroke="#8b5cf6" strokeWidth={1} strokeDasharray="5 3" opacity={0.25} />
                <text x={150} y={330} textAnchor="middle" className="ra-mono" fontSize={48} fontWeight={800} fill="#c4b5fd">
                    {"x"}
                </text>
                <rect x={110} y={355} width={80} height={20} rx={6} fill="#2e1065" stroke="#8b5cf6" strokeWidth={1} opacity={0.5} />
                <text x={150} y={369} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c4b5fd" fontFamily="system-ui,sans-serif" opacity={0.8}>
                    {"VARIABLE"}
                </text>
            </g>

            {/* ═══════════════════════════════════════════════════
                VALUE 10 (upper right in memory)
               ═══════════════════════════════════════════════════ */}
            <g className="ra-p5-gray">
                <g className="ra-p1-val10" style={{ transformOrigin: '540px 230px' }}>
                    <rect x={470} y={160} width={140} height={140} rx={18} fill="url(#ra-val-grad)" stroke="#10b981" strokeWidth={2.5} filter="url(#ra-glow-emerald)" />
                    <rect x={482} y={172} width={116} height={116} rx={12} fill="none" stroke="#10b981" strokeWidth={1} strokeDasharray="4 3" opacity={0.2} />
                    {/* Address */}
                    <rect x={490} y={170} width={52} height={18} rx={5} fill="#10b981" opacity={0.15} />
                    <text x={516} y={183} textAnchor="middle" className="ra-mono" fontSize={10} fontWeight={700} fill="#10b981" opacity={0.7}>{"0x2A"}</text>
                    {/* Value */}
                    <text x={540} y={252} textAnchor="middle" className="ra-mono" fontSize={50} fontWeight={800} fill="#6ee7b7">
                        {"10"}
                    </text>
                    {/* Badge */}
                    <rect x={500} y={278} width={80} height={18} rx={6} fill="#064e3b" stroke="#10b981" strokeWidth={1} opacity={0.5} />
                    <text x={540} y={291} textAnchor="middle" fontSize={10} fontWeight={700} fill="#6ee7b7" fontFamily="system-ui,sans-serif" opacity={0.7}>{"OBJECT"}</text>
                </g>
            </g>

            {/* Red X cross over old value (Phase 5) */}
            <g className="ra-p5-gc" opacity={0}>
                <line x1={480} y1={170} x2={600} y2={290} stroke="#ef4444" strokeWidth={3.5} strokeLinecap="round" className="ra-p5-cross" />
                <line x1={600} y1={170} x2={480} y2={290} stroke="#ef4444" strokeWidth={3.5} strokeLinecap="round" className="ra-p5-cross" />
            </g>

            {/* Garbage Collected label (Phase 5) */}
            <g className="ra-p5-gc" opacity={0}>
                <rect x={455} y={305} width={170} height={30} rx={8} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} filter="url(#ra-glow-red)" />
                <text x={540} y={325} textAnchor="middle" fontSize={11} fontWeight={800} fill="#dc2626" fontFamily="system-ui,sans-serif" letterSpacing={0.5}>
                    {"🗑 GARBAGE COLLECTED"}
                </text>
            </g>

            {/* ═══════════════════════════════════════════════════
                VALUE 20 (lower right in memory — different spot!)
               ═══════════════════════════════════════════════════ */}

            {/* Burst ring */}
            <circle cx={740} cy={400} className="ra-p3-ring" fill="none" stroke="#06b6d4" strokeWidth={2.5} opacity={0} />

            {/* "New Object Created!" label */}
            <g className="ra-p3-label" opacity={0}>
                <rect x={650} y={340} width={180} height={28} rx={8} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={740} y={359} textAnchor="middle" fontSize={12} fontWeight={800} fill="#059669" fontFamily="system-ui,sans-serif">
                    {"✨ New Object Created!"}
                </text>
            </g>

            <g className="ra-p3-val20" style={{ transformOrigin: '740px 400px' }}>
                <rect x={670} y={370} width={140} height={140} rx={18} fill="url(#ra-val2-grad)" stroke="#06b6d4" strokeWidth={2.5} filter="url(#ra-glow-cyan)" />
                <rect x={682} y={382} width={116} height={116} rx={12} fill="none" stroke="#06b6d4" strokeWidth={1} strokeDasharray="4 3" opacity={0.2} />
                {/* Address — different! */}
                <rect x={690} y={380} width={52} height={18} rx={5} fill="#06b6d4" opacity={0.15} />
                <text x={716} y={393} textAnchor="middle" className="ra-mono" fontSize={10} fontWeight={700} fill="#06b6d4" opacity={0.7}>{"0x7F"}</text>
                {/* Value */}
                <text x={740} y={462} textAnchor="middle" className="ra-mono" fontSize={50} fontWeight={800} fill="#67e8f9">
                    {"20"}
                </text>
                {/* Badge */}
                <rect x={700} y={488} width={80} height={18} rx={6} fill="#083344" stroke="#06b6d4" strokeWidth={1} opacity={0.5} />
                <text x={740} y={501} textAnchor="middle" fontSize={10} fontWeight={700} fill="#67e8f9" fontFamily="system-ui,sans-serif" opacity={0.7}>{"OBJECT"}</text>
            </g>

            {/* ═══════════════════════════════════════════════════
                WIRE 1: x → 10  (appears Phase 1, dies Phase 4)
               ═══════════════════════════════════════════════════ */}
            <g className="ra-p4-wire1-die">
                <path d="M 220 320 C 320 320, 400 230, 470 230"
                    fill="none" stroke="url(#ra-wire1-grad)" strokeWidth={3.5} strokeLinecap="round"
                    className="ra-p1-wire1"
                />
                {/* Plug dot at value end */}
                <circle cx={470} cy={230} r={6} fill="#10b981" className="ra-p1-wire1" opacity={0}>
                    <animate attributeName="opacity" values="0;0.8;0.5" dur="0.5s" begin="2.5s" fill="freeze" />
                </circle>
            </g>

            {/* Spark when wire unplugs */}
            <circle cx={470} cy={230} r={2} fill="#f59e0b" className="ra-p4-spark" opacity={0} />
            <circle cx={470} cy={230} r={2} fill="#ef4444" className="ra-p4-spark" opacity={0} style={{ animationDelay: '5.6s' }} />

            {/* ═══════════════════════════════════════════════════
                WIRE 2: x → 20  (appears Phase 4)
               ═══════════════════════════════════════════════════ */}
            <path d="M 220 320 C 350 320, 550 440, 670 440"
                fill="none" stroke="url(#ra-wire2-grad)" strokeWidth={3.5} strokeLinecap="round"
                className="ra-p4-wire2"
            />
            {/* Plug dot at new value */}
            <circle cx={670} cy={440} r={6} fill="#06b6d4" opacity={0}>
                <animate attributeName="opacity" values="0;0;0.8" dur="0.3s" begin="6.2s" fill="freeze" />
            </circle>

            {/* Travelling energy on wire 2 */}
            <circle r={4} fill="#06b6d4" opacity={0}>
                <animate attributeName="opacity" values="0;0.9;0" dur="1.5s" begin="6.5s" repeatCount="indefinite" />
                <animateMotion dur="1.5s" begin="6.5s" repeatCount="indefinite" path="M220,320 C350,320 550,440 670,440" />
            </circle>

            {/* ═══════════════════════════════════════════════════
                CODE PANEL (bottom left)
               ═══════════════════════════════════════════════════ */}
            {/* Code line 1: x = 10 */}
            <g className="ra-p1-code">
                <rect x={60} y={450} width={240} height={48} rx={14} fill="#0f172a" stroke="#334155" strokeWidth={1.5} filter="url(#ra-shadow)" />
                <text x={80} y={411} textAnchor="start" fontSize={11} fontWeight={700} fill="#94a3b8" fontFamily="system-ui,sans-serif">{"LINE 1"}</text>
                <text x={180} y={481} textAnchor="middle" className="ra-mono" fontSize={20} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#6ee7b7">{"10"}</tspan>
                </text>
            </g>

            {/* Arrow between code lines */}
            <g className="ra-p2-arrow" opacity={0}>
                <text x={180} y={520} textAnchor="middle" fontSize={18} fill="#f59e0b">{"▼"}</text>
            </g>

            {/* Code line 2: x = 20 */}
            <g className="ra-p2-code" opacity={0}>
                <rect x={60} y={535} width={240} height={48} rx={14} fill="#0f172a" stroke="#f59e0b" strokeWidth={2} filter="url(#ra-shadow)" />
                <text x={80} y={525} textAnchor="start" fontSize={11} fontWeight={700} fill="#f59e0b" fontFamily="system-ui,sans-serif">{"LINE 2  ★"}</text>
                <text x={180} y={566} textAnchor="middle" className="ra-mono" fontSize={20} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#67e8f9">{"20"}</tspan>
                </text>
            </g>

            {/* ═══════════════════════════════════════════════════
                EXPLANATION CARDS (bottom)
               ═══════════════════════════════════════════════════ */}
            <g className="ra-p3-label" style={{ animationDelay: '5.0s' }} opacity={0}>
                <rect x={60} y={615} width={260} height={55} rx={12} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
                <text x={190} y={640} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e40af" fontFamily="system-ui,sans-serif">
                    {"The label x moves, not the data"}
                </text>
                <text x={190} y={658} textAnchor="middle" fontSize={11} fill="#3b82f6" fontFamily="system-ui,sans-serif">
                    {"x now points to 20 at a new address"}
                </text>
            </g>

            <g className="ra-p5-gc" opacity={0} style={{ animationDelay: '7.4s' }}>
                <rect x={360} y={615} width={260} height={55} rx={12} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} />
                <text x={490} y={640} textAnchor="middle" fontSize={13} fontWeight={700} fill="#991b1b" fontFamily="system-ui,sans-serif">
                    {"Old 10 has no label → deleted"}
                </text>
                <text x={490} y={658} textAnchor="middle" fontSize={11} fill="#dc2626" fontFamily="system-ui,sans-serif">
                    {"Python garbage-collects unused data"}
                </text>
            </g>

            {/* Summary bar */}
            <g className="ra-p5-gc" style={{ animationDelay: '8.0s' }} opacity={0}>
                <rect x={130} y={695} width={640} height={40} rx={12} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={450} y={721} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155" fontFamily="system-ui,sans-serif">
                    {"Reassignment creates a new object  →  moves the label  →  old object is cleaned up"}
                </text>
            </g>

            {/* Floating binary */}
            <text x={400} y={570} className="ra-binary ra-float-1">{"01101001"}</text>
            <text x={800} y={160} className="ra-binary ra-float-2">{"10010110"}</text>
        </svg>
    );
};


/* ─────────────────────────────────────────────────────────
   Mobile SVG  (400 × 1050)
   ───────────────────────────────────────────────────────── */

const MobileSVG = () => {
    return (
        <svg viewBox="0 0 400 1050" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="ra-grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.2} />
                </pattern>
                <filter id="ra-glow-violet-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={7} floodColor="#8b5cf6" floodOpacity={0.5} />
                </filter>
                <filter id="ra-glow-emerald-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={7} floodColor="#10b981" floodOpacity={0.5} />
                </filter>
                <filter id="ra-glow-cyan-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={7} floodColor="#06b6d4" floodOpacity={0.5} />
                </filter>
                <filter id="ra-glow-red-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#ef4444" floodOpacity={0.35} />
                </filter>
                <linearGradient id="ra-val-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#064e3b" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ra-val2-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#083344" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ra-var-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2e1065" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ra-wire1-grad-m" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <linearGradient id="ra-wire2-grad-m" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
            </defs>

            <style>{`
                @keyframes ra-appear-m {
                    0%   { opacity:0; transform:scale(0.5); }
                    60%  { opacity:1; transform:scale(1.06); }
                    100% { opacity:1; transform:scale(1); }
                }
                @keyframes ra-slide-m {
                    0%   { opacity:0; transform:translateY(-30px); }
                    100% { opacity:1; transform:translateY(0); }
                }
                @keyframes ra-wire-draw-m {
                    0%   { stroke-dashoffset:200; opacity:0; }
                    20%  { opacity:1; }
                    100% { stroke-dashoffset:0; opacity:1; }
                }
                @keyframes ra-wire-fade-m {
                    0%   { opacity:1; }
                    100% { opacity:0; }
                }
                @keyframes ra-burst-m {
                    0%   { opacity:0; transform:scale(0); }
                    50%  { opacity:1; transform:scale(1.12); }
                    100% { opacity:1; transform:scale(1); }
                }
                @keyframes ra-ring-m {
                    0%   { r:0; opacity:0.6; }
                    100% { r:70; opacity:0; }
                }
                @keyframes ra-pop-m {
                    0%   { opacity:0; transform:translateY(6px); }
                    100% { opacity:1; transform:translateY(0); }
                }
                @keyframes ra-gray-m {
                    0%   { opacity:1; filter:none; }
                    100% { opacity:0.45; filter:grayscale(1) brightness(0.6); }
                }
                @keyframes ra-cross-m {
                    0%   { stroke-dashoffset:150; }
                    100% { stroke-dashoffset:0; }
                }
                @keyframes ra-float-m { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }

                .ra-p1-val10-m  { animation: ra-appear-m 0.7s ease-out 0.3s both; }
                .ra-p1-varx-m   { animation: ra-slide-m 0.5s ease-out 1.0s both; }
                .ra-p1-wire1-m  { animation: ra-wire-draw-m 0.6s ease-out 1.5s both; stroke-dasharray:200; stroke-dashoffset:200; }
                .ra-p1-code-m   { animation: ra-pop-m 0.4s ease-out 0.6s both; }

                .ra-p2-code-m   { animation: ra-pop-m 0.4s ease-out 3.0s both; }

                .ra-p3-val20-m  { animation: ra-burst-m 0.8s ease-out 3.6s both; }
                .ra-p3-ring-m   { animation: ra-ring-m 0.7s ease-out 3.7s both; }
                .ra-p3-label-m  { animation: ra-pop-m 0.4s ease-out 4.2s both; }

                .ra-p4-wire1-die-m { animation: ra-wire-fade-m 0.6s ease-out 5.0s both; }
                .ra-p4-wire2-m     { animation: ra-wire-draw-m 0.7s ease-out 5.4s both; stroke-dasharray:200; stroke-dashoffset:200; }

                .ra-p5-gray-m   { animation: ra-gray-m 0.7s ease-out 6.5s both; }
                .ra-p5-gc-m     { animation: ra-pop-m 0.5s ease-out 7.0s both; }
                .ra-p5-cross-m  { animation: ra-cross-m 0.4s ease-out 6.8s both; stroke-dasharray:150; stroke-dashoffset:150; }

                .ra-float-m1 { animation: ra-float-m 5s ease-in-out infinite; }
                .ra-float-m2 { animation: ra-float-m 5s ease-in-out 2s infinite; }

                .ra-title-m  { font-size:22px; font-weight:800; fill:#0f172a; font-family:system-ui,sans-serif; }
                .ra-sub-m    { font-size:11px; fill:#64748b; font-family:system-ui,sans-serif; }
                .ra-mono-m   { font-family:'Courier New',monospace; }
                .ra-binary-m { font-size:10px; fill:#cbd5e1; font-family:'Courier New',monospace; opacity:0.25; }
            `}</style>

            <rect width="100%" height="100%" fill="url(#ra-grid-m)" />

            {/* Title */}
            <text x={200} y={32} textAnchor="middle" className="ra-title-m">{"Reassigning Variables"}</text>
            <text x={200} y={52} textAnchor="middle" className="ra-sub-m">{"The label moves — it doesn't change the old value"}</text>

            {/* Memory region */}
            <rect x={20} y={70} width={360} height={540} rx={16} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.5} strokeDasharray="6 3" />
            <text x={200} y={90} textAnchor="middle" fontSize={10} fontWeight={700} fill="#94a3b8" fontFamily="system-ui,sans-serif" letterSpacing={1.5}>{"COMPUTER MEMORY"}</text>

            {/* Variable x */}
            <g className="ra-p1-varx-m">
                <rect x={40} y={310} width={120} height={90} rx={16} fill="url(#ra-var-grad-m)" stroke="#8b5cf6" strokeWidth={2.5} filter="url(#ra-glow-violet-m)" />
                <text x={100} y={365} textAnchor="middle" className="ra-mono-m" fontSize={38} fontWeight={800} fill="#c4b5fd">{"x"}</text>
                <rect x={60} y={382} width={80} height={16} rx={5} fill="#2e1065" stroke="#8b5cf6" strokeWidth={1} opacity={0.4} />
                <text x={100} y={394} textAnchor="middle" fontSize={9} fontWeight={700} fill="#c4b5fd" fontFamily="system-ui,sans-serif" opacity={0.7}>{"VARIABLE"}</text>
            </g>

            {/* Value 10 */}
            <g className="ra-p5-gray-m">
                <g className="ra-p1-val10-m" style={{ transformOrigin: '300px 180px' }}>
                    <rect x={230} y={115} width={130} height={130} rx={16} fill="url(#ra-val-grad-m)" stroke="#10b981" strokeWidth={2} filter="url(#ra-glow-emerald-m)" />
                    <rect x={240} y={125} width={110} height={110} rx={11} fill="none" stroke="#10b981" strokeWidth={1} strokeDasharray="3 3" opacity={0.2} />
                    <rect x={248} y={123} width={45} height={16} rx={4} fill="#10b981" opacity={0.15} />
                    <text x={270} y={135} textAnchor="middle" className="ra-mono-m" fontSize={9} fontWeight={700} fill="#10b981" opacity={0.7}>{"0x2A"}</text>
                    <text x={295} y={196} textAnchor="middle" className="ra-mono-m" fontSize={42} fontWeight={800} fill="#6ee7b7">{"10"}</text>
                    <rect x={260} y={218} width={70} height={16} rx={5} fill="#064e3b" stroke="#10b981" strokeWidth={1} opacity={0.4} />
                    <text x={295} y={230} textAnchor="middle" fontSize={9} fontWeight={700} fill="#6ee7b7" fontFamily="system-ui,sans-serif" opacity={0.7}>{"OBJECT"}</text>
                </g>
            </g>

            {/* Red X over 10 */}
            <g className="ra-p5-gc-m" opacity={0}>
                <line x1={240} y1={125} x2={350} y2={235} stroke="#ef4444" strokeWidth={3} strokeLinecap="round" className="ra-p5-cross-m" />
                <line x1={350} y1={125} x2={240} y2={235} stroke="#ef4444" strokeWidth={3} strokeLinecap="round" className="ra-p5-cross-m" />
            </g>
            <g className="ra-p5-gc-m" opacity={0}>
                <rect x={225} y={250} width={150} height={24} rx={7} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1} filter="url(#ra-glow-red-m)" />
                <text x={300} y={267} textAnchor="middle" fontSize={9} fontWeight={800} fill="#dc2626" fontFamily="system-ui,sans-serif">{"🗑 GARBAGE COLLECTED"}</text>
            </g>

            {/* Value 20 */}
            <circle cx={300} cy={460} className="ra-p3-ring-m" fill="none" stroke="#06b6d4" strokeWidth={2} opacity={0} />
            <g className="ra-p3-label-m" opacity={0}>
                <rect x={220} y={395} width={160} height={24} rx={7} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1} />
                <text x={300} y={412} textAnchor="middle" fontSize={10} fontWeight={800} fill="#059669" fontFamily="system-ui,sans-serif">{"✨ New Object Created!"}</text>
            </g>
            <g className="ra-p3-val20-m" style={{ transformOrigin: '300px 460px' }}>
                <rect x={230} y={425} width={130} height={130} rx={16} fill="url(#ra-val2-grad-m)" stroke="#06b6d4" strokeWidth={2} filter="url(#ra-glow-cyan-m)" />
                <rect x={240} y={435} width={110} height={110} rx={11} fill="none" stroke="#06b6d4" strokeWidth={1} strokeDasharray="3 3" opacity={0.2} />
                <rect x={248} y={433} width={45} height={16} rx={4} fill="#06b6d4" opacity={0.15} />
                <text x={270} y={445} textAnchor="middle" className="ra-mono-m" fontSize={9} fontWeight={700} fill="#06b6d4" opacity={0.7}>{"0x7F"}</text>
                <text x={295} y={506} textAnchor="middle" className="ra-mono-m" fontSize={42} fontWeight={800} fill="#67e8f9">{"20"}</text>
                <rect x={260} y={528} width={70} height={16} rx={5} fill="#083344" stroke="#06b6d4" strokeWidth={1} opacity={0.4} />
                <text x={295} y={540} textAnchor="middle" fontSize={9} fontWeight={700} fill="#67e8f9" fontFamily="system-ui,sans-serif" opacity={0.7}>{"OBJECT"}</text>
            </g>

            {/* Wire 1: x → 10 */}
            <g className="ra-p4-wire1-die-m">
                <path d="M 160 340 C 200 300, 240 190, 230 180"
                    fill="none" stroke="url(#ra-wire1-grad-m)" strokeWidth={3} strokeLinecap="round"
                    className="ra-p1-wire1-m"
                />
            </g>

            {/* Wire 2: x → 20 */}
            <path d="M 160 370 C 190 420, 220 460, 230 460"
                fill="none" stroke="url(#ra-wire2-grad-m)" strokeWidth={3} strokeLinecap="round"
                className="ra-p4-wire2-m"
            />
            <circle r={3} fill="#06b6d4" opacity={0}>
                <animate attributeName="opacity" values="0;0.8;0" dur="1.5s" begin="6s" repeatCount="indefinite" />
                <animateMotion dur="1.5s" begin="6s" repeatCount="indefinite" path="M160,370 C190,420 220,460 230,460" />
            </circle>

            {/* Code Lines */}
            <g className="ra-p1-code-m" opacity={0}>
                <rect x={40} y={630} width={150} height={38} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
                <text x={115} y={656} textAnchor="middle" className="ra-mono-m" fontSize={16} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#6ee7b7">{"10"}</tspan>
                </text>
            </g>
            <g className="ra-p2-code-m" opacity={0}>
                <rect x={210} y={630} width={150} height={38} rx={10} fill="#0f172a" stroke="#f59e0b" strokeWidth={1.5} />
                <text x={285} y={656} textAnchor="middle" className="ra-mono-m" fontSize={16} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#67e8f9">{"20"}</tspan>
                </text>
            </g>

            {/* Explanation cards */}
            <g className="ra-p3-label-m" style={{ animationDelay: '5.2s' }} opacity={0}>
                <rect x={20} y={695} width={170} height={48} rx={10} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1} />
                <text x={105} y={716} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e40af" fontFamily="system-ui,sans-serif">{"Label x moves"}</text>
                <text x={105} y={732} textAnchor="middle" fontSize={10} fill="#3b82f6" fontFamily="system-ui,sans-serif">{"now points to 20"}</text>
            </g>
            <g className="ra-p5-gc-m" style={{ animationDelay: '7.2s' }} opacity={0}>
                <rect x={210} y={695} width={170} height={48} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1} />
                <text x={295} y={716} textAnchor="middle" fontSize={11} fontWeight={700} fill="#991b1b" fontFamily="system-ui,sans-serif">{"Old 10 → deleted"}</text>
                <text x={295} y={732} textAnchor="middle" fontSize={10} fill="#dc2626" fontFamily="system-ui,sans-serif">{"garbage collected"}</text>
            </g>

            {/* Summary */}
            <g className="ra-p5-gc-m" style={{ animationDelay: '7.8s' }} opacity={0}>
                <rect x={20} y={765} width={360} height={34} rx={10} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
                <text x={200} y={788} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155" fontFamily="system-ui,sans-serif">
                    {"Reassign = new object → move label → clean up old"}
                </text>
            </g>

            {/* Binary */}
            <text x={20} y={620} className="ra-binary-m ra-float-m1">{"01101001"}</text>
            <text x={330} y={290} className="ra-binary-m ra-float-m2">{"10010110"}</text>
        </svg>
    );
};


/* ─────────────────────────────────────────────────────────
   Responsive Wrapper
   ───────────────────────────────────────────────────────── */

const ReassignmentAnimation = () => {
    const [isMobile, setIsMobile] = useState(
        typeof window !== 'undefined' ? window.innerWidth < 768 : false
    );

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (isMobile) {
        return (
            <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '400/1050' }}>
                <MobileSVG />
            </div>
        );
    }

    return (
        <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/750' }}>
            <DesktopSVG />
        </div>
    );
};

export default ReassignmentAnimation;
