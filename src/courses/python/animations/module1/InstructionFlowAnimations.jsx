"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original layout: 900×700, triangular flow) ─── */
const DesktopSVG = (props) => (
  <svg
    viewBox="0 0 900 700"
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
      <filter id="text-glow-d">
        <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="thicken" />
        <feFlood floodColor="#ffffff" floodOpacity={1} result="glowColor" />
        <feComposite in="glowColor" in2="thicken" operator="in" result="glow" />
        <feMerge>
          <feMergeNode in="glow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <marker id="arrow-d" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    <style>
      {`
        @keyframes dash { to { stroke-dashoffset: -20; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes pulse-flame { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.3); } }
        .flow-line-d { stroke-dasharray: 10 10; animation: dash 1s linear infinite; }
        .cursor-blink-d { animation: blink 1s step-end infinite; }
        .floating-d { animation: float 4s ease-in-out infinite; }
        .floating-delay-d { animation: float 4s ease-in-out infinite; animation-delay: 2s; }
        .flame-anim-d { animation: pulse-flame 0.2s infinite alternate; transform-origin: top; }
        .text-title-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .text-sub-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .text-box-title-d { font-size: 22px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .text-box-desc-d { font-size: 16px; fill: #475569; font-family: system-ui, sans-serif; }
        .text-label-d { font-size: 16px; font-weight: 700; fill: #475569; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 14px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={450} y={60} textAnchor="middle" className="text-title-d">
      {"What is Programming?"}
    </text>
    <text x={450} y={90} textAnchor="middle" className="text-sub-d">
      {"The journey from your ideas to a working application"}
    </text>
    {/* Flow line: Write Code → Processing */}
    <path d="M 350 210 L 530 210" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-d)" className="flow-line-d" />
    <text x={440} y={195} textAnchor="middle" className="text-label-d" filter="url(#text-glow-d)">{"Interpreter"}</text>
    {/* Flow line: Processing → Output */}
    <path d="M 770 210 C 900 210, 900 520, 600 520" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-d)" className="flow-line-d" />
    <text x={800} y={380} textAnchor="middle" className="text-label-d" filter="url(#text-glow-d)">{"Executes"}</text>
    {/* Flow line: Output → Write Code */}
    <path d="M 300 520 C 0 520, 0 210, 130 210" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-d)" className="flow-line-d" />
    <text x={80} y={430} textAnchor="middle" className="text-label-d" filter="url(#text-glow-d)">{"Debug / Improve"}</text>
    {/* Box 1: Write Code */}
    <g transform="translate(150, 140)">
      <rect x={0} y={0} width={200} height={140} rx={12} fill="#1e293b" filter="url(#shadow-d)" />
      <path d="M 0 12 Q 0 0 12 0 L 188 0 Q 200 0 200 12 L 200 24 L 0 24 Z" fill="#334155" />
      <circle cx={15} cy={12} r={4} fill="#ef4444" />
      <circle cx={28} cy={12} r={4} fill="#eab308" />
      <circle cx={41} cy={12} r={4} fill="#22c55e" />
      <text x={15} y={55} className="code-text-d" fill="#c678dd">{"def"}</text>
      <text x={45} y={55} className="code-text-d" fill="#61afef">{"hello"}</text>
      <text x={85} y={55} className="code-text-d" fill="#e2e8f0">{"():"}</text>
      <text x={35} y={80} className="code-text-d" fill="#56b6c2">{"print"}</text>
      <text x={75} y={80} className="code-text-d" fill="#e2e8f0">{"("}</text>
      <text x={83} y={80} className="code-text-d" fill="#98c379">{'"World!"'}</text>
      <text x={145} y={80} className="code-text-d" fill="#e2e8f0">{")"}</text>
      <rect x={155} y={70} width={8} height={12} fill="#e2e8f0" className="cursor-blink-d" />
      <text x={100} y={185} textAnchor="middle" className="text-box-title-d">{"1. Write Code"}</text>
      <text x={100} y={210} textAnchor="middle" className="text-box-desc-d">{"Give instructions using"}</text>
      <text x={100} y={235} textAnchor="middle" className="text-box-desc-d">
        {"a language like "}
        <tspan fill="#0284c7" fontWeight={700}>{"Python"}</tspan>
      </text>
    </g>
    {/* Box 2: Processing */}
    <g transform="translate(550, 140)">
      <rect x={0} y={0} width={200} height={140} rx={12} fill="#ffffff" stroke="#e2e8f0" strokeWidth={2} filter="url(#shadow-d)" />
      <rect x={50} y={30} width={100} height={80} rx={8} fill="#f1f5f9" stroke="#cbd5e0" strokeWidth={3} />
      <rect x={65} y={45} width={70} height={50} rx={6} fill="#3b82f6" />
      <path d="M 65 60 L 135 60 M 65 80 L 135 80 M 85 45 L 85 95 M 115 45 L 115 95" stroke="#2563eb" strokeWidth={2} opacity={0.5} />
      <path d="M 60 25 L 60 30 M 75 25 L 75 30 M 90 25 L 90 30 M 105 25 L 105 30 M 120 25 L 120 30 M 135 25 L 135 30" stroke="#94a3b8" strokeWidth={3} />
      <path d="M 60 110 L 60 115 M 75 110 L 75 115 M 90 110 L 90 115 M 105 110 L 105 115 M 120 110 L 120 115 M 135 110 L 135 115" stroke="#94a3b8" strokeWidth={3} />
      <text x={25} y={45} className="code-text-d floating-d" fill="#94a3b8">{"01"}</text>
      <text x={150} y={105} className="code-text-d floating-delay-d" fill="#94a3b8">{"10"}</text>
      <text x={100} y={185} textAnchor="middle" className="text-box-title-d">{"2. Processing"}</text>
      <text x={100} y={210} textAnchor="middle" className="text-box-desc-d">{"The computer translates"}</text>
      <text x={100} y={235} textAnchor="middle" className="text-box-desc-d">{"and runs your logic"}</text>
    </g>
    {/* Box 3: Output */}
    <g transform="translate(350, 450)">
      <rect x={0} y={0} width={200} height={140} rx={12} fill="#0f172a" filter="url(#shadow-d)" />
      <path d="M 0 12 Q 0 0 12 0 L 188 0 Q 200 0 200 12 L 200 24 L 0 24 Z" fill="#cbd5e0" />
      <rect x={5} y={30} width={190} height={105} rx={6} fill="#e0f2fe" />
      <g transform="translate(100, 75)">
        <path d="M -8 30 Q 0 50 8 30 Z" fill="#ef4444" className="flame-anim-d" />
        <path d="M -15 20 L -25 35 L -10 25 Z" fill="#ea580c" />
        <path d="M 15 20 L 25 35 L 10 25 Z" fill="#ea580c" />
        <path d="M 0 -25 Q -15 0 -15 25 L 15 25 Q 15 0 0 -25 Z" fill="#f97316" />
        <circle cx={0} cy={5} r={5} fill="#bae6fd" stroke="#fff" strokeWidth={2} />
      </g>
      <text x={100} y={120} textAnchor="middle" fontFamily="system-ui" fontSize={14} fontWeight={700} fill="#0369a1">
        {"Success!"}
      </text>
      <text x={100} y={185} textAnchor="middle" className="text-box-title-d">{"3. Output"}</text>
      <text x={100} y={210} textAnchor="middle" className="text-box-desc-d">{"Your ideas come to life as"}</text>
      <text x={100} y={235} textAnchor="middle" className="text-box-desc-d">{"apps, games, or data!"}</text>
    </g>
  </svg>
);

/* ─── Mobile SVG (vertical flow: 400×1200, stacked top-to-bottom) ─── */
const MobileSVG = (props) => (
  <svg
    viewBox="0 0 400 1200"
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
      <filter id="text-glow-m">
        <feMorphology in="SourceAlpha" operator="dilate" radius={3} result="thicken" />
        <feFlood floodColor="#ffffff" floodOpacity={1} result="glowColor" />
        <feComposite in="glowColor" in2="thicken" operator="in" result="glow" />
        <feMerge>
          <feMergeNode in="glow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <marker id="arrow-m" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    <style>
      {`
        @keyframes dash { to { stroke-dashoffset: -20; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes float-m { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes pulse-flame-m { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.3); } }
        .flow-line-m { stroke-dasharray: 10 10; animation: dash 1s linear infinite; }
        .cursor-blink-m { animation: blink 1s step-end infinite; }
        .floating-m { animation: float-m 4s ease-in-out infinite; }
        .floating-delay-m { animation: float-m 4s ease-in-out infinite; animation-delay: 2s; }
        .flame-anim-m { animation: pulse-flame-m 0.2s infinite alternate; transform-origin: top; }

        .m-title { font-size: 28px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-box-title { font-size: 22px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .m-box-desc { font-size: 15px; fill: #475569; font-family: system-ui, sans-serif; }
        .m-label { font-size: 15px; font-weight: 700; fill: #475569; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={40} textAnchor="middle" className="m-title">
      {"What is Programming?"}
    </text>
    <text x={200} y={65} textAnchor="middle" className="m-sub">
      {"The journey from your ideas to a"}
    </text>
    <text x={200} y={85} textAnchor="middle" className="m-sub">
      {"working application"}
    </text>

    {/* ═══════════ STEP 1: Write Code ═══════════ */}
    <g transform="translate(25, 115)">
      {/* Code editor box */}
      <rect x={0} y={0} width={350} height={170} rx={12} fill="#1e293b" filter="url(#shadow-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 28 L 0 28 Z" fill="#334155" />
      <circle cx={16} cy={14} r={5} fill="#ef4444" />
      <circle cx={32} cy={14} r={5} fill="#eab308" />
      <circle cx={48} cy={14} r={5} fill="#22c55e" />
      <text x={20} y={65} className="m-code" fill="#c678dd">
        {"def "}
        <tspan fill="#61afef">{"hello"}</tspan>
        <tspan fill="#e2e8f0">{"():"}</tspan>
      </text>
      <text x={44} y={95} className="m-code" fill="#56b6c2">
        {"print"}
        <tspan fill="#e2e8f0">{"("}</tspan>
        <tspan fill="#98c379">{'"World!"'}</tspan>
        <tspan fill="#e2e8f0">{")"}</tspan>
      </text>
      <rect x={215} y={82} width={10} height={16} fill="#e2e8f0" className="cursor-blink-m" />
      {/* Step number badge */}
      <circle cx={330} cy={150} r={16} fill="#3b82f6" />
      <text x={330} y={156} textAnchor="middle" fontFamily="system-ui" fontSize={16} fontWeight={800} fill="#fff">{"1"}</text>
    </g>
    {/* Label */}
    <text x={200} y={315} textAnchor="middle" className="m-box-title">{"Write Code"}</text>
    <text x={200} y={340} textAnchor="middle" className="m-box-desc">
      {"Give instructions using "}
      <tspan fill="#0284c7" fontWeight={700}>{"Python"}</tspan>
    </text>

    {/* ── Flow arrow down: "Interpreter" ── */}
    <path d="M 200 360 L 200 420" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-m)" className="flow-line-m" />
    <text x={200} y={400} textAnchor="middle" className="m-label" filter="url(#text-glow-m)" dx={50}>{"Interpreter"}</text>

    {/* ═══════════ STEP 2: Processing ═══════════ */}
    <g transform="translate(25, 440)">
      <rect x={0} y={0} width={350} height={170} rx={12} fill="#ffffff" stroke="#e2e8f0" strokeWidth={2} filter="url(#shadow-m)" />
      {/* Chipset */}
      <rect x={125} y={25} width={100} height={80} rx={8} fill="#f1f5f9" stroke="#cbd5e0" strokeWidth={3} />
      <rect x={140} y={40} width={70} height={50} rx={6} fill="#3b82f6" />
      <path d="M 140 55 L 210 55 M 140 75 L 210 75 M 160 40 L 160 90 M 190 40 L 190 90" stroke="#2563eb" strokeWidth={2} opacity={0.5} />
      {/* Pins top */}
      <path d="M 135 20 L 135 25 M 150 20 L 150 25 M 165 20 L 165 25 M 180 20 L 180 25 M 195 20 L 195 25 M 210 20 L 210 25" stroke="#94a3b8" strokeWidth={3} />
      {/* Pins bottom */}
      <path d="M 135 105 L 135 110 M 150 105 L 150 110 M 165 105 L 165 110 M 180 105 L 180 110 M 195 105 L 195 110 M 210 105 L 210 110" stroke="#94a3b8" strokeWidth={3} />
      {/* Floating binary */}
      <text x={100} y={45} className="m-code floating-m" fill="#94a3b8">{"01"}</text>
      <text x={230} y={100} className="m-code floating-delay-m" fill="#94a3b8">{"10"}</text>
      {/* Step number badge */}
      <circle cx={330} cy={150} r={16} fill="#3b82f6" />
      <text x={330} y={156} textAnchor="middle" fontFamily="system-ui" fontSize={16} fontWeight={800} fill="#fff">{"2"}</text>
    </g>
    {/* Label */}
    <text x={200} y={640} textAnchor="middle" className="m-box-title">{"Processing"}</text>
    <text x={200} y={665} textAnchor="middle" className="m-box-desc">{"Computer translates & runs your logic"}</text>

    {/* ── Flow arrow down: "Executes" ── */}
    <path d="M 200 685 L 200 745" fill="none" stroke="#94a3b8" strokeWidth={4} markerEnd="url(#arrow-m)" className="flow-line-m" />
    <text x={200} y={725} textAnchor="middle" className="m-label" filter="url(#text-glow-m)" dx={50}>{"Executes"}</text>

    {/* ═══════════ STEP 3: Output ═══════════ */}
    <g transform="translate(25, 765)">
      <rect x={0} y={0} width={350} height={170} rx={12} fill="#0f172a" filter="url(#shadow-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 28 L 0 28 Z" fill="#cbd5e0" />
      <rect x={8} y={35} width={334} height={128} rx={6} fill="#e0f2fe" />
      {/* Rocket with flame */}
      <g transform="translate(175, 90)">
        <path d="M -8 30 Q 0 50 8 30 Z" fill="#ef4444" className="flame-anim-m" />
        <path d="M -15 20 L -25 35 L -10 25 Z" fill="#ea580c" />
        <path d="M 15 20 L 25 35 L 10 25 Z" fill="#ea580c" />
        <path d="M 0 -25 Q -15 0 -15 25 L 15 25 Q 15 0 0 -25 Z" fill="#f97316" />
        <circle cx={0} cy={5} r={5} fill="#bae6fd" stroke="#fff" strokeWidth={2} />
      </g>
      <text x={175} y={140} textAnchor="middle" fontFamily="system-ui" fontSize={16} fontWeight={700} fill="#0369a1">
        {"Success!"}
      </text>
      {/* Step number badge */}
      <circle cx={330} cy={150} r={16} fill="#3b82f6" />
      <text x={330} y={156} textAnchor="middle" fontFamily="system-ui" fontSize={16} fontWeight={800} fill="#fff">{"3"}</text>
    </g>
    {/* Label */}
    <text x={200} y={968} textAnchor="middle" className="m-box-title">{"Output"}</text>
    <text x={200} y={993} textAnchor="middle" className="m-box-desc">{"Your ideas come to life as"}</text>
    <text x={200} y={1015} textAnchor="middle" className="m-box-desc">{"apps, games, or data!"}</text>

    {/* ── Cycle-back indicator: "Debug / Improve" ── */}
    <g transform="translate(50, 1045)">
      <rect x={0} y={0} width={300} height={70} rx={14} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={2} filter="url(#shadow-m)" />
      {/* Circular arrow icon */}
      <g transform="translate(45, 35)">
        <path d="M 0 -12 A 12 12 0 1 1 -10 6" fill="none" stroke="#94a3b8" strokeWidth={3} strokeLinecap="round" markerEnd="url(#arrow-m)" className="flow-line-m" />
      </g>
      <text x={85} y={30} className="m-label" fill="#475569">{"Debug / Improve"}</text>
      <text x={85} y={52} fontFamily="system-ui" fontSize={13} fontWeight={600} fill="#94a3b8">
        {"↑  Back to Step 1"}
      </text>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const InstructionFlowAnimation = () => {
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
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/1200" }}>
        <MobileSVG className="w-full h-full" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "900/700" }}>
      <DesktopSVG className="w-full h-full" />
    </div>
  );
};

export default InstructionFlowAnimation;
