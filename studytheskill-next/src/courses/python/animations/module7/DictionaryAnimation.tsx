"use client";

import React from 'react';

const DictionaryAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of a Python dictionary">
                <title>Understanding Python Dictionaries</title>
                <desc>An animation showing how Python dictionaries use key-value mapping for data retrieval and modification.</desc>

                <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                        /* Global Typography */
                        .font-ui { font-family: 'Inter', sans-serif; }
                        .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                        /* Scene Controller (20s Loop - Slower and Smoother) */
                        .scene { animation: sceneFade 20s ease-in-out infinite; }
                        @keyframes sceneFade {
                            0%, 94% { opacity: 1; }
                            96%, 100% { opacity: 0; }
                        }

                        /* Code Typing Animations */
                        .c-k1, .c-v1, .c-comma, .c-k2, .c-v2 { opacity: 0; }

                        @keyframes showK1 { 0%, 9.9% { opacity: 0; } 10%, 100% { opacity: 1; } }
                        @keyframes showV1 { 0%, 14.9% { opacity: 0; } 15%, 100% { opacity: 1; } }
                        @keyframes showC { 0%, 19.9% { opacity: 0; } 20%, 100% { opacity: 1; } }
                        @keyframes showK2 { 0%, 24.9% { opacity: 0; } 25%, 100% { opacity: 1; } }
                        @keyframes showV2 { 0%, 29.9% { opacity: 0; } 30%, 100% { opacity: 1; } }

                        .c-k1 { animation: showK1 20s ease-in-out infinite; }
                        .c-v1 { animation: showV1 20s ease-in-out infinite; }
                        .c-comma { animation: showC 20s ease-in-out infinite; }
                        .c-k2 { animation: showK2 20s ease-in-out infinite; }
                        .c-v2 { animation: showV2 20s ease-in-out infinite; }

                        /* Dynamic Curly Brace Expansion */
                        @keyframes moveBrace {
                            0%, 9.9% { transform: translateX(0px); }       /* Empty { } */
                            10%, 19.9% { transform: translateX(110px); }   /* After Key 1 */
                            20%, 24.9% { transform: translateX(200px); }   /* After Value 1 & Comma */
                            25%, 29.9% { transform: translateX(280px); }   /* After Key 2 */
                            30%, 100% { transform: translateX(335px); }    /* After Value 2 */
                        }
                        .c-brace { animation: moveBrace 20s ease-in-out infinite; }

                        /* Visual Mapping Cards */
                        .card { opacity: 0; transform-origin: center; transform-box: fill-box; }

                        @keyframes card1Drop { 0%, 31.9% { opacity: 0; transform: translateY(20px); } 34%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes card2Drop { 0%, 36.9% { opacity: 0; transform: translateY(20px); } 39%, 100% { opacity: 1; transform: translateY(0); } }

                        .card1 { animation: card1Drop 20s ease-in-out infinite; }
                        .card2 { animation: card2Drop 20s ease-in-out infinite; }

                        /* Value Mutation Animation for "age" : 25 -> 26 */
                        .val-old, .val-new { transform-origin: center; transform-box: fill-box; }

                        @keyframes oldFadeOut {
                            0%, 75.9% { opacity: 1; transform: scale(1); }
                            76%, 100% { opacity: 0; transform: scale(0.5); }
                        }
                        @keyframes newFadeIn {
                            0%, 75.9% { opacity: 0; transform: scale(1.5); }
                            77%, 100% { opacity: 1; transform: scale(1); }
                        }
                        @keyframes highlightPulse {
                            0%, 75.9% { stroke: #E5C07B; }
                            76%, 82% { stroke: #98C379; stroke-width: 5; }
                            83%, 100% { stroke: #E5C07B; stroke-width: 3; }
                        }

                        .val-old { animation: oldFadeOut 20s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
                        .val-new { animation: newFadeIn 20s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
                        .card2-stroke { animation: highlightPulse 20s ease-in-out infinite; }

                        /* Interactive Pointer Animation */
                        @keyframes pointerMove {
                            0%, 41.9% { opacity: 0; transform: translate(180px, 345px); }
                            42%, 46% { opacity: 1; transform: translate(180px, 345px); }  /* Point to Key 1 */
                            48%, 59% { opacity: 1; transform: translate(300px, 345px); }  /* Slide to Val 1 */

                            61%, 65% { opacity: 1; transform: translate(460px, 345px); }  /* Point to Key 2 (Modifying) */
                            66%, 74% { opacity: 1; transform: translate(460px, 345px); }  /* Wait during modify text */
                            76%, 94% { opacity: 1; transform: translate(580px, 345px); }  /* Slide to Val 2 (Result) */
                            95%, 100% { opacity: 0; transform: translate(580px, 345px); } /* Fade Out */
                        }
                        .pointer { animation: pointerMove 20s ease-in-out infinite; opacity: 0; }

                        /* Bottom Explanation Text Sequencer */
                        .acc-text { opacity: 0; }
                        @keyframes showAcc0 { 0%, 41.9%, 60%, 100% { opacity: 0; } 42%, 59.9% { opacity: 1; } }
                        @keyframes showAcc1 { 0%, 60.9%, 75%, 100% { opacity: 0; } 61%, 74.9% { opacity: 1; } }
                        @keyframes showAcc2 { 0%, 75.9%, 95%, 100% { opacity: 0; } 76%, 94.9% { opacity: 1; } }

                        .acc-0 { animation: showAcc0 20s ease-in-out infinite; }
                        .acc-1 { animation: showAcc1 20s ease-in-out infinite; }
                        .acc-2 { animation: showAcc2 20s ease-in-out infinite; }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Understanding Python Dictionaries</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">A mutable collection of <tspan fill="#E5C07B" fontWeight="700">Key-Value</tspan> pairs, optimized for fast retrieval.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    <g fontSize="24" className="font-code">
                        {/* Base Declaration */}
                        <text y="156">
                            <tspan x="80" fill="#E06C75">my_dict</tspan>
                            <tspan x="190" fill="#56B6C2">=</tspan>
                            <tspan x="215" fill="#E5C07B">{'{'}</tspan>
                        </text>

                        {/* Animated Elements */}
                        {/* Key-Value Pair 1 */}
                        <text x="235" y="156" fill="#98C379" className="c-k1">"name"</text>
                        <text x="320" y="156" fill="#ABB2BF" className="c-k1">:</text>
                        <text x="345" y="156" fill="#98C379" className="c-v1">"Bob"</text>

                        {/* Comma */}
                        <text x="415" y="156" fill="#ABB2BF" className="c-comma">,</text>

                        {/* Key-Value Pair 2 */}
                        <text x="440" y="156" fill="#98C379" className="c-k2">"age"</text>
                        <text x="510" y="156" fill="#ABB2BF" className="c-k2">:</text>
                        <text x="535" y="156" fill="#D19A66" className="c-v2">25</text>

                        {/* Closing Brace */}
                        <text x="235" y="156" fill="#E5C07B" className="c-brace">{'}'}</text>
                    </g>

                    {/* VISUAL MAPPING CARDS */}
                    {/* Card 1: "name" -> "Bob" */}
                    <g className="card card1">
                        {/* Card Background */}
                        <rect x="110" y="210" width="260" height="90" rx="16" fill="#2C313C" stroke="#E5C07B" strokeWidth="3" />

                        {/* Key Box */}
                        <rect x="125" y="225" width="85" height="40" rx="8" fill="#181A1F" />
                        <text x="167" y="251" className="font-code" fontSize="16" fill="#98C379" textAnchor="middle">"name"</text>
                        <text x="167" y="285" className="font-code" fontSize="12" fill="#ABB2BF" textAnchor="middle">Key</text>

                        {/* Mapping Arrow */}
                        <text x="240" y="254" className="font-code" fontSize="24" fill="#56B6C2" textAnchor="middle">➔</text>

                        {/* Value Box */}
                        <rect x="270" y="225" width="85" height="40" rx="8" fill="#181A1F" />
                        <text x="312" y="251" className="font-code" fontSize="18" fill="#98C379" textAnchor="middle">"Bob"</text>
                        <text x="312" y="285" className="font-code" fontSize="12" fill="#ABB2BF" textAnchor="middle">Value</text>
                    </g>

                    {/* Card 2: "age" -> 25 (then 26) */}
                    <g className="card card2">
                        {/* Card Background */}
                        <rect x="410" y="210" width="260" height="90" rx="16" fill="#2C313C" strokeWidth="3" className="card2-stroke" />

                        {/* Key Box */}
                        <rect x="425" y="225" width="85" height="40" rx="8" fill="#181A1F" />
                        <text x="467" y="251" className="font-code" fontSize="16" fill="#98C379" textAnchor="middle">"age"</text>
                        <text x="467" y="285" className="font-code" fontSize="12" fill="#ABB2BF" textAnchor="middle">Key</text>

                        {/* Mapping Arrow */}
                        <text x="540" y="254" className="font-code" fontSize="24" fill="#56B6C2" textAnchor="middle">➔</text>

                        {/* Value Box */}
                        <rect x="570" y="225" width="85" height="40" rx="8" fill="#181A1F" />

                        {/* Old Value (25) */}
                        <text x="612" y="252" className="font-code val-old" fontSize="20" fill="#D19A66" textAnchor="middle">25</text>

                        {/* New Value (26) */}
                        <text x="612" y="252" className="font-code val-new" fontSize="20" fill="#D19A66" textAnchor="middle" fontWeight="700">26</text>

                        <text x="612" y="285" className="font-code" fontSize="12" fill="#ABB2BF" textAnchor="middle">Value</text>
                    </g>

                    {/* ACTIVE INDEX POINTER */}
                    <g className="pointer">
                        {/* Glowing arrow */}
                        <path d="M -16,365 L 16,365 L 0,345 Z" fill="#61AFEF" />
                        <line x1="0" y1="365" x2="0" y2="385" stroke="#61AFEF" strokeWidth="6" strokeLinecap="round" />
                    </g>

                    {/* BOTTOM ACCESS / MUTATION EXPLANATION TEXT */}
                    <g className="font-code" fontSize="22" textAnchor="middle">

                        {/* State 0: Key Lookup Access */}
                        <text x="400" y="440" className="acc-text acc-0">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_dict</tspan><tspan fill="#E5C07B">[</tspan><tspan fill="#98C379">"name"</tspan><tspan fill="#E5C07B">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#98C379">  "Bob"</tspan>
                        </text>

                        {/* State 1: Updating a Value by Key */}
                        <text x="400" y="440" className="acc-text acc-1">
                            <tspan fill="#E06C75">my_dict</tspan><tspan fill="#E5C07B">[</tspan><tspan fill="#98C379">"age"</tspan><tspan fill="#E5C07B">]</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#D19A66">26</tspan>
                        </text>
                        <text x="400" y="470" className="acc-text acc-1 font-ui" fontSize="14" fill="#8B92A5">
                            (Values are mutable and can be updated using their Key)
                        </text>

                        {/* State 2: Result of Update */}
                        <text x="400" y="440" className="acc-text acc-2">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_dict</tspan><tspan fill="#E5C07B">[</tspan><tspan fill="#98C379">"age"</tspan><tspan fill="#E5C07B">]</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#D19A66" fontWeight="700">  26</tspan>
                        </text>

                    </g>
                </g>
            </svg>
        </div>
    );
};

export default DictionaryAnimation;