"use client";

import { useState, useEffect } from "react";

/* ─── Desktop SVG (950×600) ─── */
const DesktopSVG = (props: React.SVGProps<SVGSVGElement>) => (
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
            <filter id="glow-d" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation={4} result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <clipPath id="typingClip-d">
                <rect x={254} y={50} height={35} className="typing-rect-d" />
            </clipPath>
        </defs>
        <style>
            {`
        .title-text-d { font-size: 36px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .sub-text-d { font-size: 18px; fill: #64748b; font-family: system-ui, sans-serif; }
        
        .ui-text-d { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; }
        .code-text-d { font-family: "Courier New", Courier, monospace; font-size: 20px; font-weight: 700; }
        
        /* 15-second loop animations */
        @keyframes highlightCode {
          0%, 72% { opacity: 1; transform: translateY(0); }
          74%, 96% { opacity: 1; transform: translateY(40px); }
          97%, 100% { opacity: 0; transform: translateY(0); }
        }
        .highlight-rect-d { animation: highlightCode 15s infinite; }

        @keyframes flyPromptAnim {
          0%, 12% { opacity: 0; transform: translate(245px, 200px) scale(0.8); }
          13%, 15% { opacity: 1; transform: translate(245px, 200px) scale(1.1); }
          19% { opacity: 1; transform: translate(60px, 385px) scale(1); fill: #eab308; }
          21%, 100% { opacity: 0; transform: translate(60px, 385px) scale(0.8); }
        }
        .fly-prompt-d { animation: flyPromptAnim 15s infinite; transform-origin: center; }

        @keyframes termPromptAppear {
          0%, 19% { opacity: 0; }
          20%, 96% { opacity: 1; }
          97%, 100% { opacity: 0; }
        }
        .term-prompt-d { animation: termPromptAppear 15s infinite; }

        @keyframes typeAnim {
          0%, 27% { width: 0; }
          28%, 29% { width: 15px; }
          30%, 31% { width: 30px; }
          32%, 33% { width: 45px; }
          34%, 35% { width: 60px; }
          36%, 96% { width: 75px; }
          97%, 100% { width: 0; }
        }
        .typing-rect-d { animation: typeAnim 15s infinite; }

        @keyframes cursorAnim {
          0%, 19.9% { opacity: 0; transform: translateX(0); }
          20%, 21.9% { opacity: 1; transform: translateX(0); }
          22%, 23.9% { opacity: 0; transform: translateX(0); }
          24%, 25.9% { opacity: 1; transform: translateX(0); }
          26%, 27.9% { opacity: 0; transform: translateX(0); }
          28%, 29.9% { opacity: 1; transform: translateX(15px); }
          30%, 31.9% { opacity: 1; transform: translateX(30px); }
          32%, 33.9% { opacity: 1; transform: translateX(45px); }
          34%, 35.9% { opacity: 1; transform: translateX(60px); }
          36%, 38.9% { opacity: 1; transform: translateX(75px); }
          39%, 40.9% { opacity: 0; transform: translateX(75px); }
          41%, 42.9% { opacity: 1; transform: translateX(75px); }
          43%, 44.9% { opacity: 0; transform: translateX(75px); }
          45%, 46.9% { opacity: 1; transform: translateX(75px); }
          47%, 48.9% { opacity: 0; transform: translateX(75px); }
          49%, 52%   { opacity: 1; transform: translateX(75px); }
          53%, 100%  { opacity: 0; transform: translateX(75px); }
        }
        .cursor-d { animation: cursorAnim 15s infinite; }

        @keyframes flyValueAnim {
          0%, 52% { opacity: 0; transform: translate(285px, 385px) scale(0.8); fill: #22c55e; }
          53% { opacity: 1; transform: translate(285px, 385px) scale(1.1); fill: #ffffff; }
          61% { opacity: 1; transform: translate(720px, 243px) scale(1.2); fill: #ce9178; }
          64%, 100% { opacity: 0; transform: translate(720px, 243px) scale(1); }
        }
        .fly-value-d { animation: flyValueAnim 15s infinite; transform-origin: center; }

        @keyframes memoryAppear {
          0%, 63% { opacity: 0; transform: scale(0.9); transform-origin: 750px 238px; }
          64% { opacity: 1; transform: scale(1.1); transform-origin: 750px 238px; }
          66%, 96% { opacity: 1; transform: scale(1); transform-origin: 750px 238px; }
          97%, 100% { opacity: 0; }
        }
        .memory-value-d { animation: memoryAppear 15s infinite; }

        @keyframes outputAppear {
          0%, 75% { opacity: 0; }
          76%, 96% { opacity: 1; }
          97%, 100% { opacity: 0; }
        }
        .term-output-d { animation: outputAppear 15s infinite; }

        /* Explanation Panels Opacities */
        @keyframes showEx1 { 0%, 12% { opacity: 1; } 13%, 100% { opacity: 0; } }
        @keyframes showEx2 { 0%, 12% { opacity: 0; } 13%, 25% { opacity: 1; } 26%, 100% { opacity: 0; } }
        @keyframes showEx3 { 0%, 25% { opacity: 0; } 26%, 52% { opacity: 1; } 53%, 100% { opacity: 0; } }
        @keyframes showEx4 { 0%, 52% { opacity: 0; } 53%, 72% { opacity: 1; } 73%, 100% { opacity: 0; } }
        @keyframes showEx5 { 0%, 72% { opacity: 0; } 73%, 98% { opacity: 1; } 99%, 100% { opacity: 0; } }
        
        .ex1-d { animation: showEx1 15s infinite; }
        .ex2-d { animation: showEx2 15s infinite; }
        .ex3-d { animation: showEx3 15s infinite; }
        .ex4-d { animation: showEx4 15s infinite; }
        .ex5-d { animation: showEx5 15s infinite; }
      `}
        </style>
        <rect width="100%" height="100%" fill="url(#grid-d)" />

        <text x={475} y={55} textAnchor="middle" className="title-text-d">{"The input() Function"}</text>
        <text x={475} y={85} textAnchor="middle" className="sub-text-d">{"Pauses execution to accept data from the user"}</text>

        {/* ============================== */}
        {/* CODE EDITOR WINDOW             */}
        {/* ============================== */}
        <g transform="translate(30, 130)">
            <rect width="520" height="150" rx={12} fill="#0f172a" filter="url(#shadow-lg-d)" />
            <path d="M 0 12 Q 0 0 12 0 L 508 0 Q 520 0 520 12 L 520 35 L 0 35 Z" fill="#1e293b" />
            <circle cx={20} cy={18} r={6} fill="#ef4444" />
            <circle cx={42} cy={18} r={6} fill="#eab308" />
            <circle cx={64} cy={18} r={6} fill="#22c55e" />
            <text x={260} y={23} className="ui-text-d" fontSize={12} fontWeight={600} fill="#64748b" textAnchor="middle">app.py</text>

            {/* Code Highlight Background */}
            <rect x={15} y={48} width="490" height={32} rx={6} fill="#1e293b" className="highlight-rect-d" />

            {/* Code Text */}
            <text x={30} y={70} className="code-text-d" fill="#e2e8f0">
                <tspan fill="#60a5fa">name</tspan> = <tspan fill="#eab308">input</tspan>(<tspan fill="#ce9178">"Enter your name: "</tspan>)
            </text>
            <text x={30} y={110} className="code-text-d" fill="#e2e8f0">
                <tspan fill="#eab308">print</tspan>(f<tspan fill="#ce9178">"Hello, {'{'}name{'}'}!"</tspan>)
            </text>
        </g>

        {/* ============================== */}
        {/* TERMINAL WINDOW                */}
        {/* ============================== */}
        <g transform="translate(30, 310)">
            <rect width="520" height="260" rx={12} fill="#020617" filter="url(#shadow-lg-d)" />
            <path d="M 0 12 Q 0 0 12 0 L 508 0 Q 520 0 520 12 L 520 35 L 0 35 Z" fill="#0f172a" />
            <text x={30} y={23} className="ui-text-d" fontSize={12} fontWeight={600} fill="#64748b">Terminal outputs</text>

            {/* Terminal Content */}
            <text x={30} y={75} className="code-text-d term-prompt-d" fill="#cbd5e1">Enter your name: </text>

            <g clipPath="url(#typingClip-d)" transform="translate(0, 0)">
                <text x={255} y={75} className="code-text-d" fill="#22c55e">Alice</text>
            </g>
            <rect x={255} y={57} width={12} height={22} fill="#22c55e" className="cursor-d" />

            <text x={30} y={115} className="code-text-d term-output-d" fill="#cbd5e1">Hello, Alice!</text>
        </g>

        {/* ============================== */}
        {/* MEMORY / VARIABLE BOX          */}
        {/* ============================== */}
        <g transform="translate(580, 130)">
            <rect width="340" height="150" rx={12} fill="#0f172a" filter="url(#shadow-lg-d)" />
            <rect x={20} y={20} width="300" height="35" rx={6} fill="#1e293b" />
            <text x={170} y={43} className="ui-text-d" fontSize={16} fontWeight={700} fill="#94a3b8" textAnchor="middle">Computer Memory</text>

            {/* Variable Slot */}
            <rect x={35} y={75} width="270" height="60" rx={8} fill="#020617" stroke="#3b82f6" strokeWidth={2} strokeDasharray="6 4" />
            <text x={55} y={112} className="code-text-d" fill="#60a5fa">name</text>
            <text x={115} y={112} className="code-text-d" fill="#64748b">=</text>

            {/* Stored Value */}
            <text x={140} y={113} className="code-text-d memory-value-d" fill="#ce9178">"Alice"</text>
        </g>

        {/* ============================== */}
        {/* EXPLANATION PANEL              */}
        {/* ============================== */}
        <g transform="translate(580, 310)">
            <rect width="340" height="260" rx={12} fill="#1e293b" filter="url(#shadow-lg-d)" />
            <path d="M 0 12 Q 0 0 12 0 L 328 0 Q 340 0 340 12 L 340 40 L 0 40 Z" fill="#3b82f6" />
            <text x={25} y={26} className="ui-text-d" fontSize={16} fontWeight={700} fill="#ffffff">What is happening?</text>

            {/* Ex 1 */}
            <g className="ex1-d">
                <text x={25} y={75} className="ui-text-d" fontSize={16} fill="#ffffff" fontWeight={700}>Step 1: Pause &amp; Call</text>
                <text x={25} y={105} className="ui-text-d" fontSize={15} fill="#cbd5e1">Python reads the <tspan fill="#eab308" fontFamily="monospace">input()</tspan></text>
                <text x={25} y={125} className="ui-text-d" fontSize={15} fill="#cbd5e1">function.</text>
                <text x={25} y={155} className="ui-text-d" fontSize={15} fill="#cbd5e1">Execution completely <tspan fill="#ef4444" fontWeight={700}>PAUSES</tspan></text>
                <text x={25} y={175} className="ui-text-d" fontSize={15} fill="#cbd5e1">on line 1.</text>
            </g>

            {/* Ex 2 */}
            <g className="ex2-d">
                <text x={25} y={75} className="ui-text-d" fontSize={16} fill="#ffffff" fontWeight={700}>Step 2: Display Prompt</text>
                <text x={25} y={105} className="ui-text-d" fontSize={15} fill="#cbd5e1">The argument passed to</text>
                <text x={25} y={125} className="ui-text-d" fontSize={15} fill="#cbd5e1"><tspan fill="#eab308" fontFamily="monospace">input()</tspan> is extracted.</text>
                <text x={25} y={155} className="ui-text-d" fontSize={15} fill="#cbd5e1">It is printed directly</text>
                <text x={25} y={175} className="ui-text-d" fontSize={15} fill="#cbd5e1">to the Terminal window.</text>
            </g>

            {/* Ex 3 */}
            <g className="ex3-d">
                <text x={25} y={75} className="ui-text-d" fontSize={16} fill="#ffffff" fontWeight={700}>Step 3: Wait for User</text>
                <text x={25} y={105} className="ui-text-d" fontSize={15} fill="#cbd5e1">The program waits.</text>
                <text x={25} y={135} className="ui-text-d" fontSize={15} fill="#cbd5e1">The user types their data</text>
                <text x={25} y={155} className="ui-text-d" fontSize={15} fill="#cbd5e1">and hits the <tspan fill="#22c55e" fontWeight={700}>ENTER</tspan> key</text>
                <text x={25} y={175} className="ui-text-d" fontSize={15} fill="#cbd5e1">to submit the response.</text>
            </g>

            {/* Ex 4 */}
            <g className="ex4-d">
                <text x={25} y={75} className="ui-text-d" fontSize={16} fill="#ffffff" fontWeight={700}>Step 4: Return Value</text>
                <text x={25} y={105} className="ui-text-d" fontSize={15} fill="#cbd5e1">The <tspan fill="#eab308" fontFamily="monospace">input()</tspan> function</text>
                <text x={25} y={125} className="ui-text-d" fontSize={15} fill="#cbd5e1"><tspan fill="#3b82f6" fontWeight={700}>returns</tspan> the typed text</text>
                <text x={25} y={145} className="ui-text-d" fontSize={15} fill="#cbd5e1">as a String <tspan fill="#ce9178" fontFamily="monospace">"Alice"</tspan>.</text>
                <text x={25} y={175} className="ui-text-d" fontSize={15} fill="#cbd5e1">It gets stored in <tspan fill="#60a5fa" fontFamily="monospace">name</tspan>.</text>
            </g>

            {/* Ex 5 */}
            <g className="ex5-d">
                <text x={25} y={75} className="ui-text-d" fontSize={16} fill="#ffffff" fontWeight={700}>Step 5: Resume Program</text>
                <text x={25} y={105} className="ui-text-d" fontSize={15} fill="#cbd5e1">With the variable saved,</text>
                <text x={25} y={125} className="ui-text-d" fontSize={15} fill="#cbd5e1">the program UNPAUSES.</text>
                <text x={25} y={155} className="ui-text-d" fontSize={15} fill="#cbd5e1">It moves to line 2 and uses</text>
                <text x={25} y={175} className="ui-text-d" fontSize={15} fill="#cbd5e1"><tspan fill="#60a5fa" fontFamily="monospace">name</tspan> in the print statement.</text>
            </g>
        </g>

        {/* ============================== */}
        {/* FLYING / TRAVELING ELEMENTS    */}
        {/* ============================== */}
        <text x={0} y={0} className="code-text-d fly-prompt-d" fill="#ce9178" filter="url(#glow-d)">"Enter your name: "</text>
        <text x={0} y={0} className="code-text-d fly-value-d" fill="#22c55e" filter="url(#glow-d)">"Alice"</text>
    </svg>
);

/* ─── Mobile SVG (400×600) ─── */
const MobileSVG = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 400 600"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <defs>
            <pattern id="grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1} />
            </pattern>
            <filter id="shadow-lg-m" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx={0} dy={8} stdDeviation={8} floodColor="#0f172a" floodOpacity={0.15} />
            </filter>
            <filter id="glow-m" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation={3} result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <clipPath id="typingClip-m">
                <rect x={164} y={30} height={25} className="typing-rect-m" />
            </clipPath>
        </defs>
        <style>
            {`
        .m-title { font-size: 24px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
        .m-sub { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
        
        .m-ui-text { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; }
        .m-code-text { font-family: "Courier New", Courier, monospace; font-size: 14px; font-weight: 700; }
        
        /* 15-second loop animations */
        @keyframes highlightCodeM {
          0%, 72% { opacity: 1; transform: translateY(0); }
          74%, 96% { opacity: 1; transform: translateY(24px); }
          97%, 100% { opacity: 0; transform: translateY(0); }
        }
        .highlight-rect-m { animation: highlightCodeM 15s infinite; }

        @keyframes flyPromptAnimM {
          0%, 12% { opacity: 0; transform: translate(142px, 115px) scale(0.6); }
          13%, 15% { opacity: 1; transform: translate(142px, 115px) scale(1); }
          19% { opacity: 1; transform: translate(35px, 223px) scale(1); fill: #eab308; }
          21%, 100% { opacity: 0; transform: translate(35px, 223px) scale(0.8); }
        }
        .fly-prompt-m { animation: flyPromptAnimM 15s infinite; transform-origin: center; }

        @keyframes termPromptAppearM {
          0%, 19% { opacity: 0; }
          20%, 96% { opacity: 1; }
          97%, 100% { opacity: 0; }
        }
        .term-prompt-m { animation: termPromptAppearM 15s infinite; }

        @keyframes typeAnimM {
          0%, 27% { width: 0; }
          28%, 29% { width: 9px; }
          30%, 31% { width: 18px; }
          32%, 33% { width: 27px; }
          34%, 35% { width: 36px; }
          36%, 96% { width: 45px; }
          97%, 100% { width: 0; }
        }
        .typing-rect-m { animation: typeAnimM 15s infinite; }

        @keyframes cursorAnimM {
          0%, 19.9% { opacity: 0; transform: translateX(0); }
          20%, 21.9% { opacity: 1; transform: translateX(0); }
          22%, 23.9% { opacity: 0; transform: translateX(0); }
          24%, 25.9% { opacity: 1; transform: translateX(0); }
          26%, 27.9% { opacity: 0; transform: translateX(0); }
          28%, 29.9% { opacity: 1; transform: translateX(9px); }
          30%, 31.9% { opacity: 1; transform: translateX(18px); }
          32%, 33.9% { opacity: 1; transform: translateX(27px); }
          34%, 35.9% { opacity: 1; transform: translateX(36px); }
          36%, 38.9% { opacity: 1; transform: translateX(45px); }
          39%, 40.9% { opacity: 0; transform: translateX(45px); }
          41%, 42.9% { opacity: 1; transform: translateX(45px); }
          43%, 44.9% { opacity: 0; transform: translateX(45px); }
          45%, 46.9% { opacity: 1; transform: translateX(45px); }
          47%, 48.9% { opacity: 0; transform: translateX(45px); }
          49%, 52%   { opacity: 1; transform: translateX(45px); }
          53%, 100%  { opacity: 0; transform: translateX(45px); }
        }
        .cursor-m { animation: cursorAnimM 15s infinite; }

        @keyframes flyValueAnimM {
          0%, 52% { opacity: 0; transform: translate(180px, 223px) scale(0.8); fill: #22c55e; }
          53% { opacity: 1; transform: translate(180px, 223px) scale(1.1); fill: #ffffff; }
          61% { opacity: 1; transform: translate(130px, 372px) scale(1.2); fill: #ce9178; }
          64%, 100% { opacity: 0; transform: translate(130px, 372px) scale(1); }
        }
        .fly-value-m { animation: flyValueAnimM 15s infinite; transform-origin: center; }

        @keyframes memoryAppearM {
          0%, 63% { opacity: 0; transform: scale(0.9); transform-origin: 151px 372px; }
          64% { opacity: 1; transform: scale(1.1); transform-origin: 151px 372px; }
          66%, 96% { opacity: 1; transform: scale(1); transform-origin: 151px 372px; }
          97%, 100% { opacity: 0; }
        }
        .memory-value-m { animation: memoryAppearM 15s infinite; }

        @keyframes outputAppearM {
          0%, 75% { opacity: 0; }
          76%, 96% { opacity: 1; }
          97%, 100% { opacity: 0; }
        }
        .term-output-m { animation: outputAppearM 15s infinite; }

        /* Explanation Panels Opacities */
        @keyframes showEx1M { 0%, 12% { opacity: 1; } 13%, 100% { opacity: 0; } }
        @keyframes showEx2M { 0%, 12% { opacity: 0; } 13%, 25% { opacity: 1; } 26%, 100% { opacity: 0; } }
        @keyframes showEx3M { 0%, 25% { opacity: 0; } 26%, 52% { opacity: 1; } 53%, 100% { opacity: 0; } }
        @keyframes showEx4M { 0%, 52% { opacity: 0; } 53%, 72% { opacity: 1; } 73%, 100% { opacity: 0; } }
        @keyframes showEx5M { 0%, 72% { opacity: 0; } 73%, 98% { opacity: 1; } 99%, 100% { opacity: 0; } }
        
        .ex1-m { animation: showEx1M 15s infinite; }
        .ex2-m { animation: showEx2M 15s infinite; }
        .ex3-m { animation: showEx3M 15s infinite; }
        .ex4-m { animation: showEx4M 15s infinite; }
        .ex5-m { animation: showEx5M 15s infinite; }
      `}
        </style>
        <rect width="100%" height="100%" fill="url(#grid-m)" />

        <text x={200} y={30} textAnchor="middle" className="m-title">{"The input() Function"}</text>
        <text x={200} y={50} textAnchor="middle" className="m-sub">{"Pauses to accept user data"}</text>

        {/* ============================== */}
        {/* CODE EDITOR WINDOW             */}
        {/* ============================== */}
        <g transform="translate(15, 65)">
            <rect width="370" height="95" rx={8} fill="#0f172a" filter="url(#shadow-lg-m)" />
            <path d="M 0 8 Q 0 0 8 0 L 362 0 Q 370 0 370 8 L 370 25 L 0 25 Z" fill="#1e293b" />
            <circle cx={14} cy={12} r={4} fill="#ef4444" />
            <circle cx={28} cy={12} r={4} fill="#eab308" />
            <circle cx={42} cy={12} r={4} fill="#22c55e" />
            <text x={185} y={17} className="m-ui-text" fontSize={10} fontWeight={600} fill="#64748b" textAnchor="middle">app.py</text>

            {/* Code Highlight Background */}
            <rect x={10} y={35} width="350" height="20" rx={4} fill="#1e293b" className="highlight-rect-m" />

            {/* Code Text */}
            <text x={18} y={50} className="m-code-text" fill="#e2e8f0">
                <tspan fill="#60a5fa">name</tspan> = <tspan fill="#eab308">input</tspan>(<tspan fill="#ce9178">"Enter your name: "</tspan>)
            </text>
            <text x={18} y={74} className="m-code-text" fill="#e2e8f0">
                <tspan fill="#eab308">print</tspan>(f<tspan fill="#ce9178">"Hello, {'{'}name{'}'}!"</tspan>)
            </text>
        </g>

        {/* ============================== */}
        {/* TERMINAL WINDOW                */}
        {/* ============================== */}
        <g transform="translate(15, 175)">
            <rect width="370" height="110" rx={8} fill="#020617" filter="url(#shadow-lg-m)" />
            <path d="M 0 8 Q 0 0 8 0 L 362 0 Q 370 0 370 8 L 370 25 L 0 25 Z" fill="#0f172a" />
            <text x={20} y={17} className="m-ui-text" fontSize={10} fontWeight={600} fill="#64748b">Terminal outputs</text>

            {/* Terminal Content */}
            <text x={20} y={48} className="m-code-text term-prompt-m" fill="#cbd5e1">Enter your name: </text>

            <g clipPath="url(#typingClip-m)" transform="translate(0, 0)">
                <text x={165} y={48} className="m-code-text" fill="#22c55e">Alice</text>
            </g>
            <rect x={168} y={36} width={8} height={14} fill="#22c55e" className="cursor-m" />

            <text x={20} y={72} className="m-code-text term-output-m" fill="#cbd5e1">Hello, Alice!</text>
        </g>

        {/* ============================== */}
        {/* MEMORY / VARIABLE BOX          */}
        {/* ============================== */}
        <g transform="translate(15, 300)">
            <rect width="370" height="100" rx={8} fill="#0f172a" filter="url(#shadow-lg-m)" />
            <rect x={15} y={15} width="340" height="25" rx={4} fill="#1e293b" />
            <text x={185} y={32} className="m-ui-text" fontSize={12} fontWeight={700} fill="#94a3b8" textAnchor="middle">Computer Memory</text>

            {/* Variable Slot */}
            <rect x={25} y={50} width="320" height="35" rx={6} fill="#020617" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="4 3" />
            <text x={40} y={72} className="m-code-text" fill="#60a5fa">name</text>
            <text x={90} y={72} className="m-code-text" fill="#64748b">=</text>

            {/* Stored Value */}
            <text x={115} y={72} className="m-code-text memory-value-m" fill="#ce9178">"Alice"</text>
        </g>

        {/* ============================== */}
        {/* EXPLANATION PANEL              */}
        {/* ============================== */}
        <g transform="translate(15, 415)">
            <rect width="370" height="170" rx={8} fill="#1e293b" filter="url(#shadow-lg-m)" />
            <path d="M 0 8 Q 0 0 8 0 L 362 0 Q 370 0 370 8 L 370 30 L 0 30 Z" fill="#3b82f6" />
            <text x={20} y={20} className="m-ui-text" fontSize={12} fontWeight={700} fill="#ffffff">What is happening?</text>

            {/* Ex 1 */}
            <g className="ex1-m">
                <text x={20} y={55} className="m-ui-text" fontSize={13} fill="#ffffff" fontWeight={700}>Step 1: Pause &amp; Call</text>
                <text x={20} y={75} className="m-ui-text" fontSize={12} fill="#cbd5e1">Python reads the <tspan fill="#eab308" fontFamily="monospace">input()</tspan> function.</text>
                <text x={20} y={95} className="m-ui-text" fontSize={12} fill="#cbd5e1">Execution completely <tspan fill="#ef4444" fontWeight={700}>PAUSES</tspan> on line 1.</text>
            </g>

            {/* Ex 2 */}
            <g className="ex2-m">
                <text x={20} y={55} className="m-ui-text" fontSize={13} fill="#ffffff" fontWeight={700}>Step 2: Display Prompt</text>
                <text x={20} y={75} className="m-ui-text" fontSize={12} fill="#cbd5e1">The argument passed to <tspan fill="#eab308" fontFamily="monospace">input()</tspan></text>
                <text x={20} y={95} className="m-ui-text" fontSize={12} fill="#cbd5e1">is extracted and printed directly</text>
                <text x={20} y={115} className="m-ui-text" fontSize={12} fill="#cbd5e1">to the Terminal window.</text>
            </g>

            {/* Ex 3 */}
            <g className="ex3-m">
                <text x={20} y={55} className="m-ui-text" fontSize={13} fill="#ffffff" fontWeight={700}>Step 3: Wait for User</text>
                <text x={20} y={75} className="m-ui-text" fontSize={12} fill="#cbd5e1">The program waits.</text>
                <text x={20} y={95} className="m-ui-text" fontSize={12} fill="#cbd5e1">The user types their data and hits the</text>
                <text x={20} y={115} className="m-ui-text" fontSize={12} fill="#cbd5e1"><tspan fill="#22c55e" fontWeight={700}>ENTER</tspan> key to submit the response.</text>
            </g>

            {/* Ex 4 */}
            <g className="ex4-m">
                <text x={20} y={55} className="m-ui-text" fontSize={13} fill="#ffffff" fontWeight={700}>Step 4: Return Value</text>
                <text x={20} y={75} className="m-ui-text" fontSize={12} fill="#cbd5e1">The <tspan fill="#eab308" fontFamily="monospace">input()</tspan> function <tspan fill="#3b82f6" fontWeight={700}>returns</tspan> the</text>
                <text x={20} y={95} className="m-ui-text" fontSize={12} fill="#cbd5e1">typed text as a String <tspan fill="#ce9178" fontFamily="monospace">"Alice"</tspan>.</text>
                <text x={20} y={115} className="m-ui-text" fontSize={12} fill="#cbd5e1">It gets stored in <tspan fill="#60a5fa" fontFamily="monospace">name</tspan>.</text>
            </g>

            {/* Ex 5 */}
            <g className="ex5-m">
                <text x={20} y={55} className="m-ui-text" fontSize={13} fill="#ffffff" fontWeight={700}>Step 5: Resume Program</text>
                <text x={20} y={75} className="m-ui-text" fontSize={12} fill="#cbd5e1">With the variable saved,</text>
                <text x={20} y={95} className="m-ui-text" fontSize={12} fill="#cbd5e1">the program UNPAUSES.</text>
                <text x={20} y={115} className="m-ui-text" fontSize={12} fill="#cbd5e1">It moves to line 2 and uses <tspan fill="#60a5fa" fontFamily="monospace">name</tspan>.</text>
            </g>
        </g>

        {/* ============================== */}
        {/* FLYING / TRAVELING ELEMENTS    */}
        {/* ============================== */}
        <text x={0} y={0} className="m-code-text fly-prompt-m" fill="#ce9178" filter="url(#glow-m)">"Enter your name: "</text>
        <text x={0} y={0} className="m-code-text fly-value-m" fill="#22c55e" filter="url(#glow-m)">"Alice"</text>
    </svg>
);

/* ─── Responsive Wrapper ─── */
const InputAndOutputAnimation = () => {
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
            <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "400/600" }}>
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

export default InputAndOutputAnimation;
