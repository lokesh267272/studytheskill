import React, { useState, useEffect } from 'react';

const FunctionAnimation: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        {
            id: "Intro",
            title: "Welcome to the Memory Machine",
            l1: "Let's see exactly what happens inside your computer's memory when",
            l2: "you define and call a function. Click the \"Next Step\" button to begin.",
            l3: "",
            state: {}
        },
        {
            id: "Step 1",
            title: "Phase 1: The Definition",
            l1: "When Python reads the 'def' keyword, it knows you are creating a blueprint.",
            l2: "Notice that it DOES NOT run the code inside. It just takes note of it.",
            l3: "",
            state: { hlDef: 1 }
        },
        {
            id: "Step 2",
            title: "1. The Blueprint is Filed Away",
            l1: "Python takes the code you wrote and creates a 'Function Object'.",
            l2: "It stores this object in a vast, open area of memory called 'The Heap'.",
            l3: "Think of this as filing the blueprint away in a cabinet.",
            state: { hlDef: 1, heapObj: 1 }
        },
        {
            id: "Step 3",
            title: "2. Naming the Blueprint",
            l1: "To remember where it put the blueprint, Python creates a variable named",
            l2: "'greet' in the Global Namespace. It draws a reference line pointing straight",
            l3: "to the exact location in the Heap.",
            state: { hlDef: 1, heapObj: 1, globalVar: 1, arrow: 1 }
        },
        {
            id: "Step 4",
            title: "Phase 2: The Call (Triggering Action)",
            l1: "Nothing happens until we use the Call Operator: the parentheses ().",
            l2: "When Python hits the line 'greet()', it follows the reference line to the Heap,",
            l3: "grabs the blueprint, and gets ready to run the machine.",
            state: { heapObj: 1, globalVar: 1, arrow: 1, hlCall: 1 }
        },
        {
            id: "Step 5",
            title: "3. Building the Call Stack",
            l1: "Functions need a safe, isolated space to run so they don't mess up the rest",
            l2: "of your program. Python clears out a temporary room called a 'Stack Frame'.",
            l3: "",
            state: { heapObj: 1, globalVar: 1, arrow: 1, hlCall: 1, stackFrame: 1 }
        },
        {
            id: "Step 6",
            title: "4. Running the Code",
            l1: "Now, the actual code runs ENTIRELY INSIDE this temporary room.",
            l2: "If you create any variables here, they are 'Local Variables'. They only",
            l3: "exist inside this specific Stack Frame.",
            state: { heapObj: 1, globalVar: 1, arrow: 1, hlCall: 1, stackFrame: 1, stackAction: 1 }
        },
        {
            id: "Step 7",
            title: "5. Demolition! (Scope)",
            l1: "The moment the function finishes running, the temporary room is instantly",
            l2: "destroyed! Its memory is wiped clean. This is why local variables cannot",
            l3: "be accessed outside of a function (Scope!).",
            state: { heapObj: 1, globalVar: 1, arrow: 1, stackFrame: 1, demolition: 1 }
        },
        {
            id: "Finish",
            title: "Summary: Definition vs Execution",
            l1: "And that's it! Python returns to the main script.",
            l2: "Remember: 'def' creates and saves the object in memory. '()' builds a",
            l3: "temporary room to execute it, which is immediately destroyed afterwards.",
            state: { heapObj: 1, globalVar: 1, arrow: 1 }
        }
    ];

    const step = steps[currentStep];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setCurrentStep(0);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const getOpacity = (elName: keyof typeof step.state) => {
        return step.state[elName] ? '1' : '0';
    };

    return (
        <div className="svg-container" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden', background: '#F8FAFC' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 680" width="100%" height="100%">
                <defs>
                    <style>
                        {`
                            @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&family=Inter:wght@400;600;700&display=swap');
                            .ui-text {font-family: 'Inter', sans-serif;}
                            .code-text {font-family: 'Fira Code', monospace;}

                            /* Smooth Transitions */
                            .anim-element {
                                transition: opacity 0.5s ease, transform 0.5s ease;
                            }

                            .btn {
                                cursor: pointer;
                                transition: transform 0.1s, filter 0.2s;
                            }
                            .btn:hover {filter: brightness(1.1);}
                            .btn:active {transform: scale(0.97);}

                            /* Glowing effect for active code */
                            @keyframes pulse {
                                0% { fill-opacity: 0.1; }
                                50% { fill-opacity: 0.3; }
                                100% { fill-opacity: 0.1; }
                            }
                            .hl-active { animation: pulse 2s infinite; }
                        `}
                    </style>

                    {/* Drop Shadows */}
                    <filter id="shadow-sm" x="-5%" y="-5%" width="110%" height="110%">
                        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.05" />
                    </filter>
                    <filter id="shadow-md" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.08" />
                    </filter>

                    {/* Arrow Marker */}
                    <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748B" />
                    </marker>
                    <marker id="arrow-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#3B82F6" />
                    </marker>
                </defs>

                {/* Background */}
                <rect width="1000" height="680" fill="#F8FAFC" />

                {/* ========================================== */}
                {/* LEFT PANEL: CODE EDITOR                    */}
                {/* ========================================== */}
                <g transform="translate(30, 30)">
                    {/* Main Window */}
                    <rect width="320" height="260" rx="12" fill="#0F172A" filter="url(#shadow-md)" />

                    {/* Window Controls */}
                    <circle cx="20" cy="20" r="6" fill="#EF4444" />
                    <circle cx="40" cy="20" r="6" fill="#F59E0B" />
                    <circle cx="60" cy="20" r="6" fill="#10B981" />
                    <line x1="0" y1="40" x2="320" y2="40" stroke="#1E293B" strokeWidth="2" />

                    {/* Code Highlights */}
                    <rect id="hl-def" x="10" y="55" width="300" height="80" rx="6" fill="#3B82F6" className="anim-element hl-active" style={{ opacity: getOpacity('hlDef') }} />
                    <rect id="hl-call" x="10" y="195" width="300" height="35" rx="6" fill="#10B981" className="anim-element hl-active" style={{ opacity: getOpacity('hlCall') }} />

                    {/* Python Code */}
                    <g className="code-text" fontSize="16">
                        {/* Definition */}
                        <text x="30" y="80">
                            <tspan fill="#F59E0B">def</tspan> <tspan fill="#60A5FA">greet</tspan><tspan fill="#E2E8F0">():</tspan>
                        </text>
                        <text x="60" y="110">
                            <tspan fill="#E2E8F0">print(</tspan><tspan fill="#A7F3D0">"Hello!"</tspan><tspan fill="#E2E8F0">)</tspan>
                        </text>

                        <text x="30" y="150" fill="#64748B" fontSize="14"># ... other code ...</text>

                        {/* Call */}
                        <text x="30" y="215">
                            <tspan fill="#60A5FA">greet</tspan><tspan fill="#E2E8F0">()</tspan>
                        </text>
                    </g>
                </g>

                {/* ========================================== */}
                {/* RIGHT PANEL: MEMORY VISUALIZATION          */}
                {/* ========================================== */}

                {/* 1. Global Namespace Box */}
                <g transform="translate(380, 30)">
                    <rect width="220" height="160" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" strokeDasharray="8,4" />
                    <text x="20" y="30" className="ui-text" fontSize="14" fontWeight="700" fill="#1D4ED8">GLOBAL NAMESPACE</text>
                    <text x="20" y="50" className="ui-text" fontSize="12" fontWeight="400" fill="#3B82F6">(Your main script environment)</text>

                    {/* Variable (Toggled) */}
                    <g id="mem-global-var" className="anim-element" transform="translate(20, 80)" style={{ opacity: getOpacity('globalVar') }}>
                        <rect width="180" height="50" rx="6" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2" filter="url(#shadow-sm)" />
                        <text x="20" y="30" className="code-text" fontSize="15" fontWeight="600" fill="#0F172A">greet</text>
                        <circle cx="150" cy="25" r="5" fill="#3B82F6" />
                    </g>
                </g>

                {/* Connection Arrow (Toggled) */}
                <g id="mem-arrow" className="anim-element" style={{ opacity: getOpacity('arrow') }}>
                    <path d="M550 135 L620 135" stroke="#3B82F6" strokeWidth="3" fill="none" markerEnd="url(#arrow-blue)" />
                </g>

                {/* 2. Heap Memory Box */}
                <g transform="translate(640, 30)">
                    <rect width="330" height="160" rx="12" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="2" strokeDasharray="8,4" />
                    <text x="20" y="30" className="ui-text" fontSize="14" fontWeight="700" fill="#7E22CE">THE HEAP</text>
                    <text x="20" y="50" className="ui-text" fontSize="12" fontWeight="400" fill="#9333EA">(Where large objects are stored)</text>

                    {/* Function Object (Toggled) */}
                    <g id="mem-heap-obj" className="anim-element" transform="translate(20, 70)" style={{ opacity: getOpacity('heapObj') }}>
                        <rect width="290" height="70" rx="6" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2" filter="url(#shadow-sm)" />
                        <text x="20" y="25" className="ui-text" fontSize="13" fontWeight="700" fill="#6B21A8">Function Object: greet()</text>
                        <rect x="20" y="35" width="250" height="20" rx="4" fill="#F3E8FF" />
                        <text x="30" y="50" className="code-text" fontSize="12" fill="#7E22CE">Blueprint: print("Hello!")</text>
                    </g>
                </g>

                {/* 3. Call Stack Box */}
                <g transform="translate(380, 220)">
                    <rect width="590" height="210" rx="12" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2" strokeDasharray="8,4" />
                    <text x="20" y="30" className="ui-text" fontSize="14" fontWeight="700" fill="#C2410C">CALL STACK</text>
                    <text x="20" y="50" className="ui-text" fontSize="12" fontWeight="400" fill="#EA580C">(Temporary rooms for running functions)</text>

                    {/* Stack Frame (Toggled) */}
                    <g id="mem-stack-frame" className="anim-element" transform="translate(20, 70)" style={{
                        opacity: step.state.stackFrame ? (step.state.demolition ? '0.4' : '1') : '0'
                    }}>
                        <rect width="550" height="120" rx="8" fill="#FFFFFF" stroke="#F97316" strokeWidth="3" filter="url(#shadow-sm)" />
                        <text x="20" y="30" className="ui-text" fontSize="15" fontWeight="700" fill="#B45309">greet() Stack Frame</text>
                        <text x="20" y="50" className="ui-text" fontSize="12" fontWeight="400" fill="#D97706">Local Scope - Isolated Environment</text>

                        {/* Execution Action (Toggled) */}
                        <g id="mem-stack-action" className="anim-element" transform="translate(20, 65)" style={{
                            opacity: step.state.stackAction ? (step.state.demolition ? '0.2' : '1') : '0'
                        }}>
                            <rect width="510" height="40" rx="4" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeWidth="1" />
                            <text x="15" y="25" className="code-text" fontSize="14" fontWeight="600" fill="#047857">Executing... Outputting: "Hello!"</text>
                        </g>

                        {/* Demolition X (Toggled) */}
                        <g id="mem-demolition" className="anim-element" transform="translate(275, 60)" style={{ opacity: getOpacity('demolition' as keyof typeof step.state) }}>
                            <circle cx="0" cy="0" r="40" fill="#EF4444" fillOpacity="0.2" />
                            <line x1="-20" y1="-20" x2="20" y2="20" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
                            <line x1="20" y1="-20" x2="-20" y2="20" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
                            <text x="0" y="60" className="ui-text" fontSize="18" fontWeight="700" fill="#EF4444" textAnchor="middle">DESTROYED</text>
                        </g>
                    </g>
                </g>

                {/* ========================================== */}
                {/* BOTTOM PANEL: EXPLANATION & CONTROLS       */}
                {/* ========================================== */}
                <g transform="translate(30, 460)">
                    <rect width="940" height="190" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" filter="url(#shadow-md)" />

                    {/* Step Indicator */}
                    <rect x="30" y="25" width="80" height="28" rx="14" fill="#F1F5F9" />
                    <text id="step-counter" x="70" y="44" className="ui-text" fontSize="14" fontWeight="700" fill="#475569" textAnchor="middle">{step.id}</text>

                    {/* Title Text */}
                    <text id="desc-title" x="30" y="85" className="ui-text" fontSize="20" fontWeight="700" fill="#0F172A">{step.title}</text>

                    {/* Description Lines */}
                    <text id="desc-line1" x="30" y="115" className="ui-text" fontSize="16" fill="#334155">{step.l1}</text>
                    <text id="desc-line2" x="30" y="140" className="ui-text" fontSize="16" fill="#334155">{step.l2}</text>
                    <text id="desc-line3" x="30" y="165" className="ui-text" fontSize="16" fill="#334155">{step.l3}</text>

                    {/* Controls */}
                    {/* Prev Button */}
                    <g id="btn-prev" className="btn" transform="translate(680, 120)" onClick={handlePrev} style={{ opacity: currentStep === 0 ? 0 : 1, pointerEvents: currentStep === 0 ? 'none' : 'auto' }}>
                        <rect width="110" height="44" rx="8" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
                        <text x="55" y="27" className="ui-text" fontSize="15" fontWeight="600" fill="#475569" textAnchor="middle" style={{ pointerEvents: 'none', userSelect: 'none' }}>Previous</text>
                    </g>

                    {/* Next Button */}
                    <g id="btn-next" className="btn" transform="translate(800, 120)" onClick={handleNext}>
                        <rect width="110" height="44" rx="8" fill="#3B82F6" />
                        <text id="btn-next-text" x="55" y="27" className="ui-text" fontSize="15" fontWeight="600" fill="#FFFFFF" textAnchor="middle" style={{ pointerEvents: 'none', userSelect: 'none' }}>
                            {currentStep === steps.length - 1 ? "Restart" : "Next Step"}
                        </text>
                    </g>
                </g>
            </svg>
        </div>
    );
};

export default FunctionAnimation;