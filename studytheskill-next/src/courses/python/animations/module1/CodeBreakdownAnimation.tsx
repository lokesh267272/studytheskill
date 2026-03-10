"use client";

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
      <filter id="glow-cyan">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={5}
          floodColor="#06b6d4"
          floodOpacity={0.6}
        />
      </filter>
      <filter id="glow-green">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={5}
          floodColor="#10b981"
          floodOpacity={0.6}
        />
      </filter>
      <marker
        id="arrow-cyan"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#06b6d4" />
      </marker>
      <marker
        id="arrow-gray"
        viewBox="0 0 10 10"
        refX={7}
        refY={5}
        markerWidth={6}
        markerHeight={6}
        orient="auto"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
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
        '\n        /* Typography */\n        .title-text { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .sub-text { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .code-main { font-family: "Courier New", Courier, monospace; font-size: 56px; font-weight: 800; }\n        \n        .card-title { font-size: 16px; font-weight: 800; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; }\n        .card-desc { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; font-weight: 500; }\n\n        /* SEQUENCE ANIMATIONS */\n        \n        /* 1. Line Drawing Animation */\n        @keyframes drawLine {\n            0% { stroke-dashoffset: 250; opacity: 0; }\n            5% { opacity: 1; }\n            100% { stroke-dashoffset: 0; opacity: 1; }\n        }\n        \n        /* 2. Card Pop-in Animation */\n        @keyframes popCard {\n            0% { transform: scale(0.8) translateY(15px); opacity: 0; }\n            100% { transform: scale(1) translateY(0); opacity: 1; }\n        }\n\n        /* 3. Dot Pop Animation */\n        @keyframes popDot {\n            0% { transform: scale(0); opacity: 0; }\n            100% { transform: scale(1); opacity: 1; }\n        }\n\n        /* 4. Continuous Floating Effect (applied to inner groups) */\n        @keyframes float {\n            0%, 100% { transform: translateY(0px); }\n            50% { transform: translateY(-8px); }\n        }\n\n        /* Base classes for lines */\n        .callout-line {\n            fill: none;\n            stroke-width: 3;\n            stroke-dasharray: 250;\n            stroke-dashoffset: 250;\n            opacity: 0;\n            animation: drawLine 0.8s ease-out forwards;\n        }\n\n        /* Base classes for cards */\n        .callout-card {\n            opacity: 0;\n            transform-origin: center;\n            transform-box: fill-box; /* Forces scale from the element\'s center, not SVG 0,0 */\n            animation: popCard 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;\n        }\n\n        /* Base classes for connection dots */\n        .callout-dot {\n            opacity: 0;\n            transform-origin: center;\n            transform-box: fill-box;\n            animation: popDot 0.4s ease-out forwards;\n        }\n        \n        /* The Float wrapper */\n        .floating { animation: float 4s ease-in-out infinite; }\n        .floating-delay { animation: float 4s ease-in-out infinite; animation-delay: 2s; }\n\n        /* Staggered Timings */\n        \n        /* STEP 1: Function Name */\n        .line-1 { animation-delay: 0.5s; }\n        .card-1 { animation-delay: 1.1s; }\n        .dot-1 { animation-delay: 1.1s; }\n        \n        /* STEP 2: Open Call */\n        .line-2 { animation-delay: 2.0s; }\n        .card-2 { animation-delay: 2.6s; }\n        .dot-2 { animation-delay: 2.6s; }\n        \n        /* STEP 3: String Literal */\n        .line-3 { animation-delay: 3.5s; }\n        .card-3 { animation-delay: 4.1s; }\n        .dot-3 { animation-delay: 4.1s; }\n        \n        /* STEP 4: Close Call */\n        .line-4 { animation-delay: 5.0s; }\n        .card-4 { animation-delay: 5.6s; }\n        .dot-4 { animation-delay: 5.6s; }\n\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={475} y={60} textAnchor="middle" className="title-text">
      {"Code Breakdown"}
    </text>
    <text x={475} y={90} textAnchor="middle" className="sub-text">
      {"The anatomy of a basic Python command"}
    </text>
    <g transform="translate(195, 200)">
      <rect
        x={0}
        y={0}
        width={560}
        height={110}
        rx={55}
        fill="#0f172a"
        filter="url(#shadow-lg)"
      />
      <text
        x={60}
        y={72}
        className="code-main"
        fill="#06b6d4"
        filter="url(#glow-cyan)"
      >
        {"print"}
      </text>
      <text x={235} y={72} className="code-main" fill="#94a3b8">
        {"("}
      </text>
      <text
        x={270}
        y={72}
        className="code-main"
        fill="#10b981"
        filter="url(#glow-green)"
      >
        {'"Hello"'}
      </text>
      <text x={500} y={72} className="code-main" fill="#94a3b8">
        {")"}
      </text>
    </g>
    <path
      d="M 330 300 Q 230 360 230 395"
      stroke="#06b6d4"
      markerEnd="url(#arrow-cyan)"
      className="callout-line line-1"
    />
    <circle
      cx={330}
      cy={300}
      r={4}
      fill="#06b6d4"
      className="callout-dot dot-1"
    />
    <g transform="translate(130, 405)">
      <g className="callout-card card-1">
        <g className="floating">
          <rect
            x={0}
            y={0}
            width={200}
            height={70}
            rx={10}
            fill="#ffffff"
            filter="url(#shadow-sm)"
            stroke="#cffafe"
            strokeWidth={2}
          />
          <text
            x={100}
            y={28}
            textAnchor="middle"
            className="card-title"
            fill="#0891b2"
          >
            {"Function Name"}
          </text>
          <text x={100} y={50} textAnchor="middle" className="card-desc">
            {"The action to perform"}
          </text>
        </g>
      </g>
    </g>
    <path
      d="M 445 200 Q 330 140 330 115"
      stroke="#94a3b8"
      markerEnd="url(#arrow-gray)"
      className="callout-line line-2"
    />
    <circle
      cx={445}
      cy={200}
      r={4}
      fill="#94a3b8"
      className="callout-dot dot-2"
    />
    <g transform="translate(230, 35)">
      <g className="callout-card card-2">
        <g className="floating-delay">
          <rect
            x={0}
            y={0}
            width={200}
            height={70}
            rx={10}
            fill="#ffffff"
            filter="url(#shadow-sm)"
            stroke="#f1f5f9"
            strokeWidth={2}
          />
          <text
            x={100}
            y={28}
            textAnchor="middle"
            className="card-title"
            fill="#475569"
          >
            {"Open Call"}
          </text>
          <text x={100} y={50} textAnchor="middle" className="card-desc">
            {"Starts the inputs"}
          </text>
        </g>
      </g>
    </g>
    <path
      d="M 580 300 Q 720 360 720 395"
      stroke="#10b981"
      markerEnd="url(#arrow-green)"
      className="callout-line line-3"
    />
    <circle
      cx={580}
      cy={300}
      r={4}
      fill="#10b981"
      className="callout-dot dot-3"
    />
    <g transform="translate(620, 405)">
      <g className="callout-card card-3">
        <g className="floating">
          <rect
            x={0}
            y={0}
            width={200}
            height={70}
            rx={10}
            fill="#ffffff"
            filter="url(#shadow-sm)"
            stroke="#d1fae5"
            strokeWidth={2}
          />
          <text
            x={100}
            y={28}
            textAnchor="middle"
            className="card-title"
            fill="#059669"
          >
            {"String Literal"}
          </text>
          <text x={100} y={50} textAnchor="middle" className="card-desc">
            {"The text data / input"}
          </text>
        </g>
      </g>
    </g>
    <path
      d="M 710 200 Q 750 140 750 115"
      stroke="#94a3b8"
      markerEnd="url(#arrow-gray)"
      className="callout-line line-4"
    />
    <circle
      cx={710}
      cy={200}
      r={4}
      fill="#94a3b8"
      className="callout-dot dot-4"
    />
    <g transform="translate(650, 35)">
      <g className="callout-card card-4">
        <g className="floating-delay">
          <rect
            x={0}
            y={0}
            width={200}
            height={70}
            rx={10}
            fill="#ffffff"
            filter="url(#shadow-sm)"
            stroke="#f1f5f9"
            strokeWidth={2}
          />
          <text
            x={100}
            y={28}
            textAnchor="middle"
            className="card-title"
            fill="#475569"
          >
            {"Close Call"}
          </text>
          <text x={100} y={50} textAnchor="middle" className="card-desc">
            {"Ends the inputs"}
          </text>
        </g>
      </g>
    </g>
  </svg>
);
export default SVGComponent;
