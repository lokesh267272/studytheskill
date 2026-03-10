"use client";

import React from 'react';

const TupleAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of a Python tuple">
                <title>Understanding Python Tuples</title>
                <desc>An animation showing how Python tuples store elements sequentially and are immutable.</desc>

                <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                        /* Global Typography */
                        .font-ui { font-family: 'Inter', sans-serif; }
                        .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                        /* Scene Controller (15s Loop to accommodate the error scene) */
                        .scene { animation: sceneFade 15s infinite; }
                        @keyframes sceneFade {
                            0%, 94% { opacity: 1; }
                            96%, 100% { opacity: 0; }
                        }

                        /* Code Typing Animations */
                        .c-val1, .c-comma1, .c-val2, .c-comma2, .c-val3 { opacity: 0; }
                        
                        @keyframes showC1 { 0%, 13.2% { opacity: 0; } 13.3%, 100% { opacity: 1; } }
                        @keyframes showC2 { 0%, 26.5% { opacity: 0; } 26.6%, 100% { opacity: 1; } }
                        @keyframes showC3 { 0%, 39.9% { opacity: 0; } 40.0%, 100% { opacity: 1; } }

                        .c-val1 { animation: showC1 15s infinite; }
                        .c-comma1 { animation: showC2 15s infinite; }
                        .c-val2 { animation: showC2 15s infinite; }
                        .c-comma2 { animation: showC3 15s infinite; }
                        .c-val3 { animation: showC3 15s infinite; }

                        /* Dynamic Parenthesis Expansion */
                        @keyframes moveParen {
                            0%, 13.2% { transform: translateX(0px); }      /* Empty */
                            13.3%, 26.5% { transform: translateX(28px); }  /* After 10 */
                            26.6%, 39.9% { transform: translateX(154px); } /* After "hello" */
                            40.0%, 100% { transform: translateX(238px); }  /* After 3.14 */
                        }
                        .c-paren { animation: moveParen 15s infinite; }

                        /* Visual Memory Boxes (Slots) */
                        .vis-box { opacity: 0; transform-box: fill-box; transform-origin: center; }
                        
                        @keyframes box0Anim { 0%, 8% { opacity: 0; transform: translateY(20px); } 11%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes box1Anim { 0%, 21% { opacity: 0; transform: translateY(20px); } 24%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes box2Anim { 0%, 34% { opacity: 0; transform: translateY(20px); } 37%, 100% { opacity: 1; transform: translateY(0); } }

                        .vis0 { animation: box0Anim 15s infinite ease-out; }
                        .vis1 { animation: box1Anim 15s infinite ease-out; }
                        .vis2 { animation: box2Anim 15s infinite ease-out; }

                        /* Immutability Error Flash for Box 0 */
                        @keyframes strokeError {
                            0%, 82.9% { stroke: #C678DD; }   /* Normal Purple */
                            83%, 95% { stroke: #E06C75; }    /* Error Red */
                            96%, 100% { stroke: #C678DD; }
                        }
                        .box-stroke0 { animation: strokeError 15s infinite; }

                        /* Dropping Values into Slots */
                        .v-val { opacity: 0; }
                        
                        @keyframes drop0 { 0%, 13.2% { opacity: 0; transform: translateY(-30px); } 16%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes drop1 { 0%, 26.5% { opacity: 0; transform: translateY(-30px); } 29%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes drop2 { 0%, 39.9% { opacity: 0; transform: translateY(-30px); } 43%, 100% { opacity: 1; transform: translateY(0); } }

                        .v-val0 { animation: drop0 15s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .v-val1 { animation: drop1 15s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .v-val2 { animation: drop2 15s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }

                        /* Index Pointer Arrow */
                        @keyframes pointerMove {
                            0%, 52.9% { opacity: 0; transform: translateX(250px); }
                            53%, 61% { opacity: 1; transform: translateX(250px); }   /* Points to Index 0 */
                            63%, 71% { opacity: 1; transform: translateX(400px); }   /* Slides to Index 1 */
                            73%, 81% { opacity: 1; transform: translateX(550px); }   /* Slides to Index 2 */
                            83%, 94% { opacity: 1; transform: translateX(250px); }   /* Slides BACK to 0 for Error */
                            95%, 100% { opacity: 0; transform: translateX(250px); }  /* Fades out */
                        }
                        .pointer { animation: pointerMove 15s infinite ease-in-out; opacity: 0; }

                        /* Pointer Color Change on Error */
                        @keyframes pointerError {
                            0%, 82.9% { fill: #E5C07B; stroke: #E5C07B; }
                            83%, 95% { fill: #E06C75; stroke: #E06C75; }
                            96%, 100% { fill: #E5C07B; stroke: #E5C07B; }
                        }
                        .ptr-color { animation: pointerError 15s infinite; }

                        /* Bottom Access/Error Text */
                        .acc-text { opacity: 0; }
                        @keyframes showAcc0 { 0%, 52.9%, 63%, 100% { opacity: 0; } 53%, 62.9% { opacity: 1; } }
                        @keyframes showAcc1 { 0%, 62.9%, 73%, 100% { opacity: 0; } 63%, 72.9% { opacity: 1; } }
                        @keyframes showAcc2 { 0%, 72.9%, 83%, 100% { opacity: 0; } 73%, 82.9% { opacity: 1; } }
                        @keyframes showAccErr { 0%, 82.9%, 95%, 100% { opacity: 0; } 83%, 94.9% { opacity: 1; } }
                        
                        .acc-0 { animation: showAcc0 15s infinite; }
                        .acc-1 { animation: showAcc1 15s infinite; }
                        .acc-2 { animation: showAcc2 15s infinite; }
                        .acc-err { animation: showAccErr 15s infinite; }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Understanding Python Tuples</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">An ordered, <tspan fill="#E06C75" fontWeight="700">immutable</tspan> container defined by parentheses.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    <g fontSize="24" className="font-code">
                        {/* Base Declaration */}
                        <text y="156">
                            <tspan x="80" fill="#E06C75">my_tuple</tspan>
                            <tspan x="200" fill="#56B6C2">=</tspan>
                            <tspan x="225" fill="#C678DD">(</tspan>
                        </text>

                        {/* Animated Elements (Spacing = ~14px per char) */}
                        {/* Integer item */}
                        <text x="245" y="156" fill="#D19A66" className="c-val1">10</text>
                        <text x="273" y="156" fill="#ABB2BF" className="c-comma1">, </text>

                        {/* String item */}
                        <text x="301" y="156" fill="#98C379" className="c-val2">"hello"</text>
                        <text x="399" y="156" fill="#ABB2BF" className="c-comma2">, </text>

                        {/* Float item */}
                        <text x="427" y="156" fill="#D19A66" className="c-val3">3.14</text>

                        {/* Closing Parenthesis */}
                        <text x="245" y="156" fill="#C678DD" className="c-paren">)</text>
                    </g>

                    {/* VISUAL MEMORY REPRESENTATION */}
                    {/* Index 0 Slot */}
                    <g className="vis-box vis0">
                        <rect x="190" y="220" width="120" height="80" rx="24" fill="#2C313C" strokeWidth="3" className="box-stroke0" />
                        <text x="250" y="335" className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">Index 0</text>
                    </g>
                    <text x="250" y="270" className="font-code v-val0 v-val" fontSize="28" fill="#D19A66" textAnchor="middle">10</text>

                    {/* Index 1 Slot */}
                    <g className="vis-box vis1">
                        <rect x="340" y="220" width="120" height="80" rx="24" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="400" y="335" className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">Index 1</text>
                    </g>
                    <text x="400" y="270" className="font-code v-val1 v-val" fontSize="22" fill="#98C379" textAnchor="middle">"hello"</text>

                    {/* Index 2 Slot */}
                    <g className="vis-box vis2">
                        <rect x="490" y="220" width="120" height="80" rx="24" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="550" y="335" className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">Index 2</text>
                    </g>
                    <text x="550" y="270" className="font-code v-val2 v-val" fontSize="28" fill="#D19A66" textAnchor="middle">3.14</text>

                    {/* ACTIVE INDEX POINTER */}
                    <g className="pointer">
                        {/* Glowing arrow */}
                        <path d="M -16,365 L 16,365 L 0,345 Z" className="ptr-color" />
                        <line x1="0" y1="365" x2="0" y2="385" strokeWidth="6" strokeLinecap="round" className="ptr-color" />
                    </g>

                    {/* BOTTOM ACCESS EXPLANATION TEXT */}
                    <g className="font-code" fontSize="22" textAnchor="middle">
                        {/* State 0: Normal Access */}
                        <text x="400" y="440" className="acc-text acc-0">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_tuple</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">0</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#D19A66">  10</tspan>
                        </text>

                        {/* State 1: Normal Access */}
                        <text x="400" y="440" className="acc-text acc-1">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_tuple</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">1</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#98C379">  "hello"</tspan>
                        </text>

                        {/* State 2: Normal Access */}
                        <text x="400" y="440" className="acc-text acc-2">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_tuple</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">2</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#D19A66">  3.14</tspan>
                        </text>

                        {/* State 3: IMMUTABILITY ERROR */}
                        <text x="400" y="440" className="acc-text acc-err">
                            <tspan fill="#E06C75">my_tuple</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">0</tspan><tspan fill="#56B6C2">] = </tspan><tspan fill="#D19A66">99</tspan>
                            <tspan fill="#56B6C2">  ➔  </tspan>
                            <tspan fill="#E06C75">❌ TypeError: 'tuple' object does not support item assignment</tspan>
                        </text>
                    </g>

                </g>
            </svg>
        </div>
    );
};

export default TupleAnimation;