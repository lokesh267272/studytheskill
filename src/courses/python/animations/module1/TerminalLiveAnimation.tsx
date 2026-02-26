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
      <clipPath id="clip-type-1">
        <rect x={35} y={-30} height={40} className="anim-width-1" />
      </clipPath>
      <clipPath id="clip-type-2">
        <rect x={55} y={65} height={40} className="anim-width-2" />
      </clipPath>
      <clipPath id="clip-type-3">
        <rect x={55} y={135} height={40} className="anim-width-3" />
      </clipPath>
    </defs>
    <style>
      {
        '\n        /* Typography */\n        .title-text { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .sub-text { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        \n        .code-text { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #e2e8f0; }\n        .code-dim { font-family: "Courier New", Courier, monospace; font-size: 16px; font-weight: 500; fill: #64748b; }\n        .code-sys { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 800; fill: #22c55e; }\n        .code-repl { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 800; fill: #eab308; }\n        .code-out { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #60a5fa; }\n\n        /* 4-SECOND SEQUENCE ANIMATIONS (Continuous Loop) */\n\n        /* Blinking Cursor Core */\n        @keyframes blink {\n            0%, 100% { opacity: 1; }\n            50% { opacity: 0; }\n        }\n        .cursor-blink { animation: blink 0.8s step-end infinite; }\n\n        /* Step 1: Typing "python" */\n        @keyframes type1 {\n            0%, 10% { width: 0px; }\n            20%, 100% { width: 85px; }\n        }\n        @keyframes moveCursor1 {\n            0%, 10% { transform: translateX(0px); }\n            20%, 100% { transform: translateX(85px); }\n        }\n        @keyframes hideCursor1 {\n            0%, 24% { opacity: 1; }\n            25%, 100% { opacity: 0; }\n        }\n        .anim-width-1 { animation: type1 4s linear infinite; }\n        .anim-cursor-1 { animation: moveCursor1 4s linear infinite, hideCursor1 4s step-end infinite; }\n\n        /* Step 2: Show REPL Header */\n        @keyframes showGroup1 {\n            0%, 25% { opacity: 0; transform: translateY(5px); }\n            26%, 100% { opacity: 1; transform: translateY(0); }\n        }\n        .anim-group-1 { opacity: 0; animation: showGroup1 4s ease-out infinite; }\n\n        /* Step 3: Typing "2 + 3" */\n        @keyframes type2 {\n            0%, 35% { width: 0px; }\n            45%, 100% { width: 75px; }\n        }\n        @keyframes moveCursor2 {\n            0%, 35% { transform: translateX(0px); }\n            45%, 100% { transform: translateX(75px); }\n        }\n        @keyframes hideCursor2 {\n            0%, 49% { opacity: 1; }\n            50%, 100% { opacity: 0; }\n        }\n        .anim-width-2 { animation: type2 4s linear infinite; }\n        .anim-cursor-2 { animation: moveCursor2 4s linear infinite, hideCursor2 4s step-end infinite; }\n\n        /* Step 4: Show "5" and Next Prompt */\n        @keyframes showGroup2 {\n            0%, 50% { opacity: 0; transform: translateY(5px); }\n            51%, 100% { opacity: 1; transform: translateY(0); }\n        }\n        .anim-group-2 { opacity: 0; animation: showGroup2 4s ease-out infinite; }\n\n        /* Step 5: Typing "print("Hello")" */\n        @keyframes type3 {\n            0%, 60% { width: 0px; }\n            70%, 100% { width: 195px; }\n        }\n        @keyframes moveCursor3 {\n            0%, 60% { transform: translateX(0px); }\n            70%, 100% { transform: translateX(195px); }\n        }\n        @keyframes hideCursor3 {\n            0%, 74% { opacity: 1; }\n            75%, 100% { opacity: 0; }\n        }\n        .anim-width-3 { animation: type3 4s linear infinite; }\n        .anim-cursor-3 { animation: moveCursor3 4s linear infinite, hideCursor3 4s step-end infinite; }\n\n        /* Step 6: Show Output and Final Prompt */\n        @keyframes showGroup3 {\n            0%, 75% { opacity: 0; transform: translateY(5px); }\n            76%, 100% { opacity: 1; transform: translateY(0); }\n        }\n        .anim-group-3 { opacity: 0; animation: showGroup3 4s ease-out infinite; }\n\n        /* Step 7: Final Blinking Cursor Remains */\n        @keyframes showFinalCursor {\n            0%, 75% { opacity: 0; }\n            76%, 100% { opacity: 1; }\n        }\n        .anim-cursor-final { opacity: 0; animation: showFinalCursor 4s step-end infinite; }\n\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={475} y={55} textAnchor="middle" className="title-text">
      {"Interactive Terminal (REPL)"}
    </text>
    <text x={475} y={85} textAnchor="middle" className="sub-text">
      {"Type code and get immediate feedback without creating files"}
    </text>
    <g transform="translate(200, 130)">
      <rect
        x={0}
        y={0}
        width={550}
        height={420}
        rx={12}
        fill="#0f172a"
        filter="url(#shadow-lg)"
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 538 0 Q 550 0 550 12 L 550 35 L 0 35 Z"
        fill="#1e293b"
      />
      <circle cx={20} cy={18} r={6} fill="#ef4444" />
      <circle cx={42} cy={18} r={6} fill="#eab308" />
      <circle cx={64} cy={18} r={6} fill="#22c55e" />
      <text
        x={275}
        y={23}
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize={12}
        fontWeight={600}
        fill="#64748b"
      >
        {"Terminal - bash"}
      </text>
      <g transform="translate(20, 70)">
        <text x={0} y={0} className="code-sys">
          {">"}
        </text>
        <text x={35} y={0} className="code-text" clipPath="url(#clip-type-1)">
          {"python"}
        </text>
        <g className="anim-cursor-1">
          <rect
            x={35}
            y={-16}
            width={10}
            height={20}
            fill="#e2e8f0"
            className="cursor-blink"
          />
        </g>
        <g className="anim-group-1">
          <text x={0} y={35} className="code-dim">
            {"Python 3.12.2 (main, Feb 06 2024)"}
          </text>
          <text x={0} y={60} className="code-dim">
            {'Type "help", "copyright", "credits" for more info.'}
          </text>
          <text x={0} y={95} className="code-repl">
            {">>>"}
          </text>
          <text
            x={55}
            y={95}
            className="code-text"
            clipPath="url(#clip-type-2)"
          >
            {"2 + 3"}
          </text>
          <g className="anim-cursor-2">
            <rect
              x={55}
              y={79}
              width={10}
              height={20}
              fill="#e2e8f0"
              className="cursor-blink"
            />
          </g>
        </g>
        <g className="anim-group-2">
          <text x={0} y={130} className="code-out">
            {"5"}
          </text>
          <text x={0} y={165} className="code-repl">
            {">>>"}
          </text>
          <text
            x={55}
            y={165}
            className="code-text"
            clipPath="url(#clip-type-3)"
          >
            {'print("Hello")'}
          </text>
          <g className="anim-cursor-3">
            <rect
              x={55}
              y={149}
              width={10}
              height={20}
              fill="#e2e8f0"
              className="cursor-blink"
            />
          </g>
        </g>
        <g className="anim-group-3">
          <text x={0} y={200} className="code-text">
            {"Hello"}
          </text>
          <text x={0} y={235} className="code-repl">
            {">>>"}
          </text>
        </g>
        <g className="anim-cursor-final">
          <rect
            x={55}
            y={219}
            width={10}
            height={20}
            fill="#e2e8f0"
            className="cursor-blink"
          />
        </g>
      </g>
    </g>
  </svg>
);
export default SVGComponent;
