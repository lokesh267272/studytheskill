"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original, untouched layout: 900×700, horizontal) ─── */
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
        <path
          d="M 40 0 L 0 0 0 40"
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={1.5}
        />
      </pattern>
      <filter id="shadow-d" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow
          dx={0}
          dy={8}
          stdDeviation={8}
          floodColor="#0f172a"
          floodOpacity={0.08}
        />
      </filter>
      <filter id="glow-accent-d" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={12}
          floodColor="#3b82f6"
          floodOpacity={0.2}
        />
      </filter>
      <marker
        id="arrow-d"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    <style>
      {`
        @keyframes dash { to { stroke-dashoffset: -20; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        .flow-line-d { stroke-dasharray: 10 10; animation: dash 1s linear infinite; }
        .cursor-blink-d { animation: blink 1s step-end infinite; }
        .text-title-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .text-sub-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .text-section-d { font-size: 22px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .text-box-title-d { font-size: 18px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .text-box-desc-d { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 15px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={450} y={55} textAnchor="middle" className="text-title-d">
      {"What is Python?"}
    </text>
    <text x={450} y={85} textAnchor="middle" className="text-sub-d">
      {"A simple, powerful language that reads like plain English"}
    </text>
    {/* Java code block */}
    <g transform="translate(60, 130)">
      <rect x={0} y={0} width={340} height={170} rx={12} fill="#0f172a" filter="url(#shadow-d)" opacity={0.95} />
      <path d="M 0 12 Q 0 0 12 0 L 328 0 Q 340 0 340 12 L 340 24 L 0 24 Z" fill="#1e293b" />
      <circle cx={15} cy={12} r={4} fill="#64748b" />
      <circle cx={28} cy={12} r={4} fill="#64748b" />
      <circle cx={41} cy={12} r={4} fill="#64748b" />
      <text x={20} y={55} className="code-text-d" fill="#c678dd">
        {"public class "}
        <tspan fill="#e5c07b">{"Main"}</tspan>
        <tspan fill="#e2e8f0">{"{"}</tspan>
      </text>
      <text x={40} y={80} className="code-text-d" fill="#c678dd">
        {"public static void "}
        <tspan fill="#61afef">{"main"}</tspan>
        <tspan fill="#e2e8f0">{"(String[] args) {"}</tspan>
      </text>
      <text x={60} y={105} className="code-text-d" fill="#e2e8f0">
        {"System."}
        <tspan fill="#e06c75">{"out"}</tspan>
        {"."}
        <tspan fill="#56b6c2">{"println"}</tspan>
        {"("}
        <tspan fill="#98c379">{'"Hello!"'}</tspan>
        {");"}
      </text>
      <text x={40} y={130} className="code-text-d" fill="#e2e8f0">{"}"}</text>
      <text x={20} y={155} className="code-text-d" fill="#e2e8f0">{"}"}</text>
      <text x={170} y={200} textAnchor="middle" className="text-box-title-d" fill="#475569">
        {"Other Languages"}
      </text>
      <text x={170} y={220} textAnchor="middle" className="text-box-desc-d">
        {"Requires complex boilerplate"}
      </text>
    </g>
    {/* VS badge */}
    <g transform="translate(450, 215)">
      <circle cx={0} cy={0} r={22} fill="#f1f5f9" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-d)" />
      <text x={0} y={6} textAnchor="middle" fontFamily="system-ui" fontWeight={800} fontSize={16} fill="#64748b">
        {"VS"}
      </text>
    </g>
    {/* Python code block */}
    <g transform="translate(500, 130)">
      <rect x={0} y={0} width={340} height={170} rx={12} fill="#1e293b" filter="url(#glow-accent-d)" stroke="#3b82f6" strokeWidth={2} />
      <path d="M 0 12 Q 0 0 12 0 L 328 0 Q 340 0 340 12 L 340 24 L 0 24 Z" fill="#334155" />
      <circle cx={15} cy={12} r={4} fill="#ef4444" />
      <circle cx={28} cy={12} r={4} fill="#eab308" />
      <circle cx={41} cy={12} r={4} fill="#22c55e" />
      <text x={40} y={105} className="code-text-d" fill="#56b6c2">
        {"print"}
        <tspan fill="#e2e8f0">{"("}</tspan>
        <tspan fill="#98c379">{'"Hello!"'}</tspan>
        <tspan fill="#e2e8f0">{")"}</tspan>
      </text>
      <rect x={185} y={92} width={10} height={16} fill="#3b82f6" className="cursor-blink-d" />
      <text x={170} y={200} textAnchor="middle" className="text-box-title-d" fill="#0369a1">
        {"Python"}
      </text>
      <text x={170} y={220} textAnchor="middle" className="text-box-desc-d">
        {"One simple, readable line"}
      </text>
    </g>
    {/* Divider */}
    <path d="M 150 380 L 750 380" fill="none" stroke="#e2e8f0" strokeWidth={2} strokeDasharray="8 8" />
    <rect x={300} y={365} width={300} height={30} fill="#f8fafc" />
    <text x={450} y={386} textAnchor="middle" className="text-section-d" fill="#334155">
      {"What can you build with it?"}
    </text>
    {/* Python logo center */}
    <g transform="translate(450, 450)">
      <circle cx={0} cy={0} r={35} fill="#ffffff" stroke="#e2e8f0" strokeWidth={3} filter="url(#shadow-d)" />
      <path d="M -8 -15 C -20 -15, -20 -5, -20 -5 L -20 5 L -5 5 L -5 -5 C -5 -10, -8 -15, -8 -15 Z" fill="#3776AB" />
      <path d="M -20 5 C -20 15, -10 15, -10 15 L 0 15 L 0 5 C 0 5, 0 0, -10 0 L -20 0 Z" fill="#3776AB" />
      <path d="M 8 15 C 20 15, 20 5, 20 5 L 20 -5 L 5 -5 L 5 5 C 5 10, 8 15, 8 15 Z" fill="#FFD343" />
      <path d="M 20 -5 C 20 -15, 10 -15, 10 -15 L 0 -15 L 0 -5 C 0 -5, 0 0, 10 0 L 20 0 Z" fill="#FFD343" />
      <circle cx={-12} cy={-9} r={2} fill="#fff" />
      <circle cx={12} cy={9} r={2} fill="#fff" />
    </g>
    {/* Flow lines */}
    <path d="M 415 450 Q 200 450 200 520" fill="none" stroke="#94a3b8" strokeWidth={3} className="flow-line-d" markerEnd="url(#arrow-d)" />
    <path d="M 450 485 L 450 520" fill="none" stroke="#94a3b8" strokeWidth={3} className="flow-line-d" markerEnd="url(#arrow-d)" />
    <path d="M 485 450 Q 700 450 700 520" fill="none" stroke="#94a3b8" strokeWidth={3} className="flow-line-d" markerEnd="url(#arrow-d)" />
    {/* Card 1: AI & Data */}
    <g transform="translate(110, 540)">
      <rect x={0} y={0} width={180} height={90} rx={12} fill="#ffffff" filter="url(#shadow-d)" stroke="#e0f2fe" strokeWidth={2} />
      <g transform="translate(20, 25)">
        <rect x={0} y={25} width={10} height={15} rx={2} fill="#cbd5e0" />
        <rect x={15} y={15} width={10} height={25} rx={2} fill="#94a3b8" />
        <rect x={30} y={5} width={10} height={35} rx={2} fill="#3b82f6" />
        <path d="M 5 25 L 20 15 L 35 5" fill="none" stroke="#f59e0b" strokeWidth={3} strokeLinecap="round" />
        <circle cx={35} cy={5} r={3} fill="#f59e0b" />
      </g>
      <text x={75} y={40} className="text-box-title-d">{"AI & Data"}</text>
      <text x={75} y={60} className="text-box-desc-d">{"Analyze & Predict"}</text>
    </g>
    {/* Card 2: Web Apps */}
    <g transform="translate(360, 540)">
      <rect x={0} y={0} width={180} height={90} rx={12} fill="#ffffff" filter="url(#shadow-d)" stroke="#e0f2fe" strokeWidth={2} />
      <g transform="translate(20, 25)">
        <rect x={0} y={0} width={40} height={35} rx={4} fill="#f1f5f9" stroke="#64748b" strokeWidth={2} />
        <path d="M 0 10 L 40 10" fill="none" stroke="#64748b" strokeWidth={2} />
        <circle cx={6} cy={5} r={2} fill="#ef4444" />
        <circle cx={12} cy={5} r={2} fill="#eab308" />
        <rect x={5} y={15} width={30} height={4} rx={2} fill="#cbd5e0" />
        <rect x={5} y={23} width={20} height={4} rx={2} fill="#cbd5e0" />
      </g>
      <text x={75} y={40} className="text-box-title-d">{"Web Apps"}</text>
      <text x={75} y={60} className="text-box-desc-d">{"Build Websites"}</text>
    </g>
    {/* Card 3: Automation */}
    <g transform="translate(610, 540)">
      <rect x={0} y={0} width={180} height={90} rx={12} fill="#ffffff" filter="url(#shadow-d)" stroke="#e0f2fe" strokeWidth={2} />
      <g transform="translate(40, 42)">
        <g transform="translate(8, -8)">
          <circle cx={0} cy={0} r={12} fill="none" stroke="#64748b" strokeWidth={4} strokeDasharray="4 4" />
          <circle cx={0} cy={0} r={6} fill="#cbd5e0" />
        </g>
        <g transform="translate(-10, 8)">
          <circle cx={0} cy={0} r={10} fill="none" stroke="#3b82f6" strokeWidth={4} strokeDasharray="4 3" />
          <circle cx={0} cy={0} r={4} fill="#93c5fd" />
        </g>
      </g>
      <text x={75} y={40} className="text-box-title-d">{"Automation"}</text>
      <text x={75} y={60} className="text-box-desc-d">{"Automate Tasks"}</text>
    </g>
  </svg>
);

/* ─── Mobile SVG (vertical layout: 400×1150, stacked, bigger fonts) ─── */
const MobileSVG = (props) => (
  <svg
    viewBox="0 0 400 1150"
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
      <filter id="glow-accent-m" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={12} floodColor="#3b82f6" floodOpacity={0.2} />
      </filter>
      <marker id="arrow-m" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    <style>
      {`
        @keyframes dash { to { stroke-dashoffset: -20; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes float-m { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        .flow-line-m { stroke-dasharray: 10 10; animation: dash 1s linear infinite; }
        .cursor-blink-m { animation: blink 1s step-end infinite; }
        .floating-m { animation: float-m 4s ease-in-out infinite; }

        .m-title { font-size: 28px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 15px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-section { font-size: 20px; font-weight: 700; fill: #334155; font-family: system-ui, sans-serif; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 600; }
        .m-label { font-size: 18px; font-weight: 700; font-family: system-ui, sans-serif; }
        .m-desc { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-card-title { font-size: 18px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }
        .m-card-desc { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={40} textAnchor="middle" className="m-title">
      {"What is Python?"}
    </text>
    <text x={200} y={65} textAnchor="middle" className="m-sub">
      {"A simple, powerful language that"}
    </text>
    <text x={200} y={85} textAnchor="middle" className="m-sub">
      {"reads like plain English"}
    </text>

    {/* ── Block 1: Other Languages (Java) ── */}
    <g transform="translate(25, 110)">
      <rect x={0} y={0} width={350} height={195} rx={12} fill="#0f172a" filter="url(#shadow-m)" opacity={0.95} />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 28 L 0 28 Z" fill="#1e293b" />
      <circle cx={16} cy={14} r={4} fill="#64748b" />
      <circle cx={30} cy={14} r={4} fill="#64748b" />
      <circle cx={44} cy={14} r={4} fill="#64748b" />
      <text x={20} y={58} className="m-code" fill="#c678dd">
        {"public class "}
        <tspan fill="#e5c07b">{"Main"}</tspan>
        <tspan fill="#e2e8f0">{"{"}</tspan>
      </text>
      <text x={36} y={84} className="m-code" fill="#c678dd">
        {"public static void"}
      </text>
      <text x={52} y={108} className="m-code" fill="#61afef">
        {"main"}
        <tspan fill="#e2e8f0">{"(String[] args){"}</tspan>
      </text>
      <text x={68} y={132} className="m-code" fill="#e2e8f0">
        {"System."}
        <tspan fill="#e06c75">{"out"}</tspan>
        {"."}
        <tspan fill="#56b6c2">{"println"}</tspan>
        {"("}
        <tspan fill="#98c379">{'"Hello!"'}</tspan>
        {")"}
      </text>
      <text x={52} y={156} className="m-code" fill="#e2e8f0">{"}"}</text>
      <text x={36} y={178} className="m-code" fill="#e2e8f0">{"}"}</text>
    </g>
    <text x={200} y={332} textAnchor="middle" className="m-label" fill="#475569">
      {"Other Languages"}
    </text>
    <text x={200} y={352} textAnchor="middle" className="m-desc">
      {"Requires complex boilerplate"}
    </text>

    {/* ── VS Badge ── */}
    <g transform="translate(200, 390)">
      <circle cx={0} cy={0} r={24} fill="#f1f5f9" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-m)" />
      <text x={0} y={7} textAnchor="middle" fontFamily="system-ui" fontWeight={800} fontSize={18} fill="#64748b">
        {"VS"}
      </text>
    </g>

    {/* ── Block 2: Python ── */}
    <g transform="translate(25, 430)">
      <rect x={0} y={0} width={350} height={140} rx={12} fill="#1e293b" filter="url(#glow-accent-m)" stroke="#3b82f6" strokeWidth={2} />
      <path d="M 0 12 Q 0 0 12 0 L 338 0 Q 350 0 350 12 L 350 28 L 0 28 Z" fill="#334155" />
      <circle cx={16} cy={14} r={5} fill="#ef4444" />
      <circle cx={32} cy={14} r={5} fill="#eab308" />
      <circle cx={48} cy={14} r={5} fill="#22c55e" />
      <text x={50} y={88} className="m-code" fill="#56b6c2" fontSize={22}>
        {"print"}
        <tspan fill="#e2e8f0">{"("}</tspan>
        <tspan fill="#98c379">{'"Hello!"'}</tspan>
        <tspan fill="#e2e8f0">{")"}</tspan>
      </text>
      <rect x={228} y={74} width={12} height={20} fill="#3b82f6" className="cursor-blink-m" />
    </g>
    <text x={200} y={598} textAnchor="middle" className="m-label" fill="#0369a1">
      {"Python"}
    </text>
    <text x={200} y={618} textAnchor="middle" className="m-desc">
      {"One simple, readable line"}
    </text>

    {/* ── Section Divider ── */}
    <path d="M 50 650 L 350 650" fill="none" stroke="#e2e8f0" strokeWidth={2} strokeDasharray="8 8" />
    <rect x={75} y={636} width={250} height={28} fill="#f8fafc" />
    <text x={200} y={656} textAnchor="middle" className="m-section">
      {"What can you build?"}
    </text>

    {/* ── Python Logo ── */}
    <g transform="translate(200, 710)">
      <circle cx={0} cy={0} r={32} fill="#ffffff" stroke="#e2e8f0" strokeWidth={3} filter="url(#shadow-m)" />
      <path d="M -8 -15 C -20 -15, -20 -5, -20 -5 L -20 5 L -5 5 L -5 -5 C -5 -10, -8 -15, -8 -15 Z" fill="#3776AB" />
      <path d="M -20 5 C -20 15, -10 15, -10 15 L 0 15 L 0 5 C 0 5, 0 0, -10 0 L -20 0 Z" fill="#3776AB" />
      <path d="M 8 15 C 20 15, 20 5, 20 5 L 20 -5 L 5 -5 L 5 5 C 5 10, 8 15, 8 15 Z" fill="#FFD343" />
      <path d="M 20 -5 C 20 -15, 10 -15, 10 -15 L 0 -15 L 0 -5 C 0 -5, 0 0, 10 0 L 20 0 Z" fill="#FFD343" />
      <circle cx={-12} cy={-9} r={2} fill="#fff" />
      <circle cx={12} cy={9} r={2} fill="#fff" />
    </g>

    {/* ── Flow line down from logo ── */}
    <path d="M 200 742 L 200 780" fill="none" stroke="#94a3b8" strokeWidth={3} className="flow-line-m" markerEnd="url(#arrow-m)" />

    {/* ── Card 1: AI & Data ── */}
    <g transform="translate(25, 800)">
      <rect x={0} y={0} width={350} height={80} rx={12} fill="#ffffff" filter="url(#shadow-m)" stroke="#e0f2fe" strokeWidth={2} />
      <g transform="translate(25, 20)">
        <rect x={0} y={22} width={10} height={15} rx={2} fill="#cbd5e0" />
        <rect x={15} y={12} width={10} height={25} rx={2} fill="#94a3b8" />
        <rect x={30} y={2} width={10} height={35} rx={2} fill="#3b82f6" />
        <path d="M 5 22 L 20 12 L 35 2" fill="none" stroke="#f59e0b" strokeWidth={3} strokeLinecap="round" />
        <circle cx={35} cy={2} r={3} fill="#f59e0b" />
      </g>
      <text x={100} y={35} className="m-card-title">{"AI & Data Science"}</text>
      <text x={100} y={55} className="m-card-desc">{"Analyze data & build predictions"}</text>
    </g>

    {/* ── Card 2: Web Apps ── */}
    <g transform="translate(25, 905)">
      <rect x={0} y={0} width={350} height={80} rx={12} fill="#ffffff" filter="url(#shadow-m)" stroke="#e0f2fe" strokeWidth={2} />
      <g transform="translate(25, 20)">
        <rect x={0} y={0} width={42} height={38} rx={4} fill="#f1f5f9" stroke="#64748b" strokeWidth={2} />
        <path d="M 0 10 L 42 10" fill="none" stroke="#64748b" strokeWidth={2} />
        <circle cx={7} cy={5} r={2} fill="#ef4444" />
        <circle cx={14} cy={5} r={2} fill="#eab308" />
        <rect x={5} y={15} width={32} height={4} rx={2} fill="#cbd5e0" />
        <rect x={5} y={24} width={22} height={4} rx={2} fill="#cbd5e0" />
      </g>
      <text x={100} y={35} className="m-card-title">{"Web Applications"}</text>
      <text x={100} y={55} className="m-card-desc">{"Build full-stack websites"}</text>
    </g>

    {/* ── Card 3: Automation ── */}
    <g transform="translate(25, 1010)">
      <rect x={0} y={0} width={350} height={80} rx={12} fill="#ffffff" filter="url(#shadow-m)" stroke="#e0f2fe" strokeWidth={2} />
      <g transform="translate(46, 38)">
        <g transform="translate(8, -8)">
          <circle cx={0} cy={0} r={14} fill="none" stroke="#64748b" strokeWidth={4} strokeDasharray="4 4" />
          <circle cx={0} cy={0} r={6} fill="#cbd5e0" />
        </g>
        <g transform="translate(-12, 10)">
          <circle cx={0} cy={0} r={12} fill="none" stroke="#3b82f6" strokeWidth={4} strokeDasharray="4 3" />
          <circle cx={0} cy={0} r={5} fill="#93c5fd" />
        </g>
      </g>
      <text x={100} y={35} className="m-card-title">{"Automation"}</text>
      <text x={100} y={55} className="m-card-desc">{"Automate repetitive tasks"}</text>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const WhatIsPythonAnimation = () => {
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
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/1150" }}>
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

export default WhatIsPythonAnimation;
