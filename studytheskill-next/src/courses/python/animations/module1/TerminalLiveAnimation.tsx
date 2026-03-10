"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original: 950×600, wide terminal) ─── */
const DesktopSVG = (props) => (
  <svg
    viewBox="0 0 950 600"
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <pattern id="grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-lg-d" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={12} stdDeviation={10} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <clipPath id="clip-type-1-d">
        <rect x={35} y={-30} height={40} className="anim-width-1-d" />
      </clipPath>
      <clipPath id="clip-type-2-d">
        <rect x={55} y={65} height={40} className="anim-width-2-d" />
      </clipPath>
      <clipPath id="clip-type-3-d">
        <rect x={55} y={135} height={40} className="anim-width-3-d" />
      </clipPath>
    </defs>
    <style>
      {`
        .title-text-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .sub-text-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #e2e8f0; }
        .code-dim-d { font-family: "Courier New", Courier, monospace; font-size: 16px; font-weight: 500; fill: #64748b; }
        .code-sys-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 800; fill: #22c55e; }
        .code-repl-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 800; fill: #eab308; }
        .code-out-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #60a5fa; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .cursor-blink-d { animation: blink 0.8s step-end infinite; }
        @keyframes type1d { 0%, 10% { width: 0px; } 20%, 100% { width: 85px; } }
        @keyframes moveCursor1d { 0%, 10% { transform: translateX(0px); } 20%, 100% { transform: translateX(85px); } }
        @keyframes hideCursor1d { 0%, 24% { opacity: 1; } 25%, 100% { opacity: 0; } }
        .anim-width-1-d { animation: type1d 4s linear infinite; }
        .anim-cursor-1-d { animation: moveCursor1d 4s linear infinite, hideCursor1d 4s step-end infinite; }
        @keyframes showGroup1d { 0%, 25% { opacity: 0; transform: translateY(5px); } 26%, 100% { opacity: 1; transform: translateY(0); } }
        .anim-group-1-d { opacity: 0; animation: showGroup1d 4s ease-out infinite; }
        @keyframes type2d { 0%, 35% { width: 0px; } 45%, 100% { width: 75px; } }
        @keyframes moveCursor2d { 0%, 35% { transform: translateX(0px); } 45%, 100% { transform: translateX(75px); } }
        @keyframes hideCursor2d { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .anim-width-2-d { animation: type2d 4s linear infinite; }
        .anim-cursor-2-d { animation: moveCursor2d 4s linear infinite, hideCursor2d 4s step-end infinite; }
        @keyframes showGroup2d { 0%, 50% { opacity: 0; transform: translateY(5px); } 51%, 100% { opacity: 1; transform: translateY(0); } }
        .anim-group-2-d { opacity: 0; animation: showGroup2d 4s ease-out infinite; }
        @keyframes type3d { 0%, 60% { width: 0px; } 70%, 100% { width: 195px; } }
        @keyframes moveCursor3d { 0%, 60% { transform: translateX(0px); } 70%, 100% { transform: translateX(195px); } }
        @keyframes hideCursor3d { 0%, 74% { opacity: 1; } 75%, 100% { opacity: 0; } }
        .anim-width-3-d { animation: type3d 4s linear infinite; }
        .anim-cursor-3-d { animation: moveCursor3d 4s linear infinite, hideCursor3d 4s step-end infinite; }
        @keyframes showGroup3d { 0%, 75% { opacity: 0; transform: translateY(5px); } 76%, 100% { opacity: 1; transform: translateY(0); } }
        .anim-group-3-d { opacity: 0; animation: showGroup3d 4s ease-out infinite; }
        @keyframes showFinalCursord { 0%, 75% { opacity: 0; } 76%, 100% { opacity: 1; } }
        .anim-cursor-final-d { opacity: 0; animation: showFinalCursord 4s step-end infinite; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={475} y={55} textAnchor="middle" className="title-text-d">{"Interactive Terminal (REPL)"}</text>
    <text x={475} y={85} textAnchor="middle" className="sub-text-d">{"Type code and get immediate feedback without creating files"}</text>
    <g transform="translate(200, 130)">
      <rect x={0} y={0} width={550} height={420} rx={12} fill="#0f172a" filter="url(#shadow-lg-d)" />
      <path d="M 0 12 Q 0 0 12 0 L 538 0 Q 550 0 550 12 L 550 35 L 0 35 Z" fill="#1e293b" />
      <circle cx={20} cy={18} r={6} fill="#ef4444" />
      <circle cx={42} cy={18} r={6} fill="#eab308" />
      <circle cx={64} cy={18} r={6} fill="#22c55e" />
      <text x={275} y={23} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b">{"Terminal - bash"}</text>
      <g transform="translate(20, 70)">
        <text x={0} y={0} className="code-sys-d">{">"}</text>
        <text x={35} y={0} className="code-text-d" clipPath="url(#clip-type-1-d)">{"python"}</text>
        <g className="anim-cursor-1-d">
          <rect x={35} y={-16} width={10} height={20} fill="#e2e8f0" className="cursor-blink-d" />
        </g>
        <g className="anim-group-1-d">
          <text x={0} y={35} className="code-dim-d">{"Python 3.12.2 (main, Feb 06 2024)"}</text>
          <text x={0} y={60} className="code-dim-d">{'Type "help", "copyright", "credits" for more info.'}</text>
          <text x={0} y={95} className="code-repl-d">{">>>"}</text>
          <text x={55} y={95} className="code-text-d" clipPath="url(#clip-type-2-d)">{"2 + 3"}</text>
          <g className="anim-cursor-2-d">
            <rect x={55} y={79} width={10} height={20} fill="#e2e8f0" className="cursor-blink-d" />
          </g>
        </g>
        <g className="anim-group-2-d">
          <text x={0} y={130} className="code-out-d">{"5"}</text>
          <text x={0} y={165} className="code-repl-d">{">>>"}</text>
          <text x={55} y={165} className="code-text-d" clipPath="url(#clip-type-3-d)">{'print("Hello")'}</text>
          <g className="anim-cursor-3-d">
            <rect x={55} y={149} width={10} height={20} fill="#e2e8f0" className="cursor-blink-d" />
          </g>
        </g>
        <g className="anim-group-3-d">
          <text x={0} y={200} className="code-text-d">{"Hello"}</text>
          <text x={0} y={235} className="code-repl-d">{">>>"}</text>
        </g>
        <g className="anim-cursor-final-d">
          <rect x={55} y={219} width={10} height={20} fill="#e2e8f0" className="cursor-blink-d" />
        </g>
      </g>
    </g>
  </svg>
);

/* ─── Mobile SVG (400×550, full-width terminal) ─── */
const MobileSVG = (props) => (
  <svg
    viewBox="0 0 400 550"
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <pattern id="grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-lg-m" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={10} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <clipPath id="clip-type-1-m">
        <rect x={30} y={-30} height={40} className="anim-width-1-m" />
      </clipPath>
      <clipPath id="clip-type-2-m">
        <rect x={48} y={62} height={40} className="anim-width-2-m" />
      </clipPath>
      <clipPath id="clip-type-3-m">
        <rect x={48} y={128} height={40} className="anim-width-3-m" />
      </clipPath>
    </defs>
    <style>
      {`
        .m-title { font-size: 24px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 700; fill: #e2e8f0; }
        .m-code-dim { font-family: "Courier New", Courier, monospace; font-size: 12px; font-weight: 500; fill: #64748b; }
        .m-code-sys { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 800; fill: #22c55e; }
        .m-code-repl { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 800; fill: #eab308; }
        .m-code-out { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 700; fill: #60a5fa; }

        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .cursor-blink-m { animation: blink 0.8s step-end infinite; }

        @keyframes type1m { 0%, 10% { width: 0px; } 20%, 100% { width: 72px; } }
        @keyframes moveCursor1m { 0%, 10% { transform: translateX(0px); } 20%, 100% { transform: translateX(72px); } }
        @keyframes hideCursor1m { 0%, 24% { opacity: 1; } 25%, 100% { opacity: 0; } }
        .anim-width-1-m { animation: type1m 4s linear infinite; }
        .anim-cursor-1-m { animation: moveCursor1m 4s linear infinite, hideCursor1m 4s step-end infinite; }

        @keyframes showGroup1m { 0%, 25% { opacity: 0; transform: translateY(5px); } 26%, 100% { opacity: 1; transform: translateY(0); } }
        .anim-group-1-m { opacity: 0; animation: showGroup1m 4s ease-out infinite; }

        @keyframes type2m { 0%, 35% { width: 0px; } 45%, 100% { width: 65px; } }
        @keyframes moveCursor2m { 0%, 35% { transform: translateX(0px); } 45%, 100% { transform: translateX(65px); } }
        @keyframes hideCursor2m { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .anim-width-2-m { animation: type2m 4s linear infinite; }
        .anim-cursor-2-m { animation: moveCursor2m 4s linear infinite, hideCursor2m 4s step-end infinite; }

        @keyframes showGroup2m { 0%, 50% { opacity: 0; transform: translateY(5px); } 51%, 100% { opacity: 1; transform: translateY(0); } }
        .anim-group-2-m { opacity: 0; animation: showGroup2m 4s ease-out infinite; }

        @keyframes type3m { 0%, 60% { width: 0px; } 70%, 100% { width: 165px; } }
        @keyframes moveCursor3m { 0%, 60% { transform: translateX(0px); } 70%, 100% { transform: translateX(165px); } }
        @keyframes hideCursor3m { 0%, 74% { opacity: 1; } 75%, 100% { opacity: 0; } }
        .anim-width-3-m { animation: type3m 4s linear infinite; }
        .anim-cursor-3-m { animation: moveCursor3m 4s linear infinite, hideCursor3m 4s step-end infinite; }

        @keyframes showGroup3m { 0%, 75% { opacity: 0; transform: translateY(5px); } 76%, 100% { opacity: 1; transform: translateY(0); } }
        .anim-group-3-m { opacity: 0; animation: showGroup3m 4s ease-out infinite; }

        @keyframes showFinalCursorm { 0%, 75% { opacity: 0; } 76%, 100% { opacity: 1; } }
        .anim-cursor-final-m { opacity: 0; animation: showFinalCursorm 4s step-end infinite; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={35} textAnchor="middle" className="m-title">{"Interactive Terminal (REPL)"}</text>
    <text x={200} y={58} textAnchor="middle" className="m-sub">{"Type code and get immediate feedback"}</text>
    <text x={200} y={75} textAnchor="middle" className="m-sub">{"without creating files"}</text>

    {/* ── Terminal ── */}
    <g transform="translate(15, 95)">
      <rect x={0} y={0} width={370} height={420} rx={12} fill="#0f172a" filter="url(#shadow-lg-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 358 0 Q 370 0 370 12 L 370 35 L 0 35 Z" fill="#1e293b" />
      <circle cx={18} cy={18} r={6} fill="#ef4444" />
      <circle cx={38} cy={18} r={6} fill="#eab308" />
      <circle cx={58} cy={18} r={6} fill="#22c55e" />
      <text x={185} y={23} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b">{"Terminal - bash"}</text>

      <g transform="translate(18, 65)">
        {/* Step 1: type "python" */}
        <text x={0} y={0} className="m-code-sys">{">"}</text>
        <text x={30} y={0} className="m-code" clipPath="url(#clip-type-1-m)">{"python"}</text>
        <g className="anim-cursor-1-m">
          <rect x={30} y={-14} width={9} height={18} fill="#e2e8f0" className="cursor-blink-m" />
        </g>

        {/* Step 2: REPL header + type "2 + 3" */}
        <g className="anim-group-1-m">
          <text x={0} y={30} className="m-code-dim">{"Python 3.12.2 (main, Feb 06 2024)"}</text>
          <text x={0} y={50} className="m-code-dim">{'Type "help" for more info.'}</text>
          <text x={0} y={80} className="m-code-repl">{">>>"}</text>
          <text x={48} y={80} className="m-code" clipPath="url(#clip-type-2-m)">{"2 + 3"}</text>
          <g className="anim-cursor-2-m">
            <rect x={48} y={66} width={9} height={18} fill="#e2e8f0" className="cursor-blink-m" />
          </g>
        </g>

        {/* Step 3: show "5" + type print("Hello") */}
        <g className="anim-group-2-m">
          <text x={0} y={115} className="m-code-out">{"5"}</text>
          <text x={0} y={145} className="m-code-repl">{">>>"}</text>
          <text x={48} y={145} className="m-code" clipPath="url(#clip-type-3-m)">{'print("Hello")'}</text>
          <g className="anim-cursor-3-m">
            <rect x={48} y={131} width={9} height={18} fill="#e2e8f0" className="cursor-blink-m" />
          </g>
        </g>

        {/* Step 4: show "Hello" + final prompt */}
        <g className="anim-group-3-m">
          <text x={0} y={180} className="m-code">{"Hello"}</text>
          <text x={0} y={210} className="m-code-repl">{">>>"}</text>
        </g>
        <g className="anim-cursor-final-m">
          <rect x={48} y={196} width={9} height={18} fill="#e2e8f0" className="cursor-blink-m" />
        </g>
      </g>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const TerminalLiveAnimation = () => {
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
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/550" }}>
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

export default TerminalLiveAnimation;
