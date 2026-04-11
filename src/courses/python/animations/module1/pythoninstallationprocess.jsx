"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original zigzag layout: 900×1150) ─── */
const DesktopSVG = (props) => (
  <svg
    viewBox="0 0 900 1150"
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <pattern id="grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-d" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={8} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.08} />
      </filter>
      <filter id="warning-glow-d" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={12} floodColor="#f59e0b" floodOpacity={0.4} />
      </filter>
      <marker id="arrow-d" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
      </marker>
    </defs>
    <style>
      {`
        @keyframes dash { to { stroke-dashoffset: -20; } }
        .flow-line-d { stroke-dasharray: 10 10; animation: dash 1s linear infinite; }
        @keyframes clickAnim {
            0%, 100% { transform: translate(140px, 120px); }
            40% { transform: translate(190px, 90px) scale(1); }
            50% { transform: translate(190px, 90px) scale(0.85); }
            60% { transform: translate(190px, 90px) scale(1); }
        }
        .cursor-move-d { animation: clickAnim 3.5s ease-in-out infinite; transform-origin: top left; }
        @keyframes loadBar {
            0%, 10% { width: 0px; }
            70%, 100% { width: 150px; }
        }
        .loading-bar-d { animation: loadBar 3.5s ease-in-out infinite; }
        @keyframes drawCheck {
            0%, 25% { stroke-dashoffset: 25; opacity: 1; }
            40%, 85% { stroke-dashoffset: 0; opacity: 1; }
            95%, 100% { stroke-dashoffset: 0; opacity: 0; }
        }
        .check-anim-d { stroke-dasharray: 25; animation: drawCheck 3.5s ease-out infinite; }
        @keyframes pulseBorder {
            0%, 100% { stroke: #f59e0b; }
            50% { stroke: #fbbf24; }
        }
        .border-pulse-d { animation: pulseBorder 2s ease-in-out infinite; }
        @keyframes fadeLine1 { 0%, 20% { opacity: 0; } 30%, 100% { opacity: 1; } }
        @keyframes fadeLine2 { 0%, 50% { opacity: 0; } 60%, 100% { opacity: 1; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .type-line-1-d { animation: fadeLine1 4s infinite; }
        .type-line-2-d { animation: fadeLine2 4s infinite; }
        .cursor-blink-d { animation: blink 1s step-end infinite; }
        .text-main-title-d { font-size: 38px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .text-sub-title-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .text-box-title-d { font-size: 20px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .text-box-desc-d { font-size: 15px; fill: #64748b; font-family: system-ui, sans-serif; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 14px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={450} y={60} textAnchor="middle" className="text-main-title-d">{"How to Install Python"}</text>
    <text x={450} y={90} textAnchor="middle" className="text-sub-title-d">{"A simple 4-step journey to set up your environment"}</text>
    {/* Flow lines */}
    <path d="M 250 335 C 250 380, 650 380, 650 395" fill="none" stroke="#94a3b8" strokeWidth={4} className="flow-line-d" markerEnd="url(#arrow-d)" />
    <path d="M 650 585 C 650 630, 250 630, 250 645" fill="none" stroke="#94a3b8" strokeWidth={4} className="flow-line-d" markerEnd="url(#arrow-d)" />
    <path d="M 250 835 C 250 880, 650 880, 650 895" fill="none" stroke="#94a3b8" strokeWidth={4} className="flow-line-d" markerEnd="url(#arrow-d)" />
    {/* Step 1: Download */}
    <g transform="translate(110, 150)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title-d">{"1. Download Installer"}</text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc-d">{"Visit official python.org"}</text>
      <g transform="translate(0, 45)">
        <rect x={0} y={0} width={280} height={140} rx={12} fill="#ffffff" filter="url(#shadow-d)" />
        <path d="M 0 12 Q 0 0 12 0 L 268 0 Q 280 0 280 12 L 280 30 L 0 30 Z" fill="#f1f5f9" />
        <circle cx={15} cy={15} r={4} fill="#ef4444" />
        <circle cx={28} cy={15} r={4} fill="#eab308" />
        <circle cx={41} cy={15} r={4} fill="#22c55e" />
        <rect x={60} y={7} width={160} height={16} rx={8} fill="#e2e8f0" />
        <text x={140} y={19} textAnchor="middle" fontFamily="system-ui" fontSize={10} fill="#64748b">{"python.org/downloads"}</text>
        <rect x={60} y={60} width={160} height={45} rx={6} fill="#facc15" />
        <text x={140} y={87} textAnchor="middle" fontFamily="system-ui" fontSize={14} fontWeight={700} fill="#1e293b">{"Download Python"}</text>
        <g className="cursor-move-d">
          <path d="M 0 0 L 0 16 L 4 12 L 7 19 L 10 18 L 7 11 L 12 11 Z" fill="#0f172a" stroke="#ffffff" strokeWidth={1.5} />
        </g>
      </g>
    </g>
    {/* Step 2: Run Installer */}
    <g transform="translate(510, 400)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title-d">{"2. Run the Installer"}</text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc-d">{"Double-click the downloaded file"}</text>
      <g transform="translate(0, 45)">
        <rect x={0} y={0} width={280} height={140} rx={12} fill="#f8fafc" filter="url(#shadow-d)" stroke="#e2e8f0" strokeWidth={2} />
        <path d="M 0 12 Q 0 0 12 0 L 268 0 Q 280 0 280 12 L 280 28 L 0 28 Z" fill="#e2e8f0" />
        <text x={10} y={19} fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#475569">{"Python Setup"}</text>
        <text x={260} y={19} fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#94a3b8">{"X"}</text>
        <rect x={30} y={55} width={35} height={30} rx={4} fill="#3b82f6" />
        <path d="M 35 75 L 60 75" stroke="#ffffff" strokeWidth={2} />
        <text x={80} y={68} fontFamily="system-ui" fontSize={13} fontWeight={600} fill="#334155">{"Installing Python..."}</text>
        <rect x={80} y={80} width={150} height={8} rx={4} fill="#cbd5e0" />
        <rect x={80} y={80} height={8} rx={4} fill="#22c55e" className="loading-bar-d" />
      </g>
    </g>
    {/* Step 3: PATH */}
    <g transform="translate(110, 650)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title-d">{"3. Check the PATH Option"}</text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc-d" fill="#ea580c" fontWeight={600}>{"Crucial: Prevents future errors!"}</text>
      <g transform="translate(0, 45)">
        <rect x={0} y={0} width={280} height={140} rx={12} fill="#ffffff" filter="url(#warning-glow-d)" strokeWidth={3} className="border-pulse-d" />
        <text x={20} y={35} fontFamily="system-ui" fontSize={14} fontWeight={700} fill="#334155">{"Setup Options"}</text>
        <path d="M 20 45 L 260 45" fill="none" stroke="#e2e8f0" strokeWidth={1.5} />
        <rect x={25} y={60} width={16} height={16} rx={3} fill="#ffffff" stroke="#94a3b8" strokeWidth={2} />
        <text x={50} y={73} fontFamily="system-ui" fontSize={13} fill="#64748b">{"Install launcher for all users"}</text>
        <rect x={25} y={90} width={16} height={16} rx={3} fill="#ffffff" stroke="#3b82f6" strokeWidth={2} />
        <path d="M 28 98 L 32 102 L 39 93" fill="none" stroke="#3b82f6" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="check-anim-d" />
        <text x={50} y={103} fontFamily="system-ui" fontSize={14} fontWeight={800} fill="#0f172a">{"Add Python 3.x to PATH"}</text>
      </g>
    </g>
    {/* Step 4: Verify */}
    <g transform="translate(510, 900)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title-d">{"4. Verify Installation"}</text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc-d">{"Confirm it works in your Terminal"}</text>
      <g transform="translate(0, 45)">
        <rect x={0} y={0} width={280} height={140} rx={12} fill="#0f172a" filter="url(#shadow-d)" />
        <path d="M 0 12 Q 0 0 12 0 L 268 0 Q 280 0 280 12 L 280 26 L 0 26 Z" fill="#1e293b" />
        <circle cx={15} cy={13} r={4} fill="#64748b" />
        <circle cx={28} cy={13} r={4} fill="#64748b" />
        <text x={45} y={17} className="code-text-d" fontSize={12} fill="#64748b">{"Command Prompt"}</text>
        <g transform="translate(15, 55)">
          <text x={0} y={0} className="code-text-d" fill="#22c55e">{">"}</text>
          <text x={15} y={0} className="code-text-d type-line-1-d" fill="#e2e8f0">{"python --version"}</text>
          <text x={0} y={25} className="code-text-d type-line-2-d" fill="#93c5fd">{"Python 3.12.2"}</text>
          <text x={0} y={55} className="code-text-d type-line-2-d" fill="#22c55e">{">"}</text>
          <rect x={15} y={43} width={8} height={14} fill="#e2e8f0" className="cursor-blink-d type-line-2-d" />
        </g>
      </g>
    </g>
  </svg>
);

/* ─── Mobile SVG (vertical single-column: 400×1550) ─── */
const MobileSVG = (props) => (
  <svg
    viewBox="0 0 400 1550"
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <pattern id="grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-m" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={8} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.08} />
      </filter>
      <filter id="warning-glow-m" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={10} floodColor="#f59e0b" floodOpacity={0.4} />
      </filter>
      <marker id="arrow-m" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={7} markerHeight={7} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
      </marker>
    </defs>
    <style>
      {`
        @keyframes dash { to { stroke-dashoffset: -20; } }
        .flow-line-m { stroke-dasharray: 10 10; animation: dash 1s linear infinite; }
        @keyframes clickAnimM {
            0%, 100% { transform: translate(160px, 130px); }
            40% { transform: translate(220px, 95px) scale(1); }
            50% { transform: translate(220px, 95px) scale(0.85); }
            60% { transform: translate(220px, 95px) scale(1); }
        }
        .cursor-move-m { animation: clickAnimM 3.5s ease-in-out infinite; transform-origin: top left; }
        @keyframes loadBarM {
            0%, 10% { width: 0px; }
            70%, 100% { width: 200px; }
        }
        .loading-bar-m { animation: loadBarM 3.5s ease-in-out infinite; }
        @keyframes drawCheck {
            0%, 25% { stroke-dashoffset: 25; opacity: 1; }
            40%, 85% { stroke-dashoffset: 0; opacity: 1; }
            95%, 100% { stroke-dashoffset: 0; opacity: 0; }
        }
        .check-anim-m { stroke-dasharray: 25; animation: drawCheck 3.5s ease-out infinite; }
        @keyframes pulseBorder { 0%, 100% { stroke: #f59e0b; } 50% { stroke: #fbbf24; } }
        .border-pulse-m { animation: pulseBorder 2s ease-in-out infinite; }
        @keyframes fadeLine1 { 0%, 20% { opacity: 0; } 30%, 100% { opacity: 1; } }
        @keyframes fadeLine2 { 0%, 50% { opacity: 0; } 60%, 100% { opacity: 1; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .type-line-1-m { animation: fadeLine1 4s infinite; }
        .type-line-2-m { animation: fadeLine2 4s infinite; }
        .cursor-blink-m { animation: blink 1s step-end infinite; }

        .m-title { font-size: 28px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-step-title { font-size: 20px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .m-step-desc { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 16px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={40} textAnchor="middle" className="m-title">{"How to Install Python"}</text>
    <text x={200} y={65} textAnchor="middle" className="m-sub">{"A simple 4-step journey to set up"}</text>
    <text x={200} y={83} textAnchor="middle" className="m-sub">{"your environment"}</text>

    {/* ═══ STEP 1: Download ═══ */}
    <text x={200} y={125} textAnchor="middle" className="m-step-title">{"1. Download Installer"}</text>
    <text x={200} y={147} textAnchor="middle" className="m-step-desc">{"Visit official python.org"}</text>
    <g transform="translate(25, 165)">
      <rect x={0} y={0} width={350} height={165} rx={12} fill="#ffffff" filter="url(#shadow-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 32 L 0 32 Z" fill="#f1f5f9" />
      <circle cx={16} cy={16} r={5} fill="#ef4444" />
      <circle cx={32} cy={16} r={5} fill="#eab308" />
      <circle cx={48} cy={16} r={5} fill="#22c55e" />
      <rect x={70} y={7} width={200} height={18} rx={9} fill="#e2e8f0" />
      <text x={170} y={20} textAnchor="middle" fontFamily="system-ui" fontSize={11} fill="#64748b">{"python.org/downloads"}</text>
      <rect x={75} y={70} width={200} height={55} rx={8} fill="#facc15" />
      <text x={175} y={103} textAnchor="middle" fontFamily="system-ui" fontSize={16} fontWeight={700} fill="#1e293b">{"Download Python"}</text>
      <g className="cursor-move-m">
        <path d="M 0 0 L 0 16 L 4 12 L 7 19 L 10 18 L 7 11 L 12 11 Z" fill="#0f172a" stroke="#ffffff" strokeWidth={1.5} />
      </g>
    </g>

    {/* ── Flow arrow ── */}
    <path d="M 200 350 L 200 395" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-m)" className="flow-line-m" />

    {/* ═══ STEP 2: Run Installer ═══ */}
    <text x={200} y={435} textAnchor="middle" className="m-step-title">{"2. Run the Installer"}</text>
    <text x={200} y={457} textAnchor="middle" className="m-step-desc">{"Double-click the downloaded file"}</text>
    <g transform="translate(25, 475)">
      <rect x={0} y={0} width={350} height={155} rx={12} fill="#f8fafc" filter="url(#shadow-m)" stroke="#e2e8f0" strokeWidth={2} />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 30 L 0 30 Z" fill="#e2e8f0" />
      <text x={12} y={21} fontFamily="system-ui" fontSize={13} fontWeight={600} fill="#475569">{"Python Setup"}</text>
      <text x={330} y={21} fontFamily="system-ui" fontSize={13} fontWeight={600} fill="#94a3b8">{"X"}</text>
      <rect x={30} y={60} width={40} height={35} rx={4} fill="#3b82f6" />
      <path d="M 38 82 L 63 82" stroke="#ffffff" strokeWidth={2} />
      <text x={85} y={76} fontFamily="system-ui" fontSize={15} fontWeight={600} fill="#334155">{"Installing Python..."}</text>
      <rect x={85} y={90} width={220} height={10} rx={5} fill="#cbd5e0" />
      <rect x={85} y={90} height={10} rx={5} fill="#22c55e" className="loading-bar-m" />
    </g>

    {/* ── Flow arrow ── */}
    <path d="M 200 650 L 200 695" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-m)" className="flow-line-m" />

    {/* ═══ STEP 3: PATH Option ═══ */}
    <text x={200} y={735} textAnchor="middle" className="m-step-title">{"3. Check the PATH Option"}</text>
    <text x={200} y={757} textAnchor="middle" className="m-step-desc" fill="#ea580c" fontWeight={600}>{"Crucial: Prevents future errors!"}</text>
    <g transform="translate(25, 775)">
      <rect x={0} y={0} width={350} height={155} rx={12} fill="#ffffff" filter="url(#warning-glow-m)" strokeWidth={3} className="border-pulse-m" />
      <text x={22} y={38} fontFamily="system-ui" fontSize={15} fontWeight={700} fill="#334155">{"Setup Options"}</text>
      <path d="M 22 48 L 328 48" fill="none" stroke="#e2e8f0" strokeWidth={1.5} />
      {/* Unchecked */}
      <rect x={28} y={65} width={18} height={18} rx={4} fill="#ffffff" stroke="#94a3b8" strokeWidth={2} />
      <text x={56} y={79} fontFamily="system-ui" fontSize={14} fill="#64748b">{"Install launcher for all users"}</text>
      {/* Checked with animation */}
      <rect x={28} y={100} width={18} height={18} rx={4} fill="#ffffff" stroke="#3b82f6" strokeWidth={2} />
      <path d="M 31 109 L 35 113 L 43 103" fill="none" stroke="#3b82f6" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="check-anim-m" />
      <text x={56} y={114} fontFamily="system-ui" fontSize={15} fontWeight={800} fill="#0f172a">{"Add Python 3.x to PATH"}</text>
    </g>

    {/* ── Flow arrow ── */}
    <path d="M 200 950 L 200 995" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-m)" className="flow-line-m" />

    {/* ═══ STEP 4: Verify ═══ */}
    <text x={200} y={1035} textAnchor="middle" className="m-step-title">{"4. Verify Installation"}</text>
    <text x={200} y={1057} textAnchor="middle" className="m-step-desc">{"Confirm it works in your Terminal"}</text>
    <g transform="translate(25, 1075)">
      <rect x={0} y={0} width={350} height={165} rx={12} fill="#0f172a" filter="url(#shadow-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 28 L 0 28 Z" fill="#1e293b" />
      <circle cx={16} cy={14} r={5} fill="#64748b" />
      <circle cx={32} cy={14} r={5} fill="#64748b" />
      <text x={50} y={19} className="m-code" fontSize={12} fill="#64748b">{"Command Prompt"}</text>
      <g transform="translate(20, 58)">
        <text x={0} y={0} className="m-code" fill="#22c55e">{">"}</text>
        <text x={18} y={0} className="m-code type-line-1-m" fill="#e2e8f0">{"python --version"}</text>
        <text x={0} y={30} className="m-code type-line-2-m" fill="#93c5fd">{"Python 3.12.2"}</text>
        <text x={0} y={65} className="m-code type-line-2-m" fill="#22c55e">{">"}</text>
        <rect x={18} y={52} width={10} height={16} fill="#e2e8f0" className="cursor-blink-m type-line-2-m" />
      </g>
    </g>

    {/* ── Success indicator ── */}
    <g transform="translate(100, 1270)">
      <rect x={0} y={0} width={200} height={40} rx={20} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} />
      <text x={100} y={26} textAnchor="middle" fontFamily="system-ui" fontSize={15} fontWeight={700} fill="#16a34a">{"✓  Ready to code!"}</text>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const PythonInstallationProcessAnimation = () => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    return (
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/1550" }}>
        <MobileSVG className="w-full h-full" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "900/1150" }}>
      <DesktopSVG className="w-full h-full" />
    </div>
  );
};

export default PythonInstallationProcessAnimation;
