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
      <filter id="glow-accent" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow
          dx={0}
          dy={0}
          stdDeviation={12}
          floodColor="#3b82f6"
          floodOpacity={0.2}
        />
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
        '\n        /* CSS Animations embedded directly in SVG */\n        @keyframes dash {\n            to { stroke-dashoffset: -20; }\n        }\n        @keyframes blink {\n            0%, 100% { opacity: 1; }\n            50% { opacity: 0; }\n        }\n        @keyframes float {\n            0%, 100% { transform: translateY(0px); }\n            50% { transform: translateY(-8px); }\n        }\n        @keyframes spin-slow {\n            from { transform: rotate(0deg); }\n            to { transform: rotate(360deg); }\n        }\n        @keyframes pulse-node {\n            0%, 100% { r: 5; opacity: 0.8; }\n            50% { r: 7; opacity: 1; }\n        }\n        .flow-line {\n            stroke-dasharray: 10 10;\n            animation: dash 1s linear infinite;\n        }\n        .cursor-blink { animation: blink 1s step-end infinite; }\n        .floating { animation: float 4s ease-in-out infinite; }\n        .floating-delay-1 { animation: float 4s ease-in-out infinite; animation-delay: 1.5s; }\n        .floating-delay-2 { animation: float 4s ease-in-out infinite; animation-delay: 3s; }\n        .gear-spin { animation: spin-slow 8s linear infinite; transform-origin: center; }\n        .gear-spin-reverse { animation: spin-slow 8s linear infinite reverse; transform-origin: center; }\n        .node-pulse { animation: pulse-node 2s ease-in-out infinite; }\n        \n        /* Text Styles */\n        .text-title { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }\n        .text-sub { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .text-section { font-size: 22px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }\n        .text-box-title { font-size: 18px; font-weight: 700; fill: #1e293b; font-family: system-ui, sans-serif; }\n        .text-box-desc { font-size: 14px; fill: #64748b; font-family: system-ui, sans-serif; }\n        .code-text { font-family: "Courier New", Courier, monospace; font-size: 15px; font-weight: 600; }\n    '
      }
    </style>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <text x={450} y={55} textAnchor="middle" className="text-title">
      {"What is Python?"}
    </text>
    <text x={450} y={85} textAnchor="middle" className="text-sub">
      {"A simple, powerful language that reads like plain English"}
    </text>
    <g transform="translate(60, 130)">
      <rect
        x={0}
        y={0}
        width={340}
        height={170}
        rx={12}
        fill="#0f172a"
        filter="url(#shadow)"
        opacity={0.95}
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 328 0 Q 340 0 340 12 L 340 24 L 0 24 Z"
        fill="#1e293b"
      />
      <circle cx={15} cy={12} r={4} fill="#64748b" />
      <circle cx={28} cy={12} r={4} fill="#64748b" />
      <circle cx={41} cy={12} r={4} fill="#64748b" />
      <text x={20} y={55} className="code-text" fill="#c678dd">
        {"public class "}
        <tspan fill="#e5c07b">{"Main"}</tspan>
        <tspan fill="#e2e8f0">{"{"}</tspan>
      </text>
      <text x={40} y={80} className="code-text" fill="#c678dd">
        {"public static void "}
        <tspan fill="#61afef">{"main"}</tspan>
        <tspan fill="#e2e8f0">{"(String[] args) {"}</tspan>
      </text>
      <text x={60} y={105} className="code-text" fill="#e2e8f0">
        {"System."}
        <tspan fill="#e06c75">{"out"}</tspan>
        {"."}
        <tspan fill="#56b6c2">{"println"}</tspan>
        {"("}
        <tspan fill="#98c379">{'"Hello!"'}</tspan>
        {");"}
      </text>
      <text x={40} y={130} className="code-text" fill="#e2e8f0">
        {"}"}
      </text>
      <text x={20} y={155} className="code-text" fill="#e2e8f0">
        {"}"}
      </text>
      <text
        x={170}
        y={200}
        textAnchor="middle"
        className="text-box-title"
        fill="#475569"
      >
        {"Other Languages"}
      </text>
      <text x={170} y={220} textAnchor="middle" className="text-box-desc">
        {"Requires complex boilerplate"}
      </text>
    </g>
    <g transform="translate(450, 215)">
      <circle
        cx={0}
        cy={0}
        r={22}
        fill="#f1f5f9"
        stroke="#cbd5e0"
        strokeWidth={2}
        filter="url(#shadow)"
      />
      <text
        x={0}
        y={6}
        textAnchor="middle"
        fontFamily="system-ui"
        fontWeight={800}
        fontSize={16}
        fill="#64748b"
      >
        {"VS"}
      </text>
    </g>
    <g transform="translate(500, 130)">
      <rect
        x={0}
        y={0}
        width={340}
        height={170}
        rx={12}
        fill="#1e293b"
        filter="url(#glow-accent)"
        stroke="#3b82f6"
        strokeWidth={2}
      />
      <path
        d="M 0 12 Q 0 0 12 0 L 328 0 Q 340 0 340 12 L 340 24 L 0 24 Z"
        fill="#334155"
      />
      <circle cx={15} cy={12} r={4} fill="#ef4444" />
      <circle cx={28} cy={12} r={4} fill="#eab308" />
      <circle cx={41} cy={12} r={4} fill="#22c55e" />
      <text x={40} y={105} className="code-text" fill="#56b6c2">
        {"print"}
        <tspan fill="#e2e8f0">{"("}</tspan>
        <tspan fill="#98c379">{'"Hello!"'}</tspan>
        <tspan fill="#e2e8f0">{")"}</tspan>
      </text>
      <rect
        x={185}
        y={92}
        width={10}
        height={16}
        fill="#3b82f6"
        className="cursor-blink"
      />
      <text
        x={170}
        y={200}
        textAnchor="middle"
        className="text-box-title"
        fill="#0369a1"
      >
        {"Python"}
      </text>
      <text x={170} y={220} textAnchor="middle" className="text-box-desc">
        {"One simple, readable line"}
      </text>
    </g>
    <path
      d="M 150 380 L 750 380"
      fill="none"
      stroke="#e2e8f0"
      strokeWidth={2}
      strokeDasharray="8 8"
    />
    <rect x={300} y={365} width={300} height={30} fill="#f8fafc" />
    <text
      x={450}
      y={386}
      textAnchor="middle"
      className="text-section"
      fill="#334155"
    >
      {"What can you build with it?"}
    </text>
    <g transform="translate(450, 450)">
      <circle
        cx={0}
        cy={0}
        r={35}
        fill="#ffffff"
        stroke="#e2e8f0"
        strokeWidth={3}
        filter="url(#shadow)"
      />
      <path
        d="M -8 -15 C -20 -15, -20 -5, -20 -5 L -20 5 L -5 5 L -5 -5 C -5 -10, -8 -15, -8 -15 Z"
        fill="#3776AB"
      />
      <path
        d="M -20 5 C -20 15, -10 15, -10 15 L 0 15 L 0 5 C 0 5, 0 0, -10 0 L -20 0 Z"
        fill="#3776AB"
      />
      <path
        d="M 8 15 C 20 15, 20 5, 20 5 L 20 -5 L 5 -5 L 5 5 C 5 10, 8 15, 8 15 Z"
        fill="#FFD343"
      />
      <path
        d="M 20 -5 C 20 -15, 10 -15, 10 -15 L 0 -15 L 0 -5 C 0 -5, 0 0, 10 0 L 20 0 Z"
        fill="#FFD343"
      />
      <circle cx={-12} cy={-9} r={2} fill="#fff" />
      <circle cx={12} cy={9} r={2} fill="#fff" />
    </g>
    <path
      d="M 415 450 Q 200 450 200 520"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={3}
      className="flow-line"
      markerEnd="url(#arrow)"
    />
    <path
      d="M 450 485 L 450 520"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={3}
      className="flow-line"
      markerEnd="url(#arrow)"
    />
    <path
      d="M 485 450 Q 700 450 700 520"
      fill="none"
      stroke="#94a3b8"
      strokeWidth={3}
      className="flow-line"
      markerEnd="url(#arrow)"
    />
    <g transform="translate(110, 540)">
      <g>
        <rect
          x={0}
          y={0}
          width={180}
          height={90}
          rx={12}
          fill="#ffffff"
          filter="url(#shadow)"
          stroke="#e0f2fe"
          strokeWidth={2}
        />
        <g transform="translate(20, 25)">
          <rect x={0} y={25} width={10} height={15} rx={2} fill="#cbd5e0" />
          <rect x={15} y={15} width={10} height={25} rx={2} fill="#94a3b8" />
          <rect x={30} y={5} width={10} height={35} rx={2} fill="#3b82f6" />
          <path
            d="M 5 25 L 20 15 L 35 5"
            fill="none"
            stroke="#f59e0b"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <circle cx={35} cy={5} r={3} fill="#f59e0b" />
        </g>
        <text x={75} y={40} className="text-box-title">
          {"AI & Data"}
        </text>
        <text x={75} y={60} className="text-box-desc">
          {"Analyze & Predict"}
        </text>
      </g>
    </g>
    <g transform="translate(360, 540)">
      <g>
        <rect
          x={0}
          y={0}
          width={180}
          height={90}
          rx={12}
          fill="#ffffff"
          filter="url(#shadow)"
          stroke="#e0f2fe"
          strokeWidth={2}
        />
        <g transform="translate(20, 25)">
          <rect
            x={0}
            y={0}
            width={40}
            height={35}
            rx={4}
            fill="#f1f5f9"
            stroke="#64748b"
            strokeWidth={2}
          />
          <path
            d="M 0 10 L 40 10"
            fill="none"
            stroke="#64748b"
            strokeWidth={2}
          />
          <circle cx={6} cy={5} r={2} fill="#ef4444" />
          <circle cx={12} cy={5} r={2} fill="#eab308" />
          <rect x={5} y={15} width={30} height={4} rx={2} fill="#cbd5e0" />
          <rect x={5} y={23} width={20} height={4} rx={2} fill="#cbd5e0" />
        </g>
        <text x={75} y={40} className="text-box-title">
          {"Web Apps"}
        </text>
        <text x={75} y={60} className="text-box-desc">
          {"Build Websites"}
        </text>
      </g>
    </g>
    <g transform="translate(610, 540)">
      <g>
        <rect
          x={0}
          y={0}
          width={180}
          height={90}
          rx={12}
          fill="#ffffff"
          filter="url(#shadow)"
          stroke="#e0f2fe"
          strokeWidth={2}
        />
        <g transform="translate(40, 42)">
          <g transform="translate(8, -8)">
            <g>
              <circle
                cx={0}
                cy={0}
                r={12}
                fill="none"
                stroke="#64748b"
                strokeWidth={4}
                strokeDasharray="4 4"
              />
              <circle cx={0} cy={0} r={6} fill="#cbd5e0" />
            </g>
          </g>
          <g transform="translate(-10, 8)">
            <g>
              <circle
                cx={0}
                cy={0}
                r={10}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={4}
                strokeDasharray="4 3"
              />
              <circle cx={0} cy={0} r={4} fill="#93c5fd" />
            </g>
          </g>
        </g>
        <text x={75} y={40} className="text-box-title">
          {"Automation"}
        </text>
        <text x={75} y={60} className="text-box-desc">
          {"Automate Tasks"}
        </text>
      </g>
    </g>
  </svg>
);
const WhatIsPythonAnimation = () => (
  <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/700' }}>
    <SVGComponent className="w-full h-full" />
  </div>
);
export default WhatIsPythonAnimation;
