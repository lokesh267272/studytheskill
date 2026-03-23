"use client";

import React from 'react';

const ListAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of a Python list">
                <title>Understanding Python Lists</title>
                <desc>An animation showing how Python lists store elements sequentially with indices.</desc>
                <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                        /* Global Typography */
                        .font-ui { font-family: 'Inter', sans-serif; }
                        .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                        /* Scene Controller */
                        .scene { animation: sceneFade 12s infinite; }
                        @keyframes sceneFade {
                            0%, 94% { opacity: 1; }
                            96%, 100% { opacity: 0; }
                        }

                        /* Code Typing Animations */
                        .c-val1, .c-comma1, .c-val2, .c-comma2, .c-val3 { opacity: 0; }

                        @keyframes showC1 { 0%, 14.9% { opacity: 0; } 15%, 100% { opacity: 1; } }
                        @keyframes showC2 { 0%, 34.9% { opacity: 0; } 35%, 100% { opacity: 1; } }
                        @keyframes showC3 { 0%, 54.9% { opacity: 0; } 55%, 100% { opacity: 1; } }

                        .c-val1 { animation: showC1 12s infinite; }
                        .c-comma1 { animation: showC2 12s infinite; }
                        .c-val2 { animation: showC2 12s infinite; }
                        .c-comma2 { animation: showC3 12s infinite; }
                        .c-val3 { animation: showC3 12s infinite; }

                        /* Dynamic Bracket Expansion */
                        @keyframes moveBracket {
                            0%, 14.9% { transform: translateX(0px); }     /* Empty */
                            15%, 34.9% { transform: translateX(28px); }    /* After 42 */
                            35%, 54.9% { transform: translateX(154px); }   /* After "apple" */
                            55%, 100% { transform: translateX(238px); }    /* After 3.14 */
                        }
                        .c-bracket { animation: moveBracket 12s infinite; }

                        /* Visual Memory Boxes (Slots) */
                        .vis-box { opacity: 0; transform-box: fill-box; transform-origin: center; }

                        @keyframes box0Anim { 0%, 9% { opacity: 0; transform: translateY(20px); } 12%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes box1Anim { 0%, 29% { opacity: 0; transform: translateY(20px); } 32%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes box2Anim { 0%, 49% { opacity: 0; transform: translateY(20px); } 52%, 100% { opacity: 1; transform: translateY(0); } }

                        .vis0 { animation: box0Anim 12s infinite ease-out; }
                        .vis1 { animation: box1Anim 12s infinite ease-out; }
                        .vis2 { animation: box2Anim 12s infinite ease-out; }

                        /* Dropping Values into Slots */
                        .v-val { opacity: 0; }

                        @keyframes drop0 { 0%, 14% { opacity: 0; transform: translateY(-30px); } 18%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes drop1 { 0%, 34% { opacity: 0; transform: translateY(-30px); } 38%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes drop2 { 0%, 54% { opacity: 0; transform: translateY(-30px); } 58%, 100% { opacity: 1; transform: translateY(0); } }

                        .v-val0 { animation: drop0 12s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .v-val1 { animation: drop1 12s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .v-val2 { animation: drop2 12s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }

                        /* Index Pointer Arrow */
                        @keyframes pointerMove {
                            0%, 63% { opacity: 0; transform: translateX(250px); }
                            65%, 71% { opacity: 1; transform: translateX(250px); } /* Points to Index 0 */
                            73%, 81% { opacity: 1; transform: translateX(400px); } /* Slides to Index 1 */
                            83%, 91% { opacity: 1; transform: translateX(550px); } /* Slides to Index 2 */
                            93%, 100% { opacity: 0; transform: translateX(550px); } /* Fades out */
                        }
                        .pointer { animation: pointerMove 12s infinite ease-in-out; opacity: 0; }

                        /* Bottom Access Text */
                        .acc-text { opacity: 0; }
                        @keyframes showAcc0 { 0%, 64%, 72%, 100% { opacity: 0; } 65%, 71% { opacity: 1; } }
                        @keyframes showAcc1 { 0%, 72%, 82%, 100% { opacity: 0; } 73%, 81% { opacity: 1; } }
                        @keyframes showAcc2 { 0%, 82%, 92%, 100% { opacity: 0; } 83%, 91% { opacity: 1; } }

                        .acc-0 { animation: showAcc0 12s infinite; }
                        .acc-1 { animation: showAcc1 12s infinite; }
                        .acc-2 { animation: showAcc2 12s infinite; }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Understanding Python Lists</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">An ordered, mutable container that can hold mixed data types.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    <g fontSize="24" className="font-code">
                        {/* Base Declaration */}
                        <text y="156">
                            <tspan x="80" fill="#E06C75">my_list</tspan>
                            <tspan x="185" fill="#56B6C2">=</tspan>
                            <tspan x="210" fill="#ABB2BF">[</tspan>
                        </text>

                        {/* Animated Elements (Spacing = ~14px per char) */}
                        {/* Integer item */}
                        <text x="230" y="156" fill="#D19A66" className="c-val1">42</text>
                        <text x="258" y="156" fill="#ABB2BF" className="c-comma1">, </text>

                        {/* String item */}
                        <text x="286" y="156" fill="#98C379" className="c-val2">"apple"</text>
                        <text x="384" y="156" fill="#ABB2BF" className="c-comma2">, </text>

                        {/* Float item */}
                        <text x="412" y="156" fill="#D19A66" className="c-val3">3.14</text>

                        {/* Closing Bracket */}
                        <text x="230" y="156" fill="#ABB2BF" className="c-bracket">]</text>
                    </g>

                    {/* VISUAL MEMORY REPRESENTATION */}
                    {/* Index 0 Slot */}
                    <g className="vis-box vis0">
                        <rect x="190" y="220" width="120" height="80" rx="12" fill="#2C313C" stroke="#61AFEF" strokeWidth="3" />
                        <text x="250" y="335" className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">Index 0</text>
                    </g>
                    <text x="250" y="270" className="font-code v-val0 v-val" fontSize="28" fill="#D19A66" textAnchor="middle">42</text>

                    {/* Index 1 Slot */}
                    <g className="vis-box vis1">
                        <rect x="340" y="220" width="120" height="80" rx="12" fill="#2C313C" stroke="#61AFEF" strokeWidth="3" />
                        <text x="400" y="335" className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">Index 1</text>
                    </g>
                    <text x="400" y="270" className="font-code v-val1 v-val" fontSize="22" fill="#98C379" textAnchor="middle">"apple"</text>

                    {/* Index 2 Slot */}
                    <g className="vis-box vis2">
                        <rect x="490" y="220" width="120" height="80" rx="12" fill="#2C313C" stroke="#61AFEF" strokeWidth="3" />
                        <text x="550" y="335" className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">Index 2</text>
                    </g>
                    <text x="550" y="270" className="font-code v-val2 v-val" fontSize="28" fill="#D19A66" textAnchor="middle">3.14</text>

                    {/* ACTIVE INDEX POINTER */}
                    <g className="pointer">
                        {/* Glowing arrow */}
                        <path d="M -16,365 L 16,365 L 0,345 Z" fill="#E5C07B" />
                        <line x1="0" y1="365" x2="0" y2="385" stroke="#E5C07B" strokeWidth="6" strokeLinecap="round" />
                    </g>

                    {/* BOTTOM ACCESS EXPLANATION TEXT */}
                    <g className="font-code" fontSize="22" textAnchor="middle">
                        {/* State 0 */}
                        <text x="400" y="440" className="acc-text acc-0">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_list</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">0</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#D19A66">  42</tspan>
                        </text>

                        {/* State 1 */}
                        <text x="400" y="440" className="acc-text acc-1">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_list</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">1</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#98C379">  "apple"</tspan>
                        </text>

                        {/* State 2 */}
                        <text x="400" y="440" className="acc-text acc-2">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_list</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">2</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#D19A66">  3.14</tspan>
                        </text>
                    </g>

                </g>
            </svg>
        </div>
    );
};

export default ListAnimation;