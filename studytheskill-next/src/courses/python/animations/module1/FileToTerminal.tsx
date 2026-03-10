"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original: 950×550, side-by-side panels) ─── */
const DesktopSVG = (props) => (
  <svg
    viewBox="0 0 950 550"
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
        <feDropShadow dx={0} dy={8} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <filter id="glow-blue-d" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#3b82f6" floodOpacity={0.8} />
      </filter>
      <filter id="glow-green-d" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#22c55e" floodOpacity={0.8} />
      </filter>
      <filter id="glow-tab-d">
        <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#f59e0b" floodOpacity={0.5} />
      </filter>
      <clipPath id="typing-clip-d">
        <rect x={35} y={45} height={40} className="typing-rect-d" />
      </clipPath>
    </defs>
    <style>
      {`
        @keyframes typeWidthD { 0%, 5% { width: 0px; } 20%, 90% { width: 140px; } 95%, 100% { width: 0px; } }
        .typing-rect-d { animation: typeWidthD 8s linear infinite; }
        @keyframes moveCursorD { 0%, 5% { transform: translateX(0px); } 20%, 90% { transform: translateX(130px); } 95%, 100% { transform: translateX(0px); } }
        .cursor-move-group-d { animation: moveCursorD 8s linear infinite; }
        @keyframes blinkCursor { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .cursor-blink-d { animation: blinkCursor 0.8s step-end infinite; }
        @keyframes lineGlowFetchD { 0%, 21% { stroke: #e2e8f0; } 22%, 37% { stroke: #3b82f6; } 38%, 100% { stroke: #e2e8f0; } }
        @keyframes flowLeftD { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 16; } }
        .line-fetch-d { animation: lineGlowFetchD 8s infinite, flowLeftD 1s linear infinite; stroke-dasharray: 8 8; }
        @keyframes moveFetchD { 0%, 21% { transform: translateX(540px); opacity: 0; } 22% { transform: translateX(540px); opacity: 1; } 35% { transform: translateX(410px); opacity: 1; } 36%, 100% { transform: translateX(410px); opacity: 0; } }
        .fetch-dot-d { animation: moveFetchD 8s ease-in-out infinite; }
        @keyframes fileProcessD { 0%, 34% { opacity: 0; } 35%, 48% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .anim-tab-glow-d { animation: fileProcessD 8s ease-in-out infinite; }
        @keyframes codeHighlightD { 0%, 34% { opacity: 0.5; } 36%, 48% { opacity: 1; } 50%, 100% { opacity: 0.5; } }
        .anim-code-d { animation: codeHighlightD 8s ease-in-out infinite; }
        @keyframes lineGlowDataD { 0%, 47% { stroke: #e2e8f0; } 48%, 62% { stroke: #22c55e; } 63%, 100% { stroke: #e2e8f0; } }
        @keyframes flowRightD { 0% { stroke-dashoffset: 16; } 100% { stroke-dashoffset: 0; } }
        .line-data-d { animation: lineGlowDataD 8s infinite, flowRightD 1s linear infinite; stroke-dasharray: 8 8; }
        @keyframes moveDataD { 0%, 47% { transform: translateX(410px); opacity: 0; } 48% { transform: translateX(410px); opacity: 1; } 61% { transform: translateX(540px); opacity: 1; } 62%, 100% { transform: translateX(540px); opacity: 0; } }
        .data-dot-d { animation: moveDataD 8s ease-in-out infinite; }
        @keyframes showOutputD { 0%, 61% { opacity: 0; } 62%, 92% { opacity: 1; } 95%, 100% { opacity: 0; } }
        .anim-output-d { animation: showOutputD 8s infinite; }
        .title-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .subtitle-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .box-title-d { font-size: 16px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .bridge-label-d { font-size: 14px; font-weight: 600; fill: #475569; font-family: system-ui, sans-serif; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 15px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={475} y={60} textAnchor="middle" className="title-d">{"File to Terminal Flow"}</text>
    <text x={475} y={90} textAnchor="middle" className="subtitle-d">{"How a saved text file becomes a running application"}</text>
    {/* Fetch line */}
    <path d="M 540 240 L 410 240" fill="none" strokeWidth={4} className="line-fetch-d" />
    <circle cx={0} cy={240} r={7} fill="#3b82f6" filter="url(#glow-blue-d)" className="fetch-dot-d" />
    <text x={475} y={225} textAnchor="middle" className="bridge-label-d" fill="#3b82f6">{"1. Fetch File"}</text>
    {/* Data line */}
    <path d="M 410 290 L 540 290" fill="none" strokeWidth={4} className="line-data-d" />
    <circle cx={0} cy={290} r={7} fill="#22c55e" filter="url(#glow-green-d)" className="data-dot-d" />
    <text x={475} y={315} textAnchor="middle" className="bridge-label-d" fill="#22c55e">{"2. Execute & Return"}</text>
    {/* Code Editor */}
    <text x={240} y={160} textAnchor="middle" className="box-title-d">{"1. Code Editor (Text File)"}</text>
    <g transform="translate(80, 180)">
      <rect x={0} y={0} width={320} height={200} rx={10} fill="#1e293b" filter="url(#shadow-d)" />
      <path d="M 0 10 Q 0 0 10 0 L 310 0 Q 320 0 320 10 L 320 40 L 0 40 Z" fill="#0f172a" />
      <circle cx={20} cy={20} r={5} fill="#ef4444" />
      <circle cx={38} cy={20} r={5} fill="#eab308" />
      <circle cx={56} cy={20} r={5} fill="#22c55e" />
      <rect x={100} y={10} width={100} height={30} rx={6} fill="#f59e0b" className="anim-tab-glow-d" filter="url(#glow-tab-d)" />
      <rect x={100} y={10} width={100} height={30} rx={6} fill="#334155" />
      <circle cx={115} cy={25} r={4} fill="#3b82f6" />
      <circle cx={120} cy={20} r={4} fill="#eab308" />
      <text x={130} y={29} fontFamily="system-ui" fontSize={13} fontWeight={600} fill="#f8fafc">{"main.py"}</text>
      <g className="anim-code-d" transform="translate(20, 80)">
        <text x={0} y={0} className="code-text-d" fill="#e2e8f0">
          {"msg = "}
          <tspan fill="#98c379">{'"Python Rocks!"'}</tspan>
        </text>
        <text x={0} y={30} className="code-text-d" fill="#56b6c2">
          {"print"}
          <tspan fill="#e2e8f0">{"(msg)"}</tspan>
        </text>
      </g>
    </g>
    {/* Terminal */}
    <text x={710} y={160} textAnchor="middle" className="box-title-d">{"2. Terminal (The Engine)"}</text>
    <g transform="translate(550, 180)">
      <rect x={0} y={0} width={320} height={200} rx={10} fill="#020617" filter="url(#shadow-d)" />
      <path d="M 0 10 Q 0 0 10 0 L 310 0 Q 320 0 320 10 L 320 30 L 0 30 Z" fill="#1e293b" />
      <text x={160} y={20} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#94a3b8">{"Command Prompt"}</text>
      <text x={20} y={70} className="code-text-d" fill="#22c55e">{">"}</text>
      <text x={40} y={70} className="code-text-d" fill="#e2e8f0" clipPath="url(#typing-clip-d)">{"python main.py"}</text>
      <g className="cursor-move-group-d">
        <rect x={40} y={58} width={8} height={15} fill="#e2e8f0" className="cursor-blink-d" />
      </g>
      <g className="anim-output-d">
        <text x={20} y={110} className="code-text-d" fill="#3b82f6" fontWeight={800}>{"Python Rocks!"}</text>
        <text x={20} y={150} className="code-text-d" fill="#22c55e">{">"}</text>
        <rect x={40} y={138} width={8} height={15} fill="#e2e8f0" className="cursor-blink-d" />
      </g>
    </g>
  </svg>
);

/* ─── Mobile SVG (400×850, stacked vertically with flow between) ─── */
const MobileSVG = (props) => (
  <svg
    viewBox="0 0 400 850"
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
        <feDropShadow dx={0} dy={8} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <filter id="glow-blue-m" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#3b82f6" floodOpacity={0.8} />
      </filter>
      <filter id="glow-green-m" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#22c55e" floodOpacity={0.8} />
      </filter>
      <filter id="glow-tab-m">
        <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#f59e0b" floodOpacity={0.5} />
      </filter>
      <clipPath id="typing-clip-m">
        <rect x={35} y={45} height={40} className="typing-rect-m" />
      </clipPath>
    </defs>
    <style>
      {`
        @keyframes typeWidthM { 0%, 5% { width: 0px; } 20%, 90% { width: 175px; } 95%, 100% { width: 0px; } }
        .typing-rect-m { animation: typeWidthM 8s linear infinite; }
        @keyframes moveCursorM { 0%, 5% { transform: translateX(0px); } 20%, 90% { transform: translateX(165px); } 95%, 100% { transform: translateX(0px); } }
        .cursor-move-group-m { animation: moveCursorM 8s linear infinite; }
        @keyframes blinkCursor { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .cursor-blink-m { animation: blinkCursor 0.8s step-end infinite; }

        @keyframes fetchDotDown {
            0%, 21% { transform: translateY(0px); opacity: 0; }
            22% { transform: translateY(0px); opacity: 1; }
            35% { transform: translateY(70px); opacity: 1; }
            36%, 100% { transform: translateY(70px); opacity: 0; }
        }
        .fetch-dot-m { animation: fetchDotDown 8s ease-in-out infinite; }

        @keyframes lineGlowFetchM { 0%, 21% { stroke: #e2e8f0; } 22%, 37% { stroke: #3b82f6; } 38%, 100% { stroke: #e2e8f0; } }
        @keyframes flowDownM { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -16; } }
        .line-fetch-m { animation: lineGlowFetchM 8s infinite, flowDownM 1s linear infinite; stroke-dasharray: 8 8; }

        @keyframes fileProcessM { 0%, 34% { opacity: 0; } 35%, 48% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .anim-tab-glow-m { animation: fileProcessM 8s ease-in-out infinite; }
        @keyframes codeHighlightM { 0%, 34% { opacity: 0.5; } 36%, 48% { opacity: 1; } 50%, 100% { opacity: 0.5; } }
        .anim-code-m { animation: codeHighlightM 8s ease-in-out infinite; }

        @keyframes dataDotUp {
            0%, 47% { transform: translateY(70px); opacity: 0; }
            48% { transform: translateY(70px); opacity: 1; }
            61% { transform: translateY(0px); opacity: 1; }
            62%, 100% { transform: translateY(0px); opacity: 0; }
        }
        .data-dot-m { animation: dataDotUp 8s ease-in-out infinite; }

        @keyframes lineGlowDataM { 0%, 47% { stroke: #e2e8f0; } 48%, 62% { stroke: #22c55e; } 63%, 100% { stroke: #e2e8f0; } }
        @keyframes flowUpM { 0% { stroke-dashoffset: -16; } 100% { stroke-dashoffset: 0; } }
        .line-data-m { animation: lineGlowDataM 8s infinite, flowUpM 1s linear infinite; stroke-dasharray: 8 8; }

        @keyframes showOutputM { 0%, 61% { opacity: 0; } 62%, 92% { opacity: 1; } 95%, 100% { opacity: 0; } }
        .anim-output-m { animation: showOutputM 8s infinite; }

        .m-title { font-size: 26px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-box-title { font-size: 15px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }
        .m-label { font-size: 14px; font-weight: 700; font-family: system-ui, sans-serif; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 600; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={38} textAnchor="middle" className="m-title">{"File to Terminal Flow"}</text>
    <text x={200} y={60} textAnchor="middle" className="m-sub">{"How a saved text file becomes a"}</text>
    <text x={200} y={78} textAnchor="middle" className="m-sub">{"running application"}</text>

    {/* ═══ Terminal (top — user types command here) ═══ */}
    <text x={200} y={115} textAnchor="middle" className="m-box-title">{"Terminal (The Engine)"}</text>
    <g transform="translate(20, 130)">
      <rect x={0} y={0} width={360} height={200} rx={10} fill="#020617" filter="url(#shadow-m)" />
      <path d="M 0 10 Q 0 0 10 0 L 350 0 Q 360 0 360 10 L 360 32 L 0 32 Z" fill="#1e293b" />
      <text x={180} y={22} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#94a3b8">{"Command Prompt"}</text>
      <text x={20} y={72} className="m-code" fill="#22c55e">{">"}</text>
      <text x={40} y={72} className="m-code" fill="#e2e8f0" clipPath="url(#typing-clip-m)">{"python main.py"}</text>
      <g className="cursor-move-group-m">
        <rect x={40} y={58} width={10} height={17} fill="#e2e8f0" className="cursor-blink-m" />
      </g>
      <g className="anim-output-m">
        <text x={20} y={115} className="m-code" fill="#3b82f6" fontWeight={800}>{"Python Rocks!"}</text>
        <text x={20} y={158} className="m-code" fill="#22c55e">{">"}</text>
        <rect x={40} y={144} width={10} height={17} fill="#e2e8f0" className="cursor-blink-m" />
      </g>
    </g>

    {/* ═══ Bridge: Fetch (down) & Data (up) ═══ */}
    {/* Fetch line (terminal → file) — left side */}
    <path d="M 130 345 L 130 425" fill="none" strokeWidth={4} className="line-fetch-m" />
    <circle cx={130} cy={345} r={7} fill="#3b82f6" filter="url(#glow-blue-m)" className="fetch-dot-m" />
    <text x={130} y={395} textAnchor="middle" className="m-label" fill="#3b82f6" dx={-50}>{"1. Fetch"}</text>

    {/* Data line (file → terminal) — right side */}
    <path d="M 270 425 L 270 345" fill="none" strokeWidth={4} className="line-data-m" />
    <circle cx={270} cy={425} r={7} fill="#22c55e" filter="url(#glow-green-m)" className="data-dot-m" />
    <text x={270} y={395} textAnchor="middle" className="m-label" fill="#22c55e" dx={50}>{"2. Return"}</text>

    {/* ═══ Code Editor (bottom — file being read) ═══ */}
    <text x={200} y={470} textAnchor="middle" className="m-box-title">{"Code Editor (Text File)"}</text>
    <g transform="translate(20, 485)">
      <rect x={0} y={0} width={360} height={200} rx={10} fill="#1e293b" filter="url(#shadow-m)" />
      <path d="M 0 10 Q 0 0 10 0 L 350 0 Q 360 0 360 10 L 360 40 L 0 40 Z" fill="#0f172a" />
      <circle cx={20} cy={20} r={5} fill="#ef4444" />
      <circle cx={38} cy={20} r={5} fill="#eab308" />
      <circle cx={56} cy={20} r={5} fill="#22c55e" />
      <rect x={100} y={8} width={110} height={28} rx={6} fill="#f59e0b" className="anim-tab-glow-m" filter="url(#glow-tab-m)" />
      <rect x={100} y={8} width={110} height={28} rx={6} fill="#334155" />
      <circle cx={116} cy={22} r={4} fill="#3b82f6" />
      <circle cx={122} cy={17} r={4} fill="#eab308" />
      <text x={132} y={27} fontFamily="system-ui" fontSize={14} fontWeight={600} fill="#f8fafc">{"main.py"}</text>
      <g className="anim-code-m" transform="translate(24, 80)">
        <text x={0} y={0} className="m-code" fill="#e2e8f0">
          {"msg = "}
          <tspan fill="#98c379">{'"Python Rocks!"'}</tspan>
        </text>
        <text x={0} y={35} className="m-code" fill="#56b6c2">
          {"print"}
          <tspan fill="#e2e8f0">{"(msg)"}</tspan>
        </text>
      </g>
    </g>

    {/* ── Flow description ── */}
    <g transform="translate(55, 720)">
      <rect x={0} y={0} width={290} height={60} rx={12} fill="#f0f9ff" stroke="#bae6fd" strokeWidth={2} />
      <text x={145} y={25} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#0369a1">{"Terminal fetches → reads file →"}</text>
      <text x={145} y={45} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#0369a1">{"executes code → shows output"}</text>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const FileToTerminal = () => {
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
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/850" }}>
        <MobileSVG className="w-full h-full" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "950/550" }}>
      <DesktopSVG className="w-full h-full" />
    </div>
  );
};

export default FileToTerminal;
