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
      <filter id="shadow-sm" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx={0}
          dy={4}
          stdDeviation={5}
          floodColor="#0f172a"
          floodOpacity={0.12}
        />
      </filter>
      <filter id="glow-blue">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={5}
          floodColor="#3b82f6"
          floodOpacity={0.8}
        />
      </filter>
      <filter id="glow-green">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={5}
          floodColor="#22c55e"
          floodOpacity={0.8}
        />
      </filter>
      <marker
        id="arrow-green"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#22c55e" />
      </marker>
      <linearGradient id="scanner-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
      </linearGradient>
    </defs>
    <style>
      {
        '\n        /* Typography */\n        .title-text { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .sub-text { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        \n        .code-comment { font-family: "Courier New", Courier, monospace; font-size: 18px; font-weight: 500; fill: #64748b; font-style: italic; }\n        .code-text { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #e2e8f0; }\n        .code-func { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #56b6c2; }\n        .code-string { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #98c379; }\n        .code-op { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #c678dd; }\n\n        .badge-text { font-family: system-ui, sans-serif; font-size: 13px; font-weight: 700; }\n\n        /* SEQUENCE ANIMATIONS (12s Total, Single Play, Forwards) */\n        \n        /* 1. The Scanner Movement (Mathematically aligned to line centers) */\n        @keyframes scanMove {\n            0% { transform: translateY(0); opacity: 0; }\n            5% { transform: translateY(20px); opacity: 1; }\n            10%, 25% { transform: translateY(100px); }    /* Reading Multiline */\n            30%, 40% { transform: translateY(175px); }    /* Reading Comment 1 */\n            45%, 55% { transform: translateY(210px); }    /* Executing Line 1 */\n            60%, 70% { transform: translateY(250px); }    /* Reading Comment 2 */\n            75%, 85% { transform: translateY(285px); }    /* Executing Line 2 */\n            90%, 95% { transform: translateY(340px); opacity: 1; }\n            100% { transform: translateY(360px); opacity: 0; } /* Finished */\n        }\n        .anim-scanner {\n            animation: scanMove 12s cubic-bezier(0.4, 0, 0.2, 1) forwards;\n        }\n\n        /* 2. Badge Pop In  Out (Clean horizontal slide from edge) */\n        @keyframes badgePop {\n            0% { opacity: 0; transform: translateX(-15px); }\n            10%, 90% { opacity: 1; transform: translateX(0); }\n            100% { opacity: 0; transform: translateX(10px); }\n        }\n        \n        .badge { opacity: 0; } /* Default hidden */\n        .badge-1 { animation: badgePop 1.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) 1.2s forwards; }\n        .badge-2 { animation: badgePop 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 3.6s forwards; }\n        .badge-3 { animation: badgePop 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 5.4s forwards; }\n        .badge-4 { animation: badgePop 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 7.2s forwards; }\n        .badge-5 { animation: badgePop 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 9.0s forwards; }\n\n        /* 3. Code Execution Glow */\n        @keyframes executeGlow {\n            0%, 100% { filter: none; }\n            20%, 80% { filter: drop-shadow(0px 0px 4px rgba(255,255,255,0.6)); }\n        }\n        .code-glow-1 { animation: executeGlow 1.2s ease-in-out 5.4s forwards; }\n        .code-glow-2 { animation: executeGlow 1.2s ease-in-out 9.0s forwards; }\n\n        /* 4. Data Flow Line (File to Terminal) */\n        @keyframes drawFlow {\n            0% { stroke-dashoffset: 250; opacity: 0; }\n            10% { opacity: 1; }\n            100% { stroke-dashoffset: 0; opacity: 1; }\n        }\n        .anim-flow {\n            stroke-dasharray: 250;\n            stroke-dashoffset: 250;\n            opacity: 0;\n            animation: drawFlow 0.8s ease-out 10.2s forwards;\n        }\n\n        /* 5. Terminal Output Appearance */\n        @keyframes showOutput {\n            0% { opacity: 0; }\n            100% { opacity: 1; }\n        }\n        .anim-output {\n            opacity: 0;\n            animation: showOutput 0.5s ease-out 10.8s forwards;\n        }\n\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={475} y={55} textAnchor="middle" className="title-text">
      {"Comments Are Ignored"}
    </text>
    <text x={475} y={85} textAnchor="middle" className="sub-text">
      {"The computer skips your notes and only runs the active code"}
    </text>
    <path
      d="M 460 415 C 550 415, 550 245, 640 245"
      fill="none"
      stroke="#22c55e"
      strokeWidth={4}
      strokeDasharray={6}
      className="anim-flow"
      markerEnd="url(#arrow-green)"
      filter="url(#glow-green)"
    />
    <g transform="translate(40, 130)">
      <rect
        x={0}
        y={0}
        width={440}
        height={400}
        rx={12}
        fill="#0f172a"
        filter="url(#shadow-lg)"
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 428 0 Q 440 0 440 12 L 440 35 L 0 35 Z"
        fill="#1e293b"
      />
      <circle cx={20} cy={18} r={6} fill="#ef4444" />
      <circle cx={42} cy={18} r={6} fill="#eab308" />
      <circle cx={64} cy={18} r={6} fill="#22c55e" />
      <text
        x={220}
        y={23}
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize={12}
        fontWeight={600}
        fill="#64748b"
      >
        {"script.py"}
      </text>
      <text x={30} y={70} className="code-comment">
        {'"""'}
      </text>
      <text x={30} y={95} className="code-comment">
        {"This is a multi-line comment."}
      </text>
      <text x={30} y={120} className="code-comment">
        {"We use it for long explanations."}
      </text>
      <text x={30} y={145} className="code-comment">
        {'"""'}
      </text>
      <text x={30} y={180} className="code-comment">
        {"# this line is a comment"}
      </text>
      <g className="code-glow-1">
        <text x={30} y={215} className="code-text">
          {"message "}
          <tspan className="code-op">{"="}</tspan>
          <tspan className="code-string">{'"Hi"'}</tspan>
        </text>
      </g>
      <text x={30} y={255} className="code-comment">
        {"# this note is ignored"}
      </text>
      <g className="code-glow-2">
        <text x={30} y={290} className="code-func">
          {"print"}
          <tspan className="code-text">{"(message)"}</tspan>
        </text>
      </g>
      <g className="anim-scanner">
        <rect x={15} y={0} width={410} height={25} fill="url(#scanner-grad)" />
        <line
          x1={15}
          y1={0}
          x2={425}
          y2={0}
          stroke="#3b82f6"
          strokeWidth={2}
          filter="url(#glow-blue)"
        />
      </g>
    </g>
    <g className="badge badge-1" transform="translate(460, 215)">
      <rect
        x={0}
        y={0}
        width={160}
        height={30}
        rx={6}
        fill="#f8fafc"
        stroke="#cbd5e0"
        strokeWidth={2}
        filter="url(#shadow-sm)"
      />
      <circle cx={16} cy={15} r={5} fill="#94a3b8" />
      <text x={32} y={20} className="badge-text" fill="#64748b">
        {"Skipped (Ignored)"}
      </text>
    </g>
    <g className="badge badge-2" transform="translate(460, 290)">
      <rect
        x={0}
        y={0}
        width={160}
        height={30}
        rx={6}
        fill="#f8fafc"
        stroke="#cbd5e0"
        strokeWidth={2}
        filter="url(#shadow-sm)"
      />
      <circle cx={16} cy={15} r={5} fill="#94a3b8" />
      <text x={32} y={20} className="badge-text" fill="#64748b">
        {"Skipped (Ignored)"}
      </text>
    </g>
    <g className="badge badge-3" transform="translate(460, 325)">
      <rect
        x={0}
        y={0}
        width={160}
        height={30}
        rx={6}
        fill="#eff6ff"
        stroke="#93c5fd"
        strokeWidth={2}
        filter="url(#shadow-sm)"
      />
      <circle cx={16} cy={15} r={5} fill="#3b82f6" />
      <text x={32} y={20} className="badge-text" fill="#2563eb">
        {"Executed (Saved)"}
      </text>
    </g>
    <g className="badge badge-4" transform="translate(460, 365)">
      <rect
        x={0}
        y={0}
        width={160}
        height={30}
        rx={6}
        fill="#f8fafc"
        stroke="#cbd5e0"
        strokeWidth={2}
        filter="url(#shadow-sm)"
      />
      <circle cx={16} cy={15} r={5} fill="#94a3b8" />
      <text x={32} y={20} className="badge-text" fill="#64748b">
        {"Skipped (Ignored)"}
      </text>
    </g>
    <g className="badge badge-5" transform="translate(460, 400)">
      <rect
        x={0}
        y={0}
        width={160}
        height={30}
        rx={6}
        fill="#f0fdf4"
        stroke="#86efac"
        strokeWidth={2}
        filter="url(#shadow-sm)"
      />
      <circle cx={16} cy={15} r={5} fill="#22c55e" />
      <text x={32} y={20} className="badge-text" fill="#16a34a">
        {"Executed (Output)"}
      </text>
    </g>
    <g transform="translate(640, 180)">
      <rect
        x={0}
        y={0}
        width={280}
        height={200}
        rx={10}
        fill="#020617"
        filter="url(#shadow-lg)"
      />
      <path
        d="M 0 10 Q 0 0 10 0 L 270 0 Q 280 0 280 10 L 280 30 L 0 30 Z"
        fill="#1e293b"
      />
      <text
        x={140}
        y={20}
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize={12}
        fontWeight={600}
        fill="#94a3b8"
      >
        {"Terminal"}
      </text>
      <g className="anim-output" transform="translate(20, 70)">
        <text x={0} y={0} className="code-text" fill="#22c55e">
          {">"}
        </text>
        <text x={20} y={0} className="code-text" fill="#e2e8f0">
          {"Hi"}
        </text>
        <text x={0} y={35} className="code-text" fill="#22c55e">
          {">"}
        </text>
        <rect x={20} y={23} width={10} height={15} fill="#e2e8f0" />
        <text
          x={40}
          y={32}
          fontFamily="system-ui"
          fontSize={12}
          fontWeight={600}
          fill="#64748b"
          fontStyle="italic"
        >
          {"Program finished."}
        </text>
      </g>
    </g>
  </svg>
);
export default SVGComponent;
