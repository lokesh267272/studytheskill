import * as React from "react";
const SVGComponent = (props) => (
  <svg
    viewBox="0 0 950 550"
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
          floodOpacity={0.15}
        />
      </filter>
      <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={6}
          floodColor="#3b82f6"
          floodOpacity={0.8}
        />
      </filter>
      <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={6}
          floodColor="#22c55e"
          floodOpacity={0.8}
        />
      </filter>
      <filter id="glow-tab">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={5}
          floodColor="#f59e0b"
          floodOpacity={0.5}
        />
      </filter>
      <clipPath id="typing-clip">
        <rect x={35} y={45} height={40} className="typing-rect" />
      </clipPath>
    </defs>
    <style>
      {
        "\n        /* 8-SECOND ANIMATION LOOP */\n\n        /* Terminal Typing Effect */\n        @keyframes typeWidth {\n            0%, 5% { width: 0px; }\n            20%, 90% { width: 140px; } /* Increased width to fully reveal the 'y' */\n            95%, 100% { width: 0px; }  /* Resets */\n        }\n        .typing-rect { animation: typeWidth 8s linear infinite; }\n\n        @keyframes moveCursor {\n            0%, 5% { transform: translateX(0px); }\n            20%, 90% { transform: translateX(130px); } /* Cursor tracks past the last letter */\n            95%, 100% { transform: translateX(0px); }\n        }\n        .cursor-move-group { animation: moveCursor 8s linear infinite; }\n\n        @keyframes blinkCursor {\n            0%, 100% { opacity: 1; }\n            50% { opacity: 0; }\n        }\n        .cursor-blink { animation: blinkCursor 0.8s step-end infinite; }\n\n        /* Fetch Signal (Terminal -> File) */\n        @keyframes lineGlowFetch {\n            0%, 21% { stroke: #e2e8f0; }\n            22%, 37% { stroke: #3b82f6; }\n            38%, 100% { stroke: #e2e8f0; }\n        }\n        @keyframes flowLeft {\n            0% { stroke-dashoffset: 0; }\n            100% { stroke-dashoffset: 16; }\n        }\n        .line-fetch { \n            animation: lineGlowFetch 8s infinite, flowLeft 1s linear infinite; \n            stroke-dasharray: 8 8; \n        }\n        @keyframes moveFetch {\n            0%, 21% { transform: translateX(540px); opacity: 0; }\n            22% { transform: translateX(540px); opacity: 1; }\n            35% { transform: translateX(410px); opacity: 1; }\n            36%, 100% { transform: translateX(410px); opacity: 0; }\n        }\n        .fetch-dot { animation: moveFetch 8s ease-in-out infinite; }\n\n        /* File Tab Glow */\n        @keyframes fileProcess {\n            0%, 34% { opacity: 0; }\n            35%, 48% { opacity: 1; }\n            50%, 100% { opacity: 0; }\n        }\n        .anim-tab-glow { animation: fileProcess 8s ease-in-out infinite; }\n\n        /* Code Highlight Effect */\n        @keyframes codeHighlight {\n            0%, 34% { opacity: 0.5; }\n            36%, 48% { opacity: 1; }\n            50%, 100% { opacity: 0.5; }\n        }\n        .anim-code { animation: codeHighlight 8s ease-in-out infinite; }\n\n        /* Data Stream (File -> Terminal) */\n        @keyframes lineGlowData {\n            0%, 47% { stroke: #e2e8f0; }\n            48%, 62% { stroke: #22c55e; }\n            63%, 100% { stroke: #e2e8f0; }\n        }\n        @keyframes flowRight {\n            0% { stroke-dashoffset: 16; }\n            100% { stroke-dashoffset: 0; }\n        }\n        .line-data { \n            animation: lineGlowData 8s infinite, flowRight 1s linear infinite; \n            stroke-dasharray: 8 8; \n        }\n        @keyframes moveData {\n            0%, 47% { transform: translateX(410px); opacity: 0; }\n            48% { transform: translateX(410px); opacity: 1; }\n            61% { transform: translateX(540px); opacity: 1; }\n            62%, 100% { transform: translateX(540px); opacity: 0; }\n        }\n        .data-dot { animation: moveData 8s ease-in-out infinite; }\n\n        /* Output Result Appearance */\n        @keyframes showOutput {\n            0%, 61% { opacity: 0; }\n            62%, 92% { opacity: 1; }\n            95%, 100% { opacity: 0; }\n        }\n        .anim-output { animation: showOutput 8s infinite; }\n\n\n        /* Typography */\n        .title { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .subtitle { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .box-title { font-size: 16px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px;}\n        .bridge-label { font-size: 14px; font-weight: 600; fill: #475569; font-family: system-ui, sans-serif; }\n        .code-text { font-family: \"Courier New\", Courier, monospace; font-size: 15px; font-weight: 600; }\n    "
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={475} y={60} textAnchor="middle" className="title">
      {"File to Terminal Flow"}
    </text>
    <text x={475} y={90} textAnchor="middle" className="subtitle">
      {"How a saved text file becomes a running application"}
    </text>
    <path
      d="M 540 240 L 410 240"
      fill="none"
      strokeWidth={4}
      className="line-fetch"
    />
    <circle
      cx={0}
      cy={240}
      r={7}
      fill="#3b82f6"
      filter="url(#glow-blue)"
      className="fetch-dot"
    />
    <text
      x={475}
      y={225}
      textAnchor="middle"
      className="bridge-label"
      fill="#3b82f6"
    >
      {"1. Fetch File"}
    </text>
    <path
      d="M 410 290 L 540 290"
      fill="none"
      strokeWidth={4}
      className="line-data"
    />
    <circle
      cx={0}
      cy={290}
      r={7}
      fill="#22c55e"
      filter="url(#glow-green)"
      className="data-dot"
    />
    <text
      x={475}
      y={315}
      textAnchor="middle"
      className="bridge-label"
      fill="#22c55e"
    >
      {"2. Execute & Return"}
    </text>
    <text x={240} y={160} textAnchor="middle" className="box-title">
      {"1. Code Editor (Text File)"}
    </text>
    <g transform="translate(80, 180)">
      <rect
        x={0}
        y={0}
        width={320}
        height={200}
        rx={10}
        fill="#1e293b"
        filter="url(#shadow)"
      />
      <path
        d="M 0 10 Q 0 0 10 0 L 310 0 Q 320 0 320 10 L 320 40 L 0 40 Z"
        fill="#0f172a"
      />
      <circle cx={20} cy={20} r={5} fill="#ef4444" />
      <circle cx={38} cy={20} r={5} fill="#eab308" />
      <circle cx={56} cy={20} r={5} fill="#22c55e" />
      <rect
        x={100}
        y={10}
        width={100}
        height={30}
        rx={6}
        fill="#f59e0b"
        className="anim-tab-glow"
        filter="url(#glow-tab)"
      />
      <rect x={100} y={10} width={100} height={30} rx={6} fill="#334155" />
      <circle cx={115} cy={25} r={4} fill="#3b82f6" />
      <circle cx={120} cy={20} r={4} fill="#eab308" />
      <text
        x={130}
        y={29}
        fontFamily="system-ui"
        fontSize={13}
        fontWeight={600}
        fill="#f8fafc"
      >
        {"main.py"}
      </text>
      <g className="anim-code" transform="translate(20, 80)">
        <text x={0} y={0} className="code-text" fill="#e2e8f0">
          {"msg = "}
          <tspan fill="#98c379">{'"Python Rocks!"'}</tspan>
        </text>
        <text x={0} y={30} className="code-text" fill="#56b6c2">
          {"print"}
          <tspan fill="#e2e8f0">{"(msg)"}</tspan>
        </text>
      </g>
    </g>
    <text x={710} y={160} textAnchor="middle" className="box-title">
      {"2. Terminal (The Engine)"}
    </text>
    <g transform="translate(550, 180)">
      <rect
        x={0}
        y={0}
        width={320}
        height={200}
        rx={10}
        fill="#020617"
        filter="url(#shadow)"
      />
      <path
        d="M 0 10 Q 0 0 10 0 L 310 0 Q 320 0 320 10 L 320 30 L 0 30 Z"
        fill="#1e293b"
      />
      <text
        x={160}
        y={20}
        textAnchor="middle"
        fontFamily="system-ui"
        fontSize={12}
        fontWeight={600}
        fill="#94a3b8"
      >
        {"Command Prompt"}
      </text>
      <text x={20} y={70} className="code-text" fill="#22c55e">
        {">"}
      </text>
      <text
        x={40}
        y={70}
        className="code-text"
        fill="#e2e8f0"
        clipPath="url(#typing-clip)"
      >
        {"python main.py"}
      </text>
      <g className="cursor-move-group">
        <rect
          x={40}
          y={58}
          width={8}
          height={15}
          fill="#e2e8f0"
          className="cursor-blink"
        />
      </g>
      <g className="anim-output">
        <text
          x={20}
          y={110}
          className="code-text"
          fill="#3b82f6"
          fontWeight={800}
        >
          {"Python Rocks!"}
        </text>
        <text x={20} y={150} className="code-text" fill="#22c55e">
          {">"}
        </text>
        <rect
          x={40}
          y={138}
          width={8}
          height={15}
          fill="#e2e8f0"
          className="cursor-blink"
        />
      </g>
    </g>
  </svg>
);
export default SVGComponent;
