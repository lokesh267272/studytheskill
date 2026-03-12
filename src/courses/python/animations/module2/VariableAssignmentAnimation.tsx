"use client";

import { useState, useEffect } from 'react';

/* ─────────────────────────────────────────────────────────
   Desktop SVG  (900 × 680)
   Three-act story: Create Value → Create Variable → Bind
   ───────────────────────────────────────────────────────── */

const DesktopSVG = () => {
    return (
        <svg viewBox="0 0 900 680" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                {/* Background pattern */}
                <pattern id="va-grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.2} />
                </pattern>

                {/* Glows */}
                <filter id="va-glow-emerald">
                    <feDropShadow dx={0} dy={0} stdDeviation={12} floodColor="#10b981" floodOpacity={0.55} />
                </filter>
                <filter id="va-glow-violet">
                    <feDropShadow dx={0} dy={0} stdDeviation={12} floodColor="#8b5cf6" floodOpacity={0.55} />
                </filter>
                <filter id="va-glow-amber">
                    <feDropShadow dx={0} dy={0} stdDeviation={10} floodColor="#f59e0b" floodOpacity={0.45} />
                </filter>
                <filter id="va-shadow">
                    <feDropShadow dx={0} dy={4} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.12} />
                </filter>

                {/* Gradients */}
                <linearGradient id="va-value-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#064e3b" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="va-var-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2e1065" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="va-beam-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#10b981" />
                </linearGradient>

                {/* Beam travel animation */}
                <linearGradient id="va-beam-travel" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0}>
                        <animate attributeName="stopOpacity" values="0;1;0" dur="2s" begin="4.2s" repeatCount="indefinite" />
                    </stop>
                    <stop offset="50%" stopColor="#f59e0b" stopOpacity={0}>
                        <animate attributeName="stopOpacity" values="0;1;0" dur="2s" begin="4.5s" repeatCount="indefinite" />
                    </stop>
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0}>
                        <animate attributeName="stopOpacity" values="0;1;0" dur="2s" begin="4.8s" repeatCount="indefinite" />
                    </stop>
                </linearGradient>

                {/* Particle ring for value creation */}
                <radialGradient id="va-particle-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </radialGradient>
            </defs>

            <style>{`
                /* ── ACT 1: Value materialises ── */
                @keyframes va-value-burst {
                    0%   { opacity:0; transform: scale(0); }
                    50%  { opacity:1; transform: scale(1.15); }
                    70%  { transform: scale(0.95); }
                    100% { opacity:1; transform: scale(1); }
                }
                @keyframes va-ring-expand {
                    0%   { r:0; opacity:0.8; }
                    100% { r:100; opacity:0; }
                }
                @keyframes va-sparkle {
                    0%   { opacity:0; transform: scale(0) translateY(0); }
                    40%  { opacity:1; transform: scale(1) translateY(-20px); }
                    100% { opacity:0; transform: scale(0.3) translateY(-60px); }
                }

                /* ── ACT 2: Variable name appears ── */
                @keyframes va-var-slide {
                    0%   { opacity:0; transform: translateX(-60px) scale(0.6); }
                    60%  { opacity:1; transform: translateX(8px) scale(1.05); }
                    100% { opacity:1; transform: translateX(0) scale(1); }
                }

                /* ── ACT 3: Binding beam ── */
                @keyframes va-beam-draw {
                    0%   { stroke-dashoffset: 300; opacity:0; }
                    30%  { opacity:1; }
                    100% { stroke-dashoffset: 0; opacity:1; }
                }
                @keyframes va-equals-pop {
                    0%   { opacity:0; transform: scale(0); }
                    60%  { opacity:1; transform: scale(1.3); }
                    100% { opacity:1; transform: scale(1); }
                }
                @keyframes va-snap-flash {
                    0%   { opacity:0; }
                    20%  { opacity:0.6; }
                    100% { opacity:0; }
                }

                /* ── Continuous ambiance ── */
                @keyframes va-float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
                @keyframes va-pulse   { 0%,100%{opacity:0.4} 50%{opacity:1} }
                @keyframes va-orbit   { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }

                /* Staged classes */
                .va-act1-value   { animation: va-value-burst 0.9s cubic-bezier(.17,.67,.35,1.2) 0.4s both; }
                .va-act1-ring    { animation: va-ring-expand 1s ease-out 0.5s both; }
                .va-act1-sparkle { animation: va-sparkle 1s ease-out both; }

                .va-act2-var     { animation: va-var-slide 0.8s ease-out 2.0s both; }

                .va-act3-beam    { animation: va-beam-draw 0.8s ease-out 3.4s both; stroke-dasharray:300; stroke-dashoffset:300; }
                .va-act3-equals  { animation: va-equals-pop 0.5s ease-out 3.8s both; }
                .va-act3-flash   { animation: va-snap-flash 0.6s ease-out 3.6s both; }

                .va-float-1 { animation: va-float 5s ease-in-out infinite; }
                .va-float-2 { animation: va-float 5s ease-in-out 1.5s infinite; }
                .va-float-3 { animation: va-float 5s ease-in-out 3s infinite; }
                .va-orbit-slow { animation: va-orbit 12s linear infinite; }

                /* Step labels fade */
                .va-step1-label { animation: va-value-burst 0.6s ease-out 1.0s both; }
                .va-step2-label { animation: va-value-burst 0.6s ease-out 2.4s both; }
                .va-step3-label { animation: va-value-burst 0.6s ease-out 4.2s both; }

                /* Code line */
                .va-code-appear { animation: va-var-slide 0.7s ease-out 4.6s both; }

                .va-title   { font-size:32px; font-weight:800; fill:#0f172a; font-family:system-ui,sans-serif; }
                .va-sub     { font-size:16px; fill:#64748b; font-family:system-ui,sans-serif; }
                .va-mono    { font-family:'Courier New',monospace; }
                .va-binary  { font-size:12px; fill:#cbd5e1; font-family:'Courier New',monospace; opacity:0.3; }
                .va-step-num{ font-size:13px; font-weight:800; font-family:system-ui,sans-serif; letter-spacing:1px; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#va-grid-d)" />

            {/* Title */}
            <text x={450} y={50} textAnchor="middle" className="va-title">{"Variable Assignment"}</text>
            <text x={450} y={78} textAnchor="middle" className="va-sub">{"How Python connects a name to a value:  x = 10"}</text>

            {/* ═══════════════════════════════════════════
                STEP INDICATORS (top)
               ═══════════════════════════════════════════ */}
            <g className="va-step1-label">
                <rect x={120} y={100} width={160} height={32} rx={16} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={200} y={121} textAnchor="middle" className="va-step-num" fill="#059669">{"STEP 1 → VALUE"}</text>
            </g>
            <g className="va-step2-label">
                <rect x={370} y={100} width={160} height={32} rx={16} fill="#f5f3ff" stroke="#c4b5fd" strokeWidth={1.5} />
                <text x={450} y={121} textAnchor="middle" className="va-step-num" fill="#7c3aed">{"STEP 2 → NAME"}</text>
            </g>
            <g className="va-step3-label">
                <rect x={620} y={100} width={160} height={32} rx={16} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.5} />
                <text x={700} y={121} textAnchor="middle" className="va-step-num" fill="#d97706">{"STEP 3 → BIND"}</text>
            </g>

            {/* ═══════════════════════════════════════════
                ACT 1: VALUE "10" materialises (right side)
               ═══════════════════════════════════════════ */}

            {/* Expanding ring burst */}
            <circle cx={650} cy={310} className="va-act1-ring" fill="none" stroke="#10b981" strokeWidth={2} opacity={0} />

            {/* Sparkle particles */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const sx = 650 + Math.cos(rad) * 30;
                const sy = 310 + Math.sin(rad) * 30;
                return (
                    <circle key={`sp-${i}`} cx={sx} cy={sy} r={3} fill="#34d399"
                        className="va-act1-sparkle"
                        style={{ animationDelay: `${0.5 + i * 0.08}s`, transformOrigin: `${sx}px ${sy}px` }}
                    />
                );
            })}

            {/* Orbiting dots (continuous) */}
            <g style={{ transformOrigin: '650px 310px' }} className="va-orbit-slow">
                {[0, 90, 180, 270].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180;
                    const ox = 650 + Math.cos(rad) * 95;
                    const oy = 310 + Math.sin(rad) * 95;
                    return (
                        <circle key={`orb-${i}`} cx={ox} cy={oy} r={3.5} fill="#10b981" opacity={0.35}>
                            <animate attributeName="opacity" values="0.2;0.7;0.2" dur="3s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
                        </circle>
                    );
                })}
            </g>

            {/* Value container */}
            <g className="va-act1-value" style={{ transformOrigin: '650px 310px' }}>
                <rect x={570} y={230} width={160} height={160} rx={22} fill="url(#va-value-grad)" stroke="#10b981" strokeWidth={3} filter="url(#va-glow-emerald)" />
                {/* Inner decorative border */}
                <rect x={582} y={242} width={136} height={136} rx={16} fill="none" stroke="#10b981" strokeWidth={1} strokeDasharray="5 4" opacity={0.25} />
                {/* The value */}
                <text x={650} y={328} textAnchor="middle" className="va-mono" fontSize={58} fontWeight={800} fill="#6ee7b7">
                    {"10"}
                </text>
                {/* "value" badge */}
                <rect x={605} y={370} width={90} height={22} rx={8} fill="#064e3b" stroke="#10b981" strokeWidth={1} opacity={0.6} />
                <text x={650} y={385} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6ee7b7" fontFamily="system-ui,sans-serif" opacity={0.8}>
                    {"VALUE"}
                </text>
            </g>

            {/* ═══════════════════════════════════════════
                ACT 2: VARIABLE "x" slides in (left side)
               ═══════════════════════════════════════════ */}
            <g className="va-act2-var">
                <rect x={120} y={240} width={160} height={140} rx={22} fill="url(#va-var-grad)" stroke="#8b5cf6" strokeWidth={3} filter="url(#va-glow-violet)" />
                <rect x={132} y={252} width={136} height={116} rx={16} fill="none" stroke="#8b5cf6" strokeWidth={1} strokeDasharray="5 4" opacity={0.25} />
                {/* The name */}
                <text x={200} y={325} textAnchor="middle" className="va-mono" fontSize={54} fontWeight={800} fill="#c4b5fd">
                    {"x"}
                </text>
                {/* "name" badge */}
                <rect x={155} y={360} width={90} height={22} rx={8} fill="#2e1065" stroke="#8b5cf6" strokeWidth={1} opacity={0.6} />
                <text x={200} y={375} textAnchor="middle" fontSize={11} fontWeight={700} fill="#c4b5fd" fontFamily="system-ui,sans-serif" opacity={0.8}>
                    {"NAME"}
                </text>
                {/* Glowing dot */}
                <circle cx={265} cy={255} r={5} fill="#8b5cf6" opacity={0.6}>
                    <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" repeatCount="indefinite" />
                </circle>
            </g>

            {/* ═══════════════════════════════════════════
                ACT 3: BINDING BEAM connects them
               ═══════════════════════════════════════════ */}

            {/* Flash overlay on snap */}
            <rect x={280} y={260} width={290} height={100} rx={20} fill="#f59e0b" className="va-act3-flash" opacity={0} />

            {/* The beam line */}
            <line x1={285} y1={310} x2={565} y2={310}
                stroke="url(#va-beam-grad)" strokeWidth={4} strokeLinecap="round"
                className="va-act3-beam"
            />

            {/* Travelling energy particles on the beam */}
            <circle r={5} fill="#f59e0b" opacity={0}>
                <animate attributeName="opacity" values="0;0.9;0" dur="1.5s" begin="4s" repeatCount="indefinite" />
                <animateMotion dur="1.5s" begin="4s" repeatCount="indefinite" path="M285,310 L565,310" />
            </circle>
            <circle r={3.5} fill="#8b5cf6" opacity={0}>
                <animate attributeName="opacity" values="0;0.7;0" dur="1.5s" begin="4.5s" repeatCount="indefinite" />
                <animateMotion dur="1.5s" begin="4.5s" repeatCount="indefinite" path="M285,310 L565,310" />
            </circle>

            {/* Equals sign — the binding operator */}
            <g className="va-act3-equals" style={{ transformOrigin: '425px 310px' }}>
                <circle cx={425} cy={310} r={28} fill="#0f172a" stroke="#f59e0b" strokeWidth={2.5} filter="url(#va-glow-amber)" />
                <text x={425} y={320} textAnchor="middle" className="va-mono" fontSize={28} fontWeight={800} fill="#fbbf24">
                    {"="}
                </text>
            </g>

            {/* ═══════════════════════════════════════════
                Bottom: Explanation callouts
               ═══════════════════════════════════════════ */}

            {/* Left callout */}
            <g className="va-act2-var" style={{ animationDelay: '2.6s' }}>
                <rect x={90} y={430} width={190} height={55} rx={12} fill="#f5f3ff" stroke="#c4b5fd" strokeWidth={1.5} />
                <text x={185} y={454} textAnchor="middle" fontSize={13} fontWeight={700} fill="#5b21b6" fontFamily="system-ui,sans-serif">
                    {"Create the name"}
                </text>
                <text x={185} y={473} textAnchor="middle" fontSize={12} fill="#7c3aed" fontFamily="system-ui,sans-serif">
                    {"a label to find the value"}
                </text>
            </g>

            {/* Centre callout */}
            <g className="va-act3-equals" style={{ animationDelay: '4.4s', transformOrigin: '450px 457px' }}>
                <rect x={340} y={430} width={220} height={55} rx={12} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.5} />
                <text x={450} y={454} textAnchor="middle" fontSize={13} fontWeight={700} fill="#92400e" fontFamily="system-ui,sans-serif">
                    {"= means \"assign\""}
                </text>
                <text x={450} y={473} textAnchor="middle" fontSize={12} fill="#b45309" fontFamily="system-ui,sans-serif">
                    {"bind this name to that value"}
                </text>
            </g>

            {/* Right callout */}
            <g className="va-act1-value" style={{ animationDelay: '1.2s', transformOrigin: '700px 457px' }}>
                <rect x={610} y={430} width={190} height={55} rx={12} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={705} y={454} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46" fontFamily="system-ui,sans-serif">
                    {"Create the value"}
                </text>
                <text x={705} y={473} textAnchor="middle" fontSize={12} fill="#047857" fontFamily="system-ui,sans-serif">
                    {"data stored in memory"}
                </text>
            </g>

            {/* ═══════════════════════════════════════════
                Code line
               ═══════════════════════════════════════════ */}
            <g className="va-code-appear">
                <rect x={250} y={520} width={400} height={56} rx={16} fill="#0f172a" stroke="#334155" strokeWidth={1.5} filter="url(#va-shadow)" />
                <text x={450} y={555} textAnchor="middle" className="va-mono" fontSize={24} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" "}</tspan>
                    <tspan fill="#fbbf24">{"="}</tspan>
                    <tspan fill="#94a3b8">{" "}</tspan>
                    <tspan fill="#6ee7b7">{"10"}</tspan>
                </text>
            </g>

            {/* Summary bar */}
            <g className="va-code-appear" style={{ animationDelay: '5.0s' }}>
                <rect x={180} y={600} width={540} height={44} rx={14} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={450} y={628} textAnchor="middle" fontSize={15} fontWeight={700} fill="#334155" fontFamily="system-ui,sans-serif">
                    {"Assignment  =  create value  →  name it  →  done!"}
                </text>
            </g>

            {/* Floating binary ambiance */}
            <text x={30} y={210} className="va-binary va-float-1">{"01101001"}</text>
            <text x={820} y={180} className="va-binary va-float-2">{"10010110"}</text>
            <text x={50} y={550} className="va-binary va-float-3">{"11010011"}</text>
            <text x={810} y={560} className="va-binary va-float-1">{"00110101"}</text>
        </svg>
    );
};


/* ─────────────────────────────────────────────────────────
   Mobile SVG  (400 × 850)
   ───────────────────────────────────────────────────────── */

const MobileSVG = () => {
    return (
        <svg viewBox="0 0 400 850" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="va-grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.2} />
                </pattern>
                <filter id="va-glow-emerald-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={8} floodColor="#10b981" floodOpacity={0.5} />
                </filter>
                <filter id="va-glow-violet-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={8} floodColor="#8b5cf6" floodOpacity={0.5} />
                </filter>
                <filter id="va-glow-amber-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#f59e0b" floodOpacity={0.45} />
                </filter>
                <linearGradient id="va-value-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#064e3b" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="va-var-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2e1065" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="va-beam-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
            </defs>

            <style>{`
                @keyframes va-value-burst-m {
                    0%   { opacity:0; transform:scale(0); }
                    50%  { opacity:1; transform:scale(1.1); }
                    100% { opacity:1; transform:scale(1); }
                }
                @keyframes va-ring-expand-m {
                    0%   { r:0; opacity:0.7; }
                    100% { r:80; opacity:0; }
                }
                @keyframes va-var-slide-m {
                    0%   { opacity:0; transform:translateY(-40px) scale(0.6); }
                    60%  { opacity:1; transform:translateY(4px) scale(1.05); }
                    100% { opacity:1; transform:translateY(0) scale(1); }
                }
                @keyframes va-beam-draw-m {
                    0%   { stroke-dashoffset:200; opacity:0; }
                    30%  { opacity:1; }
                    100% { stroke-dashoffset:0; opacity:1; }
                }
                @keyframes va-equals-pop-m {
                    0%   { opacity:0; transform:scale(0); }
                    60%  { opacity:1; transform:scale(1.3); }
                    100% { opacity:1; transform:scale(1); }
                }
                @keyframes va-float-m { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }

                .va-act1-value-m  { animation: va-value-burst-m 0.8s cubic-bezier(.17,.67,.35,1.2) 0.4s both; }
                .va-act1-ring-m   { animation: va-ring-expand-m 0.9s ease-out 0.5s both; }
                .va-act2-var-m    { animation: va-var-slide-m 0.7s ease-out 2.0s both; }
                .va-act3-beam-m   { animation: va-beam-draw-m 0.7s ease-out 3.4s both; stroke-dasharray:200; stroke-dashoffset:200; }
                .va-act3-equals-m { animation: va-equals-pop-m 0.5s ease-out 3.8s both; }
                .va-code-appear-m { animation: va-var-slide-m 0.6s ease-out 4.4s both; }
                .va-step-label-m  { animation: va-value-burst-m 0.5s ease-out both; }
                .va-float-m1      { animation: va-float-m 5s ease-in-out infinite; }
                .va-float-m2      { animation: va-float-m 5s ease-in-out 2s infinite; }

                .va-title-m  { font-size:24px; font-weight:800; fill:#0f172a; font-family:system-ui,sans-serif; }
                .va-sub-m    { font-size:12px; fill:#64748b; font-family:system-ui,sans-serif; }
                .va-mono-m   { font-family:'Courier New',monospace; }
                .va-step-m   { font-size:11px; font-weight:800; font-family:system-ui,sans-serif; letter-spacing:0.8px; }
                .va-binary-m { font-size:10px; fill:#cbd5e1; font-family:'Courier New',monospace; opacity:0.3; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#va-grid-m)" />

            {/* Title */}
            <text x={200} y={35} textAnchor="middle" className="va-title-m">{"Variable Assignment"}</text>
            <text x={200} y={55} textAnchor="middle" className="va-sub-m">{"How Python connects a name to a value"}</text>

            {/* ── STEP 1: Value ── */}
            <g className="va-step-label-m" style={{ animationDelay: '0.8s' }}>
                <rect x={130} y={78} width={140} height={26} rx={13} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={200} y={96} textAnchor="middle" className="va-step-m" fill="#059669">{"STEP 1 → VALUE"}</text>
            </g>

            {/* Ring burst */}
            <circle cx={200} cy={190} className="va-act1-ring-m" fill="none" stroke="#10b981" strokeWidth={1.5} opacity={0} />

            {/* Value box */}
            <g className="va-act1-value-m" style={{ transformOrigin: '200px 190px' }}>
                <rect x={125} y={120} width={150} height={140} rx={20} fill="url(#va-value-grad-m)" stroke="#10b981" strokeWidth={2.5} filter="url(#va-glow-emerald-m)" />
                <rect x={136} y={131} width={128} height={118} rx={14} fill="none" stroke="#10b981" strokeWidth={1} strokeDasharray="4 3" opacity={0.2} />
                <text x={200} y={205} textAnchor="middle" className="va-mono-m" fontSize={48} fontWeight={800} fill="#6ee7b7">{"10"}</text>
                <rect x={160} y={240} width={80} height={18} rx={6} fill="#064e3b" stroke="#10b981" strokeWidth={1} opacity={0.5} />
                <text x={200} y={254} textAnchor="middle" fontSize={10} fontWeight={700} fill="#6ee7b7" fontFamily="system-ui,sans-serif" opacity={0.7}>{"VALUE"}</text>
            </g>

            {/* ── Down arrow area ── */}

            {/* ── STEP 2: Name ── */}
            <g className="va-step-label-m" style={{ animationDelay: '2.2s' }}>
                <rect x={130} y={290} width={140} height={26} rx={13} fill="#f5f3ff" stroke="#c4b5fd" strokeWidth={1.5} />
                <text x={200} y={308} textAnchor="middle" className="va-step-m" fill="#7c3aed">{"STEP 2 → NAME"}</text>
            </g>

            <g className="va-act2-var-m">
                <rect x={125} y={330} width={150} height={120} rx={20} fill="url(#va-var-grad-m)" stroke="#8b5cf6" strokeWidth={2.5} filter="url(#va-glow-violet-m)" />
                <rect x={136} y={341} width={128} height={98} rx={14} fill="none" stroke="#8b5cf6" strokeWidth={1} strokeDasharray="4 3" opacity={0.2} />
                <text x={200} y={405} textAnchor="middle" className="va-mono-m" fontSize={44} fontWeight={800} fill="#c4b5fd">{"x"}</text>
                <rect x={160} y={430} width={80} height={18} rx={6} fill="#2e1065" stroke="#8b5cf6" strokeWidth={1} opacity={0.5} />
                <text x={200} y={444} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c4b5fd" fontFamily="system-ui,sans-serif" opacity={0.7}>{"NAME"}</text>
            </g>

            {/* ── STEP 3: Bind ── */}
            <g className="va-step-label-m" style={{ animationDelay: '3.6s' }}>
                <rect x={130} y={480} width={140} height={26} rx={13} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.5} />
                <text x={200} y={498} textAnchor="middle" className="va-step-m" fill="#d97706">{"STEP 3 → BIND"}</text>
            </g>

            {/* Beam (vertical) */}
            <line x1={200} y1={260} x2={200} y2={330}
                stroke="url(#va-beam-grad-m)" strokeWidth={3.5} strokeLinecap="round"
                className="va-act3-beam-m"
            />

            {/* Equals */}
            <g className="va-act3-equals-m" style={{ transformOrigin: '200px 295px' }}>
                <circle cx={200} cy={295} r={22} fill="#0f172a" stroke="#f59e0b" strokeWidth={2} filter="url(#va-glow-amber-m)" />
                <text x={200} y={304} textAnchor="middle" className="va-mono-m" fontSize={22} fontWeight={800} fill="#fbbf24">{"="}</text>
            </g>

            {/* Energy particle on beam */}
            <circle r={4} fill="#f59e0b" opacity={0}>
                <animate attributeName="opacity" values="0;0.8;0" dur="1.5s" begin="4s" repeatCount="indefinite" />
                <animateMotion dur="1.5s" begin="4s" repeatCount="indefinite" path="M200,260 L200,330" />
            </circle>

            {/* ── Callouts ── */}
            <g className="va-act1-value-m" style={{ animationDelay: '1.2s', transformOrigin: '200px 555px' }}>
                <rect x={30} y={535} width={155} height={48} rx={10} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={108} y={556} textAnchor="middle" fontSize={11} fontWeight={700} fill="#065f46" fontFamily="system-ui,sans-serif">{"Create the value"}</text>
                <text x={108} y={572} textAnchor="middle" fontSize={10} fill="#047857" fontFamily="system-ui,sans-serif">{"data stored in memory"}</text>
            </g>
            <g className="va-act2-var-m" style={{ animationDelay: '2.6s' }}>
                <rect x={215} y={535} width={155} height={48} rx={10} fill="#f5f3ff" stroke="#c4b5fd" strokeWidth={1.5} />
                <text x={293} y={556} textAnchor="middle" fontSize={11} fontWeight={700} fill="#5b21b6" fontFamily="system-ui,sans-serif">{"Create the name"}</text>
                <text x={293} y={572} textAnchor="middle" fontSize={10} fill="#7c3aed" fontFamily="system-ui,sans-serif">{"a label for the value"}</text>
            </g>

            {/* ── Code line ── */}
            <g className="va-code-appear-m">
                <rect x={70} y={610} width={260} height={46} rx={12} fill="#0f172a" stroke="#334155" strokeWidth={1.5} />
                <text x={200} y={640} textAnchor="middle" className="va-mono-m" fontSize={20} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" "}</tspan>
                    <tspan fill="#fbbf24">{"="}</tspan>
                    <tspan fill="#94a3b8">{" "}</tspan>
                    <tspan fill="#6ee7b7">{"10"}</tspan>
                </text>
            </g>

            {/* Summary */}
            <g className="va-code-appear-m" style={{ animationDelay: '4.8s' }}>
                <rect x={30} y={680} width={340} height={36} rx={10} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={200} y={704} textAnchor="middle" fontSize={12} fontWeight={700} fill="#334155" fontFamily="system-ui,sans-serif">
                    {"Assignment = create value → name it → done!"}
                </text>
            </g>

            {/* Binary ambiance */}
            <text x={15} y={170} className="va-binary-m va-float-m1">{"01101001"}</text>
            <text x={330} y={380} className="va-binary-m va-float-m2">{"10010110"}</text>
        </svg>
    );
};


/* ─────────────────────────────────────────────────────────
   Responsive Wrapper
   ───────────────────────────────────────────────────────── */

const VariableAssignmentAnimation = () => {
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
            <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '400/850' }}>
                <MobileSVG />
            </div>
        );
    }

    return (
        <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/680' }}>
            <DesktopSVG />
        </div>
    );
};

export default VariableAssignmentAnimation;
