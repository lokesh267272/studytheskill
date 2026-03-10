"use client";

import { useState, useEffect } from 'react';

/* ─────────────────────────────────────────────────────────
   Data: valid / invalid name examples
   ───────────────────────────────────────────────────────── */

interface NameExample {
    name: string;
    valid: boolean;
    reason: string;
    delay: number;       // animation stagger
}

const EXAMPLES: NameExample[] = [
    { name: 'score', valid: true, reason: 'Starts with letter', delay: 0.4 },
    { name: '_secret', valid: true, reason: 'Starts with underscore', delay: 0.8 },
    { name: 'player1', valid: true, reason: 'Letters + digits OK', delay: 1.2 },
    { name: 'my_name', valid: true, reason: 'Underscores allowed', delay: 1.6 },
    { name: '2fast', valid: false, reason: 'Cannot start with digit', delay: 2.4 },
    { name: 'my name', valid: false, reason: 'No spaces allowed', delay: 2.8 },
    { name: 'class', valid: false, reason: 'Reserved keyword', delay: 3.2 },
    { name: 'my-var', valid: false, reason: 'No hyphens allowed', delay: 3.6 },
];


/* ─────────────────────────────────────────────────────────
   RULE CARDS — the 4 golden rules
   ───────────────────────────────────────────────────────── */

interface Rule {
    num: string;
    text: string;
    icon: string;
    delay: number;
}

const RULES: Rule[] = [
    { num: '1', text: 'Start with a letter or _', icon: 'Aa', delay: 4.4 },
    { num: '2', text: 'Only letters, digits, underscores', icon: 'a1_', delay: 4.8 },
    { num: '3', text: 'No spaces or special characters', icon: '🚫', delay: 5.2 },
    { num: '4', text: 'Cannot be a Python keyword', icon: '⛔', delay: 5.6 },
];


/* ─────────────────────────────────────────────────────────
   Desktop SVG  (900 × 720)
   ───────────────────────────────────────────────────────── */

const DesktopSVG = () => {
    const validExamples = EXAMPLES.filter(e => e.valid);
    const invalidExamples = EXAMPLES.filter(e => !e.valid);

    return (
        <svg viewBox="0 0 960 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="nr-grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.2} />
                </pattern>
                <filter id="nr-glow-green">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#10b981" floodOpacity={0.45} />
                </filter>
                <filter id="nr-glow-red">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#ef4444" floodOpacity={0.45} />
                </filter>
                <filter id="nr-shadow">
                    <feDropShadow dx={0} dy={4} stdDeviation={6} floodColor="#0f172a" floodOpacity={0.10} />
                </filter>
            </defs>

            <style>{`
                @keyframes nr-card-in {
                    0%   { opacity:0; transform:translateY(18px) scale(0.9); }
                    60%  { opacity:1; transform:translateY(-3px) scale(1.02); }
                    100% { opacity:1; transform:translateY(0) scale(1); }
                }
                @keyframes nr-stamp {
                    0%   { opacity:0; transform:scale(2.5) rotate(-15deg); }
                    60%  { opacity:1; transform:scale(0.9) rotate(2deg); }
                    100% { opacity:1; transform:scale(1) rotate(0deg); }
                }
                @keyframes nr-rule-in {
                    0%   { opacity:0; transform:translateX(-30px); }
                    100% { opacity:1; transform:translateX(0); }
                }
                @keyframes nr-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
                @keyframes nr-shake {
                    0%,100% { transform:translateX(0); }
                    20%     { transform:translateX(-4px); }
                    40%     { transform:translateX(4px); }
                    60%     { transform:translateX(-3px); }
                    80%     { transform:translateX(2px); }
                }

                .nr-float-1 { animation: nr-float 5s ease-in-out infinite; }
                .nr-float-2 { animation: nr-float 5s ease-in-out 2s infinite; }

                .nr-title  { font-size:32px; font-weight:800; fill:#0f172a; font-family:system-ui,sans-serif; }
                .nr-sub    { font-size:16px; fill:#64748b; font-family:system-ui,sans-serif; }
                .nr-mono   { font-family:'Courier New',monospace; }
                .nr-binary { font-size:11px; fill:#cbd5e1; font-family:'Courier New',monospace; opacity:0.25; }
            `}</style>

            <rect width="100%" height="100%" fill="url(#nr-grid-d)" />

            {/* Title */}
            <text x={480} y={48} textAnchor="middle" className="nr-title">{"Variable Naming Rules"}</text>
            <text x={480} y={76} textAnchor="middle" className="nr-sub">{"Python has simple rules for what makes a valid variable name"}</text>

            {/* Column headers */}
            <g style={{ animation: 'nr-card-in 0.5s ease-out 0.1s both' }}>
                <rect x={40} y={100} width={420} height={36} rx={10} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={250} y={124} textAnchor="middle" fontSize={14} fontWeight={800} fill="#059669" fontFamily="system-ui,sans-serif" letterSpacing={1}>
                    {"✅  VALID NAMES"}
                </text>
            </g>
            <g style={{ animation: 'nr-card-in 0.5s ease-out 0.2s both' }}>
                <rect x={500} y={100} width={420} height={36} rx={10} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1.5} />
                <text x={710} y={124} textAnchor="middle" fontSize={14} fontWeight={800} fill="#dc2626" fontFamily="system-ui,sans-serif" letterSpacing={1}>
                    {"❌  INVALID NAMES"}
                </text>
            </g>

            {/* ── VALID EXAMPLES (left column) ── */}
            {validExamples.map((ex, i) => {
                const y = 155 + i * 72;
                return (
                    <g key={ex.name} style={{ animation: `nr-card-in 0.6s ease-out ${ex.delay}s both` }}>
                        {/* Card */}
                        <rect x={40} y={y} width={420} height={60} rx={14} fill="#0f172a" stroke="#10b981" strokeWidth={2} filter="url(#nr-glow-green)" />
                        {/* Check stamp (left side, inside card) */}
                        <g style={{ animation: `nr-stamp 0.4s ease-out ${ex.delay + 0.3}s both`, transformOrigin: `${72}px ${y + 30}px` }}>
                            <text x={72} y={y + 38} textAnchor="middle" fontSize={22}>{"✅"}</text>
                        </g>
                        {/* Name */}
                        <text x={100} y={y + 36} className="nr-mono" fontSize={22} fontWeight={800} fill="#6ee7b7">
                            {ex.name}
                        </text>
                        {/* Reason pill */}
                        <rect x={260} y={y + 16} width={180} height={28} rx={8} fill="#064e3b" opacity={0.5} />
                        <text x={350} y={y + 35} textAnchor="middle" fontSize={11} fontWeight={600} fill="#a7f3d0" fontFamily="system-ui,sans-serif">
                            {ex.reason}
                        </text>
                    </g>
                );
            })}

            {/* ── INVALID EXAMPLES (right column) ── */}
            {invalidExamples.map((ex, i) => {
                const y = 155 + i * 72;
                return (
                    <g key={ex.name} style={{ animation: `nr-card-in 0.6s ease-out ${ex.delay}s both` }}>
                        {/* Card */}
                        <rect x={500} y={y} width={420} height={60} rx={14} fill="#1c1917" stroke="#ef4444" strokeWidth={2} filter="url(#nr-glow-red)" />
                        {/* X stamp (left side, inside card) */}
                        <g style={{ animation: `nr-stamp 0.4s ease-out ${ex.delay + 0.3}s both`, transformOrigin: `${532}px ${y + 30}px` }}>
                            <text x={532} y={y + 38} textAnchor="middle" fontSize={22}>{"❌"}</text>
                        </g>
                        {/* Shake on reveal */}
                        <g style={{ animation: `nr-shake 0.5s ease-out ${ex.delay + 0.2}s both` }}>
                            {/* Name with strikethrough effect */}
                            <text x={562} y={y + 36} className="nr-mono" fontSize={22} fontWeight={800} fill="#fca5a5">
                                {ex.name}
                            </text>
                            <line x1={560} y1={y + 30} x2={560 + ex.name.length * 13.5} y2={y + 30} stroke="#ef4444" strokeWidth={2.5} opacity={0.6} />
                        </g>
                        {/* Reason pill */}
                        <rect x={720} y={y + 16} width={180} height={28} rx={8} fill="#450a0a" opacity={0.5} />
                        <text x={810} y={y + 35} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fecaca" fontFamily="system-ui,sans-serif">
                            {ex.reason}
                        </text>
                    </g>
                );
            })}

            {/* ═══════════════════════════════════════════
                4 GOLDEN RULES (bottom)
               ═══════════════════════════════════════════ */}
            <g style={{ animation: 'nr-card-in 0.5s ease-out 4.0s both' }}>
                <rect x={40} y={460} width={880} height={36} rx={10} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1.5} />
                <text x={480} y={484} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1e40af" fontFamily="system-ui,sans-serif" letterSpacing={1.5}>
                    {"THE 4 GOLDEN RULES"}
                </text>
            </g>

            {RULES.map((rule, i) => {
                const x = 40 + i * 222;
                const y = 512;
                return (
                    <g key={rule.num} style={{ animation: `nr-rule-in 0.5s ease-out ${rule.delay}s both` }}>
                        <rect x={x} y={y} width={210} height={80} rx={14} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.5} filter="url(#nr-shadow)" />
                        {/* Number badge */}
                        <circle cx={x + 24} cy={y + 22} r={14} fill="#3b82f6" />
                        <text x={x + 24} y={y + 27} textAnchor="middle" fontSize={13} fontWeight={800} fill="white" fontFamily="system-ui,sans-serif">
                            {rule.num}
                        </text>
                        {/* Icon */}
                        <text x={x + 185} y={y + 28} textAnchor="middle" className="nr-mono" fontSize={14} fontWeight={800} fill="#64748b">
                            {rule.icon}
                        </text>
                        {/* Rule text */}
                        <text x={x + 48} y={y + 55} fontSize={12} fontWeight={600} fill="#334155" fontFamily="system-ui,sans-serif">
                            {rule.text}
                        </text>
                    </g>
                );
            })}

            {/* Case-sensitivity callout */}
            <g style={{ animation: 'nr-card-in 0.6s ease-out 6.0s both' }}>
                <rect x={40} y={615} width={880} height={54} rx={14} fill="#0f172a" stroke="#f59e0b" strokeWidth={2} />
                <text x={60} y={648} fontSize={16} fontWeight={700} fill="#fbbf24" fontFamily="system-ui,sans-serif">{"⚠️  Case Sensitive:"}</text>
                <text x={270} y={648} className="nr-mono" fontSize={18} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"Name"}</tspan>
                    <tspan fill="#64748b">{" ≠ "}</tspan>
                    <tspan fill="#6ee7b7">{"name"}</tspan>
                    <tspan fill="#64748b">{" ≠ "}</tspan>
                    <tspan fill="#67e8f9">{"NAME"}</tspan>
                    <tspan fill="#94a3b8">{"  — these are three different variables!"}</tspan>
                </text>
            </g>

            {/* Summary */}
            <g style={{ animation: 'nr-card-in 0.5s ease-out 6.4s both' }}>
                <rect x={200} y={685} width={560} height={28} rx={8} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
                <text x={480} y={705} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569" fontFamily="system-ui,sans-serif">
                    {"Good names make code readable. Bad names cause errors."}
                </text>
            </g>

            {/* Binary ambiance */}
            <text x={30} y={470} className="nr-binary nr-float-1">{"01101001"}</text>
            <text x={900} y={490} className="nr-binary nr-float-2">{"10010110"}</text>
        </svg>
    );
};


/* ─────────────────────────────────────────────────────────
   Mobile SVG  (400 × 1150)
   ───────────────────────────────────────────────────────── */

const MobileSVG = () => {
    return (
        <svg viewBox="0 0 400 1150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="nr-grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.2} />
                </pattern>
                <filter id="nr-glow-green-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#10b981" floodOpacity={0.4} />
                </filter>
                <filter id="nr-glow-red-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#ef4444" floodOpacity={0.4} />
                </filter>
                <filter id="nr-shadow-m">
                    <feDropShadow dx={0} dy={3} stdDeviation={4} floodColor="#0f172a" floodOpacity={0.08} />
                </filter>
            </defs>

            <style>{`
                @keyframes nr-card-in-m {
                    0%   { opacity:0; transform:translateY(14px) scale(0.92); }
                    100% { opacity:1; transform:translateY(0) scale(1); }
                }
                @keyframes nr-stamp-m {
                    0%   { opacity:0; transform:scale(2) rotate(-10deg); }
                    60%  { opacity:1; transform:scale(0.95) rotate(1deg); }
                    100% { opacity:1; transform:scale(1) rotate(0deg); }
                }
                @keyframes nr-shake-m {
                    0%,100%{transform:translateX(0)} 25%{transform:translateX(-3px)} 50%{transform:translateX(3px)} 75%{transform:translateX(-2px)}
                }
                @keyframes nr-rule-m {
                    0%   { opacity:0; transform:translateX(-20px); }
                    100% { opacity:1; transform:translateX(0); }
                }
                @keyframes nr-float-m { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }

                .nr-float-m1 { animation: nr-float-m 5s ease-in-out infinite; }
                .nr-title-m  { font-size:22px; font-weight:800; fill:#0f172a; font-family:system-ui,sans-serif; }
                .nr-sub-m    { font-size:11px; fill:#64748b; font-family:system-ui,sans-serif; }
                .nr-mono-m   { font-family:'Courier New',monospace; }
            `}</style>

            <rect width="100%" height="100%" fill="url(#nr-grid-m)" />

            {/* Title */}
            <text x={200} y={32} textAnchor="middle" className="nr-title-m">{"Variable Naming Rules"}</text>
            <text x={200} y={52} textAnchor="middle" className="nr-sub-m">{"What makes a valid Python variable name?"}</text>

            {/* ── VALID section ── */}
            <g style={{ animation: 'nr-card-in-m 0.4s ease-out 0.1s both' }}>
                <rect x={20} y={72} width={360} height={28} rx={8} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1} />
                <text x={200} y={92} textAnchor="middle" fontSize={12} fontWeight={800} fill="#059669" fontFamily="system-ui,sans-serif" letterSpacing={1}>{"✅  VALID NAMES"}</text>
            </g>

            {EXAMPLES.filter(e => e.valid).map((ex, i) => {
                const y = 115 + i * 58;
                return (
                    <g key={ex.name} style={{ animation: `nr-card-in-m 0.5s ease-out ${ex.delay}s both` }}>
                        <rect x={20} y={y} width={360} height={48} rx={12} fill="#0f172a" stroke="#10b981" strokeWidth={1.5} filter="url(#nr-glow-green-m)" />
                        <text x={45} y={y + 28} className="nr-mono-m" fontSize={18} fontWeight={800} fill="#6ee7b7">{ex.name}</text>
                        <rect x={175} y={y + 12} width={150} height={22} rx={6} fill="#064e3b" opacity={0.5} />
                        <text x={250} y={y + 28} textAnchor="middle" fontSize={10} fontWeight={600} fill="#a7f3d0" fontFamily="system-ui,sans-serif">{ex.reason}</text>
                        <g style={{ animation: `nr-stamp-m 0.3s ease-out ${ex.delay + 0.25}s both`, transformOrigin: `${360}px ${y + 24}px` }}>
                            <text x={360} y={y + 32} textAnchor="middle" fontSize={18}>{"✅"}</text>
                        </g>
                    </g>
                );
            })}

            {/* ── INVALID section ── */}
            <g style={{ animation: 'nr-card-in-m 0.4s ease-out 2.1s both' }}>
                <rect x={20} y={352} width={360} height={28} rx={8} fill="#fef2f2" stroke="#fca5a5" strokeWidth={1} />
                <text x={200} y={372} textAnchor="middle" fontSize={12} fontWeight={800} fill="#dc2626" fontFamily="system-ui,sans-serif" letterSpacing={1}>{"❌  INVALID NAMES"}</text>
            </g>

            {EXAMPLES.filter(e => !e.valid).map((ex, i) => {
                const y = 395 + i * 58;
                return (
                    <g key={ex.name} style={{ animation: `nr-card-in-m 0.5s ease-out ${ex.delay}s both` }}>
                        <rect x={20} y={y} width={360} height={48} rx={12} fill="#1c1917" stroke="#ef4444" strokeWidth={1.5} filter="url(#nr-glow-red-m)" />
                        <g style={{ animation: `nr-shake-m 0.4s ease-out ${ex.delay + 0.15}s both` }}>
                            <text x={45} y={y + 28} className="nr-mono-m" fontSize={18} fontWeight={800} fill="#fca5a5">{ex.name}</text>
                            <line x1={43} y1={y + 23} x2={43 + ex.name.length * 11} y2={y + 23} stroke="#ef4444" strokeWidth={2} opacity={0.5} />
                        </g>
                        <rect x={175} y={y + 12} width={155} height={22} rx={6} fill="#450a0a" opacity={0.5} />
                        <text x={253} y={y + 28} textAnchor="middle" fontSize={10} fontWeight={600} fill="#fecaca" fontFamily="system-ui,sans-serif">{ex.reason}</text>
                        <g style={{ animation: `nr-stamp-m 0.3s ease-out ${ex.delay + 0.25}s both`, transformOrigin: `${360}px ${y + 24}px` }}>
                            <text x={360} y={y + 32} textAnchor="middle" fontSize={18}>{"❌"}</text>
                        </g>
                    </g>
                );
            })}

            {/* ── 4 RULES ── */}
            <g style={{ animation: 'nr-card-in-m 0.4s ease-out 4.0s both' }}>
                <rect x={20} y={640} width={360} height={26} rx={8} fill="#eff6ff" stroke="#93c5fd" strokeWidth={1} />
                <text x={200} y={658} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e40af" fontFamily="system-ui,sans-serif" letterSpacing={1}>{"THE 4 GOLDEN RULES"}</text>
            </g>

            {RULES.map((rule, i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                const x = 20 + col * 185;
                const y = 680 + row * 72;
                return (
                    <g key={rule.num} style={{ animation: `nr-rule-m 0.4s ease-out ${rule.delay}s both` }}>
                        <rect x={x} y={y} width={175} height={62} rx={12} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} filter="url(#nr-shadow-m)" />
                        <circle cx={x + 20} cy={y + 18} r={11} fill="#3b82f6" />
                        <text x={x + 20} y={y + 23} textAnchor="middle" fontSize={11} fontWeight={800} fill="white" fontFamily="system-ui,sans-serif">{rule.num}</text>
                        <text x={x + 148} y={y + 23} textAnchor="middle" className="nr-mono-m" fontSize={12} fontWeight={700} fill="#64748b">{rule.icon}</text>
                        <text x={x + 38} y={y + 46} fontSize={10} fontWeight={600} fill="#334155" fontFamily="system-ui,sans-serif">{rule.text}</text>
                    </g>
                );
            })}

            {/* Case sensitivity */}
            <g style={{ animation: 'nr-card-in-m 0.5s ease-out 5.8s both' }}>
                <rect x={20} y={838} width={360} height={46} rx={12} fill="#0f172a" stroke="#f59e0b" strokeWidth={1.5} />
                <text x={32} y={856} fontSize={11} fontWeight={700} fill="#fbbf24" fontFamily="system-ui,sans-serif">{"⚠️ Case Sensitive:"}</text>
                <text x={200} y={876} textAnchor="middle" className="nr-mono-m" fontSize={14} fontWeight={700}>
                    <tspan fill="#c4b5fd">{"Name"}</tspan>
                    <tspan fill="#64748b">{" ≠ "}</tspan>
                    <tspan fill="#6ee7b7">{"name"}</tspan>
                    <tspan fill="#64748b">{" ≠ "}</tspan>
                    <tspan fill="#67e8f9">{"NAME"}</tspan>
                </text>
            </g>

            {/* Summary */}
            <g style={{ animation: 'nr-card-in-m 0.4s ease-out 6.2s both' }}>
                <rect x={20} y={900} width={360} height={28} rx={8} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
                <text x={200} y={919} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569" fontFamily="system-ui,sans-serif">
                    {"Good names make code readable. Bad names cause errors."}
                </text>
            </g>
        </svg>
    );
};


/* ─────────────────────────────────────────────────────────
   Responsive Wrapper
   ───────────────────────────────────────────────────────── */

const NamingRulesAnimation = () => {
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
            <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '400/1150' }}>
                <MobileSVG />
            </div>
        );
    }

    return (
        <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '960/720' }}>
            <DesktopSVG />
        </div>
    );
};

export default NamingRulesAnimation;
