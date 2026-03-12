"use client";

import { useState, useEffect } from 'react';

/* ─────────────────────────────────────────────────────────
   Desktop SVG  (900 × 650)
   ───────────────────────────────────────────────────────── */

const DesktopSVG = () => {
    return (
        <svg viewBox="0 0 900 650" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="vb-grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
                </pattern>
                <filter id="vb-shadow-d" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx={0} dy={6} stdDeviation={10} floodColor="#0f172a" floodOpacity={0.12} />
                </filter>
                <filter id="vb-glow-cyan">
                    <feDropShadow dx={0} dy={0} stdDeviation={10} floodColor="#000000ff" floodOpacity={0.5} />
                </filter>
                <filter id="vb-glow-amber">
                    <feDropShadow dx={0} dy={0} stdDeviation={8} floodColor="#f59e0b" floodOpacity={0.5} />
                </filter>
                <linearGradient id="vb-box-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="vb-arrow-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
            </defs>

            <style>{`
                /* ── Stage 1: Box appears ── */
                @keyframes vb-box-enter {
                    0%   { opacity: 0; transform: scale(0.5); }
                    60%  { opacity: 1; transform: scale(1.05); }
                    100% { opacity: 1; transform: scale(1); }
                }
                /* ── Stage 2: Label slides in ── */
                @keyframes vb-label-enter {
                    0%   { opacity: 0; transform: translateX(-40px); }
                    100% { opacity: 1; transform: translateX(0); }
                }
                /* ── Stage 3: Value writes in ── */
                @keyframes vb-value-enter {
                    0%   { opacity: 0; transform: translateY(16px) scale(0.7); }
                    60%  { opacity: 1; transform: translateY(-4px) scale(1.05); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                /* ── Continuous: arrow pulse ── */
                @keyframes vb-arrow-pulse {
                    0%, 100% { opacity: 0.5; }
                    50%      { opacity: 1; }
                }
                /* ── Continuous: glow breathe ── */
                @keyframes vb-glow-breathe {
                    0%, 100% { filter: url(#vb-glow-cyan); }
                    50%      { filter: brightness(1.2) url(#vb-glow-cyan); }
                }
                /* ── Floating binary ── */
                @keyframes vb-float {
                    0%, 100% { transform: translateY(0); }
                    50%      { transform: translateY(-8px); }
                }

                .vb-box-appear   { animation: vb-box-enter 0.8s ease-out 0.5s both; }
                .vb-label-slide  { animation: vb-label-enter 0.6s ease-out 1.6s both; }
                .vb-arrow-draw   { animation: vb-label-enter 0.6s ease-out 1.8s both; }
                .vb-value-pop    { animation: vb-value-enter 0.7s ease-out 2.6s both; }
                .vb-arrow-glow   { animation: vb-arrow-pulse 2.5s ease-in-out 2.0s infinite; }
                .vb-float-1      { animation: vb-float 6s ease-in-out infinite; }
                .vb-float-2      { animation: vb-float 6s ease-in-out 2s infinite; }
                .vb-float-3      { animation: vb-float 6s ease-in-out 4s infinite; }

                .vb-title-d  { font-size: 34px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
                .vb-sub-d    { font-size: 17px; fill: #64748b; font-family: system-ui, sans-serif; }
                .vb-mono     { font-family: 'Courier New', monospace; }
                .vb-binary   { font-size: 12px; fill: #cbd5e1; font-family: 'Courier New', monospace; opacity: 0.35; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#vb-grid-d)" />

            {/* Title */}
            <text x={450} y={55} textAnchor="middle" className="vb-title-d">{"What is a Variable?"}</text>
            <text x={450} y={85} textAnchor="middle" className="vb-sub-d">{"A variable is a name that points to a value stored in memory"}</text>

            {/* ═══════════════════════════════════════════════
                CENTRE STAGE: label  →  box  →  value
               ═══════════════════════════════════════════════ */}

            {/* ── Stage 1: Memory Box appears ── */}
            <g className="vb-box-appear" style={{ transformOrigin: '450px 340px' }}>
                {/* Box */}
                <rect
                    x={340} y={230} width={220} height={220} rx={18}
                    fill="url(#vb-box-grad)"
                    stroke="#06b6d4" strokeWidth={3}
                    filter="url(#vb-glow-cyan)"
                />
                {/* Inner dashed border for style */}
                <rect
                    x={352} y={242} width={196} height={196} rx={12}
                    fill="none" stroke="#06b6d4" strokeWidth={1} strokeDasharray="6 4" opacity={0.3}
                />
                {/* Memory address chip */}
                <rect x={370} y={240} width={60} height={22} rx={6} fill="#06b6d4" opacity={0.15} />
                <text x={400} y={255} textAnchor="middle" className="vb-mono" fontSize={11} fontWeight={700} fill="#06b6d4" opacity={0.8}>
                    {"0x3A"}
                </text>
                {/* Small "memory" badge */}
                <rect x={388} y={420} width={124} height={24} rx={8} fill="#0f172a" stroke="#334155" strokeWidth={1} />
                <text x={450} y={436} textAnchor="middle" fontSize={11} fontWeight={600} fill="#64748b" fontFamily="system-ui, sans-serif">
                    {"memory cell"}
                </text>
            </g>

            {/* ── Stage 2: Label "x" slides in from left ── */}
            <g className="vb-label-slide">
                {/* Label tag */}
                <rect x={120} y={308} width={100} height={64} rx={14} fill="#f59e0b" filter="url(#vb-glow-amber)" />
                <text x={170} y={350} textAnchor="middle" className="vb-mono" fontSize={36} fontWeight={800} fill="#0f172a">
                    {"x"}
                </text>
            </g>

            {/* ── Arrow from label to box ── */}
            <g className="vb-arrow-draw vb-arrow-glow">
                <line x1={225} y1={340} x2={332} y2={340} stroke="url(#vb-arrow-grad)" strokeWidth={3.5} strokeLinecap="round" />
                <polygon points="332,330 352,340 332,350" fill="#8b5cf6" />
            </g>

            {/* ── Stage 3: Value "10" writes into the box ── */}
            <g className="vb-value-pop" style={{ transformOrigin: '450px 345px' }}>
                <text x={450} y={360} textAnchor="middle" className="vb-mono" fontSize={64} fontWeight={800} fill="#e2e8f0">
                    {"10"}
                </text>
            </g>

            {/* ═══════════════════════════════════════════════
                Code line at bottom
               ═══════════════════════════════════════════════ */}
            <g className="vb-value-pop" style={{ animationDelay: '3.2s' }}>
                <rect x={220} y={510} width={460} height={52} rx={14} fill="#0f172a" stroke="#334155" strokeWidth={1.5} />
                <text x={450} y={543} textAnchor="middle" className="vb-mono" fontSize={22} fontWeight={700}>
                    <tspan fill="#f59e0b">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#06b6d4">{"10"}</tspan>
                </text>
            </g>

            {/* ═══════════════════════════════════════════════
                Explanation callouts (left + right)
               ═══════════════════════════════════════════════ */}
            {/* Left callout — label */}
            <g className="vb-label-slide" style={{ animationDelay: '2.2s' }}>
                <rect x={42} y={420} width={178} height={60} rx={12} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.5} />
                <text x={131} y={446} textAnchor="middle" fontSize={13} fontWeight={700} fill="#92400e" fontFamily="system-ui, sans-serif">
                    {"Label (name)"}
                </text>
                <text x={131} y={466} textAnchor="middle" fontSize={12} fill="#a16207" fontFamily="system-ui, sans-serif">
                    {"points to the value"}
                </text>
            </g>

            {/* Right callout — value */}
            <g className="vb-value-pop" style={{ animationDelay: '3.4s' }}>
                <rect x={610} y={290} width={210} height={60} rx={12} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={715} y={316} textAnchor="middle" fontSize={13} fontWeight={700} fill="#065f46" fontFamily="system-ui, sans-serif">
                    {"Value stored in memory"}
                </text>
                <text x={715} y={336} textAnchor="middle" fontSize={12} fill="#047857" fontFamily="system-ui, sans-serif">
                    {"the actual data: 10"}
                </text>
            </g>

            {/* Summary bar */}
            <g className="vb-value-pop" style={{ animationDelay: '3.8s' }}>
                <rect x={180} y={585} width={540} height={42} rx={12} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={450} y={612} textAnchor="middle" fontSize={15} fontWeight={700} fill="#334155" fontFamily="system-ui, sans-serif">
                    {"Variable  =  name  →  value in memory"}
                </text>
            </g>

            {/* Floating binary ambiance */}
            <text x={50} y={180} className="vb-binary vb-float-1">{"01101001"}</text>
            <text x={810} y={250} className="vb-binary vb-float-2">{"10010110"}</text>
            <text x={780} y={520} className="vb-binary vb-float-3">{"11010011"}</text>
        </svg>
    );
};

/* ─────────────────────────────────────────────────────────
   Mobile SVG  (400 × 750)
   ───────────────────────────────────────────────────────── */

const MobileSVG = () => {
    return (
        <svg viewBox="0 0 400 750" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="vb-grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
                </pattern>
                <filter id="vb-shadow-m" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx={0} dy={4} stdDeviation={6} floodColor="#0f172a" floodOpacity={0.10} />
                </filter>
                <filter id="vb-glow-cyan-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={8} floodColor="#06b6d4" floodOpacity={0.5} />
                </filter>
                <filter id="vb-glow-amber-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#f59e0b" floodOpacity={0.5} />
                </filter>
                <linearGradient id="vb-box-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="vb-arrow-grad-m" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
            </defs>

            <style>{`
                @keyframes vb-box-enter-m {
                    0%   { opacity: 0; transform: scale(0.5); }
                    60%  { opacity: 1; transform: scale(1.05); }
                    100% { opacity: 1; transform: scale(1); }
                }
                @keyframes vb-label-enter-m {
                    0%   { opacity: 0; transform: translateY(-30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                @keyframes vb-value-enter-m {
                    0%   { opacity: 0; transform: translateY(12px) scale(0.7); }
                    60%  { opacity: 1; transform: translateY(-3px) scale(1.05); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes vb-arrow-pulse-m {
                    0%, 100% { opacity: 0.5; }
                    50%      { opacity: 1; }
                }
                @keyframes vb-float-m {
                    0%, 100% { transform: translateY(0); }
                    50%      { transform: translateY(-5px); }
                }

                .vb-box-appear-m   { animation: vb-box-enter-m 0.8s ease-out 0.5s both; }
                .vb-label-slide-m  { animation: vb-label-enter-m 0.6s ease-out 1.6s both; }
                .vb-arrow-draw-m   { animation: vb-label-enter-m 0.6s ease-out 1.8s both; }
                .vb-value-pop-m    { animation: vb-value-enter-m 0.7s ease-out 2.6s both; }
                .vb-arrow-glow-m   { animation: vb-arrow-pulse-m 2.5s ease-in-out 2.0s infinite; }
                .vb-float-m1       { animation: vb-float-m 6s ease-in-out infinite; }
                .vb-float-m2       { animation: vb-float-m 6s ease-in-out 2s infinite; }

                .vb-title-m  { font-size: 26px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
                .vb-sub-m    { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
                .vb-mono-m   { font-family: 'Courier New', monospace; }
                .vb-binary-m { font-size: 11px; fill: #cbd5e1; font-family: 'Courier New', monospace; opacity: 0.35; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#vb-grid-m)" />

            {/* Title */}
            <text x={200} y={38} textAnchor="middle" className="vb-title-m">{"What is a Variable?"}</text>
            <text x={200} y={60} textAnchor="middle" className="vb-sub-m">{"A name that points to a value"}</text>
            <text x={200} y={78} textAnchor="middle" className="vb-sub-m">{"stored in memory"}</text>

            {/* ── Label "x" at top ── */}
            <g className="vb-label-slide-m">
                <rect x={140} y={105} width={120} height={56} rx={14} fill="#f59e0b" filter="url(#vb-glow-amber-m)" />
                <text x={200} y={142} textAnchor="middle" className="vb-mono-m" fontSize={30} fontWeight={800} fill="#0f172a">
                    {"x"}
                </text>
            </g>

            {/* ── Arrow from label down to box ── */}
            <g className="vb-arrow-draw-m vb-arrow-glow-m">
                <line x1={200} y1={166} x2={200} y2={218} stroke="url(#vb-arrow-grad-m)" strokeWidth={3} strokeLinecap="round" />
                <polygon points="190,218 200,238 210,218" fill="#8b5cf6" />
            </g>

            {/* ── Memory Box ── */}
            <g className="vb-box-appear-m" style={{ transformOrigin: '200px 340px' }}>
                <rect
                    x={90} y={240} width={220} height={200} rx={18}
                    fill="url(#vb-box-grad-m)"
                    stroke="#06b6d4" strokeWidth={3}
                    filter="url(#vb-glow-cyan-m)"
                />
                <rect
                    x={102} y={252} width={196} height={176} rx={12}
                    fill="none" stroke="#06b6d4" strokeWidth={1} strokeDasharray="6 4" opacity={0.3}
                />
                {/* Address chip */}
                <rect x={120} y={250} width={55} height={20} rx={6} fill="#06b6d4" opacity={0.15} />
                <text x={148} y={264} textAnchor="middle" className="vb-mono-m" fontSize={10} fontWeight={700} fill="#06b6d4" opacity={0.8}>
                    {"0x3A"}
                </text>
                {/* Memory badge */}
                <rect x={140} y={410} width={120} height={22} rx={8} fill="#0f172a" stroke="#334155" strokeWidth={1} />
                <text x={200} y={425} textAnchor="middle" fontSize={10} fontWeight={600} fill="#64748b" fontFamily="system-ui, sans-serif">
                    {"memory cell"}
                </text>
            </g>

            {/* ── Value "10" ── */}
            <g className="vb-value-pop-m" style={{ transformOrigin: '200px 345px' }}>
                <text x={200} y={360} textAnchor="middle" className="vb-mono-m" fontSize={56} fontWeight={800} fill="#e2e8f0">
                    {"10"}
                </text>
            </g>

            {/* ── Callouts ── */}
            <g className="vb-label-slide-m" style={{ animationDelay: '2.2s' }}>
                <rect x={30} y={480} width={155} height={55} rx={12} fill="#fffbeb" stroke="#fcd34d" strokeWidth={1.5} />
                <text x={108} y={503} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e" fontFamily="system-ui, sans-serif">
                    {"Label (name)"}
                </text>
                <text x={108} y={520} textAnchor="middle" fontSize={11} fill="#a16207" fontFamily="system-ui, sans-serif">
                    {"points to the value"}
                </text>
            </g>
            <g className="vb-value-pop-m" style={{ animationDelay: '3.0s' }}>
                <rect x={215} y={480} width={155} height={55} rx={12} fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1.5} />
                <text x={293} y={503} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46" fontFamily="system-ui, sans-serif">
                    {"Value in memory"}
                </text>
                <text x={293} y={520} textAnchor="middle" fontSize={11} fill="#047857" fontFamily="system-ui, sans-serif">
                    {"the actual data: 10"}
                </text>
            </g>

            {/* ── Code line ── */}
            <g className="vb-value-pop-m" style={{ animationDelay: '3.2s' }}>
                <rect x={60} y={560} width={280} height={46} rx={12} fill="#0f172a" stroke="#334155" strokeWidth={1.5} />
                <text x={200} y={590} textAnchor="middle" className="vb-mono-m" fontSize={20} fontWeight={700}>
                    <tspan fill="#f59e0b">{"x"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#06b6d4">{"10"}</tspan>
                </text>
            </g>

            {/* ── Summary bar ── */}
            <g className="vb-value-pop-m" style={{ animationDelay: '3.8s' }}>
                <rect x={30} y={630} width={340} height={38} rx={10} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={200} y={655} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155" fontFamily="system-ui, sans-serif">
                    {"Variable  =  name  →  value in memory"}
                </text>
            </g>

            {/* Floating binary */}
            <text x={20} y={190} className="vb-binary-m vb-float-m1">{"01101001"}</text>
            <text x={330} y={400} className="vb-binary-m vb-float-m2">{"10010110"}</text>
        </svg>
    );
};

/* ─────────────────────────────────────────────────────────
   Responsive Wrapper
   ───────────────────────────────────────────────────────── */

const VariableBoxAnimation = () => {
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
            <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '400/750' }}>
                <MobileSVG />
            </div>
        );
    }

    return (
        <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/650' }}>
            <DesktopSVG />
        </div>
    );
};

export default VariableBoxAnimation;
