import * as React from "react";
const SVGComponent = (props) => (
  <svg
    viewBox="0 0 900 1150"
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <pattern id="grid" width={40} height={40} patternUnits="userSpaceOnUse">
        <path
          d="M 40 0 L 0 0 0 40"
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={1.5}
        />
      </pattern>
      <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow
          dx={0}
          dy={8}
          stdDeviation={8}
          floodColor="#0f172a"
          floodOpacity={0.08}
        />
      </filter>
      <filter id="warning-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={12}
          floodColor="#f59e0b"
          floodOpacity={0.4}
        />
      </filter>
      <marker
        id="arrow"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
      </marker>
    </defs>
    <style>
      {
        '\n        /* Flow line animation */\n        @keyframes dash {\n            to { stroke-dashoffset: -20; }\n        }\n        .flow-line {\n            stroke-dasharray: 10 10;\n            animation: dash 1s linear infinite;\n        }\n\n        /* Step 1: Cursor clicking animation */\n        @keyframes clickAnim {\n            0%, 100% { transform: translate(140px, 120px); }\n            40% { transform: translate(190px, 90px) scale(1); }\n            50% { transform: translate(190px, 90px) scale(0.85); }\n            60% { transform: translate(190px, 90px) scale(1); }\n        }\n        .cursor-move { animation: clickAnim 3.5s ease-in-out infinite; transform-origin: top left; }\n\n        /* Step 2: Loading Bar animation */\n        @keyframes loadBar {\n            0%, 10% { width: 0px; }\n            70%, 100% { width: 150px; }\n        }\n        .loading-bar { animation: loadBar 3.5s ease-in-out infinite; }\n\n        /* Step 3: Checkmark Drawing animation */\n        @keyframes drawCheck {\n            0%, 25% { stroke-dashoffset: 25; opacity: 1; }\n            40%, 85% { stroke-dashoffset: 0; opacity: 1; }\n            95%, 100% { stroke-dashoffset: 0; opacity: 0; }\n        }\n        .check-anim {\n            stroke-dasharray: 25;\n            animation: drawCheck 3.5s ease-out infinite;\n        }\n        @keyframes pulseBorder {\n            0%, 100% { stroke: #f59e0b; }\n            50% { stroke: #fbbf24; }\n        }\n        .border-pulse { animation: pulseBorder 2s ease-in-out infinite; }\n\n        /* Step 4: Terminal Typing animation */\n        @keyframes fadeLine1 {\n            0%, 20% { opacity: 0; }\n            30%, 100% { opacity: 1; }\n        }\n        @keyframes fadeLine2 {\n            0%, 50% { opacity: 0; }\n            60%, 100% { opacity: 1; }\n        }\n        @keyframes blink {\n            0%, 100% { opacity: 1; }\n            50% { opacity: 0; }\n        }\n        .type-line-1 { animation: fadeLine1 4s infinite; }\n        .type-line-2 { animation: fadeLine2 4s infinite; }\n        .cursor-blink { animation: blink 1s step-end infinite; }\n        \n        /* Typography */\n        .text-main-title { font-size: 38px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .text-sub-title { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .text-box-title { font-size: 20px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }\n        .text-box-desc { font-size: 15px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .code-text { font-family: "Courier New", Courier, monospace; font-size: 14px; font-weight: 600; }\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={450} y={60} textAnchor="middle" className="text-main-title">
      {"How to Install Python"}
    </text>
    <text x={450} y={90} textAnchor="middle" className="text-sub-title">
      {"A simple 4-step journey to set up your environment"}
    </text>
    <path
      d="M 250 335 C 250 380, 650 380, 650 395"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={4}
      className="flow-line"
      markerEnd="url(#arrow)"
    />
    <path
      d="M 650 585 C 650 630, 250 630, 250 645"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={4}
      className="flow-line"
      markerEnd="url(#arrow)"
    />
    <path
      d="M 250 835 C 250 880, 650 880, 650 895"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={4}
      className="flow-line"
      markerEnd="url(#arrow)"
    />
    <g transform="translate(110, 150)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title">
        {"1. Download Installer"}
      </text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc">
        {"Visit official python.org"}
      </text>
      <g transform="translate(0, 45)">
        <rect
          x={0}
          y={0}
          width={280}
          height={140}
          rx={12}
          fill="#ffffff"
          filter="url(#shadow)"
        />
        <path
          d="M 0 12 Q 0 0 12 0 L 268 0 Q 280 0 280 12 L 280 30 L 0 30 Z"
          fill="#f1f5f9"
        />
        <circle cx={15} cy={15} r={4} fill="#ef4444" />
        <circle cx={28} cy={15} r={4} fill="#eab308" />
        <circle cx={41} cy={15} r={4} fill="#22c55e" />
        <rect x={60} y={7} width={160} height={16} rx={8} fill="#e2e8f0" />
        <text
          x={140}
          y={19}
          textAnchor="middle"
          fontFamily="system-ui"
          fontSize={10}
          fill="#64748b"
        >
          {"python.org/downloads"}
        </text>
        <rect x={60} y={60} width={160} height={45} rx={6} fill="#facc15" />
        <text
          x={140}
          y={87}
          textAnchor="middle"
          fontFamily="system-ui"
          fontSize={14}
          fontWeight={700}
          fill="#1e293b"
        >
          {"Download Python"}
        </text>
        <g className="cursor-move">
          <path
            d="M 0 0 L 0 16 L 4 12 L 7 19 L 10 18 L 7 11 L 12 11 Z"
            fill="#0f172a"
            stroke="#ffffff"
            strokeWidth={1.5}
          />
        </g>
      </g>
    </g>
    <g transform="translate(510, 400)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title">
        {"2. Run the Installer"}
      </text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc">
        {"Double-click the downloaded file"}
      </text>
      <g transform="translate(0, 45)">
        <rect
          x={0}
          y={0}
          width={280}
          height={140}
          rx={12}
          fill="#f8fafc"
          filter="url(#shadow)"
          stroke="#e2e8f0"
          strokeWidth={2}
        />
        <path
          d="M 0 12 Q 0 0 12 0 L 268 0 Q 280 0 280 12 L 280 28 L 0 28 Z"
          fill="#e2e8f0"
        />
        <text
          x={10}
          y={19}
          fontFamily="system-ui"
          fontSize={12}
          fontWeight={600}
          fill="#475569"
        >
          {"Python Setup"}
        </text>
        <text
          x={260}
          y={19}
          fontFamily="system-ui"
          fontSize={12}
          fontWeight={600}
          fill="#94a3b8"
        >
          {"X"}
        </text>
        <rect x={30} y={55} width={35} height={30} rx={4} fill="#3b82f6" />
        <path d="M 35 75 L 60 75" stroke="#ffffff" strokeWidth={2} />
        <text
          x={80}
          y={68}
          fontFamily="system-ui"
          fontSize={13}
          fontWeight={600}
          fill="#334155"
        >
          {"Installing Python..."}
        </text>
        <rect x={80} y={80} width={150} height={8} rx={4} fill="#cbd5e0" />
        <rect
          x={80}
          y={80}
          height={8}
          rx={4}
          fill="#22c55e"
          className="loading-bar"
        />
      </g>
    </g>
    <g transform="translate(110, 650)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title">
        {"3. Check the PATH Option"}
      </text>
      <text
        x={140}
        y={22}
        textAnchor="middle"
        className="text-box-desc"
        fill="#ea580c"
        fontWeight={600}
      >
        {"Crucial: Prevents future errors!"}
      </text>
      <g transform="translate(0, 45)">
        <rect
          x={0}
          y={0}
          width={280}
          height={140}
          rx={12}
          fill="#ffffff"
          filter="url(#warning-glow)"
          strokeWidth={3}
          className="border-pulse"
        />
        <text
          x={20}
          y={35}
          fontFamily="system-ui"
          fontSize={14}
          fontWeight={700}
          fill="#334155"
        >
          {"Setup Options"}
        </text>
        <path
          d="M 20 45 L 260 45"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={1.5}
        />
        <rect
          x={25}
          y={60}
          width={16}
          height={16}
          rx={3}
          fill="#ffffff"
          stroke="#94a3b8"
          strokeWidth={2}
        />
        <text x={50} y={73} fontFamily="system-ui" fontSize={13} fill="#64748b">
          {"Install launcher for all users"}
        </text>
        <rect
          x={25}
          y={90}
          width={16}
          height={16}
          rx={3}
          fill="#ffffff"
          stroke="#3b82f6"
          strokeWidth={2}
        />
        <path
          d="M 28 98 L 32 102 L 39 93"
          fill="none"
          stroke="#3b82f6"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="check-anim"
        />
        <text
          x={50}
          y={103}
          fontFamily="system-ui"
          fontSize={14}
          fontWeight={800}
          fill="#0f172a"
        >
          {"Add Python 3.x to PATH"}
        </text>
      </g>
    </g>
    <g transform="translate(510, 900)">
      <text x={140} y={0} textAnchor="middle" className="text-box-title">
        {"4. Verify Installation"}
      </text>
      <text x={140} y={22} textAnchor="middle" className="text-box-desc">
        {"Confirm it works in your Terminal"}
      </text>
      <g transform="translate(0, 45)">
        <rect
          x={0}
          y={0}
          width={280}
          height={140}
          rx={12}
          fill="#0f172a"
          filter="url(#shadow)"
        />
        <path
          d="M 0 12 Q 0 0 12 0 L 268 0 Q 280 0 280 12 L 280 26 L 0 26 Z"
          fill="#1e293b"
        />
        <circle cx={15} cy={13} r={4} fill="#64748b" />
        <circle cx={28} cy={13} r={4} fill="#64748b" />
        <text x={45} y={17} className="code-text" fontSize={12} fill="#64748b">
          {"Command Prompt"}
        </text>
        <g transform="translate(15, 55)">
          <text x={0} y={0} className="code-text" fill="#22c55e">
            {">"}
          </text>
          <text x={15} y={0} className="code-text type-line-1" fill="#e2e8f0">
            {"python --version"}
          </text>
          <text x={0} y={25} className="code-text type-line-2" fill="#93c5fd">
            {"Python 3.12.2"}
          </text>
          <text x={0} y={55} className="code-text type-line-2" fill="#22c55e">
            {">"}
          </text>
          <rect
            x={15}
            y={43}
            width={8}
            height={14}
            fill="#e2e8f0"
            className="cursor-blink type-line-2"
          />
        </g>
      </g>
    </g>
  </svg>
);
const PythonInstallationProcessAnimation = () => (
  <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/1150' }}>
    <SVGComponent className="w-full h-full" />
  </div>
);
export default PythonInstallationProcessAnimation;
