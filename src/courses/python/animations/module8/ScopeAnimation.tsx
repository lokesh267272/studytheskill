import React from 'react';

const ScopeAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Step by step animation of local versus global variable scope">
                <title>Python Functions: Understanding Scope</title>
                <desc>A presentation showing how local variables are isolated and temporary compared to global variables.</desc>

                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                    /* Global Typography */
                    .font-ui { font-family: 'Inter', sans-serif; }
                    .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                    /* Scene Fade & Progress Loop (40 seconds total, 10s per step) */
                    .scene { animation: sceneFade 40s infinite; }
                    @keyframes sceneFade {
                        0%, 97% { opacity: 1; }
                        98.5%, 100% { opacity: 0; }
                    }
                    .progress-bar { animation: progress 40s linear infinite; }
                    @keyframes progress { 0% { width: 0; } 100% { width: 800px; } }

                    /* =========================================
                       STEP-BY-STEP OPACITY SEQUENCER 
                       ========================================= */

                    /* Code Execution Highlighting */
                    .hl-s1 { animation: hl1 40s infinite; opacity: 0; }
                    .hl-s2 { animation: hl2 40s infinite; opacity: 0; }
                    .hl-s3 { animation: hl3 40s infinite; opacity: 0; }
                    .hl-s4 { animation: hl4 40s infinite; opacity: 0; }

                    @keyframes hl1 { 0%, 2% { opacity: 0; } 4%, 23% { opacity: 0.15; } 25%, 100% { opacity: 0; } }
                    @keyframes hl2 { 0%, 25% { opacity: 0; } 27%, 48% { opacity: 0.15; } 50%, 100% { opacity: 0; } }
                    @keyframes hl3 { 0%, 50% { opacity: 0; } 52%, 73% { opacity: 0.15; } 75%, 100% { opacity: 0; } }
                    @keyframes hl4 { 0%, 75% { opacity: 0; } 77%, 98% { opacity: 0.15; } 100% { opacity: 0; } }

                    /* Scope Box Visibility */
                    .global-var { animation: showGlobal 40s infinite; opacity: 0; }
                    .local-box { animation: showLocal 40s infinite; opacity: 0; transform-origin: center; transform-box: fill-box;}

                    @keyframes showGlobal { 0%, 4% { opacity: 0; transform: translateY(-10px); } 6%, 100% { opacity: 1; transform: translateY(0); } }

                    /* Local Box appears, lives, then is destroyed! */
                    @keyframes showLocal {
                        0%, 28% { opacity: 0; transform: scale(0.9); } 
                        30%, 73% { opacity: 1; transform: scale(1); }
                        75%, 100% { opacity: 0; transform: scale(0.9); } 
                    }

                    /* Data Access Arrows & Indicators */
                    .read-success { animation: showReadSuccess 40s infinite; opacity: 0; }
                    .read-fail { animation: showReadFail 40s infinite; opacity: 0; }

                    @keyframes showReadSuccess { 0%, 53% { opacity: 0; } 55%, 73% { opacity: 1; } 75%, 100% { opacity: 0; } }
                    @keyframes showReadFail { 0%, 78% { opacity: 0; } 80%, 98% { opacity: 1; } 100% { opacity: 0; } }

                    /* Terminal Outputs */
                    .out1 { animation: showOut1 40s infinite; opacity: 0; }
                    .out2 { animation: showOut2 40s infinite; opacity: 0; }

                    @keyframes showOut1 { 0%, 56% { opacity: 0; transform: translateY(-5px); } 58%, 100% { opacity: 1; transform: translateY(0); } }
                    @keyframes showOut2 { 0%, 81% { opacity: 0; transform: translateY(-5px); } 83%, 100% { opacity: 1; transform: translateY(0); } }

                    /* Subtitle Presentation Control */
                    .sub1 { animation: sub1 40s infinite; opacity: 0; }
                    .sub2 { animation: sub2 40s infinite; opacity: 0; }
                    .sub3 { animation: sub3 40s infinite; opacity: 0; }
                    .sub4 { animation: sub4 40s infinite; opacity: 0; }

                    @keyframes sub1 { 0%, 24% { opacity: 1; } 25%, 100% { opacity: 0; } }
                    @keyframes sub2 { 0%, 24% { opacity: 0; } 25%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                    @keyframes sub3 { 0%, 49% { opacity: 0; } 50%, 74% { opacity: 1; } 75%, 100% { opacity: 0; } }
                    @keyframes sub4 { 0%, 74% { opacity: 0; } 75%, 99% { opacity: 1; } 100% { opacity: 0; } }

                    /* Pulse for the Error Barrier */
                    .error-barrier { animation: pulseError 40s infinite; }
                    @keyframes pulseError {
                        0%, 80% { fill: transparent; }
                        82%, 86% { fill: rgba(224, 108, 117, 0.2); }
                        88%, 100% { fill: transparent; }
                    }
                `}</style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#E06C75" opacity="0.6" />

                {/* Header */}
                <text x="400" y="45" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Functions: Local vs Global Scope</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE EDITOR (Left Side) */}
                    <rect x="30" y="80" width="350" height="260" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />
                    <rect x="30" y="80" width="350" height="30" rx="10" fill="#21252B" />
                    <circle cx="50" cy="95" r="5" fill="#E06C75" />
                    <circle cx="70" cy="95" r="5" fill="#E5C07B" />
                    <circle cx="90" cy="95" r="5" fill="#98C379" />
                    <text x="110" y="100" className="font-ui" fontSize="12" fill="#8B92A5">script.py</text>

                    {/* Active Line Highlights */}
                    {/* S1: Global Var */}
                    <rect x="32" y="115" width="346" height="30" fill="#61AFEF" className="hl-s1" />
                    {/* S2: Function Call & Local Var */}
                    <rect x="32" y="240" width="346" height="30" fill="#61AFEF" className="hl-s2" />
                    <rect x="32" y="180" width="346" height="30" fill="#E5C07B" className="hl-s2" />
                    {/* S3: Print inside */}
                    <rect x="32" y="210" width="346" height="30" fill="#E5C07B" className="hl-s3" />
                    {/* S4: Print outside (Error) */}
                    <rect x="32" y="270" width="346" height="30" fill="#E06C75" className="hl-s4" />

                    {/* Code Lines */}
                    <g fontSize="18" className="font-code">
                        {/* Global Declaration */}
                        <text x="45" y="137">
                            <tspan fill="#E06C75">msg</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#98C379">"Hello"</tspan>
                            <tspan fill="#5C6370" fontSize="14" fontStyle="italic">  # Global</tspan>
                        </text>

                        {/* Function Definition */}
                        <text x="45" y="170">
                            <tspan fill="#C678DD">def</tspan>
                            <tspan fill="#61AFEF"> greet</tspan><tspan fill="#ABB2BF">():</tspan>
                        </text>

                        {/* Local Variable */}
                        <text x="75" y="202">
                            <tspan fill="#E06C75">name</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#98C379">"Alice"</tspan>
                            <tspan fill="#5C6370" fontSize="14" fontStyle="italic"> # Local</tspan>
                        </text>

                        {/* Print INSIDE function */}
                        <text x="75" y="232">
                            <tspan fill="#56B6C2">print</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">msg</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#E06C75">name</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Indentation Line */}
                        <line x1="60" y1="180" x2="60" y2="235" stroke="#3E4451" strokeWidth="2" />

                        {/* Execute Function */}
                        <text x="45" y="262">
                            <tspan fill="#61AFEF">greet</tspan><tspan fill="#ABB2BF">()</tspan>
                        </text>

                        {/* Print OUTSIDE function (ERROR) */}
                        <text x="45" y="292">
                            <tspan fill="#56B6C2">print</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">name</tspan><tspan fill="#ABB2BF">)</tspan>
                            <tspan fill="#E06C75" fontSize="14" fontStyle="italic">       # Error!</tspan>
                        </text>
                    </g>

                    {/* RIGHT SIDE (Python Memory Scopes) */}
                    <g transform="translate(400, 80)">

                        {/* GLOBAL SCOPE BOX (Always visible) */}
                        <rect width="370" height="110" rx="10" fill="#21252B" stroke="#61AFEF" strokeWidth="2" />
                        <text x="185" y="25" className="font-ui" fontSize="14" fill="#61AFEF" fontWeight="700" textAnchor="middle">GLOBAL SCOPE (Main Script)</text>
                        <line x1="0" y1="35" x2="370" y2="35" stroke="#61AFEF" strokeWidth="2" />

                        {/* The Global Variable 'msg' */}
                        <g className="global-var">
                            <rect x="120" y="50" width="130" height="40" rx="6" fill="#282C34" stroke="#3E4451" strokeWidth="1" />
                            <text x="185" y="76" className="font-code" fontSize="16" fill="#E06C75" textAnchor="middle">msg:<tspan fill="#98C379">"Hello"</tspan></text>
                        </g>

                        {/* STATIC WRAPPER FOR LOCAL VARIABLES (Prevents animation overlap) */}
                        <g transform="translate(0, 130)">

                            {/* LOCAL SCOPE BOX (The "One-Way Glass Room") */}
                            <g className="local-box">
                                <rect width="370" height="130" rx="10" fill="#181A1F" stroke="#E5C07B" strokeWidth="2" strokeDasharray="8 8" />
                                <text x="185" y="25" className="font-ui" fontSize="14" fill="#E5C07B" fontWeight="700" textAnchor="middle">LOCAL SCOPE: greet()</text>
                                <text x="185" y="42" className="font-ui" fontSize="10" fill="#8B92A5" fontStyle="italic" textAnchor="middle">(The "One-Way Glass Room")</text>

                                {/* The Local Variable 'name' */}
                                <rect x="120" y="60" width="130" height="40" rx="6" fill="#282C34" stroke="#3E4451" strokeWidth="1" />
                                <text x="185" y="86" className="font-code" fontSize="16" fill="#E06C75" textAnchor="middle">name:<tspan fill="#98C379">"Alice"</tspan></text>

                                {/* S3: Read Success Visual (Local looking OUT to Global) */}
                                <g className="read-success">
                                    <path d="M 110 80 Q 30 15 110 -45" fill="none" stroke="#98C379" strokeWidth="3" strokeDasharray="4 4" />
                                    <polygon points="110 -50, 115 -40, 105 -40" fill="#98C379" />
                                    <text x="35" y="10" className="font-ui" fontSize="12" fill="#98C379" fontWeight="600">Reads msg ✓</text>
                                </g>
                            </g>

                            {/* S4: Read Fail Visual (Global looking IN to missing Local) */}
                            <g className="read-fail">
                                {/* Target box where Local Scope used to be */}
                                <rect width="370" height="130" rx="10" stroke="#E06C75" strokeWidth="3" strokeDasharray="8 8" className="error-barrier" />
                                <text x="185" y="75" className="font-code" fontSize="32" fill="#E06C75" textAnchor="middle">❌</text>
                                <text x="185" y="105" className="font-ui" fontSize="14" fill="#E06C75" fontWeight="600" textAnchor="middle">Local Scope Destroyed!</text>
                            </g>

                        </g>
                    </g>

                    {/* OUTPUT CONSOLE (Bottom Area) */}
                    <rect x="30" y="355" width="740" height="85" rx="8" fill="#1E1E1E" stroke="#000000" strokeWidth="2" />
                    <text x="50" y="380" className="font-code" fontSize="14" fill="#5C6370">Terminal Output:</text>

                    <g className="font-code" fontSize="18">
                        {/* Successful inner print */}
                        <text x="50" y="405" className="out1">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#ABB2BF">Hello Alice</tspan>
                        </text>
                        {/* Failed outer print */}
                        <text x="50" y="425" className="out2">
                            <tspan fill="#E06C75">{`>`}</tspan> <tspan fill="#E06C75">NameError: name 'name' is not defined</tspan>
                        </text>
                    </g>

                    {/* EXPLANATORY SUBTITLES (Slide Presentation Style) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">

                        {/* Step 1: Global */}
                        <g className="sub1">
                            <text x="400" y="465" fill="#61AFEF" fontWeight="700">Step 1: The Global Scope</text>
                            <text x="400" y="490" fill="#8B92A5">Variables created outside a function live in the main <tspan fill="#61AFEF" fontWeight="600">Global</tspan> memory.</text>
                        </g>

                        {/* Step 2: Local */}
                        <g className="sub2">
                            <text x="400" y="465" fill="#E5C07B" fontWeight="700">Step 2: The Local Scope</text>
                            <text x="400" y="490" fill="#8B92A5">When <tspan fill="#61AFEF" fontFamily="Fira Code">greet()</tspan> runs, it builds a temporary "Glass Room" for its <tspan fill="#E5C07B" fontWeight="600">Local</tspan> data.</text>
                        </g>

                        {/* Step 3: Looking Out */}
                        <g className="sub3">
                            <text x="400" y="465" fill="#98C379" fontWeight="700">Step 3: Looking Outward</text>
                            <text x="400" y="490" fill="#8B92A5">Code <tspan fill="#FFFFFF">inside</tspan> the function can easily "look out" to read Global variables.</text>
                        </g>

                        {/* Step 4: The Vegas Rule / Error */}
                        <g className="sub4">
                            <text x="400" y="465" fill="#E06C75" fontWeight="700">Step 4: The Vegas Rule (Isolation)</text>
                            <text x="400" y="490" fill="#8B92A5">When the function ends, its room is <tspan fill="#E06C75" fontWeight="600">destroyed</tspan>. The Global script cannot see inside!</text>
                        </g>

                    </g>
                </g>
            </svg>
        </div>
    );
};

export default ScopeAnimation;