import React from 'react';

const FunctionParametersAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Step by step animation of Python function parameters and arguments">
                <title>Python Functions: Parameters & Arguments</title>
                <desc>A step-by-step presentation showing how arguments map to parameters during a function call.</desc>

                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                    /* Global Typography */
                    .font-ui { font-family: 'Inter', sans-serif; }
                    .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                    /* Scene Fade & Progress Loop (30 seconds total) */
                    .scene { animation: sceneFade 30s infinite; }
                    @keyframes sceneFade {
                        0%, 96% { opacity: 1; }
                        98%, 100% { opacity: 0; }
                    }
                    .progress-bar { animation: progress 30s linear infinite; }
                    @keyframes progress { 0% { width: 0; } 100% { width: 800px; } }

                    /* =========================================
                       STEP-BY-STEP OPACITY SEQUENCER
                       ========================================= */

                    /* Code Elements Appearing */
                    .code-def { animation: showDef 30s infinite; opacity: 0; }
                    .mem-row { animation: showMemRow 30s infinite; opacity: 0; }

                    .code-call1 { animation: showCall1 30s infinite; opacity: 0; }
                    .out1 { animation: showOut1 30s infinite; opacity: 0; }

                    .code-call2 { animation: showCall2 30s infinite; opacity: 0; }
                    .out2 { animation: showOut2 30s infinite; opacity: 0; }

                    @keyframes showDef { 0%, 4% { opacity: 0; } 5%, 100% { opacity: 1; } }
                    @keyframes showMemRow { 0%, 14% { opacity: 0; transform: translateX(20px); } 16%, 100% { opacity: 1; transform: translateX(0); } }

                    @keyframes showCall1 { 0%, 33% { opacity: 0; } 35%, 100% { opacity: 1; } }
                    @keyframes showOut1 { 0%, 45% { opacity: 0; transform: translateY(-10px); } 47%, 100% { opacity: 1; transform: translateY(0); } }

                    @keyframes showCall2 { 0%, 66% { opacity: 0; } 68%, 100% { opacity: 1; } }
                    @keyframes showOut2 { 0%, 78% { opacity: 0; transform: translateY(-10px); } 80%, 100% { opacity: 1; transform: translateY(0); } }

                    /* Active Line Highlights (Guides the user's eye) */
                    .hl-def { animation: flashDef 30s infinite; opacity: 0; }
                    .hl-call1 { animation: flashCall1 30s infinite; opacity: 0; }
                    .hl-call2 { animation: flashCall2 30s infinite; opacity: 0; }

                    @keyframes flashDef { 5%, 32% { opacity: 0.15; } 34%, 100% { opacity: 0; } }
                    @keyframes flashCall1 { 35%, 65% { opacity: 0.15; } 67%, 100% { opacity: 0; } }
                    @keyframes flashCall2 { 68%, 97% { opacity: 0.15; } 99%, 100% { opacity: 0; } }

                    /* Local Variables Box (Appears ONLY during function execution) */
                    .loc-state { animation: showLocState 30s infinite; opacity: 0; }
                    .loc-val-1 { animation: showLocVal1 30s infinite; opacity: 0; }
                    .loc-val-2 { animation: showLocVal2 30s infinite; opacity: 0; }

                    @keyframes showLocState {
                        0%, 34% { opacity: 0; transform: translateY(-10px); }
                        36%, 65% { opacity: 1; transform: translateY(0); } /* Open for Call 1 */
                        66%, 67% { opacity: 0; transform: translateY(-10px); } /* Close briefly */
                        69%, 97% { opacity: 1; transform: translateY(0); } /* Open for Call 2 */
                        98%, 100% { opacity: 0; }
                    }
                    @keyframes showLocVal1 {
                        0%, 36% { opacity: 0; transform: translateX(-20px); }
                        38%, 65% { opacity: 1; transform: translateX(0); }
                        66%, 100% { opacity: 0; }
                    }
                    @keyframes showLocVal2 {
                        0%, 69% { opacity: 0; transform: translateX(-20px); }
                        71%, 97% { opacity: 1; transform: translateX(0); }
                        98%, 100% { opacity: 0; }
                    }

                    /* Subtitle Presentation Control */
                    .sub1 { animation: s1 30s infinite; opacity: 0; }
                    .sub2 { animation: s2 30s infinite; opacity: 0; }
                    .sub3 { animation: s3 30s infinite; opacity: 0; }

                    @keyframes s1 { 0%, 33% { opacity: 1; } 34%, 100% { opacity: 0; } }
                    @keyframes s2 { 0%, 34% { opacity: 0; } 35%, 66% { opacity: 1; } 67%, 100% { opacity: 0; } }
                    @keyframes s3 { 0%, 67% { opacity: 0; } 68%, 97% { opacity: 1; } 98%, 100% { opacity: 0; } }
                `}</style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#E5C07B" opacity="0.6" />

                {/* Header */}
                <text x="400" y="45" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Functions: Passing Data In</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE EDITOR (Left Side) */}
                    <rect x="40" y="80" width="310" height="200" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />
                    <rect x="40" y="80" width="310" height="30" rx="10" fill="#21252B" />
                    <circle cx="60" cy="95" r="5" fill="#E06C75" />
                    <circle cx="80" cy="95" r="5" fill="#E5C07B" />
                    <circle cx="100" cy="95" r="5" fill="#98C379" />
                    <text x="120" y="100" className="font-ui" fontSize="12" fill="#8B92A5">script.py</text>

                    {/* Active Line Highlights */}
                    <rect x="42" y="115" width="306" height="65" fill="#61AFEF" className="hl-def" />
                    <rect x="42" y="200" width="306" height="30" fill="#61AFEF" className="hl-call1" />
                    <rect x="42" y="235" width="306" height="30" fill="#61AFEF" className="hl-call2" />

                    {/* Code Lines */}
                    <g fontSize="20" className="font-code">
                        {/* Phase 1: Definition */}
                        <g className="code-def">
                            <text x="60" y="145">
                                <tspan fill="#C678DD">def</tspan>
                                <tspan fill="#61AFEF"> greet</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">name</tspan><tspan fill="#ABB2BF">):</tspan>
                            </text>
                            <text x="90" y="170">
                                <tspan fill="#56B6C2">print</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#98C379">"Hi "</tspan><tspan fill="#56B6C2"> + </tspan><tspan fill="#E06C75">name</tspan><tspan fill="#ABB2BF">)</tspan>
                            </text>
                            {/* Visual Indentation line */}
                            <line x1="75" y1="155" x2="75" y2="175" stroke="#3E4451" strokeWidth="2" />
                        </g>

                        {/* Phase 2: First Call */}
                        <text x="60" y="222" className="code-call1">
                            <tspan fill="#61AFEF">greet</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#98C379">"Alice"</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Phase 3: Second Call */}
                        <text x="60" y="257" className="code-call2">
                            <tspan fill="#61AFEF">greet</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#98C379">"Bob"</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>
                    </g>

                    {/* RIGHT SIDE (Python Memory & Execution State) */}
                    <g transform="translate(370, 80)">

                        {/* PYTHON MEMORY TABLE (Persistent) */}
                        <rect width="390" height="110" rx="10" fill="#21252B" stroke="#3E4451" strokeWidth="2" />
                        <text x="195" y="25" className="font-ui" fontSize="14" fill="#ABB2BF" fontWeight="700" textAnchor="middle">PYTHON INTERNAL MEMORY</text>
                        <line x1="0" y1="35" x2="390" y2="35" stroke="#3E4451" strokeWidth="2" />

                        <text x="80" y="55" className="font-ui" fontSize="12" fill="#8B92A5" fontWeight="600" textAnchor="middle">FUNCTION NAME</text>
                        <text x="180" y="55" className="font-ui" fontSize="12" fill="#8B92A5" fontWeight="600">SAVED INSTRUCTIONS</text>
                        <line x1="160" y1="35" x2="160" y2="110" stroke="#3E4451" strokeWidth="2" />

                        {/* The Saved Data Row (Appears in Step 1) */}
                        <g className="mem-row">
                            <text x="80" y="85" className="font-code" fontSize="16" fill="#61AFEF" textAnchor="middle">greet(<tspan fill="#E06C75">name</tspan>)</text>
                            <text x="180" y="85" className="font-code" fontSize="14" fill="#ABB2BF">
                                <tspan fill="#56B6C2">print</tspan>(<tspan fill="#98C379">"Hi "</tspan><tspan fill="#56B6C2"> + </tspan><tspan fill="#E06C75">name</tspan>)
                            </text>
                        </g>

                        {/* LOCAL VARIABLES BOX (Appears only during execution) */}
                        <g transform="translate(0, 130)">
                            <g className="loc-state">
                                <rect width="390" height="70" rx="10" fill="#181A1F" stroke="#E5C07B" strokeWidth="2" strokeDasharray="6 6" />
                                <text x="195" y="20" className="font-ui" fontSize="12" fill="#E5C07B" fontWeight="700" textAnchor="middle">LOCAL VARIABLES (During Execution)</text>

                                {/* Call 1 Data Mapping ("Alice") */}
                                <g className="loc-val-1">
                                    <rect x="50" y="32" width="90" height="26" rx="4" fill="#282C34" />
                                    <text x="95" y="50" className="font-code" fontSize="14" fill="#E06C75" textAnchor="middle">name</text>
                                    <text x="95" y="72" className="font-ui" fontSize="10" fill="#8B92A5" textAnchor="middle">Parameter</text>

                                    {/* Arrow */}
                                    <text x="195" y="52" className="font-code" fontSize="20" fill="#56B6C2" textAnchor="middle">➔</text>

                                    {/* Argument */}
                                    <rect x="250" y="32" width="90" height="26" rx="4" fill="#282C34" stroke="#98C379" strokeWidth="1" />
                                    <text x="295" y="50" className="font-code" fontSize="14" fill="#98C379" textAnchor="middle">"Alice"</text>
                                    <text x="295" y="72" className="font-ui" fontSize="10" fill="#8B92A5" textAnchor="middle">Argument</text>
                                </g>

                                {/* Call 2 Data Mapping ("Bob") */}
                                <g className="loc-val-2">
                                    {/* Parameter */}
                                    <rect x="50" y="32" width="90" height="26" rx="4" fill="#282C34" />
                                    <text x="95" y="50" className="font-code" fontSize="14" fill="#E06C75" textAnchor="middle">name</text>
                                    <text x="95" y="72" className="font-ui" fontSize="10" fill="#8B92A5" textAnchor="middle">Parameter</text>

                                    {/* Arrow */}
                                    <text x="195" y="52" className="font-code" fontSize="20" fill="#56B6C2" textAnchor="middle">➔</text>
                                    {/* Argument */}
                                    <rect x="250" y="32" width="90" height="26" rx="4" fill="#282C34" stroke="#98C379" strokeWidth="1" />
                                    <text x="295" y="50" className="font-code" fontSize="14" fill="#98C379" textAnchor="middle">"Bob"</text>
                                    <text x="295" y="72" className="font-ui" fontSize="10" fill="#8B92A5" textAnchor="middle">Argument</text>
                                </g>
                            </g>
                        </g>

                    </g>

                    {/* OUTPUT CONSOLE (Bottom Area) */}
                    <rect x="40" y="310" width="720" height="90" rx="8" fill="#1E1E1E" stroke="#000000" strokeWidth="2" />
                    <text x="60" y="335" className="font-code" fontSize="14" fill="#5C6370">Terminal Output:</text>

                    <g className="font-code" fontSize="18">
                        {/* Output 1 */}
                        <text x="60" y="365" className="out1">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#ABB2BF">Hi Alice</tspan>
                        </text>
                        {/* Output 2 */}
                        <text x="60" y="385" className="out2">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#ABB2BF">Hi Bob</tspan>
                        </text>
                    </g>

                    {/* EXPLANATORY SUBTITLES (Slide Presentation Style) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">

                        {/* Step 1: Definition Phase */}
                        <g className="sub1">
                            <text x="400" y="445" fill="#C678DD" fontWeight="700">Step 1: Parameters (The Placeholder)</text>
                            <text x="400" y="475" fill="#8B92A5">The variable <tspan fill="#E06C75" fontFamily="Fira Code">name</tspan> is a Parameter. It acts as an empty slot waiting for data.</text>
                        </g>

                        {/* Step 2: First Call */}
                        <g className="sub2">
                            <text x="400" y="445" fill="#61AFEF" fontWeight="700">Step 2: Arguments (The Actual Data)</text>
                            <text x="400" y="475" fill="#8B92A5">When called, the string <tspan fill="#98C379" fontFamily="Fira Code">"Alice"</tspan> is passed as the Argument, filling the parameter's slot.</text>
                        </g>

                        {/* Step 3: Second Call */}
                        <g className="sub3">
                            <text x="400" y="445" fill="#98C379" fontWeight="700">Step 3: Dynamic Reusability</text>
                            <text x="400" y="475" fill="#8B92A5">Calling it again binds new data. The function adapts without changing its original blueprint!</text>
                        </g>

                    </g>
                </g>
            </svg>
        </div>
    );
};

export default FunctionParametersAnimation;
