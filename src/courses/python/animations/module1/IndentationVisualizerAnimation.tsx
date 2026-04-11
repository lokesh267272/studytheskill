"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original: 950×600, side-by-side) ─── */
const DesktopSVG = (props) => (
  <svg viewBox="0 0 950 600" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <pattern id="grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-lg-d" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={12} stdDeviation={10} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <filter id="shadow-sm-d" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={6} stdDeviation={6} floodColor="#0f172a" floodOpacity={0.1} />
      </filter>
      <marker id="arrow-blue-d" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
      </marker>
      <marker id="arrow-green-d" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
      </marker>
    </defs>
    <style>
      {`
        .title-text-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .sub-text-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .code-keyword-d { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 700; fill: #c678dd; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 600; fill: #e2e8f0; }
        .code-func-d { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 600; fill: #56b6c2; }
        .code-string-d { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 600; fill: #98c379; }
        .card-title-d { font-size: 18px; font-weight: 800; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .card-desc-d { font-size: 15px; fill: #475569; font-family: system-ui, sans-serif; font-weight: 500; }
        .measurer-text-d { font-family: system-ui, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; }
        @keyframes slideRight1D { 0% { opacity: 0; transform: translateX(0); } 100% { opacity: 1; transform: translateX(50px); } }
        @keyframes slideRight2D { 0% { opacity: 0; transform: translateX(0); } 100% { opacity: 1; transform: translateX(100px); } }
        @keyframes fadeUpD { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
        .anim-slide-1-d { opacity: 0; animation: slideRight1D 0.8s cubic-bezier(0.25, 1, 0.5, 1) 0.8s forwards; }
        .anim-slide-2-d { opacity: 0; animation: slideRight2D 0.8s cubic-bezier(0.25, 1, 0.5, 1) 2.6s forwards; }
        .anim-ext-1-d { opacity: 0; animation: fadeUpD 0.6s ease-out 1.6s forwards; }
        .anim-ext-2-d { opacity: 0; animation: fadeUpD 0.6s ease-out 3.4s forwards; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={475} y={60} textAnchor="middle" className="title-text-d">{"Indentation Structure"}</text>
    <text x={475} y={90} textAnchor="middle" className="sub-text-d">{"In Python, invisible spacing creates the logic blocks"}</text>
    {/* Code editor bg */}
    <g transform="translate(60, 160)">
      <rect x={0} y={0} width={480} height={300} rx={12} fill="#0f172a" filter="url(#shadow-lg-d)" />
      <path d="M 0 12 Q 0 0 12 0 L 468 0 Q 480 0 480 12 L 480 35 L 0 35 Z" fill="#1e293b" />
      <circle cx={20} cy={18} r={6} fill="#ef4444" />
      <circle cx={42} cy={18} r={6} fill="#eab308" />
      <circle cx={64} cy={18} r={6} fill="#22c55e" />
      <text x={240} y={23} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b">{"logic_flow.py"}</text>
    </g>
    {/* Base code */}
    <g transform="translate(60, 160)">
      <path d="M 40 75 L 40 260" fill="none" stroke="#64748b" strokeWidth={2} strokeDasharray={4} opacity={0.5} />
      <text x={40} y={70} className="code-keyword-d">{"if"}</text>
      <text x={80} y={70} className="code-text-d">{"ready:"}</text>
    </g>
    {/* Level 1 block */}
    <g transform="translate(60, 160)">
      <g className="anim-ext-1-d">
        <rect x={85} y={85} width={370} height={175} rx={6} fill="#3b82f6" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={2} strokeDasharray={6} />
        <path d="M 90 125 L 90 260" fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray={4} opacity={0.8} />
        <path d="M 45 100 L 85 100" fill="none" stroke="#3b82f6" strokeWidth={2} markerEnd="url(#arrow-blue-d)" />
        <text x={65} y={93} textAnchor="middle" className="measurer-text-d" fill="#3b82f6">{"TAB"}</text>
      </g>
      <g className="anim-slide-1-d">
        <text x={40} y={120} className="code-func-d">{"print"}</text>
        <text x={112} y={120} className="code-text-d">{"("}</text>
        <text x={126} y={120} className="code-string-d">{'"Start"'}</text>
        <text x={227} y={120} className="code-text-d">{")"}</text>
        <text x={40} y={170} className="code-keyword-d">{"if"}</text>
        <text x={80} y={170} className="code-text-d">{"safe:"}</text>
      </g>
    </g>
    {/* Level 2 block */}
    <g transform="translate(60, 160)">
      <g className="anim-ext-2-d">
        <rect x={135} y={185} width={300} height={65} rx={6} fill="#10b981" fillOpacity={0.15} stroke="#10b981" strokeWidth={2} strokeDasharray={6} />
        <path d="M 140 225 L 140 250" fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray={4} opacity={0.8} />
        <path d="M 95 200 L 135 200" fill="none" stroke="#10b981" strokeWidth={2} markerEnd="url(#arrow-green-d)" />
        <text x={115} y={193} textAnchor="middle" className="measurer-text-d" fill="#10b981">{"TAB"}</text>
      </g>
      <g className="anim-slide-2-d">
        <text x={40} y={220} className="code-func-d">{"print"}</text>
        <text x={112} y={220} className="code-text-d">{"("}</text>
        <text x={126} y={220} className="code-string-d">{'"Go"'}</text>
        <text x={184} y={220} className="code-text-d">{")"}</text>
      </g>
    </g>
    {/* Level 1 card */}
    <g className="anim-ext-1-d">
      <path d="M 515 280 L 600 250" fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray={4} />
      <g transform="translate(600, 210)">
        <rect x={0} y={0} width={260} height={90} rx={10} fill="#ffffff" filter="url(#shadow-sm-d)" stroke="#bfdbfe" strokeWidth={2} />
        <text x={20} y={35} className="card-title-d" fill="#2563eb">{"Level 1 Block"}</text>
        <text x={20} y={60} className="card-desc-d">{"Indented 4 spaces."}</text>
        <text x={20} y={78} className="card-desc-d">
          {"Belongs inside "}
          <tspan fontFamily="monospace" fill="#c678dd" fontWeight={700}>{"if ready:"}</tspan>
        </text>
      </g>
    </g>
    {/* Level 2 card */}
    <g className="anim-ext-2-d">
      <path d="M 495 380 L 600 370" fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray={4} />
      <g transform="translate(600, 330)">
        <rect x={0} y={0} width={260} height={90} rx={10} fill="#ffffff" filter="url(#shadow-sm-d)" stroke="#a7f3d0" strokeWidth={2} />
        <text x={20} y={35} className="card-title-d" fill="#059669">{"Level 2 Block"}</text>
        <text x={20} y={60} className="card-desc-d">{"Indented 8 spaces."}</text>
        <text x={20} y={78} className="card-desc-d">
          {"Belongs inside "}
          <tspan fontFamily="monospace" fill="#c678dd" fontWeight={700}>{"if safe:"}</tspan>
        </text>
      </g>
    </g>
  </svg>
);

/* ─── Mobile SVG (400×900, vertical: editor → cards stacked below) ─── */
const MobileSVG = (props) => (
  <svg viewBox="0 0 400 900" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <pattern id="grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-lg-m" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={10} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <filter id="shadow-sm-m" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={4} stdDeviation={5} floodColor="#0f172a" floodOpacity={0.1} />
      </filter>
      <marker id="arrow-blue-m" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
      </marker>
      <marker id="arrow-green-m" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
      </marker>
    </defs>
    <style>
      {`
        .m-title { font-size: 24px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-keyword { font-family: "Courier New", Courier, monospace; font-size: 18px; font-weight: 700; fill: #c678dd; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 18px; font-weight: 600; fill: #e2e8f0; }
        .m-func { font-family: "Courier New", Courier, monospace; font-size: 18px; font-weight: 600; fill: #56b6c2; }
        .m-string { font-family: "Courier New", Courier, monospace; font-size: 18px; font-weight: 600; fill: #98c379; }
        .m-card-title { font-size: 16px; font-weight: 800; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .m-card-desc { font-size: 14px; fill: #475569; font-family: system-ui, sans-serif; font-weight: 500; }
        .m-measurer { font-family: system-ui, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; }

        /* 10s infinite loop: 8s animation + 2s pause */
        @keyframes slideRight1M {
            0%, 5% { opacity: 0; transform: translateX(0); }
            12%, 80% { opacity: 1; transform: translateX(40px); }
            90%, 100% { opacity: 0; transform: translateX(40px); }
        }
        @keyframes slideRight2M {
            0%, 30% { opacity: 0; transform: translateX(0); }
            38%, 80% { opacity: 1; transform: translateX(80px); }
            90%, 100% { opacity: 0; transform: translateX(80px); }
        }
        @keyframes fadeUpM {
            0%, 18% { opacity: 0; transform: translateY(12px); }
            25%, 80% { opacity: 1; transform: translateY(0); }
            90%, 100% { opacity: 0; transform: translateY(0); }
        }
        @keyframes fadeUpM2 {
            0%, 40% { opacity: 0; transform: translateY(12px); }
            48%, 80% { opacity: 1; transform: translateY(0); }
            90%, 100% { opacity: 0; transform: translateY(0); }
        }

        .anim-slide-1-m { opacity: 0; animation: slideRight1M 10s ease-in-out infinite; }
        .anim-slide-2-m { opacity: 0; animation: slideRight2M 10s ease-in-out infinite; }
        .anim-ext-1-m { opacity: 0; animation: fadeUpM 10s ease-out infinite; }
        .anim-ext-2-m { opacity: 0; animation: fadeUpM2 10s ease-out infinite; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={35} textAnchor="middle" className="m-title">{"Indentation Structure"}</text>
    <text x={200} y={58} textAnchor="middle" className="m-sub">{"In Python, invisible spacing"}</text>
    <text x={200} y={75} textAnchor="middle" className="m-sub">{"creates the logic blocks"}</text>

    {/* ── Code Editor ── */}
    <g transform="translate(15, 95)">
      <rect x={0} y={0} width={370} height={280} rx={12} fill="#0f172a" filter="url(#shadow-lg-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 358 0 Q 370 0 370 12 L 370 35 L 0 35 Z" fill="#1e293b" />
      <circle cx={18} cy={18} r={6} fill="#ef4444" />
      <circle cx={38} cy={18} r={6} fill="#eab308" />
      <circle cx={58} cy={18} r={6} fill="#22c55e" />
      <text x={185} y={23} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b">{"logic_flow.py"}</text>

      {/* Base indent line */}
      <path d="M 30 65 L 30 240" fill="none" stroke="#64748b" strokeWidth={2} strokeDasharray={4} opacity={0.5} />
      {/* if ready: */}
      <text x={30} y={62} className="m-keyword">{"if"}</text>
      <text x={58} y={62} className="m-code">{"ready:"}</text>

      {/* Level 1 highlight block */}
      <g className="anim-ext-1-m">
        <rect x={65} y={75} width={285} height={155} rx={6} fill="#3b82f6" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={2} strokeDasharray={6} />
        <path d="M 70 105 L 70 230" fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray={4} opacity={0.8} />
        <path d="M 35 88 L 65 88" fill="none" stroke="#3b82f6" strokeWidth={2} markerEnd="url(#arrow-blue-m)" />
        <text x={50} y={82} textAnchor="middle" className="m-measurer" fill="#3b82f6">{"TAB"}</text>
      </g>

      {/* Sliding code: print("Start") + if safe: */}
      <g className="anim-slide-1-m">
        <text x={30} y={108} className="m-func">{"print"}</text>
        <text x={82} y={108} className="m-code">{"("}</text>
        <text x={93} y={108} className="m-string">{'"Start"'}</text>
        <text x={172} y={108} className="m-code">{")"}</text>
        <text x={30} y={150} className="m-keyword">{"if"}</text>
        <text x={58} y={150} className="m-code">{"safe:"}</text>
      </g>

      {/* Level 2 highlight block */}
      <g className="anim-ext-2-m">
        <rect x={105} y={165} width={230} height={55} rx={6} fill="#10b981" fillOpacity={0.15} stroke="#10b981" strokeWidth={2} strokeDasharray={6} />
        <path d="M 110 195 L 110 220" fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray={4} opacity={0.8} />
        <path d="M 75 178 L 105 178" fill="none" stroke="#10b981" strokeWidth={2} markerEnd="url(#arrow-green-m)" />
        <text x={90} y={172} textAnchor="middle" className="m-measurer" fill="#10b981">{"TAB"}</text>
      </g>

      {/* Sliding code: print("Go") */}
      <g className="anim-slide-2-m">
        <text x={30} y={198} className="m-func">{"print"}</text>
        <text x={82} y={198} className="m-code">{"("}</text>
        <text x={93} y={198} className="m-string">{'"Go"'}</text>
        <text x={136} y={198} className="m-code">{")"}</text>
      </g>
    </g>

    {/* ── Explanation cards below ── */}

    {/* Level 1 card */}
    <g className="anim-ext-1-m">
      <g transform="translate(20, 400)">
        <rect x={0} y={0} width={360} height={85} rx={10} fill="#ffffff" filter="url(#shadow-sm-m)" stroke="#bfdbfe" strokeWidth={2} />
        <rect x={0} y={0} width={8} height={85} rx={4} fill="#3b82f6" />
        <text x={24} y={30} className="m-card-title" fill="#2563eb">{"Level 1 Block"}</text>
        <text x={24} y={52} className="m-card-desc">{"Indented 4 spaces (1 TAB)."}</text>
        <text x={24} y={72} className="m-card-desc">
          {"Belongs inside "}
          <tspan fontFamily="monospace" fill="#c678dd" fontWeight={700}>{"if ready:"}</tspan>
        </text>
      </g>
    </g>

    {/* Level 2 card */}
    <g className="anim-ext-2-m">
      <g transform="translate(20, 500)">
        <rect x={0} y={0} width={360} height={85} rx={10} fill="#ffffff" filter="url(#shadow-sm-m)" stroke="#a7f3d0" strokeWidth={2} />
        <rect x={0} y={0} width={8} height={85} rx={4} fill="#10b981" />
        <text x={24} y={30} className="m-card-title" fill="#059669">{"Level 2 Block"}</text>
        <text x={24} y={52} className="m-card-desc">{"Indented 8 spaces (2 TABs)."}</text>
        <text x={24} y={72} className="m-card-desc">
          {"Belongs inside "}
          <tspan fontFamily="monospace" fill="#c678dd" fontWeight={700}>{"if safe:"}</tspan>
        </text>
      </g>
    </g>

    {/* ── Visual summary ── */}
    <g transform="translate(40, 610)">
      <rect x={0} y={0} width={320} height={55} rx={12} fill="#f0f9ff" stroke="#bae6fd" strokeWidth={2} />
      <text x={160} y={22} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#0369a1">{"Indentation = Code structure"}</text>
      <text x={160} y={42} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#0369a1">{"More indent = deeper nesting"}</text>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const IndentationVisualizerAnimation = () => {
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
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/700" }}>
        <MobileSVG className="w-full h-full" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "950/600" }}>
      <DesktopSVG className="w-full h-full" />
    </div>
  );
};

export default IndentationVisualizerAnimation;
