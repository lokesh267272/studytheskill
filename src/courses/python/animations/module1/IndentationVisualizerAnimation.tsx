import * as React from "react";
const SVGComponent = (props) => (
  <svg
    viewBox="0 0 950 600"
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
      <filter id="shadow-lg" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow
          dx={0}
          dy={12}
          stdDeviation={10}
          floodColor="#0f172a"
          floodOpacity={0.15}
        />
      </filter>
      <filter id="shadow-sm" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow
          dx={0}
          dy={6}
          stdDeviation={6}
          floodColor="#0f172a"
          floodOpacity={0.1}
        />
      </filter>
      <marker
        id="arrow-blue"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
      </marker>
      <marker
        id="arrow-green"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
      </marker>
    </defs>
    <style>
      {
        '\n        /* Typography */\n        .title-text { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .sub-text { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        \n        .code-keyword { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 700; fill: #c678dd; }\n        .code-text { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 600; fill: #e2e8f0; }\n        .code-func { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 600; fill: #56b6c2; }\n        .code-string { font-family: "Courier New", Courier, monospace; font-size: 24px; font-weight: 600; fill: #98c379; }\n\n        .card-title { font-size: 18px; font-weight: 800; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }\n        .card-desc { font-size: 15px; fill: #475569; font-family: system-ui, sans-serif; font-weight: 500; }\n        .measurer-text { font-family: system-ui, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; }\n\n        /* SEQUENCE ANIMATIONS (One-Time Play, Stops at End State) */\n        \n        /* 1. Slide Animations for Text */\n        @keyframes slideRight1 {\n            0% { opacity: 0; transform: translateX(0); }\n            100% { opacity: 1; transform: translateX(50px); }\n        }\n        \n        @keyframes slideRight2 {\n            0% { opacity: 0; transform: translateX(0); }\n            100% { opacity: 1; transform: translateX(100px); }\n        }\n\n        /* 2. Fade Animations for Boxes, Lines, and Cards */\n        @keyframes fadeUp {\n            0% { opacity: 0; transform: translateY(15px); }\n            100% { opacity: 1; transform: translateY(0); }\n        }\n\n        /* Applying the classes with \'forwards\' to prevent looping */\n        .anim-slide-1 { \n            opacity: 0; \n            animation: slideRight1 0.8s cubic-bezier(0.25, 1, 0.5, 1) 0.8s forwards; \n        }\n        .anim-slide-2 { \n            opacity: 0; \n            animation: slideRight2 0.8s cubic-bezier(0.25, 1, 0.5, 1) 2.6s forwards; \n        }\n        \n        .anim-ext-1 { \n            opacity: 0; \n            animation: fadeUp 0.6s ease-out 1.6s forwards; \n        }\n        .anim-ext-2 { \n            opacity: 0; \n            animation: fadeUp 0.6s ease-out 3.4s forwards; \n        }\n\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={475} y={60} textAnchor="middle" className="title-text">
      {"Indentation Structure"}
    </text>
    <text x={475} y={90} textAnchor="middle" className="sub-text">
      {"In Python, invisible spacing creates the logic blocks"}
    </text>
    <g transform="translate(60, 160)">
      <rect
        x={0}
        y={0}
        width={480}
        height={300}
        rx={12}
        fill="#0f172a"
        filter="url(#shadow-lg)"
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 468 0 Q 480 0 480 12 L 480 35 L 0 35 Z"
        fill="#1e293b"
      />
      <circle cx={20} cy={18} r={6} fill="#ef4444" />
      <circle cx={42} cy={18} r={6} fill="#eab308" />
      <circle cx={64} cy={18} r={6} fill="#22c55e" />
      <text
        x={240}
        y={23}
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize={12}
        fontWeight={600}
        fill="#64748b"
      >
        {"logic_flow.py"}
      </text>
    </g>
    <g transform="translate(60, 160)">
      <path
        d="M 40 75 L 40 260"
        fill="none"
        stroke="#64748b"
        strokeWidth={2}
        strokeDasharray={4}
        opacity={0.5}
      />
      <text x={40} y={70} className="code-keyword">
        {"if"}
      </text>
      <text x={80} y={70} className="code-text">
        {"ready:"}
      </text>
    </g>
    <g transform="translate(60, 160)">
      <g className="anim-ext-1">
        <rect
          x={85}
          y={85}
          width={370}
          height={175}
          rx={6}
          fill="#3b82f6"
          fillOpacity={0.1}
          stroke="#3b82f6"
          strokeWidth={2}
          strokeDasharray={6}
        />
        <path
          d="M 90 125 L 90 260"
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
          strokeDasharray={4}
          opacity={0.8}
        />
        <path
          d="M 45 100 L 85 100"
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
          markerEnd="url(#arrow-blue)"
        />
        <text
          x={65}
          y={93}
          textAnchor="middle"
          className="measurer-text"
          fill="#3b82f6"
        >
          {"TAB"}
        </text>
      </g>
      <g className="anim-slide-1">
        <text x={40} y={120} className="code-func">
          {"print"}
        </text>
        <text x={112} y={120} className="code-text">
          {"("}
        </text>
        <text x={126} y={120} className="code-string">
          {'"Start"'}
        </text>
        <text x={227} y={120} className="code-text">
          {")"}
        </text>
        <text x={40} y={170} className="code-keyword">
          {"if"}
        </text>
        <text x={80} y={170} className="code-text">
          {"safe:"}
        </text>
      </g>
    </g>
    <g transform="translate(60, 160)">
      <g className="anim-ext-2">
        <rect
          x={135}
          y={185}
          width={300}
          height={65}
          rx={6}
          fill="#10b981"
          fillOpacity={0.15}
          stroke="#10b981"
          strokeWidth={2}
          strokeDasharray={6}
        />
        <path
          d="M 140 225 L 140 250"
          fill="none"
          stroke="#10b981"
          strokeWidth={2}
          strokeDasharray={4}
          opacity={0.8}
        />
        <path
          d="M 95 200 L 135 200"
          fill="none"
          stroke="#10b981"
          strokeWidth={2}
          markerEnd="url(#arrow-green)"
        />
        <text
          x={115}
          y={193}
          textAnchor="middle"
          className="measurer-text"
          fill="#10b981"
        >
          {"TAB"}
        </text>
      </g>
      <g className="anim-slide-2">
        <text x={40} y={220} className="code-func">
          {"print"}
        </text>
        <text x={112} y={220} className="code-text">
          {"("}
        </text>
        <text x={126} y={220} className="code-string">
          {'"Go"'}
        </text>
        <text x={184} y={220} className="code-text">
          {")"}
        </text>
      </g>
    </g>
    <g className="anim-ext-1">
      <path
        d="M 515 280 L 600 250"
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
        strokeDasharray={4}
      />
      <g transform="translate(600, 210)">
        <rect
          x={0}
          y={0}
          width={260}
          height={90}
          rx={10}
          fill="#ffffff"
          filter="url(#shadow-sm)"
          stroke="#bfdbfe"
          strokeWidth={2}
        />
        <text x={20} y={35} className="card-title" fill="#2563eb">
          {"Level 1 Block"}
        </text>
        <text x={20} y={60} className="card-desc">
          {"Indented 4 spaces."}
        </text>
        <text x={20} y={78} className="card-desc">
          {"Belongs inside "}
          <tspan fontFamily="monospace" fill="#c678dd" fontWeight={700}>
            {"if ready:"}
          </tspan>
        </text>
      </g>
    </g>
    <g className="anim-ext-2">
      <path
        d="M 495 380 L 600 370"
        fill="none"
        stroke="#10b981"
        strokeWidth={2}
        strokeDasharray={4}
      />
      <g transform="translate(600, 330)">
        <rect
          x={0}
          y={0}
          width={260}
          height={90}
          rx={10}
          fill="#ffffff"
          filter="url(#shadow-sm)"
          stroke="#a7f3d0"
          strokeWidth={2}
        />
        <text x={20} y={35} className="card-title" fill="#059669">
          {"Level 2 Block"}
        </text>
        <text x={20} y={60} className="card-desc">
          {"Indented 8 spaces."}
        </text>
        <text x={20} y={78} className="card-desc">
          {"Belongs inside "}
          <tspan fontFamily="monospace" fill="#c678dd" fontWeight={700}>
            {"if safe:"}
          </tspan>
        </text>
      </g>
    </g>
  </svg>
);
export default SVGComponent;
