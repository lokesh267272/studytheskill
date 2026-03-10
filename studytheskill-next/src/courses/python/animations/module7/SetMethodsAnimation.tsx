"use client";

import React from 'react';

const SetMethodsAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of Python set methods">
                <title>Common Python Set Methods</title>
                <desc>An animation showing how add, remove, and clear modify a set, including duplicate handling.</desc>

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

                        /* Memory Pool Visuals */
                        .pool { animation: poolPulse 25s infinite; transform-origin: center; }
                        @keyframes poolPulse {
                            0%, 75% { stroke: #56B6C2; opacity: 1; }
                            76%, 96% { stroke: #E06C75; opacity: 0.3; } /* Flashes red on clear() */
                            98%, 100% { stroke: #56B6C2; opacity: 1; }
                        }

                        /* Elements Animations */
                        .item { transform-origin: center; transform-box: fill-box; }

                        /* Item 10 (Initial) */
                        .item10 { animation: orig10Anim 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        @keyframes orig10Anim {
                            0%, 75% { opacity: 1; transform: translate(280px, 260px) scale(1); }
                            77%, 100% { opacity: 0; transform: translate(280px, 260px) scale(0); } /* Cleared */
                        }
                        .pulse-circle10 { animation: pulse10 25s infinite; }
                        @keyframes pulse10 {
                            0%, 45.9% { stroke-width: 2; fill: #2C313C; stroke: #D19A66; }
                            46%, 50% { stroke-width: 6; fill: #3E4451; stroke: #E5C07B; } /* Pulses when duplicate is absorbed */
                            51%, 100% { stroke-width: 2; fill: #2C313C; stroke: #D19A66; }
                        }

                        /* Item 20 (Initial, then removed) */
                        .item20 { animation: orig20Anim 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .circle20 { animation: redFlash20 25s infinite; }
                        @keyframes orig20Anim {
                            0%, 55% { opacity: 1; transform: translate(400px, 230px) scale(1); }
                            58%, 100% { opacity: 0; transform: translate(400px, 230px) scale(0.3); } /* Removed */
                        }
                        @keyframes redFlash20 {
                            0%, 55% { stroke: #D19A66; fill: #2C313C; stroke-width: 2; }
                            56%, 58% { stroke: #E06C75; fill: rgba(224, 108, 117, 0.2); stroke-width: 4; } /* Highlights red before popping */
                            59%, 100% { stroke: #D19A66; fill: #2C313C; stroke-width: 2; }
                        }

                        /* Item 30 (Appended) */
                        .item30 { animation: add30Anim 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); opacity: 0; }
                        @keyframes add30Anim {
                            0%, 15% { opacity: 0; transform: translate(530px, 150px) scale(0.8); }
                            18%, 75% { opacity: 1; transform: translate(530px, 270px) scale(1); } /* Drops in */
                            77%, 100% { opacity: 0; transform: translate(530px, 270px) scale(0); } /* Cleared */
                        }

                        /* Duplicate Item 10 (Drops in, gets absorbed) */
                        .item-dup { animation: dup10Anim 25s infinite ease-in; opacity: 0; }
                        @keyframes dup10Anim {
                            0%, 35% { opacity: 0; transform: translate(360px, 130px) scale(0.8); }
                            38% { opacity: 1; transform: translate(360px, 290px) scale(1); } /* Drops into pool */
                            43% { opacity: 1; transform: translate(360px, 290px) scale(1); } /* Waits a beat */
                            47% { opacity: 1; transform: translate(280px, 260px) scale(1); } /* Flies to existing 10 */
                            49% { opacity: 0; transform: translate(280px, 260px) scale(1.6); } /* Pops/Absorbed */
                            50%, 100% { opacity: 0; }
                        }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#56B6C2" opacity="0.6" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Python Set Methods</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">Modifying an <tspan fill="#56B6C2">unordered pool</tspan> of unique elements.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK CONTAINER */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    {/* CODE SNIPPETS (Controlled by Opacity Step Sequencer) */}
                    <g fontSize="24">
                        {/* Step 0: Initial Set */}
                        <text className="step0 font-code" x="290" y="156">
                            <tspan fill="#E06C75">my_set</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#56B6C2">{'{'}</tspan>
                            <tspan fill="#D19A66">10</tspan>
                            <tspan fill="#ABB2BF">, </tspan>
                            <tspan fill="#D19A66">20</tspan>
                            <tspan fill="#56B6C2">{'}'}</tspan>
                        </text>

                        {/* Step 1: Add (Unique) */}
                        <text className="step1 font-code" x="295" y="156">
                            <tspan fill="#E06C75">my_set</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#56B6C2">add</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">30</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Step 2: Add (Duplicate) */}
                        <text className="step2 font-code" x="295" y="156">
                            <tspan fill="#E06C75">my_set</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#56B6C2">add</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">10</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Step 3: Remove */}
                        <text className="step3 font-code" x="275" y="156">
                            <tspan fill="#E06C75">my_set</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#56B6C2">remove</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">20</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Step 4: Clear */}
                        <text className="step4 font-code" x="305" y="156">
                            <tspan fill="#E06C75">my_set</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#56B6C2">clear</tspan><tspan fill="#ABB2BF">()</tspan>
                        </text>
                    </g>

                    {/* VISUAL MEMORY POOL */}
                    <g className="pool">
                        <rect x="180" y="195" width="440" height="150" rx="75" fill="#282C34" strokeWidth="3" strokeDasharray="8 8" />
                        <text x="400" y="375" className="font-ui" fontSize="14" fill="#56B6C2" textAnchor="middle" fontWeight="600" opacity="0.6">Unordered Set Pool</text>
                    </g>

                    {/* Memory Elements (Floating Circles) */}

                    {/* Item 10 */}
                    <g className="item item10">
                        <circle cx="0" cy="0" r="40" className="pulse-circle10" />
                        <text x="0" y="8" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">10</text>
                    </g>

                    {/* Item 20 */}
                    <g className="item item20">
                        <circle cx="0" cy="0" r="40" className="circle20" />
                        <text x="0" y="8" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">20</text>
                    </g>

                    {/* Item 30 (Added later) */}
                    <g className="item item30">
                        <circle cx="0" cy="0" r="40" fill="#2C313C" stroke="#98C379" strokeWidth="2" />
                        <text x="0" y="8" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">30</text>
                    </g>

                    {/* Duplicate Item 10 (Drops, gets absorbed) */}
                    <g className="item item-dup">
                        <circle cx="0" cy="0" r="40" fill="#2C313C" stroke="#E5C07B" strokeWidth="2" strokeDasharray="4 4" />
                        <text x="0" y="8" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">10</text>
                    </g>


                    {/* BOTTOM EXPLANATIONS (Controlled by Opacity Step Sequencer) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">
                        {/* Step 0 */}
                        <g className="step0">
                            <text x="400" y="420" fill="#E5C07B" fontWeight="700">Initial State</text>
                            <text x="400" y="450" fill="#8B92A5">Sets are unordered pools of data with <tspan fill="#FFFFFF">no indexes</tspan>.</text>
                        </g>

                        {/* Step 1 */}
                        <g className="step1">
                            <text x="400" y="420" fill="#56B6C2" fontWeight="700">.add( value )</text>
                            <text x="400" y="450" fill="#8B92A5">Drops a new element anywhere into the pool.</text>
                        </g>

                        {/* Step 2 */}
                        <g className="step2">
                            <text x="400" y="420" fill="#56B6C2" fontWeight="700">.add( duplicate )</text>
                            <text x="400" y="450" fill="#8B92A5">Sets strictly enforce uniqueness. A duplicate value is simply <tspan fill="#FFFFFF">absorbed</tspan>.</text>
                        </g>

                        {/* Step 3 */}
                        <g className="step3">
                            <text x="400" y="420" fill="#56B6C2" fontWeight="700">.remove( value )</text>
                            <text x="400" y="450" fill="#8B92A5">Searches the pool and deletes the exact value <tspan fill="#E06C75" fontSize="16">(Error if not found)</tspan>.</text>
                        </g>

                        {/* Step 4 */}
                        <g className="step4">
                            <text x="400" y="420" fill="#56B6C2" fontWeight="700">.clear()</text>
                            <text x="400" y="450" fill="#8B92A5">Instantly empties the entire set, removing all elements at once.</text>
                        </g>
                    </g>

                </g>
            </svg>
        </div>
    );
};

export default SetMethodsAnimation;