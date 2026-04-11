"use client";

import React from 'react';

const DictionaryMethodsAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of Python dictionary methods">
                <title>Common Python Dictionary Methods</title>
                <desc>An animation showing how update, get, pop, and clear modify and access dictionary key-value pairs.</desc>

                <style>
                    {`
                        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@400;600;700&display=swap');

                        /* Global Typography */
                        .font-ui { font-family: 'Inter', sans-serif; }
                        .font-code { font-family: 'Fira Code', monospace; font-weight: 600; }

                        /* Scene Fade & Progress Loop (25 seconds total) */
                        .scene { animation: sceneFade 25s infinite; }
                        @keyframes sceneFade {
                            0%, 96% { opacity: 1; }
                            98%, 100% { opacity: 0; }
                        }
                        .progress-bar { animation: progress 25s linear infinite; }
                        @keyframes progress { 0% { width: 0; } 100% { width: 800px; } }

                        /* Step Sequencer (5 Phases) */
                        .step0 { animation: s0 25s infinite; opacity: 0; }
                        .step1 { animation: s1 25s infinite; opacity: 0; }
                        .step2 { animation: s2 25s infinite; opacity: 0; }
                        .step3 { animation: s3 25s infinite; opacity: 0; }
                        .step4 { animation: s4 25s infinite; opacity: 0; }

                        @keyframes s0 { 0%, 15% { opacity: 1; } 16%, 100% { opacity: 0; } }
                        @keyframes s1 { 0%, 15% { opacity: 0; } 16%, 35% { opacity: 1; } 36%, 100% { opacity: 0; } }
                        @keyframes s2 { 0%, 35% { opacity: 0; } 36%, 55% { opacity: 1; } 56%, 100% { opacity: 0; } }
                        @keyframes s3 { 0%, 55% { opacity: 0; } 56%, 75% { opacity: 1; } 76%, 100% { opacity: 0; } }
                        @keyframes s4 { 0%, 75% { opacity: 0; } 76%, 96% { opacity: 1; } 97%, 100% { opacity: 0; } }

                        /* Dictionary Container Box */
                        .dict-box { animation: dictPulse 25s infinite; }
                        @keyframes dictPulse {
                            0%, 75% { stroke: #E5C07B; opacity: 0.6; }
                            76%, 96% { stroke: #E06C75; opacity: 0.2; } /* Fades/Red on clear() */
                            98%, 100% { stroke: #E5C07B; opacity: 0.6; }
                        }

                        /* Card 1: "name" -> "Bob" (Starts visible, popped at Step 3) */
                        .card1 { animation: card1Anim 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); transform-origin: center; transform-box: fill-box; }
                        .card1-bg { animation: card1Flash 25s infinite; }

                        @keyframes card1Anim {
                            0%, 55% { opacity: 1; transform: scale(1); }
                            56%, 58% { opacity: 1; transform: scale(1.05); } /* Pop anticipation */
                            59%, 100% { opacity: 0; transform: scale(0); } /* Shrunk & Gone */
                        }
                        @keyframes card1Flash {
                            0%, 55% { stroke: #E5C07B; fill: #2C313C; stroke-width: 3; }
                            56%, 58% { stroke: #E06C75; fill: rgba(224, 108, 117, 0.2); stroke-width: 5; } /* Red Flash on Pop */
                            59%, 100% { stroke: #E5C07B; fill: #2C313C; stroke-width: 3; }
                        }

                        /* Card 2: "age" -> 25 (Updated at Step 1, Cleared at Step 4) */
                        .card2 { animation: card2Anim 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); transform-origin: center; transform-box: fill-box; opacity: 0; }
                        .card2-bg { animation: card2Highlight 25s infinite; }

                        @keyframes card2Anim {
                            0%, 15% { opacity: 0; transform: translateY(-30px) scale(0.8); }
                            18%, 75% { opacity: 1; transform: translateY(0) scale(1); } /* Drops in */
                            76%, 78% { opacity: 1; transform: scale(1.05); } /* Clear anticipation */
                            79%, 100% { opacity: 0; transform: scale(0); } /* Cleared */
                        }
                        @keyframes card2Highlight {
                            0%, 35% { stroke: #E5C07B; stroke-width: 3; }
                            38%, 53% { stroke: #61AFEF; stroke-width: 5; } /* Highlighted during .get() */
                            55%, 100% { stroke: #E5C07B; stroke-width: 3; }
                        }

                        /* Pointer Animation (Used for .get() in Step 2) */
                        .pointer { animation: pointerGet 25s infinite ease-in-out; opacity: 0; }
                        @keyframes pointerGet {
                            0%, 35% { opacity: 0; transform: translate(460px, 345px); }
                            38%, 42% { opacity: 1; transform: translate(460px, 345px); } /* Point to Key "age" */
                            45%, 53% { opacity: 1; transform: translate(580px, 345px); } /* Slide to Value 25 */
                            55%, 100% { opacity: 0; transform: translate(580px, 345px); }
                        }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#E5C07B" opacity="0.6" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Python Dictionary Methods</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">Modifying and accessing <tspan fill="#E5C07B">Key-Value</tspan> mappings.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK CONTAINER */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    {/* CODE SNIPPETS (Controlled by Opacity Step Sequencer) */}
                    <g fontSize="24">
                        {/* Step 0: Initial Dict */}
                        <text className="step0 font-code" x="240" y="156">
                            <tspan fill="#E06C75">my_dict</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#E5C07B">{'{'}</tspan><tspan fill="#98C379">"name"</tspan><tspan fill="#ABB2BF">: </tspan><tspan fill="#98C379">"Bob"</tspan><tspan fill="#E5C07B">{'}'}</tspan>
                        </text>

                        {/* Step 1: Update */}
                        <text className="step1 font-code" x="220" y="156">
                            <tspan fill="#E06C75">my_dict</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">update</tspan><tspan fill="#ABB2BF">({'{'}</tspan><tspan fill="#98C379">"age"</tspan><tspan fill="#ABB2BF">: </tspan><tspan fill="#D19A66">25</tspan><tspan fill="#ABB2BF">{'}'})</tspan>
                        </text>

                        {/* Step 2: Get */}
                        <text className="step2 font-code" x="245" y="156">
                            <tspan fill="#ABB2BF">print(</tspan><tspan fill="#E06C75">my_dict</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">get</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#98C379">"age"</tspan><tspan fill="#ABB2BF">))</tspan>
                            <tspan fill="#61AFEF"> ➔ </tspan><tspan fill="#D19A66">25</tspan>
                        </text>

                        {/* Step 3: Pop */}
                        <text className="step3 font-code" x="270" y="156">
                            <tspan fill="#E06C75">my_dict</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">pop</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#98C379">"name"</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Step 4: Clear */}
                        <text className="step4 font-code" x="300" y="156">
                            <tspan fill="#E06C75">my_dict</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">clear</tspan><tspan fill="#ABB2BF">()</tspan>
                        </text>
                    </g>

                    {/* VISUAL DICTIONARY CONTAINER */}
                    <g className="dict-box">
                        <rect x="80" y="195" width="640" height="120" rx="20" fill="none" strokeWidth="3" strokeDasharray="10 10" />
                        <text x="140" y="215" className="font-ui" fontSize="14" fill="#E5C07B" fontWeight="600">my_dict Container</text>
                    </g>

                    {/* VISUAL MAPPING CARDS */}
                    {/* Card 1: "name" -> "Bob" */}
                    <g className="card1">
                        {/* Card Background */}
                        <rect className="card1-bg" x="110" y="210" width="260" height="90" rx="16" />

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

                    {/* Card 2: "age" -> 25 */}
                    <g className="card2">
                        {/* Card Background */}
                        <rect className="card2-bg" x="410" y="210" width="260" height="90" rx="16" fill="#2C313C" />

                        {/* Key Box */}
                        <rect x="425" y="225" width="85" height="40" rx="8" fill="#181A1F" />
                        <text x="467" y="251" className="font-code" fontSize="16" fill="#98C379" textAnchor="middle">"age"</text>
                        <text x="467" y="285" className="font-code" fontSize="12" fill="#ABB2BF" textAnchor="middle">Key</text>

                        {/* Mapping Arrow */}
                        <text x="540" y="254" className="font-code" fontSize="24" fill="#56B6C2" textAnchor="middle">➔</text>

                        {/* Value Box */}
                        <rect x="570" y="225" width="85" height="40" rx="8" fill="#181A1F" />
                        <text x="612" y="252" className="font-code" fontSize="20" fill="#D19A66" textAnchor="middle">25</text>
                        <text x="612" y="285" className="font-code" fontSize="12" fill="#ABB2BF" textAnchor="middle">Value</text>
                    </g>

                    {/* ACTIVE INDEX POINTER (Used for .get) */}
                    <g className="pointer">
                        {/* Glowing arrow */}
                        <path d="M -16,365 L 16,365 L 0,345 Z" fill="#61AFEF" />
                        <line x1="0" y1="365" x2="0" y2="385" stroke="#61AFEF" strokeWidth="6" strokeLinecap="round" />
                    </g>

                    {/* BOTTOM EXPLANATIONS (Controlled by Opacity Step Sequencer) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">
                        {/* Step 0 */}
                        <g className="step0">
                            <text x="400" y="420" fill="#E5C07B" fontWeight="700">Initial State</text>
                            <text x="400" y="450" fill="#8B92A5">We start with a dictionary containing a single mapping card.</text>
                        </g>

                        {/* Step 1 */}
                        <g className="step1">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.update( {'{'}key: value{'}'} )</text>
                            <text x="400" y="450" fill="#8B92A5">Merges new key-value pairs in, <tspan fill="#FFFFFF">adding</tspan> or <tspan fill="#FFFFFF">updating</tspan> the dictionary.</text>
                        </g>

                        {/* Step 2 */}
                        <g className="step2">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.get( key )</text>
                            <text x="400" y="450" fill="#8B92A5">Safely retrieves a value. <tspan fill="#98C379" fontSize="16">(Returns 'None' if missing, instead of crashing!)</tspan></text>
                        </g>

                        {/* Step 3 */}
                        <g className="step3">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.pop( key )</text>
                            <text x="400" y="450" fill="#8B92A5">Finds a specific key, deletes its mapping card, and <tspan fill="#FFFFFF">returns the value</tspan>.</text>
                        </g>

                        {/* Step 4 */}
                        <g className="step4">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.clear()</text>
                            <text x="400" y="450" fill="#8B92A5">Instantly deletes all key-value pairs, leaving an empty dictionary.</text>
                        </g>
                    </g>

                </g>
            </svg>
        </div>
    );
};

export default DictionaryMethodsAnimation;