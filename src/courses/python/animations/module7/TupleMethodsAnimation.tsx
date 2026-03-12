"use client";

import React from 'react';

const TupleMethodsAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of Python tuple methods">
                <title>Common Python Tuple Methods</title>
                <desc>An animation showing the only two tuple methods: count() and index().</desc>

                <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                        /* Global Typography */
                        .font-ui { font-family: 'Inter', sans-serif; }
                        .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                        /* Scene Fade & Progress Loop (15 seconds total) */
                        .scene { animation: sceneFade 15s infinite; }
                        @keyframes sceneFade {
                            0%, 96% { opacity: 1; }
                            98%, 100% { opacity: 0; }
                        }
                        .progress-bar { animation: progress 15s linear infinite; }
                        @keyframes progress { 0% { width: 0; } 100% { width: 800px; } }

                        /* Step Sequencer (3 Phases) */
                        .step0 { animation: s0 15s infinite; opacity: 0; }
                        .step1 { animation: s1 15s infinite; opacity: 0; }
                        .step2 { animation: s2 15s infinite; opacity: 0; }

                        @keyframes s0 { 0%, 30% { opacity: 1; } 32%, 100% { opacity: 0; } }
                        @keyframes s1 { 0%, 31% { opacity: 0; } 33%, 63% { opacity: 1; } 65%, 100% { opacity: 0; } }
                        @keyframes s2 { 0%, 64% { opacity: 0; } 66%, 96% { opacity: 1; } 98%, 100% { opacity: 0; } }

                        /* Memory Slots base styles */
                        .box { transform-origin: center; transform-box: fill-box; }

                        /* .count(10) Highlight Animations */
                        .hl-count1 { animation: countPulse1 15s infinite; }
                        .hl-count2 { animation: countPulse2 15s infinite; }
                        .ans-count { animation: showAnsCount 15s infinite; opacity: 0; }

                        @keyframes countPulse1 {
                            0%, 36% { stroke: #C678DD; transform: scale(1); stroke-width: 3; }
                            38%, 63% { stroke: #98C379; transform: scale(1.08); stroke-width: 5; }
                            65%, 100% { stroke: #C678DD; transform: scale(1); stroke-width: 3; }
                        }
                        @keyframes countPulse2 {
                            0%, 42% { stroke: #C678DD; transform: scale(1); stroke-width: 3; }
                            44%, 63% { stroke: #98C379; transform: scale(1.08); stroke-width: 5; }
                            65%, 100% { stroke: #C678DD; transform: scale(1); stroke-width: 3; }
                        }
                        @keyframes showAnsCount {
                            0%, 46% { opacity: 0; transform: translateX(-10px); }
                            48%, 63% { opacity: 1; transform: translateX(0); }
                            65%, 100% { opacity: 0; }
                        }

                        /* .index(30) Scanning & Highlight Animations */
                        .hl-idx { animation: idxPulse 15s infinite; }
                        .ans-idx { animation: showAnsIdx 15s infinite; opacity: 0; }
                        .pointer { animation: pointerScan 15s infinite; opacity: 0; }

                        @keyframes idxPulse {
                            0%, 78% { stroke: #C678DD; transform: scale(1); stroke-width: 3; }
                            80%, 96% { stroke: #61AFEF; transform: scale(1.08); stroke-width: 5; }
                            98%, 100% { stroke: #C678DD; transform: scale(1); stroke-width: 3; }
                        }
                        @keyframes pointerScan {
                            0%, 65% { opacity: 0; transform: translate(205px, 345px); }
                            67%, 70% { opacity: 1; transform: translate(205px, 345px); } /* Scan Idx 0 */
                            71%, 74% { opacity: 1; transform: translate(335px, 345px); } /* Scan Idx 1 */
                            75%, 78% { opacity: 1; transform: translate(465px, 345px); } /* Scan Idx 2 */
                            79%, 96% { opacity: 1; transform: translate(595px, 345px); } /* Found at Idx 3 */
                            98%, 100% { opacity: 0; transform: translate(595px, 345px); }
                        }
                        @keyframes pointerColor {
                            0%, 78% { fill: #ABB2BF; stroke: #ABB2BF; }
                            80%, 100% { fill: #61AFEF; stroke: #61AFEF; }
                        }
                        @keyframes showAnsIdx {
                            0%, 80% { opacity: 0; transform: translateX(-10px); }
                            82%, 96% { opacity: 1; transform: translateX(0); }
                            98%, 100% { opacity: 0; }
                        }

                        .ptr-path { animation: pointerColor 15s infinite; }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#C678DD" opacity="0.6" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Python Tuple Methods</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">Because tuples are <tspan fill="#E06C75" fontWeight="700">immutable</tspan>, they only have two methods (for searching).</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK CONTAINER */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    {/* CODE SNIPPETS */}
                    <g fontSize="24">
                        {/* Step 0: Initial Tuple */}
                        <text className="step0 font-code" x="250" y="156">
                            <tspan fill="#E06C75">nums</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#C678DD">(</tspan>
                            <tspan fill="#D19A66">10</tspan><tspan fill="#ABB2BF">, </tspan>
                            <tspan fill="#D19A66">20</tspan><tspan fill="#ABB2BF">, </tspan>
                            <tspan fill="#D19A66">10</tspan><tspan fill="#ABB2BF">, </tspan>
                            <tspan fill="#D19A66">30</tspan>
                            <tspan fill="#C678DD">)</tspan>
                        </text>

                        {/* Step 1: Count */}
                        <text className="step1 font-code" x="260" y="156">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">nums</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#C678DD">count</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">10</tspan><tspan fill="#ABB2BF">))</tspan>
                            <tspan className="ans-count" fill="#98C379">  ➔  2</tspan>
                        </text>

                        {/* Step 2: Index */}
                        <text className="step2 font-code" x="260" y="156">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">nums</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#C678DD">index</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">30</tspan><tspan fill="#ABB2BF">))</tspan>
                            <tspan className="ans-idx" fill="#61AFEF">  ➔  3</tspan>
                        </text>
                    </g>

                    {/* VISUAL MEMORY LIST CONTAINER */}
                    {/* Indices Labels */}
                    <g className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">
                        <text x="205" y="330">Index 0</text>
                        <text x="335" y="330">Index 1</text>
                        <text x="465" y="330">Index 2</text>
                        <text x="595" y="330">Index 3</text>
                    </g>

                    {/* Memory Slots / Boxes (Using rx=24 for "Tuple" visual style) */}
                    {/* Index 0: 10 */}
                    <g className="box" transform="translate(155, 210)">
                        <rect className="hl-count1" width="100" height="80" rx="24" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">10</text>
                    </g>

                    {/* Index 1: 20 */}
                    <g className="box" transform="translate(285, 210)">
                        <rect width="100" height="80" rx="24" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">20</text>
                    </g>

                    {/* Index 2: 10 */}
                    <g className="box" transform="translate(415, 210)">
                        <rect className="hl-count2" width="100" height="80" rx="24" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">10</text>
                    </g>

                    {/* Index 3: 30 */}
                    <g className="box" transform="translate(545, 210)">
                        <rect className="hl-idx" width="100" height="80" rx="24" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">30</text>
                    </g>

                    {/* SCANNER POINTER (For .index method) */}
                    <g className="pointer">
                        {/* Glowing arrow */}
                        <path d="M -16,365 L 16,365 L 0,345 Z" className="ptr-path" />
                        <line x1="0" y1="365" x2="0" y2="385" strokeWidth="6" strokeLinecap="round" className="ptr-path" />
                    </g>


                    {/* BOTTOM EXPLANATIONS */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">
                        {/* Step 0 */}
                        <g className="step0">
                            <text x="400" y="420" fill="#E5C07B" fontWeight="700">Initial Tuple State</text>
                            <text x="400" y="450" fill="#8B92A5">We start with a tuple containing <tspan fill="#FFFFFF">duplicate</tspan> values.</text>
                        </g>

                        {/* Step 1 */}
                        <g className="step1">
                            <text x="400" y="420" fill="#C678DD" fontWeight="700">.count( value )</text>
                            <text x="400" y="450" fill="#8B92A5">Scans the entire tuple and returns the <tspan fill="#FFFFFF">total number of times</tspan> a value appears.</text>
                        </g>

                        {/* Step 2 */}
                        <g className="step2">
                            <text x="400" y="420" fill="#C678DD" fontWeight="700">.index( value )</text>
                            <text x="400" y="450" fill="#8B92A5">Searches left-to-right and returns the <tspan fill="#FFFFFF">index position</tspan> of the first match.</text>
                        </g>
                    </g>

                </g>
            </svg>
        </div>
    );
};

export default TupleMethodsAnimation;