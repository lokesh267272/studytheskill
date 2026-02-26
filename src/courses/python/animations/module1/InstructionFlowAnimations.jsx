import * as React from "react";
const SVGComponent = (props) => (
  <svg
    viewBox="0 0 900 700"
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
      <filter id="text-glow">
        <feMorphology
          in="SourceAlpha"
          operator="dilate"
          radius={4}
          result="thicken"
        />
        <feFlood floodColor="#ffffff" floodOpacity={1} result="glowColor" />
        <feComposite in="glowColor" in2="thicken" operator="in" result="glow" />
        <feMerge>
          <feMergeNode in="glow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <marker
        id="arrow"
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
      {
        '\n        /* CSS Animations embedded directly in SVG */\n        @keyframes dash {\n            to { stroke-dashoffset: -20; }\n        }\n        @keyframes blink {\n            0%, 100% { opacity: 1; }\n            50% { opacity: 0; }\n        }\n        @keyframes float {\n            0%, 100% { transform: translateY(0px); }\n            50% { transform: translateY(-10px); }\n        }\n        @keyframes pulse-flame {\n            0%, 100% { transform: scaleY(1); }\n            50% { transform: scaleY(1.3); }\n        }\n        @keyframes spin-slow {\n            from { transform: rotate(0deg); }\n            to { transform: rotate(360deg); }\n        }\n        .flow-line {\n            stroke-dasharray: 10 10;\n            animation: dash 1s linear infinite;\n        }\n        .cursor-blink { animation: blink 1s step-end infinite; }\n        .floating { animation: float 4s ease-in-out infinite; }\n        .floating-delay { animation: float 4s ease-in-out infinite; animation-delay: 2s; }\n        .flame-anim { animation: pulse-flame 0.2s infinite alternate; transform-origin: top; }\n        .gear-spin { animation: spin-slow 10s linear infinite; transform-origin: center; }\n        \n        .text-title { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .text-sub { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .text-box-title { font-size: 22px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }\n        .text-box-desc { font-size: 16px; fill: #475569; font-family: system-ui, sans-serif; }\n        .text-label { font-size: 16px; font-weight: 700; fill: #475569; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }\n        .code-text { font-family: "Courier New", Courier, monospace; font-size: 14px; font-weight: 600; }\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={450} y={60} textAnchor="middle" className="text-title">
      {"What is Programming?"}
    </text>
    <text x={450} y={90} textAnchor="middle" className="text-sub">
      {"The journey from your ideas to a working application"}
    </text>
    <path
      d="M 350 210 L 530 210"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={4}
      markerEnd="url(#arrow)"
      className="flow-line"
    />
    <text
      x={440}
      y={195}
      textAnchor="middle"
      className="text-label"
      filter="url(#text-glow)"
    >
      {"Interpreter"}
    </text>
    <path
      d="M 770 210 C 900 210, 900 520, 600 520"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={4}
      markerEnd="url(#arrow)"
      className="flow-line"
    />
    <text
      x={800}
      y={380}
      textAnchor="middle"
      className="text-label"
      filter="url(#text-glow)"
    >
      {"Executes"}
    </text>
    <path
      d="M 300 520 C 0 520, 0 210, 130 210"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={4}
      markerEnd="url(#arrow)"
      className="flow-line"
    />
    <text
      x={80}
      y={430}
      textAnchor="middle"
      className="text-label"
      filter="url(#text-glow)"
    >
      {"Debug / Improve"}
    </text>
    <g transform="translate(150, 140)">
      <rect
        x={0}
        y={0}
        width={200}
        height={140}
        rx={12}
        fill="#1e293b"
        filter="url(#shadow)"
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 188 0 Q 200 0 200 12 L 200 24 L 0 24 Z"
        fill="#334155"
      />
      <circle cx={15} cy={12} r={4} fill="#ef4444" />
      <circle cx={28} cy={12} r={4} fill="#eab308" />
      <circle cx={41} cy={12} r={4} fill="#22c55e" />
      <text x={15} y={55} className="code-text" fill="#c678dd">
        {"def"}
      </text>
      <text x={45} y={55} className="code-text" fill="#61afef">
        {"hello"}
      </text>
      <text x={85} y={55} className="code-text" fill="#e2e8f0">
        {"():"}
      </text>
      <text x={35} y={80} className="code-text" fill="#56b6c2">
        {"print"}
      </text>
      <text x={75} y={80} className="code-text" fill="#e2e8f0">
        {"("}
      </text>
      <text x={83} y={80} className="code-text" fill="#98c379">
        {'"World!"'}
      </text>
      <text x={145} y={80} className="code-text" fill="#e2e8f0">
        {")"}
      </text>
      <rect
        x={155}
        y={70}
        width={8}
        height={12}
        fill="#e2e8f0"
        className="cursor-blink"
      />
      <text x={100} y={185} textAnchor="middle" className="text-box-title">
        {"1. Write Code"}
      </text>
      <text x={100} y={210} textAnchor="middle" className="text-box-desc">
        {"Give instructions using"}
      </text>
      <text x={100} y={235} textAnchor="middle" className="text-box-desc">
        {"a language like "}
        <tspan fill="#0284c7" fontWeight={700}>
          {"Python"}
        </tspan>
      </text>
    </g>
    <g transform="translate(550, 140)">
      <rect
        x={0}
        y={0}
        width={200}
        height={140}
        rx={12}
        fill="#ffffff"
        stroke="#e2e8f0"
        strokeWidth={2}
        filter="url(#shadow)"
      />
      <rect
        x={50}
        y={30}
        width={100}
        height={80}
        rx={8}
        fill="#f1f5f9"
        stroke="#cbd5e0"
        strokeWidth={3}
      />
      <rect x={65} y={45} width={70} height={50} rx={6} fill="#3b82f6" />
      <path
        d="M 65 60 L 135 60 M 65 80 L 135 80 M 85 45 L 85 95 M 115 45 L 115 95"
        stroke="#2563eb"
        strokeWidth={2}
        opacity={0.5}
      />
      <path
        d="M 60 25 L 60 30 M 75 25 L 75 30 M 90 25 L 90 30 M 105 25 L 105 30 M 120 25 L 120 30 M 135 25 L 135 30"
        stroke="#94a3b8"
        strokeWidth={3}
      />
      <path
        d="M 60 110 L 60 115 M 75 110 L 75 115 M 90 110 L 90 115 M 105 110 L 105 115 M 120 110 L 120 115 M 135 110 L 135 115"
        stroke="#94a3b8"
        strokeWidth={3}
      />
      <text x={25} y={45} className="code-text floating" fill="#94a3b8">
        {"01"}
      </text>
      <text x={150} y={105} className="code-text floating-delay" fill="#94a3b8">
        {"10"}
      </text>
      <text x={100} y={185} textAnchor="middle" className="text-box-title">
        {"2. Processing"}
      </text>
      <text x={100} y={210} textAnchor="middle" className="text-box-desc">
        {"The computer translates"}
      </text>
      <text x={100} y={235} textAnchor="middle" className="text-box-desc">
        {"and runs your logic"}
      </text>
    </g>
    <g transform="translate(350, 450)">
      <rect
        x={0}
        y={0}
        width={200}
        height={140}
        rx={12}
        fill="#0f172a"
        filter="url(#shadow)"
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 188 0 Q 200 0 200 12 L 200 24 L 0 24 Z"
        fill="#cbd5e0"
      />
      <rect x={5} y={30} width={190} height={105} rx={6} fill="#e0f2fe" />
      <g transform="translate(100, 75)">
        <path d="M -8 30 Q 0 50 8 30 Z" fill="#ef4444" className="flame-anim" />
        <path d="M -15 20 L -25 35 L -10 25 Z" fill="#ea580c" />
        <path d="M 15 20 L 25 35 L 10 25 Z" fill="#ea580c" />
        <path
          d="M 0 -25 Q -15 0 -15 25 L 15 25 Q 15 0 0 -25 Z"
          fill="#f97316"
        />
        <circle
          cx={0}
          cy={5}
          r={5}
          fill="#bae6fd"
          stroke="#fff"
          strokeWidth={2}
        />
      </g>
      <text
        x={100}
        y={120}
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize={14}
        fontWeight={700}
        fill="#0369a1"
      >
        {"Success!"}
      </text>
      <text x={100} y={185} textAnchor="middle" className="text-box-title">
        {"3. Output"}
      </text>
      <text x={100} y={210} textAnchor="middle" className="text-box-desc">
        {"Your ideas come to life as"}
      </text>
      <text x={100} y={235} textAnchor="middle" className="text-box-desc">
        {"apps, games, or data!"}
      </text>
    </g>
  </svg>
);
// Wrap so SVG has aspect ratio and fits the lesson layout
const InstructionFlowAnimation = () => (
  <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/700' }}>
    <SVGComponent className="w-full h-full" />
  </div>
);
export default InstructionFlowAnimation;
