"use client";

import React from 'react';

const ListMethodsAnimation: React.FC = () => {
    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '900px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#181A1F', position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%" role="img" aria-label="Animated visualization of Python list methods">
                <title>Common Python List Methods</title>
                <desc>An animation showing how append, insert, pop, and remove modify a list in place.</desc>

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

                        /* Memory Slot Boxes Animations */
                        .box10 { transform: translate(170px, 220px); }
                        .box20 { animation: moveBox20 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); }
                        .box30 { animation: moveBox30 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); opacity: 0; }
                        .box15 { animation: moveBox15 25s infinite cubic-bezier(0.34, 1.56, 0.64, 1); opacity: 0; }

                        /* Box 20 Shifts right during Insert, shifts left during Remove */
                        @keyframes moveBox20 {
                            0%, 35% { transform: translate(290px, 220px); }
                            38%, 75% { transform: translate(410px, 220px); }
                            78%, 100% { transform: translate(290px, 220px); }
                        }

                        /* Box 30 Appends, Shifts right, then Pops away */
                        @keyframes moveBox30 {
                            0%, 15% { opacity: 0; transform: translate(410px, 160px) scale(0.8); }
                            18%, 35% { opacity: 1; transform: translate(410px, 220px) scale(1); }
                            38%, 55% { opacity: 1; transform: translate(530px, 220px) scale(1); }
                            58%, 100% { opacity: 0; transform: translate(530px, 160px) scale(0.8); }
                        }

                        /* Box 15 Inserts, then Removes */
                        @keyframes moveBox15 {
                            0%, 35% { opacity: 0; transform: translate(290px, 160px) scale(0.8); }
                            38%, 75% { opacity: 1; transform: translate(290px, 220px) scale(1); }
                            78%, 100% { opacity: 0; transform: translate(290px, 280px) scale(0.8); }
                        }

                        /* Index Visibility Control */
                        .idx2 { animation: showIdx2 25s infinite; opacity: 0; }
                        .idx3 { animation: showIdx3 25s infinite; opacity: 0; }

                        @keyframes showIdx2 {
                            0%, 15% { opacity: 0; }
                            18%, 75% { opacity: 1; }
                            78%, 100% { opacity: 0; }
                        }
                        @keyframes showIdx3 {
                            0%, 35% { opacity: 0; }
                            38%, 55% { opacity: 1; }
                            58%, 100% { opacity: 0; }
                        }
                    `}
                </style>

                {/* Background */}
                <rect width="800" height="500" fill="#181A1F" />

                {/* Timeline Progress Bar */}
                <rect className="progress-bar" x="0" y="495" height="5" fill="#61AFEF" opacity="0.6" />

                {/* Header */}
                <text x="400" y="50" className="font-ui" fontSize="28" fill="#FFFFFF" fontWeight="700" textAnchor="middle" letterSpacing="1">Python List Methods</text>
                <text x="400" y="80" className="font-ui" fontSize="15" fill="#8B92A5" textAnchor="middle">Modifying lists <tspan fill="#E5C07B">in-place</tspan> using built-in methods.</text>

                {/* Master Scene Group */}
                <g className="scene">

                    {/* CODE BLOCK CONTAINER */}
                    <rect x="50" y="110" width="700" height="70" rx="10" fill="#282C34" stroke="#3E4451" strokeWidth="2" />

                    {/* CODE SNIPPETS (Controlled by Opacity Step Sequencer) */}
                    <g fontSize="24">
                        {/* Step 0: Initial Array */}
                        <text className="step0 font-code" x="300" y="156">
                            <tspan fill="#E06C75">nums</tspan>
                            <tspan fill="#56B6C2"> = </tspan>
                            <tspan fill="#ABB2BF">[</tspan>
                            <tspan fill="#D19A66">10</tspan>
                            <tspan fill="#ABB2BF">, </tspan>
                            <tspan fill="#D19A66">20</tspan>
                            <tspan fill="#ABB2BF">]</tspan>
                        </text>

                        {/* Step 1: Append */}
                        <text className="step1 font-code" x="300" y="156">
                            <tspan fill="#E06C75">nums</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">append</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">30</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Step 2: Insert */}
                        <text className="step2 font-code" x="270" y="156">
                            <tspan fill="#E06C75">nums</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">insert</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">1</tspan><tspan fill="#ABB2BF">, </tspan><tspan fill="#D19A66">15</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>

                        {/* Step 3: Pop */}
                        <text className="step3 font-code" x="330" y="156">
                            <tspan fill="#E06C75">nums</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">pop</tspan><tspan fill="#ABB2BF">()</tspan>
                        </text>

                        {/* Step 4: Remove */}
                        <text className="step4 font-code" x="280" y="156">
                            <tspan fill="#E06C75">nums</tspan><tspan fill="#ABB2BF">.</tspan><tspan fill="#61AFEF">remove</tspan><tspan fill="#ABB2BF">(</tspan><tspan fill="#D19A66">15</tspan><tspan fill="#ABB2BF">)</tspan>
                        </text>
                    </g>

                    {/* VISUAL MEMORY LIST CONTAINER */}
                    {/* Indices Labels */}
                    <g className="font-code" fontSize="16" fill="#ABB2BF" textAnchor="middle">
                        <text x="220" y="340">Index 0</text>
                        <text x="340" y="340">Index 1</text>
                        <text x="460" y="340" className="idx2">Index 2</text>
                        <text x="580" y="340" className="idx3">Index 3</text>
                    </g>

                    {/* Memory Slots / Boxes */}
                    {/* Initial 10 */}
                    <g className="box10">
                        <rect width="100" height="80" rx="12" fill="#2C313C" stroke="#E5C07B" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">10</text>
                    </g>

                    {/* Initial 20 (Shifts left/right dynamically) */}
                    <g className="box20">
                        <rect width="100" height="80" rx="12" fill="#2C313C" stroke="#E5C07B" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">20</text>
                    </g>

                    {/* The Appended 30 (Drops in at the end) */}
                    <g className="box30">
                        <rect width="100" height="80" rx="12" fill="#2C313C" stroke="#98C379" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">30</text>
                    </g>

                    {/* The Inserted 15 (Drops into the middle) */}
                    <g className="box15">
                        <rect width="100" height="80" rx="12" fill="#2C313C" stroke="#C678DD" strokeWidth="3" />
                        <text x="50" y="50" className="font-code" fontSize="28" fill="#D19A66" textAnchor="middle">15</text>
                    </g>


                    {/* BOTTOM EXPLANATIONS (Controlled by Opacity Step Sequencer) */}
                    <g fontSize="20" textAnchor="middle" className="font-ui">
                        {/* Step 0 */}
                        <g className="step0">
                            <text x="400" y="420" fill="#E5C07B" fontWeight="700">Initial State</text>
                            <text x="400" y="450" fill="#8B92A5">We start with a simple, ordered collection of two integers.</text>
                        </g>

                        {/* Step 1 */}
                        <g className="step1">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.append( value )</text>
                            <text x="400" y="450" fill="#8B92A5">Attaches a single new element to the <tspan fill="#FFFFFF">very end</tspan> of the list.</text>
                        </g>

                        {/* Step 2 */}
                        <g className="step2">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.insert( index, value )</text>
                            <text x="400" y="450" fill="#8B92A5">Forces an item into a specific index, <tspan fill="#FFFFFF">shifting</tspan> all right-side items over.</text>
                        </g>

                        {/* Step 3 */}
                        <g className="step3">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.pop()</text>
                            <text x="400" y="450" fill="#8B92A5">Removes and returns the <tspan fill="#FFFFFF">last item</tspan> (unless an index is provided).</text>
                        </g>

                        {/* Step 4 */}
                        <g className="step4">
                            <text x="400" y="420" fill="#61AFEF" fontWeight="700">.remove( value )</text>
                            <text x="400" y="450" fill="#8B92A5">Searches the list and deletes the <tspan fill="#FFFFFF">first matching value</tspan> it finds.</text>
                        </g>
                    </g>

                </g>
            </svg>
        </div>
    );
};

export default ListMethodsAnimation;