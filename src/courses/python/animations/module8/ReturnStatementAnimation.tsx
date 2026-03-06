import React from 'react';

const ReturnStatementAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Step by step animation of the Python return statement">
                <title>Python Functions: The Return Statement</title>
                <desc>A presentation showing how return passes data from a local function scope back to the global script.</desc>

                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                    /* Global Typography */
                    .font-ui { font-family: 'Inter', sans-serif; }
                    .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                    /* Scene Controller (30 seconds total) */
                    .scene { animation: sceneFade 30s infinite; }
                    @keyframes sceneFade {
                        0%, 96% { opacity: 1; }
                        98%, 100% { opacity: 0; }
                    }
                    .progress-bar { animation: progress 30s linear infinite; }
                    @keyframes progress { 0% { width: 0; } 100% { width: 800px; } }

                    /* Active Line Highlights */
                    .hl-call { animation: flashCall 30s infinite; opacity: 0; }
                    .hl-return { animation: flashReturn 30s infinite; opacity: 0; }
                    .hl-print { animation: flashPrint 30s infinite; opacity: 0; }

                    @keyframes flashCall { 5%, 33% { opacity: 0.15; } 35%, 100% { opacity: 0; } 0%, 4% { opacity: 0; } }
                    @keyframes flashReturn { 35%, 65% { opacity: 0.15; } 67%, 100% { opacity: 0; } 0%, 34% { opacity: 0; } }
                    @keyframes flashPrint { 67%, 97% { opacity: 0.15; } 99%, 100% { opacity: 0; } 0%, 66% { opacity: 0; } }

                    /* Local Box Visibility */
                    .loc-box { animation: showLocBox 30s infinite; opacity: 0; }
                    @keyframes showLocBox {
                        0%, 4% { opacity: 0; transform: translateY(10px); }
                        6%, 64% { opacity: 1; transform: translateY(0); }
                        66%, 100% { opacity: 0; transform: translateY(10px); }
                    }

                    /* Equation Animation inside Local Box */
                    .math-eq { animation: showEq 30s infinite; opacity: 0; }
                    .return-text { animation: showRet 30s infinite; opacity: 0; }
                    .payload-8 { animation: returnFly 30s infinite; opacity: 0; transform-origin: 565px 285px; }

                    @keyframes showEq { 0%, 34% { opacity: 0; } 35%, 41% { opacity: 1; } 42%, 100% { opacity: 0; } }
                    @keyframes showRet { 0%, 41% { opacity: 0; } 42%, 64% { opacity: 1; } 65%, 100% { opacity: 0; } }

                    /* The flying "8" animation */
                    @keyframes returnFly {
                        0%, 41% { opacity: 0; transform: translate(0, 0) scale(1); }
                        42%, 45% { opacity: 1; transform: translate(0, 0) scale(1.4); }      /* Answer appears and grows */
                        46%, 55% { opacity: 1; transform: translate(0, -133px) scale(1); }   /* Flies up to Global Scope */
                        56%, 100% { opacity: 0; transform: translate(0, -133px) scale(1); }  /* Disappears into the slot */
                    }

                    /* Upward Data Transfer Arrow */
                    .return-arrow { animation: flashArrow 30s infinite; opacity: 0; }
                    @keyframes flashArrow { 0%, 45% { opacity: 0; } 46%, 55% { opacity: 1; } 56%, 100% { opacity: 0; } }

                    /* Global Scope Value Registration */
                    .result-slot { animation: slotGlow 30s infinite; }
                    .global-val { animation: showGlobalVal 30s infinite; opacity: 0; }

                    @keyframes slotGlow {
                        0%, 54% { stroke: #3E4451; fill: #181A1F; }
                        55%, 65% { stroke: #98C379; fill: rgba(152, 195, 121, 0.2); } /* Glows green when data caught */
                        66%, 100% { stroke: #E5C07B; fill: #181A1F; }
                    }
                    @keyframes showGlobalVal { 0%, 55% { opacity: 0; } 56%, 100% { opacity: 1; } }

                    /* Terminal Output */
                    .console-out { animation: showOut 30s infinite; opacity: 0; }
                    @keyframes showOut { 0%, 68% { opacity: 0; transform: translateY(-10px); } 70%, 100% { opacity: 1; transform: translateY(0); } }

                    /* Subtitle Presentation Control */
                    .sub1 { animation: s1 30s infinite; opacity: 0; }
                    .sub2 { animation: s2 30s infinite; opacity: 0; }
                    .sub3 { animation: s3 30s infinite; opacity: 0; }

                    @keyframes s1 { 0%, 33% { opacity: 1; } 34%, 100% { opacity: 0; } }
                    @keyframes s2 { 0%, 34% { opacity: 0; } 35%, 65% { opacity: 1; } 66%, 100% { opacity: 0; } }
                    @keyframes s3 { 0%, 66% { opacity: 0; } 67%, 97% { opacity: 1; } 98%, 100% { opacity: 0; } }
                `}</style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#C678DD" opacity="0.6" />

                {/* Header */}
                <text x="400" y="45" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Functions: Getting Data Out</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE EDITOR (Left Side) */}
                    <rect x="40" y="80" width="310" height="210" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />
                    <rect x="40" y="80" width="310" height="30" rx="10" fill="#21252B" />
                    <circle cx="60" cy="95" r="5" fill="#E06C75" />
                    <circle cx="80" cy="95" r="5" fill="#E5C07B" />
                    <circle cx="100" cy="95" r="5" fill="#98C379" />
                    <text x="120" y="100" className="font-ui" fontSize="12" fill="#8B92A5">script.py</text>

                    {/* Active Line Highlights */}
                    <rect x="42" y="200" width="306" height="30" fill="#61AFEF" className="hl-call" />
                    <rect x="42" y="150" width="306" height="30" fill="#61AFEF" className="hl-return" />
                    <rect x="42" y="230" width="306" height="30" fill="#61AFEF" className="hl-print" />

                    {/* Code Lines */}
                    <g fontSize="20" className="font-code">
                        {/* Definition */}
                        <text x="60" y="145">
                            <tspan fill="#C678DD">def</tspan>
                            <tspan fill="#61AFEF"> add</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">a</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#E06C75">b</tspan><tspan fill="#ABB2BF">):</tspan>
                        </text>

                        {/* Return Statement */}
                        <text x="90" y="172">
                            <tspan fill="#C678DD">return</tspan>
                            <tspan fill="#E06C75"> a</tspan><tspan fill="#56B6C2"> + </tspan><tspan fill="#E06C75">b</tspan>
                        </text>
                        {/* Visual Indentation line */}
                        <line x1="75" y1="155" x2="75" y2="175" stroke="#3E4451" strokeWidth="2" />

                        {/* Execution Call */}
                        <text x="60" y="222">
                            <tspan fill="#E06C75">result</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#61AFEF">add</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">5</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#D19A66">3</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Print Output */}
                        <text x="60" y="252">
                            <tspan fill="#56B6C2">print</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#E06C75">result</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>
                    </g>

                    {/* RIGHT SIDE (Scopes and Data Flow) */}
                    <g transform="translate(370, 0)">

                        {/* GLOBAL SCOPE BOX (Persistent) */}
                        <rect x="0" y="80" width="390" height="100" rx="10" fill="#21252B" stroke="#61AFEF" strokeWidth="2" />
                        <text x="195" y="105" className="font-ui" fontSize="14" fill="#61AFEF" fontWeight="700" textAnchor="middle">GLOBAL SCOPE (Main Script)</text>

                        {/* Variable Slot 'result' */}
                        <text x="70" y="152" className="font-code" fontSize="18" fill="#E06C75">result</text>
                        <text x="140" y="152" className="font-code" fontSize="18" fill="#56B6C2">=</text>
                        <rect className="result-slot" x="155" y="125" width="80" height="40" rx="6" />

                        {/* Stored Value (Appears at the end) */}
                        <text x="195" y="152" className="global-val font-code" fontSize="20" fill="#D19A66" textAnchor="middle" fontWeight="700">8</text>

                        {/* LOCAL SCOPE BOX (Appears only during execution) */}
                        <g className="loc-box">
                            <rect x="0" y="195" width="390" height="130" rx="10" fill="#181A1F" stroke="#E5C07B" strokeWidth="2" strokeDasharray="6 6" />
                            <text x="195" y="220" className="font-ui" fontSize="14" fill="#E5C07B" fontWeight="700" textAnchor="middle">LOCAL SCOPE: add(a, b)</text>

                            {/* Local Variables */}
                            <rect x="75" y="235" width="80" height="26" rx="4" fill="#282C34" />
                            <text x="115" y="253" className="font-code" fontSize="14" textAnchor="middle" fill="#E06C75">a<tspan fill="#ABB2BF"> = </tspan><tspan fill="#D19A66">5</tspan></text>

                            <rect x="235" y="235" width="80" height="26" rx="4" fill="#282C34" />
                            <text x="275" y="253" className="font-code" fontSize="14" textAnchor="middle" fill="#E06C75">b<tspan fill="#ABB2BF"> = </tspan><tspan fill="#D19A66">3</tspan></text>

                            {/* Math Calculation Phase */}
                            <text className="math-eq font-code" x="195" y="290" fontSize="20" textAnchor="middle" fill="#ABB2BF">
                                <tspan fill="#C678DD">return</tspan> <tspan fill="#D19A66">5</tspan> <tspan fill="#56B6C2">+</tspan> <tspan fill="#D19A66">3</tspan>
                            </text>

                            {/* Return Result & Payload Generation */}
                            <text className="return-text font-code" x="175" y="290" fontSize="20" textAnchor="end" fill="#C678DD">return </text>
                            <text className="payload-8 font-code" x="195" y="290" fontSize="20" textAnchor="middle" fontWeight="700" fill="#D19A66">8</text>
                        </g>

                        {/* Data Transfer Arrow (Connecting the boxes) */}
                        <g className="return-arrow">
                            <path d="M195 260 L195 180" stroke="#61AFEF" strokeWidth="3" strokeDasharray="6 6" />
                            <polygon points="195 170, 202 182, 188 182" fill="#61AFEF" />
                        </g>

                    </g>

                    {/* OUTPUT CONSOLE (Bottom Area) */}
                    <rect x="40" y="310" width="720" height="90" rx="8" fill="#1E1E1E" stroke="#000000" strokeWidth="2" />
                    <text x="60" y="335" className="font-code" fontSize="14" fill="#5C6370">Terminal Output:</text>

                    <g className="font-code console-out" fontSize="18">
                        <text x="60" y="365">
                            <tspan fill="#98C379">{`>`}</tspan> <tspan fill="#D19A66">8</tspan>
                        </text>
                    </g>

                    {/* EXPLANATORY SUBTITLES (Slide Presentation Style) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">

                        {/* Step 1: Execution Phase */}
                        <g className="sub1">
                            <text x="400" y="445" fill="#61AFEF" fontWeight="700">Step 1: Calling the Function</text>
                            <text x="400" y="475" fill="#8B92A5">When <tspan fill="#61AFEF" fontFamily="Fira Code">add(5, 3)</tspan> is called, Python pauses the main script and jumps into the local function.</text>
                        </g>

                        {/* Step 2: Return Phase */}
                        <g className="sub2">
                            <text x="400" y="445" fill="#C678DD" fontWeight="700">Step 2: The Return Statement</text>
                            <text x="400" y="475" fill="#8B92A5">The <tspan fill="#C678DD" fontFamily="Fira Code">return</tspan> keyword computes the answer and literally <tspan fill="#FFFFFF">throws the data OUT</tspan> of the function.</text>
                        </g>

                        {/* Step 3: Storing Phase */}
                        <g className="sub3">
                            <text x="400" y="445" fill="#E06C75" fontWeight="700">Step 3: Storing the Returned Data</text>
                            <text x="400" y="475" fill="#8B92A5">The main script catches the returned <tspan fill="#D19A66" fontFamily="Fira Code">8</tspan> and saves it in the <tspan fill="#E06C75" fontFamily="Fira Code">result</tspan> variable so it can be used later!</text>
                        </g>

                    </g>
                </g>
            </svg>
        </div>
    );
};

export default ReturnStatementAnimation;