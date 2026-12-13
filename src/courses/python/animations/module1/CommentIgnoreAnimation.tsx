"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (original: 950×600, side-by-side with badges) ─── */
const DesktopSVG = (props) => (
  <svg viewBox="0 0 950 600" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <pattern id="grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-lg-d" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={12} stdDeviation={10} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <filter id="shadow-sm-d" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={4} stdDeviation={5} floodColor="#0f172a" floodOpacity={0.12} />
      </filter>
      <filter id="glow-blue-d"><feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#3b82f6" floodOpacity={0.8} /></filter>
      <filter id="glow-green-d"><feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#22c55e" floodOpacity={0.8} /></filter>
      <marker id="arrow-green-d" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={6} markerHeight={6} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#22c55e" />
      </marker>
      <linearGradient id="scanner-grad-d" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
      </linearGradient>
    </defs>
    <style>
      {`
        .title-text-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .sub-text-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        .code-comment-d { font-family: "Courier New", Courier, monospace; font-size: 18px; font-weight: 500; fill: #64748b; font-style: italic; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #e2e8f0; }
        .code-func-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #56b6c2; }
        .code-string-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #98c379; }
        .code-op-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; fill: #c678dd; }
        .badge-text-d { font-family: system-ui, sans-serif; font-size: 13px; font-weight: 700; }
        @keyframes scanMoveD {
            0% { transform: translateY(0); opacity: 0; }
            5% { transform: translateY(20px); opacity: 1; }
            10%, 25% { transform: translateY(100px); }
            30%, 40% { transform: translateY(175px); }
            45%, 55% { transform: translateY(210px); }
            60%, 70% { transform: translateY(250px); }
            75%, 85% { transform: translateY(285px); }
            90%, 95% { transform: translateY(340px); opacity: 1; }
            100% { transform: translateY(360px); opacity: 0; }
        }
        .anim-scanner-d { animation: scanMoveD 12s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        @keyframes badgePopD {
            0% { opacity: 0; transform: translateX(-15px); }
            10%, 90% { opacity: 1; transform: translateX(0); }
            100% { opacity: 0; transform: translateX(10px); }
        }
        .badge-d { opacity: 0; }
        .badge-1-d { animation: badgePopD 1.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) 1.2s forwards; }
        .badge-2-d { animation: badgePopD 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 3.6s forwards; }
        .badge-3-d { animation: badgePopD 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 5.4s forwards; }
        .badge-4-d { animation: badgePopD 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 7.2s forwards; }
        .badge-5-d { animation: badgePopD 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) 9.0s forwards; }
        @keyframes executeGlowD {
            0%, 100% { filter: none; }
            20%, 80% { filter: drop-shadow(0px 0px 4px rgba(255,255,255,0.6)); }
        }
        .code-glow-1-d { animation: executeGlowD 1.2s ease-in-out 5.4s forwards; }
        .code-glow-2-d { animation: executeGlowD 1.2s ease-in-out 9.0s forwards; }
        @keyframes drawFlowD {
            0% { stroke-dashoffset: 250; opacity: 0; }
            10% { opacity: 1; }
            100% { stroke-dashoffset: 0; opacity: 1; }
        }
        .anim-flow-d { stroke-dasharray: 250; stroke-dashoffset: 250; opacity: 0; animation: drawFlowD 0.8s ease-out 10.2s forwards; }
        @keyframes showOutputD { 0% { opacity: 0; } 100% { opacity: 1; } }
        .anim-output-d { opacity: 0; animation: showOutputD 0.5s ease-out 10.8s forwards; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-d)" />
    <text x={475} y={55} textAnchor="middle" className="title-text-d">{"Comments Are Ignored"}</text>
    <text x={475} y={85} textAnchor="middle" className="sub-text-d">{"The computer skips your notes and only runs the active code"}</text>
    {/* Flow line */}
    <path d="M 460 415 C 550 415, 550 245, 640 245" fill="none" stroke="#22c55e" strokeWidth={4} strokeDasharray={6} className="anim-flow-d" markerEnd="url(#arrow-green-d)" filter="url(#glow-green-d)" />
    {/* Code Editor */}
    <g transform="translate(40, 130)">
      <rect x={0} y={0} width={440} height={400} rx={12} fill="#0f172a" filter="url(#shadow-lg-d)" />
      <path d="M 0 12 Q 0 0 12 0 L 428 0 Q 440 0 440 12 L 440 35 L 0 35 Z" fill="#1e293b" />
      <circle cx={20} cy={18} r={6} fill="#ef4444" />
      <circle cx={42} cy={18} r={6} fill="#eab308" />
      <circle cx={64} cy={18} r={6} fill="#22c55e" />
      <text x={220} y={23} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b">{"script.py"}</text>
      <text x={30} y={70} className="code-comment-d">{"# A note for the next reader"}</text>
      <text x={30} y={95} className="code-comment-d">{"# Each line starts with #."}</text>
      <text x={30} y={120} className="code-comment-d">{"# Python skips these notes."}</text>
      <text x={30} y={145} className="code-comment-d">{"# Leave the greeting below."}</text>
      <text x={30} y={180} className="code-comment-d">{"# this line is a comment"}</text>
      <g className="code-glow-1-d">
        <text x={30} y={215} className="code-text-d">
          {"message "}
          <tspan className="code-op-d">{"="}</tspan>
          <tspan className="code-string-d">{'"Hi"'}</tspan>
        </text>
      </g>
      <text x={30} y={255} className="code-comment-d">{"# this note is ignored"}</text>
      <g className="code-glow-2-d">
        <text x={30} y={290} className="code-func-d">
          {"print"}
          <tspan className="code-text-d">{"(message)"}</tspan>
        </text>
      </g>
      <g className="anim-scanner-d">
        <rect x={15} y={0} width={410} height={25} fill="url(#scanner-grad-d)" />
        <line x1={15} y1={0} x2={425} y2={0} stroke="#3b82f6" strokeWidth={2} filter="url(#glow-blue-d)" />
      </g>
    </g>
    {/* Badges */}
    <g className="badge-d badge-1-d" transform="translate(460, 215)">
      <rect x={0} y={0} width={160} height={30} rx={6} fill="#f8fafc" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-sm-d)" />
      <circle cx={16} cy={15} r={5} fill="#94a3b8" />
      <text x={32} y={20} className="badge-text-d" fill="#64748b">{"Skipped (Ignored)"}</text>
    </g>
    <g className="badge-d badge-2-d" transform="translate(460, 290)">
      <rect x={0} y={0} width={160} height={30} rx={6} fill="#f8fafc" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-sm-d)" />
      <circle cx={16} cy={15} r={5} fill="#94a3b8" />
      <text x={32} y={20} className="badge-text-d" fill="#64748b">{"Skipped (Ignored)"}</text>
    </g>
    <g className="badge-d badge-3-d" transform="translate(460, 325)">
      <rect x={0} y={0} width={160} height={30} rx={6} fill="#eff6ff" stroke="#93c5fd" strokeWidth={2} filter="url(#shadow-sm-d)" />
      <circle cx={16} cy={15} r={5} fill="#3b82f6" />
      <text x={32} y={20} className="badge-text-d" fill="#2563eb">{"Executed (Saved)"}</text>
    </g>
    <g className="badge-d badge-4-d" transform="translate(460, 365)">
      <rect x={0} y={0} width={160} height={30} rx={6} fill="#f8fafc" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-sm-d)" />
      <circle cx={16} cy={15} r={5} fill="#94a3b8" />
      <text x={32} y={20} className="badge-text-d" fill="#64748b">{"Skipped (Ignored)"}</text>
    </g>
    <g className="badge-d badge-5-d" transform="translate(460, 400)">
      <rect x={0} y={0} width={160} height={30} rx={6} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} filter="url(#shadow-sm-d)" />
      <circle cx={16} cy={15} r={5} fill="#22c55e" />
      <text x={32} y={20} className="badge-text-d" fill="#16a34a">{"Executed (Output)"}</text>
    </g>
    {/* Terminal */}
    <g transform="translate(640, 180)">
      <rect x={0} y={0} width={280} height={200} rx={10} fill="#020617" filter="url(#shadow-lg-d)" />
      <path d="M 0 10 Q 0 0 10 0 L 270 0 Q 280 0 280 10 L 280 30 L 0 30 Z" fill="#1e293b" />
      <text x={140} y={20} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#94a3b8">{"Terminal"}</text>
      <g className="anim-output-d" transform="translate(20, 70)">
        <text x={0} y={0} className="code-text-d" fill="#22c55e">{">"}</text>
        <text x={20} y={0} className="code-text-d" fill="#e2e8f0">{"Hi"}</text>
        <text x={0} y={35} className="code-text-d" fill="#22c55e">{">"}</text>
        <rect x={20} y={23} width={10} height={15} fill="#e2e8f0" />
        <text x={40} y={32} fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b" fontStyle="italic">{"Program finished."}</text>
      </g>
    </g>
  </svg>
);

/* ─── Mobile SVG (400×1050, vertical: editor → badges → terminal) ─── */
const MobileSVG = (props) => (
  <svg viewBox="0 0 400 1050" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <pattern id="grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
      </pattern>
      <filter id="shadow-lg-m" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx={0} dy={10} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.15} />
      </filter>
      <filter id="shadow-sm-m" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx={0} dy={4} stdDeviation={4} floodColor="#0f172a" floodOpacity={0.12} />
      </filter>
      <filter id="glow-blue-m"><feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#3b82f6" floodOpacity={0.8} /></filter>
      <filter id="glow-green-m"><feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#22c55e" floodOpacity={0.8} /></filter>
      <marker id="arrow-green-m" viewBox="0 0 10 10" refX={7} refY={5} markerWidth={7} markerHeight={7} orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#22c55e" />
      </marker>
      <linearGradient id="scanner-grad-m" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
      </linearGradient>
    </defs>
    <style>
      {`
        .m-title { font-size: 24px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
        .m-comment { font-family: "Courier New", Courier, monospace; font-size: 15px; font-weight: 500; fill: #64748b; font-style: italic; }
        .m-code { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 700; fill: #e2e8f0; }
        .m-func { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 700; fill: #56b6c2; }
        .m-string { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 700; fill: #98c379; }
        .m-op { font-family: "Courier New", Courier, monospace; font-size: 17px; font-weight: 700; fill: #c678dd; }
        .m-badge-text { font-family: system-ui, sans-serif; font-size: 12px; font-weight: 700; }

        /* 14s infinite loop: 12s animation + 2s reset pause */

        /* Scanner (0s–12s active) */
        @keyframes scanMoveM {
            0% { transform: translateY(0); opacity: 0; }
            4% { transform: translateY(15px); opacity: 1; }
            7%, 18% { transform: translateY(80px); }
            21%, 29% { transform: translateY(140px); }
            32%, 39% { transform: translateY(170px); }
            43%, 50% { transform: translateY(205px); }
            54%, 61% { transform: translateY(235px); }
            64%, 68% { transform: translateY(280px); opacity: 1; }
            71% { transform: translateY(300px); opacity: 0; }
            72%, 100% { transform: translateY(0); opacity: 0; }
        }
        .anim-scanner-m { animation: scanMoveM 14s ease-in-out infinite; }

        /* Badge 1: consecutive comments (active ~1.2s–3.0s = 9%–21%) */
        @keyframes badge1M {
            0%, 8% { opacity: 0; transform: translateX(-10px); }
            9%, 20% { opacity: 1; transform: translateX(0); }
            21% { opacity: 0; transform: translateX(8px); }
            22%, 100% { opacity: 0; }
        }
        /* Badge 2: # comment (active ~3.6s–4.8s = 26%–34%) */
        @keyframes badge2M {
            0%, 25% { opacity: 0; transform: translateX(-10px); }
            26%, 33% { opacity: 1; transform: translateX(0); }
            34% { opacity: 0; transform: translateX(8px); }
            35%, 100% { opacity: 0; }
        }
        /* Badge 3: executed/saved (active ~5.4s–6.6s = 39%–47%) */
        @keyframes badge3M {
            0%, 38% { opacity: 0; transform: translateX(-10px); }
            39%, 46% { opacity: 1; transform: translateX(0); }
            47% { opacity: 0; transform: translateX(8px); }
            48%, 100% { opacity: 0; }
        }
        /* Badge 4: # note ignored (active ~7.2s–8.4s = 51%–60%) */
        @keyframes badge4M {
            0%, 50% { opacity: 0; transform: translateX(-10px); }
            51%, 59% { opacity: 1; transform: translateX(0); }
            60% { opacity: 0; transform: translateX(8px); }
            61%, 100% { opacity: 0; }
        }
        /* Badge 5: executed/output (active ~9.0s–10.2s = 64%–73%) */
        @keyframes badge5M {
            0%, 63% { opacity: 0; transform: translateX(-10px); }
            64%, 72% { opacity: 1; transform: translateX(0); }
            73% { opacity: 0; transform: translateX(8px); }
            74%, 100% { opacity: 0; }
        }
        .badge-m { opacity: 0; }
        .badge-1-m { animation: badge1M 14s ease-out infinite; }
        .badge-2-m { animation: badge2M 14s ease-out infinite; }
        .badge-3-m { animation: badge3M 14s ease-out infinite; }
        .badge-4-m { animation: badge4M 14s ease-out infinite; }
        .badge-5-m { animation: badge5M 14s ease-out infinite; }

        /* Code glow 1 (at ~5.4s = 39%) */
        @keyframes glow1M {
            0%, 37% { filter: none; }
            39%, 46% { filter: drop-shadow(0px 0px 4px rgba(255,255,255,0.6)); }
            48%, 100% { filter: none; }
        }
        .code-glow-1-m { animation: glow1M 14s ease-in-out infinite; }

        /* Code glow 2 (at ~9.0s = 64%) */
        @keyframes glow2M {
            0%, 63% { filter: none; }
            64%, 72% { filter: drop-shadow(0px 0px 4px rgba(255,255,255,0.6)); }
            74%, 100% { filter: none; }
        }
        .code-glow-2-m { animation: glow2M 14s ease-in-out infinite; }

        /* Flow line (draws at ~10.2s = 73%, visible until ~85%) */
        @keyframes drawFlowM {
            0%, 72% { stroke-dashoffset: 80; opacity: 0; }
            73% { opacity: 1; }
            79% { stroke-dashoffset: 0; opacity: 1; }
            85% { stroke-dashoffset: 0; opacity: 1; }
            86%, 100% { stroke-dashoffset: 80; opacity: 0; }
        }
        .anim-flow-m { stroke-dasharray: 80; animation: drawFlowM 14s ease-out infinite; }

        /* Output (appears at ~10.8s = 77%, visible until ~85%) */
        @keyframes showOutputM {
            0%, 76% { opacity: 0; }
            78%, 85% { opacity: 1; }
            87%, 100% { opacity: 0; }
        }
        .anim-output-m { animation: showOutputM 14s ease-out infinite; }
      `}
    </style>
    <rect width="100%" height="100%" fill="url(#grid-m)" />

    {/* ── Title ── */}
    <text x={200} y={35} textAnchor="middle" className="m-title">{"Comments Are Ignored"}</text>
    <text x={200} y={58} textAnchor="middle" className="m-sub">{"The computer skips your notes and"}</text>
    <text x={200} y={75} textAnchor="middle" className="m-sub">{"only runs the active code"}</text>

    {/* ── Code Editor ── */}
    <g transform="translate(15, 95)">
      <rect x={0} y={0} width={370} height={345} rx={12} fill="#0f172a" filter="url(#shadow-lg-m)" />
      <path d="M 0 12 Q 0 0 12 0 L 358 0 Q 370 0 370 12 L 370 35 L 0 35 Z" fill="#1e293b" />
      <circle cx={18} cy={18} r={6} fill="#ef4444" />
      <circle cx={38} cy={18} r={6} fill="#eab308" />
      <circle cx={58} cy={18} r={6} fill="#22c55e" />
      <text x={185} y={23} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#64748b">{"script.py"}</text>

      <text x={22} y={60} className="m-comment">{"# A note for the next reader"}</text>
      <text x={22} y={82} className="m-comment">{"# Each line starts with #."}</text>
      <text x={22} y={104} className="m-comment">{"# Python skips these notes."}</text>
      <text x={22} y={126} className="m-comment">{"# Leave the greeting below."}</text>
      <text x={22} y={155} className="m-comment">{"# this line is a comment"}</text>
      <g className="code-glow-1-m">
        <text x={22} y={185} className="m-code">
          {"message "}
          <tspan className="m-op">{"="}</tspan>
          <tspan className="m-string">{' "Hi"'}</tspan>
        </text>
      </g>
      <text x={22} y={218} className="m-comment">{"# this note is ignored"}</text>
      <g className="code-glow-2-m">
        <text x={22} y={248} className="m-func">
          {"print"}
          <tspan className="m-code">{"(message)"}</tspan>
        </text>
      </g>

      {/* Scanner */}
      <g className="anim-scanner-m">
        <rect x={10} y={0} width={350} height={22} fill="url(#scanner-grad-m)" />
        <line x1={10} y1={0} x2={360} y2={0} stroke="#3b82f6" strokeWidth={2} filter="url(#glow-blue-m)" />
      </g>
    </g>

    {/* ── Badges (below editor, tight) ── */}
    <g className="badge-m badge-1-m" transform="translate(30, 448)">
      <rect x={0} y={0} width={340} height={26} rx={6} fill="#f8fafc" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-sm-m)" />
      <circle cx={14} cy={13} r={5} fill="#94a3b8" />
      <text x={30} y={18} className="m-badge-text" fill="#64748b">{'# lines → Skipped (Ignored)'}</text>
    </g>
    <g className="badge-m badge-2-m" transform="translate(30, 480)">
      <rect x={0} y={0} width={340} height={26} rx={6} fill="#f8fafc" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-sm-m)" />
      <circle cx={14} cy={13} r={5} fill="#94a3b8" />
      <text x={30} y={18} className="m-badge-text" fill="#64748b">{"# comment → Skipped (Ignored)"}</text>
    </g>
    <g className="badge-m badge-3-m" transform="translate(30, 512)">
      <rect x={0} y={0} width={340} height={26} rx={6} fill="#eff6ff" stroke="#93c5fd" strokeWidth={2} filter="url(#shadow-sm-m)" />
      <circle cx={14} cy={13} r={5} fill="#3b82f6" />
      <text x={30} y={18} className="m-badge-text" fill="#2563eb">{'message = "Hi" → Executed (Saved)'}</text>
    </g>
    <g className="badge-m badge-4-m" transform="translate(30, 544)">
      <rect x={0} y={0} width={340} height={26} rx={6} fill="#f8fafc" stroke="#cbd5e0" strokeWidth={2} filter="url(#shadow-sm-m)" />
      <circle cx={14} cy={13} r={5} fill="#94a3b8" />
      <text x={30} y={18} className="m-badge-text" fill="#64748b">{"# note → Skipped (Ignored)"}</text>
    </g>
    <g className="badge-m badge-5-m" transform="translate(30, 576)">
      <rect x={0} y={0} width={340} height={26} rx={6} fill="#f0fdf4" stroke="#86efac" strokeWidth={2} filter="url(#shadow-sm-m)" />
      <circle cx={14} cy={13} r={5} fill="#22c55e" />
      <text x={30} y={18} className="m-badge-text" fill="#16a34a">{"print(message) → Executed (Output)"}</text>
    </g>

    {/* ── Flow arrow down (green, animated) ── */}
    <path d="M 200 612 L 200 690" fill="none" stroke="#22c55e" strokeWidth={4} strokeDasharray={6} className="anim-flow-m" markerEnd="url(#arrow-green-m)" filter="url(#glow-green-m)" />
    <text x={200} y={660} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#22c55e" dx={55} className="anim-flow-m">{"Output ↓"}</text>

    {/* ── Terminal ── */}
    <g transform="translate(15, 700)">
      <rect x={0} y={0} width={370} height={150} rx={10} fill="#020617" filter="url(#shadow-lg-m)" />
      <path d="M 0 10 Q 0 0 10 0 L 360 0 Q 370 0 370 10 L 370 30 L 0 30 Z" fill="#1e293b" />
      <text x={185} y={21} textAnchor="middle" fontFamily="system-ui" fontSize={12} fontWeight={600} fill="#94a3b8">{"Terminal"}</text>
      <g className="anim-output-m" transform="translate(20, 58)">
        <text x={0} y={0} className="m-code" fill="#22c55e">{">"}</text>
        <text x={22} y={0} className="m-code" fill="#e2e8f0">{"Hi"}</text>
        <text x={0} y={35} className="m-code" fill="#22c55e">{">"}</text>
        <rect x={22} y={22} width={10} height={16} fill="#e2e8f0" />
        <text x={44} y={32} fontFamily="system-ui" fontSize={13} fontWeight={600} fill="#64748b" fontStyle="italic">{"Program finished."}</text>
      </g>
    </g>

    {/* ── Summary ── */}
    <g transform="translate(40, 870)">
      <rect x={0} y={0} width={320} height={50} rx={12} fill="#fefce8" stroke="#fde68a" strokeWidth={2} />
      <text x={160} y={20} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#92400e">{"Comments = notes for humans"}</text>
      <text x={160} y={38} textAnchor="middle" fontFamily="system-ui" fontSize={13} fontWeight={700} fill="#92400e">{"Python skips them completely"}</text>
    </g>
  </svg>
);

/* ─── Responsive Wrapper ─── */
const CommentIgnoreAnimation = () => {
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
      <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/940" }}>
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

export default CommentIgnoreAnimation;
