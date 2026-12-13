"use client";

import React from 'react';

const SetAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of a Python set">
                <title>Understanding Python Sets</title>
                <desc>An animation showing how Python sets deduplicate items and are unordered.</desc>

                <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                        /* Global Typography */
                        .font-ui { font-family: 'Inter', sans-serif; }
                        .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                        /* Scene Controller (15s Loop) */
                        .scene { animation: sceneFade 15s infinite; }
                        @keyframes sceneFade {
                            0%, 94% { opacity: 1; }
                            96%, 100% { opacity: 0; }
                        }

                        /* Code Typing Animations */
                        .c-val1, .c-comma1, .c-val2, .c-comma2, .c-val3 { opacity: 0; }

                        @keyframes showC1 { 0%, 9.9% { opacity: 0; } 10%, 100% { opacity: 1; } }
                        @keyframes showC2 { 0%, 24.9% { opacity: 0; } 25%, 100% { opacity: 1; } }
                        @keyframes showC3 { 0%, 39.9% { opacity: 0; } 40%, 100% { opacity: 1; } }

                        .c-val1 { animation: showC1 15s infinite; }
                        .c-comma1 { animation: showC2 15s infinite; }
                        .c-val2 { animation: showC2 15s infinite; }
                        .c-comma2 { animation: showC3 15s infinite; }
                        .c-val3 { animation: showC3 15s infinite; }

                        /* Dynamic Curly Brace Expansion */
                        @keyframes moveBrace {
                            0%, 9.9% { transform: translateX(0px); }       /* Empty { } */
                            10%, 24.9% { transform: translateX(28px); }    /* After 42 */
                            25%, 39.9% { transform: translateX(154px); }   /* After "apple" */
                            40%, 100% { transform: translateX(210px); }    /* After second 42 */
                        }
                        .c-brace { animation: moveBrace 15s infinite; }

                        /* Visual Memory Pool (Unordered representation) */
                        @keyframes poolFade { 0%, 4% { opacity: 0; } 8%, 100% { opacity: 1; } }
                        .pool-appear { animation: poolFade 15s infinite ease-out; }

                        @keyframes poolError {
                            0%, 73.9% { stroke: #56B6C2; stroke-dasharray: 8 8; fill: #282C34; }
                            74%, 94% { stroke: #E06C75; stroke-dasharray: 12 0; fill: rgba(224, 108, 117, 0.08); }
                            95%, 100% { stroke: #56B6C2; stroke-dasharray: 8 8; fill: #282C34; }
                        }
                        .pool-stroke { animation: poolError 15s infinite; }

                        /* Dropping Unique Values into the Pool */
                        .v-val { opacity: 0; }

                        @keyframes drop0 { 0%, 9.9% { opacity: 0; transform: translateY(-30px); } 13%, 100% { opacity: 1; transform: translateY(0); } }
                        @keyframes drop1 { 0%, 24.9% { opacity: 0; transform: translateY(-30px); } 28%, 100% { opacity: 1; transform: translateY(0); } }

                        .vis0 { animation: drop0 15s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .vis1 { animation: drop1 15s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }

                        /* Dropping & Deduplicating the Second '42' */
                        @keyframes dropDup {
                            0%, 39.9% { opacity: 0; transform: translate(0px, 0px) scale(1); }
                            40% { opacity: 1; transform: translate(0px, 0px) scale(1); }
                            46% { opacity: 1; transform: translate(-127px, 112px) scale(1); } /* Fly to existing 42 */
                            50% { opacity: 0; transform: translate(-127px, 112px) scale(1.8); } /* Pop & vanish */
                            100% { opacity: 0; }
                        }
                        .ghost-dup { animation: dropDup 15s infinite ease-in; }

                        /* Pulse effect on existing item when duplicate is absorbed */
                        @keyframes pulseCircle {
                            0%, 45.9% { stroke-width: 2; r: 40; stroke: #D19A66; fill: #2C313C; }
                            46%, 50% { stroke-width: 6; r: 45; stroke: #E5C07B; fill: #3E4451; }
                            51%, 100% { stroke-width: 2; r: 40; stroke: #D19A66; fill: #2C313C; }
                        }
                        .vis-circle1 { animation: pulseCircle 15s infinite; }

                        /* Index Error Visual [0] ❌ */
                        @keyframes idxErr {
                            0%, 73.9%, 95%, 100% { opacity: 0; transform: scale(0.5); }
                            75%, 94% { opacity: 1; transform: scale(1); }
                        }
                        .idx-err { animation: idxErr 15s infinite cubic-bezier(0.34, 1.56, 0.64, 1); transform-origin: center; transform-box: fill-box; }

                        /* Bottom Access/Error Text */
                        .acc-text { opacity: 0; }
                        @keyframes showAcc0 { 0%, 52.9%, 73%, 100% { opacity: 0; } 53%, 72.9% { opacity: 1; } }
                        @keyframes showAccErr { 0%, 73.9%, 95%, 100% { opacity: 0; } 74%, 94.9% { opacity: 1; } }

                        .acc-0 { animation: showAcc0 15s infinite; }
                        .acc-err { animation: showAccErr 15s infinite; }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Understanding Python Sets</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">An <tspan fill="#E06C75" fontWeight="700">unordered</tspan> collection of <tspan fill="#E5C07B" fontWeight="700">unique</tspan> elements. Use set() for an empty set.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    <g fontSize="24" className="font-code">
                        {/* Base Declaration */}
                        <text y="156">
                            <tspan x="80" fill="#E06C75">my_set</tspan>
                            <tspan x="180" fill="#56B6C2">=</tspan>
                            <tspan x="205" fill="#56B6C2">{'{'}</tspan>
                        </text>

                        {/* Animated Elements (Spacing = ~14px per char) */}
                        {/* Integer item */}
                        <text x="225" y="156" fill="#D19A66" className="c-val1">42</text>
                        <text x="253" y="156" fill="#ABB2BF" className="c-comma1">, </text>

                        {/* String item */}
                        <text x="281" y="156" fill="#98C379" className="c-val2">"apple"</text>
                        <text x="379" y="156" fill="#ABB2BF" className="c-comma2">, </text>

                        {/* Duplicate item (Intentional) */}
                        <text x="407" y="156" fill="#D19A66" className="c-val3">42</text>

                        {/* Closing Brace */}
                        <text x="225" y="156" fill="#56B6C2" className="c-brace">{'}'}</text>
                    </g>

                    {/* VISUAL MEMORY "POOL" */}
                    {/* The unordered container */}
                    <g className="pool-appear">
                        <rect x="180" y="210" width="440" height="120" rx="60" strokeWidth="3" className="pool-stroke" />
                        <text x="400" y="360" className="font-ui" fontSize="14" fill="#61AFEF" textAnchor="middle" fontWeight="600" opacity="0.8">Unordered Set Pool</text>
                    </g>

                    {/* Unique Item 1: 42 */}
                    <g className="vis0">
                        <circle cx="280" cy="270" r="40" className="vis-circle1" />
                        <text x="280" y="278" className="font-code v-val" fontSize="28" fill="#D19A66" textAnchor="middle">42</text>
                    </g>

                    {/* Unique Item 2: "apple" */}
                    <g className="vis1">
                        <circle cx="520" cy="270" r="45" fill="#2C313C" stroke="#98C379" strokeWidth="2" />
                        <text x="520" y="276" className="font-code v-val" fontSize="22" fill="#98C379" textAnchor="middle">"apple"</text>
                    </g>

                    {/* Ghost Duplicate 42 that animates down and gets absorbed */}
                    <text x="407" y="156" className="font-code ghost-dup" fontSize="24" fill="#D19A66">42</text>

                    {/* ERROR VISUAL FOR INDEXING */}
                    <g className="idx-err">
                        {/* Giant [0] struck through */}
                        <text x="400" y="280" fontSize="44" fill="#E06C75" textAnchor="middle" className="font-code">[0]</text>
                        <line x1="360" y1="245" x2="440" y2="295" stroke="#E06C75" strokeWidth="6" strokeLinecap="round" />
                        <line x1="440" y1="245" x2="360" y2="295" stroke="#E06C75" strokeWidth="6" strokeLinecap="round" />
                    </g>

                    {/* BOTTOM ACCESS/ERROR EXPLANATION TEXT */}
                    <g className="font-code" fontSize="22" textAnchor="middle">

                        {/* State 0: Normal Print (Shows Deduplication) */}
                        <text x="400" y="430" className="acc-text acc-0">
                            <tspan fill="#ABB2BF">print(</tspan>
                            <tspan fill="#E06C75">my_set</tspan>
                            <tspan fill="#ABB2BF">)  </tspan>
                            <tspan fill="#56B6C2">➔</tspan>
                            <tspan fill="#56B6C2">  {'{'}</tspan><tspan fill="#D19A66">42</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#98C379">"apple"</tspan><tspan fill="#56B6C2">{'}'}</tspan>
                        </text>
                        <text x="400" y="460" className="acc-text acc-0 font-ui" fontSize="14" fill="#8B92A5">
                            (Notice the duplicate '42' was automatically removed)
                        </text>

                        {/* State 1: UNORDERED INDEX ERROR */}
                        <text x="400" y="440" className="acc-text acc-err">
                            <tspan fill="#E06C75">my_set</tspan><tspan fill="#56B6C2">[</tspan><tspan fill="#D19A66">0</tspan><tspan fill="#56B6C2">]</tspan>
                            <tspan fill="#56B6C2">  ➔  </tspan>
                            <tspan fill="#E06C75">❌ TypeError: 'set' object is not subscriptable</tspan>
                        </text>

                    </g>
                </g>
            </svg>
        </div>
    );
};

export default SetAnimation;