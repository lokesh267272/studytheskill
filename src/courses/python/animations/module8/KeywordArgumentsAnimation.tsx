import React from 'react';

const KeywordArgumentsAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Step by step atomic animation of default parameters and keyword arguments">
                <title>Python Functions: Ultimate Flexibility</title>
                <desc>A self-contained presentation showing positional, default, and keyword arguments in Python functions.</desc>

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

                    /* Code Elements Appearing */
                    .code-def { animation: showDef 40s infinite; opacity: 0; }
                    .code-call1 { animation: showCall1 40s infinite; opacity: 0; }
                    .code-call2 { animation: showCall2 40s infinite; opacity: 0; }
                    .code-call3 { animation: showCall3 40s infinite; opacity: 0; }

                    @keyframes showDef { 0%, 2% { opacity: 0; } 3%, 100% { opacity: 1; } }
                    @keyframes showCall1 { 0%, 24% { opacity: 0; } 25%, 100% { opacity: 1; } }
                    @keyframes showCall2 { 0%, 49% { opacity: 0; } 50%, 100% { opacity: 1; } }
                    @keyframes showCall3 { 0%, 74% { opacity: 0; } 75%, 100% { opacity: 1; } }

                    /* Terminal Outputs */
                    .out1 { animation: showOut1 40s infinite; opacity: 0; }
                    .out2 { animation: showOut2 40s infinite; opacity: 0; }
                    .out3 { animation: showOut3 40s infinite; opacity: 0; }

                    @keyframes showOut1 { 0%, 28% { opacity: 0; transform: translateY(-5px); } 30%, 100% { opacity: 1; transform: translateY(0); } }
                    @keyframes showOut2 { 0%, 53% { opacity: 0; transform: translateY(-5px); } 55%, 100% { opacity: 1; transform: translateY(0); } }
                    @keyframes showOut3 { 0%, 78% { opacity: 0; transform: translateY(-5px); } 80%, 100% { opacity: 1; transform: translateY(0); } }

                    /* Active Line Highlights */
                    .hl-def { animation: hlDef 40s infinite; opacity: 0; }
                    .hl-call1 { animation: hlCall1 40s infinite; opacity: 0; }
                    .hl-call2 { animation: hlCall2 40s infinite; opacity: 0; }
                    .hl-call3 { animation: hlCall3 40s infinite; opacity: 0; }

                    @keyframes hlDef { 0%, 2% { opacity: 0; } 4%, 23% { opacity: 0.15; } 25%, 100% { opacity: 0; } }
                    @keyframes hlCall1 { 0%, 25% { opacity: 0; } 27%, 48% { opacity: 0.15; } 50%, 100% { opacity: 0; } }
                    @keyframes hlCall2 { 0%, 50% { opacity: 0; } 52%, 73% { opacity: 0.15; } 75%, 100% { opacity: 0; } }
                    @keyframes hlCall3 { 0%, 75% { opacity: 0; } 77%, 98% { opacity: 0.15; } 100% { opacity: 0; } }

                    /* Local Variables Box Logic */
                    .loc-pos { animation: locPos 40s infinite; opacity: 0; }
                    .loc-def { animation: locDef 40s infinite; opacity: 0; }
                    .loc-kw { animation: locKw 40s infinite; opacity: 0; }

                    @keyframes locPos { 0%, 25% { opacity: 0; transform: translateX(-20px); } 27%, 48% { opacity: 1; transform: translateX(0); } 50%, 100% { opacity: 0; } }
                    @keyframes locDef { 0%, 50% { opacity: 0; transform: translateX(-20px); } 52%, 73% { opacity: 1; transform: translateX(0); } 75%, 100% { opacity: 0; } }
                    @keyframes locKw { 0%, 75% { opacity: 0; transform: translateX(-20px); } 77%, 98% { opacity: 1; transform: translateX(0); } 100% { opacity: 0; } }

                    /* Subtitle Presentation Control */
                    .sub1 { animation: sub1 40s infinite; opacity: 0; }
                    .sub2 { animation: sub2 40s infinite; opacity: 0; }
                    .sub3 { animation: sub3 40s infinite; opacity: 0; }
                    .sub4 { animation: sub4 40s infinite; opacity: 0; }

                    @keyframes sub1 { 0%, 24% { opacity: 1; } 25%, 100% { opacity: 0; } }
                    @keyframes sub2 { 0%, 24% { opacity: 0; } 25%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                    @keyframes sub3 { 0%, 49% { opacity: 0; } 50%, 74% { opacity: 1; } 75%, 100% { opacity: 0; } }
                    @keyframes sub4 { 0%, 74% { opacity: 0; } 75%, 99% { opacity: 1; } 100% { opacity: 0; } }

                    /* Highlight keyword mappings to show cross-matching */
                    .cross-match { animation: pulseCross 40s infinite; stroke-width: 2; }
                    @keyframes pulseCross {
                        0%, 78% { stroke: #3E4451; }
                        80%, 86% { stroke: #61AFEF; stroke-width: 3; }
                        88%, 100% { stroke: #3E4451; }
                    }
                `}</style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#56B6C2" opacity="0.6" />

                {/* Header */}
                <text x="400" y="45" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Functions: Input Flexibility</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE EDITOR (Left Side) */}
                    <rect x="30" y="80" width="350" height="260" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />
                    <rect x="30" y="80" width="350" height="30" rx="10" fill="#21252B" />
                    <circle cx="50" cy="95" r="5" fill="#E06C75" />
                    <circle cx="70" cy="95" r="5" fill="#E5C07B" />
                    <circle cx="90" cy="95" r="5" fill="#98C379" />
                    <text x="110" y="100" className="font-ui" fontSize="12" fill="#8B92A5">profile_maker.py</text>

                    {/* Active Line Highlights */}
                    <rect x="32" y="115" width="346" height="65" fill="#61AFEF" className="hl-def" />
                    <rect x="32" y="195" width="346" height="30" fill="#61AFEF" className="hl-call1" />
                    <rect x="32" y="235" width="346" height="30" fill="#61AFEF" className="hl-call2" />
                    <rect x="32" y="275" width="346" height="30" fill="#61AFEF" className="hl-call3" />

                    {/* Code Lines */}
                    <g fontSize="18" className="font-code">
                        {/* Phase 1: Definition with Defaults */}
                        <g className="code-def">
                            <text x="45" y="145">
                                <tspan fill="#C678DD">def</tspan>
                                <tspan fill="#61AFEF"> profile</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">name</tspan><tspan fill="#56B6C2">=</tspan><tspan fill="#98C379">"N/A"</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#C678DD">age</tspan><tspan fill="#56B6C2">=</tspan><tspan fill="#D19A66">0</tspan><tspan fill="#ABB2BF">):</tspan>
                            </text>
                            <text x="75" y="170">
                                <tspan fill="#56B6C2">print</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">name</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#C678DD">age</tspan><tspan fill="#ABB2BF">)</tspan>
                            </text>
                            <line x1="60" y1="155" x2="60" y2="175" stroke="#3E4451" strokeWidth="2" />
                        </g>

                        {/* Phase 2: Call 1 (Standard Positional) */}
                        <text x="45" y="217" className="code-call1">
                            <tspan fill="#61AFEF">profile</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#98C379">"Alice"</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#D19A66">25</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Phase 3: Call 2 (Empty / Defaults) */}
                        <text x="45" y="257" className="code-call2">
                            <tspan fill="#61AFEF">profile</tspan><tspan fill="#ABB2BF">()</tspan>
                        </text>

                        {/* Phase 4: Call 3 (Keywords out of order) */}
                        <text x="45" y="297" className="code-call3">
                            <tspan fill="#61AFEF">profile</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#C678DD">age</tspan><tspan fill="#56B6C2">=</tspan><tspan fill="#D19A66">99</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#E06C75">name</tspan><tspan fill="#56B6C2">=</tspan><tspan fill="#98C379">"Bob"</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>
                    </g>

                    {/* RIGHT SIDE (Python Memory & Execution State) */}
                    <g transform="translate(400, 80)">

                        {/* PYTHON MEMORY TABLE (Persistent) */}
                        <rect width="370" height="100" rx="10" fill="#21252B" stroke="#3E4451" strokeWidth="2" />
                        <text x="185" y="25" className="font-ui" fontSize="14" fill="#ABB2BF" fontWeight="700" textAnchor="middle">PYTHON INTERNAL MEMORY</text>
                        <line x1="0" y1="35" x2="370" y2="35" stroke="#3E4451" strokeWidth="2" />

                        <text x="75" y="55" className="font-ui" fontSize="12" fill="#8B92A5" fontWeight="600" textAnchor="middle">FUNCTION</text>
                        <text x="165" y="55" className="font-ui" fontSize="12" fill="#8B92A5" fontWeight="600">SAVED CODE</text>
                        <line x1="150" y1="35" x2="150" y2="100" stroke="#3E4451" strokeWidth="2" />

                        {/* The Saved Data Row (Appears in Step 1) */}
                        <g className="code-def">
                            <text x="75" y="80" className="font-code" fontSize="14" fill="#61AFEF" textAnchor="middle">profile(..)</text>
                            <text x="165" y="80" className="font-code" fontSize="14" fill="#ABB2BF">
                                <tspan fill="#56B6C2">print</tspan>(<tspan fill="#E06C75">name</tspan>, <tspan fill="#C678DD">age</tspan>)
                            </text>
                        </g>

                        {/* STATIC WRAPPER FOR LOCAL VARIABLES */}
                        <g transform="translate(0, 115)">

                            <rect width="370" height="125" rx="10" fill="#181A1F" stroke="#E5C07B" strokeWidth="2" strokeDasharray="6 6" />
                            <text x="185" y="20" className="font-ui" fontSize="12" fill="#E5C07B" fontWeight="700" textAnchor="middle">LOCAL VARIABLES (Mapping the Data)</text>

                            {/* ============================================== */}
                            {/* CALL 1: POSITIONAL (Baseline) */}
                            {/* ============================================== */}
                            <g className="loc-pos">
                                <text x="185" y="40" className="font-ui" fontSize="12" fill="#8B92A5" fontStyle="italic" textAnchor="middle">Normal mapping: Left-to-Right based on position</text>

                                {/* name param */}
                                <rect x="15" y="55" width="70" height="24" rx="4" fill="#282C34" />
                                <text x="50" y="71" className="font-code" fontSize="14" fill="#E06C75" textAnchor="middle">name</text>
                                <text x="100" y="71" className="font-code" fontSize="18" fill="#56B6C2" textAnchor="middle">➔</text>
                                {/* name arg */}
                                <rect x="125" y="55" width="90" height="24" rx="4" fill="#282C34" stroke="#98C379" strokeWidth="1" />
                                <text x="170" y="71" className="font-code" fontSize="14" fill="#98C379" textAnchor="middle">"Alice"</text>
                                <text x="225" y="71" className="font-ui" fontSize="12" fill="#8B92A5" fontWeight="600">(Positional)</text>

                                {/* age param */}
                                <rect x="15" y="85" width="70" height="24" rx="4" fill="#282C34" />
                                <text x="50" y="101" className="font-code" fontSize="14" fill="#C678DD" textAnchor="middle">age</text>
                                <text x="100" y="101" className="font-code" fontSize="18" fill="#56B6C2" textAnchor="middle">➔</text>
                                {/* age arg */}
                                <rect x="125" y="85" width="90" height="24" rx="4" fill="#282C34" stroke="#D19A66" strokeWidth="1" />
                                <text x="170" y="101" className="font-code" fontSize="14" fill="#D19A66" textAnchor="middle">25</text>
                                <text x="225" y="101" className="font-ui" fontSize="12" fill="#8B92A5" fontWeight="600">(Positional)</text>
                            </g>

                            {/* ============================================== */}
                            {/* CALL 2: DEFAULT FALLBACKS */}
                            {/* ============================================== */}
                            <g className="loc-def">
                                <text x="185" y="40" className="font-ui" fontSize="12" fill="#E06C75" fontStyle="italic" textAnchor="middle">No data provided! Resorting to safety Fallbacks...</text>

                                {/* name param */}
                                <rect x="15" y="55" width="70" height="24" rx="4" fill="#282C34" />
                                <text x="50" y="71" className="font-code" fontSize="14" fill="#E06C75" textAnchor="middle">name</text>
                                <text x="100" y="71" className="font-code" fontSize="18" fill="#56B6C2" textAnchor="middle">➔</text>
                                {/* name fallback */}
                                <rect x="125" y="55" width="90" height="24" rx="4" fill="#282C34" stroke="#5C6370" strokeWidth="1" strokeDasharray="2 2" />
                                <text x="170" y="71" className="font-code" fontSize="14" fill="#98C379" textAnchor="middle">"N/A"</text>
                                <text x="225" y="71" className="font-ui" fontSize="12" fill="#8B92A5" fontStyle="italic">(Default)</text>

                                {/* age param */}
                                <rect x="15" y="85" width="70" height="24" rx="4" fill="#282C34" />
                                <text x="50" y="101" className="font-code" fontSize="14" fill="#C678DD" textAnchor="middle">age</text>
                                <text x="100" y="101" className="font-code" fontSize="18" fill="#56B6C2" textAnchor="middle">➔</text>
                                {/* age fallback */}
                                <rect x="125" y="85" width="90" height="24" rx="4" fill="#282C34" stroke="#5C6370" strokeWidth="1" strokeDasharray="2 2" />
                                <text x="170" y="101" className="font-code" fontSize="14" fill="#D19A66" textAnchor="middle">0</text>
                                <text x="225" y="101" className="font-ui" fontSize="12" fill="#8B92A5" fontStyle="italic">(Default)</text>
                            </g>

                            {/* ============================================== */}
                            {/* CALL 3: KEYWORD OVERRIDES (Cross-Matched) */}
                            {/* ============================================== */}
                            <g className="loc-kw">
                                <text x="185" y="40" className="font-ui" fontSize="12" fill="#61AFEF" fontStyle="italic" textAnchor="middle">Inputs explicitly named. Order is ignored!</text>

                                {/* name param */}
                                <rect x="15" y="55" width="70" height="24" rx="4" fill="#282C34" />
                                <text x="50" y="71" className="font-code" fontSize="14" fill="#E06C75" textAnchor="middle">name</text>
                                <text x="100" y="71" className="font-code" fontSize="18" fill="#61AFEF" textAnchor="middle">➔</text>
                                {/* name keyword arg */}
                                <rect x="125" y="55" width="90" height="24" rx="4" fill="#1E2B3C" className="cross-match" />
                                <text x="170" y="71" className="font-code" fontSize="14" fill="#98C379" textAnchor="middle">"Bob"</text>
                                <text x="225" y="71" className="font-ui" fontSize="12" fill="#61AFEF" fontStyle="italic" fontWeight="600">(By Keyword)</text>

                                {/* age param */}
                                <rect x="15" y="85" width="70" height="24" rx="4" fill="#282C34" />
                                <text x="50" y="101" className="font-code" fontSize="14" fill="#C678DD" textAnchor="middle">age</text>
                                <text x="100" y="101" className="font-code" fontSize="18" fill="#61AFEF" textAnchor="middle">➔</text>
                                {/* age keyword arg */}
                                <rect x="125" y="85" width="90" height="24" rx="4" fill="#1E2B3C" className="cross-match" />
                                <text x="170" y="101" className="font-code" fontSize="14" fill="#D19A66" textAnchor="middle">99</text>
                                <text x="225" y="101" className="font-ui" fontSize="12" fill="#61AFEF" fontStyle="italic" fontWeight="600">(By Keyword)</text>
                            </g>
                        </g>

                    </g>

                    {/* OUTPUT CONSOLE (Bottom Area) */}
                    <rect x="30" y="355" width="740" height="85" rx="8" fill="#1E1E1E" stroke="#000000" strokeWidth="2" />
                    <text x="50" y="380" className="font-code" fontSize="14" fill="#5C6370">Terminal Output:</text>

                    <g className="font-code" fontSize="18">
                        <text x="50" y="405" className="out1">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#ABB2BF">Alice 25</tspan>
                        </text>
                        <text x="50" y="425" className="out2">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#ABB2BF">N/A 0</tspan>
                        </text>
                        <text x="220" y="405" className="out3">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#ABB2BF">Bob 99</tspan>
                        </text>
                    </g>

                    {/* EXPLANATORY SUBTITLES (Slide Presentation Style) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">

                        {/* Step 1: Definition */}
                        <g className="sub1">
                            <text x="400" y="465" fill="#C678DD" fontWeight="700">Step 1: Setting up Default Values</text>
                            <text x="400" y="490" fill="#8B92A5">Using <tspan fill="#56B6C2" fontFamily="Fira Code">=</tspan> inside the parameters gives the function a <tspan fill="#FFFFFF">Fallback Value</tspan>.</text>
                        </g>

                        {/* Step 2: Positional Baseline */}
                        <g className="sub2">
                            <text x="400" y="465" fill="#98C379" fontWeight="700">Step 2: Normal Positional Arguments</text>
                            <text x="400" y="490" fill="#8B92A5">Normally, inputs map strictly Left-to-Right and overwrite the defaults.</text>
                        </g>

                        {/* Step 3: Default Empty Call */}
                        <g className="sub3">
                            <text x="400" y="465" fill="#E06C75" fontWeight="700">Step 3: Triggering the Defaults</text>
                            <text x="400" y="490" fill="#8B92A5">If we call it totally empty, the code doesn't crash! It safely uses our fallback data.</text>
                        </g>

                        {/* Step 4: Keyword Arguments */}
                        <g className="sub4">
                            <text x="400" y="465" fill="#61AFEF" fontWeight="700">Step 4: Keyword Arguments</text>
                            <text x="400" y="490" fill="#8B92A5">By explicitly naming the inputs, <tspan fill="#FFFFFF">order no longer matters</tspan>. Python matches them correctly!</text>
                        </g>

                    </g>
                </g>
            </svg>
        </div>
    );
};

export default KeywordArgumentsAnimation;