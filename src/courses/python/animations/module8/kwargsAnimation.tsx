import React, { useState } from 'react';

const KwargsAnimation: React.FC = () => {
    const totalSteps = 6;
    const [currentStep, setCurrentStep] = useState(1);

    const handlePrev = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleNext = () => {
        if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
    };

    return (
        <div className="w-full flex flex-col gap-4" style={{ fontFamily: 'sans-serif' }}>
            <style>{`
                @keyframes fadeInKwargs { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes floatKwargs { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
                @keyframes dropInArgs { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 40% { transform: translate(0, 120px) scale(0.5); opacity: 0; } 100% { transform: translate(0, 120px) scale(0.5); opacity: 0; } }
                @keyframes boxAppearArgs { 0%, 45% { opacity: 0.3; transform: scale(0.95); } 50%, 90% { opacity: 1; transform: scale(1.05); } 100% { opacity: 0.3; transform: scale(0.95); } }
                @keyframes dropInKwargs { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 40% { transform: translate(0, 110px) scale(0.5); opacity: 0; } 100% { transform: translate(0, 110px) scale(0.5); opacity: 0; } }
                
                .step-layer { display: none; opacity: 0; }
                .step-layer.active { display: block; animation: fadeInKwargs 0.6s ease-out forwards; }
                .float-anim { animation: floatKwargs 3s ease-in-out infinite; }
                
                .active .anim-arg-1 { animation: dropInArgs 4s infinite; animation-delay: 0s; }
                .active .anim-arg-2 { animation: dropInArgs 4s infinite; animation-delay: 0.5s; }
                .active .anim-arg-3 { animation: dropInArgs 4s infinite; animation-delay: 1s; }
                .active .anim-tuple-box { animation: boxAppearArgs 4s infinite; animation-delay: 0s; transform-origin: center; }
                
                .active .anim-kwarg-1 { animation: dropInKwargs 4s infinite; animation-delay: 0s; }
                .active .anim-kwarg-2 { animation: dropInKwargs 4s infinite; animation-delay: 0.8s; }
                .active .anim-dict-box { animation: boxAppearArgs 4s infinite; animation-delay: 0s; transform-origin: center; }
                
                .svg-text { font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
                .svg-code { font-family: 'Fira Code', 'Consolas', monospace; }
                
                .c-keyword { fill: #cba6f7; }
                .c-func { fill: #89b4fa; }
                .c-string { fill: #a6e3a1; }
                .c-number { fill: #fab387; }
                .c-comment { fill: #6c7086; }
                .c-text { fill: #cdd6f4; }
                .c-error { fill: #f38ba8; }
                .c-special { fill: #f9e2af; }
            `}</style>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px' }}>
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', backgroundImage: 'linear-gradient(to right, #c084fc, #60a5fa)', WebkitBackgroundClip: 'text', color: 'transparent', margin: 0 }}>
                        Understanding *args & **kwargs
                    </h1>
                    <p style={{ color: '#9ca3af', marginTop: '4px', marginBottom: 0 }}>A step-by-step visual guide for beginners.</p>
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#9ca3af', backgroundColor: '#111827', padding: '8px 16px', borderRadius: '9999px', border: '1px solid #1f2937' }}>
                    Step <span style={{ color: '#fff' }}>{currentStep}</span> of {totalSteps}
                </div>
            </div>

            <div style={{ width: '100%', aspectRatio: '16/9', backgroundColor: '#1e1e2e', borderRadius: '12px', border: '1px solid #374151', padding: 0, overflow: 'hidden', position: 'relative' }}>
                <svg id="animation-canvas" style={{ width: '100%', height: '100%' }} viewBox="0 0 1000 562.5" preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <pattern id="gridKwargs" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#313244" strokeWidth="0.5" opacity="0.3" />
                        </pattern>
                        <marker id="arrowKwargs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="#89b4fa" />
                        </marker>
                        <marker id="arrow-yellowKwargs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="#f9e2af" />
                        </marker>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#gridKwargs)" />

                    {/* Step 1 */}
                    <g className={`step-layer ${currentStep === 1 ? 'active' : ''}`}>
                        <text x="50" y="60" className="svg-text c-text" fontSize="30" fontWeight="bold">1. The Limitation of Standard Functions</text>
                        <text x="50" y="100" className="svg-text c-text" fontSize="18" opacity="0.8">Normally, a function expects the exact number of arguments you defined.</text>

                        <rect x="40" y="150" width="460" height="180" rx="10" fill="#181825" stroke="#313244" strokeWidth="2" />
                        <circle cx="60" cy="170" r="6" fill="#f38ba8" />
                        <circle cx="80" cy="170" r="6" fill="#f9e2af" />
                        <circle cx="100" cy="170" r="6" fill="#a6e3a1" />
                        <text x="60" y="210" className="svg-code" fontSize="16">
                            <tspan className="c-keyword">def</tspan> <tspan className="c-func">make_smoothie</tspan>(fruit1, fruit2):
                        </text>
                        <text x="100" y="245" className="svg-code" fontSize="16">
                            <tspan className="c-keyword">return</tspan> f<tspan className="c-string">"Blending {'{'}fruit1{'}'} & {'{'}fruit2{'}'}"</tspan>
                        </text>

                        <g transform="translate(520, 150)">
                            <rect x="0" y="0" width="450" height="70" rx="10" fill="#181825" stroke="#a6e3a1" strokeWidth="2" opacity="0.8" />
                            <text x="20" y="40" className="svg-code c-text" fontSize="16">
                                make_smoothie(<tspan className="c-string">"Apple"</tspan>, <tspan className="c-string">"Banana"</tspan>)
                            </text>
                            <text x="410" y="42" className="svg-text" fontSize="24">✅</text>
                        </g>

                        <g transform="translate(520, 240)">
                            <rect x="0" y="0" width="450" height="110" rx="10" fill="#181825" stroke="#f38ba8" strokeWidth="2" opacity="0.8" />
                            <text x="20" y="35" className="svg-code c-text" fontSize="16">
                                make_smoothie(<tspan className="c-string">"Apple"</tspan>, <tspan className="c-string">"Banana"</tspan>, <tspan className="c-string">"Kiwi"</tspan>)
                            </text>
                            <text x="20" y="70" className="svg-code c-error" fontSize="14">
                                TypeError: make_smoothie() takes 2
                            </text>
                            <text x="20" y="90" className="svg-code c-error" fontSize="14">
                                positional arguments but 3 were given
                            </text>
                            <text x="410" y="42" className="svg-text" fontSize="24">❌</text>
                        </g>

                        <text x="50" y="420" className="svg-text c-special" fontSize="20" fontWeight="500">🤔 But what if we want to blend 3, 4, or 10 fruits without rewriting the function?</text>
                    </g>

                    {/* Step 2 */}
                    <g className={`step-layer ${currentStep === 2 ? 'active' : ''}`}>
                        <text x="50" y="60" className="svg-text c-text" fontSize="30" fontWeight="bold">2. Enter <tspan className="c-special">*args</tspan> (Positional Arguments)</text>
                        <text x="50" y="100" className="svg-text c-text" fontSize="18" opacity="0.8">Adding an asterisk <tspan className="c-special">*</tspan> before a parameter name allows it to catch ANY number of extra values.</text>

                        <rect x="40" y="150" width="460" height="180" rx="10" fill="#181825" stroke="#313244" strokeWidth="2" />
                        <circle cx="60" cy="170" r="6" fill="#f38ba8" />
                        <circle cx="80" cy="170" r="6" fill="#f9e2af" />
                        <circle cx="100" cy="170" r="6" fill="#a6e3a1" />
                        <text x="60" y="210" className="svg-code" fontSize="16">
                            <tspan className="c-keyword">def</tspan> <tspan className="c-func">make_smoothie</tspan>(<tspan className="c-special">*args</tspan>):
                        </text>
                        <text x="100" y="245" className="svg-code" fontSize="16">
                            <tspan className="c-comment"># args catches everything!</tspan>
                        </text>
                        <text x="100" y="280" className="svg-code" fontSize="16">
                            <tspan className="c-func">print</tspan>(args)
                        </text>

                        <g transform="translate(520, 150)">
                            <text x="0" y="30" className="svg-code c-text" fontSize="20">make_smoothie( <tspan className="c-number">10</tspan>, <tspan className="c-number">20</tspan>, <tspan className="c-number">30</tspan> )</text>

                            <g className="float-anim">
                                <rect x="30" y="80" width="50" height="40" rx="8" fill="#fab387" opacity="0.2" />
                                <text x="40" y="106" className="svg-code c-number" fontSize="20" fontWeight="bold">10</text>

                                <rect x="110" y="80" width="50" height="40" rx="8" fill="#fab387" opacity="0.2" />
                                <text x="120" y="106" className="svg-code c-number" fontSize="20" fontWeight="bold">20</text>

                                <rect x="190" y="80" width="50" height="40" rx="8" fill="#fab387" opacity="0.2" />
                                <text x="200" y="106" className="svg-code c-number" fontSize="20" fontWeight="bold">30</text>
                            </g>

                            <path d="M 55 130 Q 140 200 140 240" fill="none" stroke="#f9e2af" strokeWidth="2" markerEnd="url(#arrow-yellowKwargs)" strokeDasharray="5,5" />
                            <path d="M 135 130 Q 140 200 140 240" fill="none" stroke="#f9e2af" strokeWidth="2" markerEnd="url(#arrow-yellowKwargs)" strokeDasharray="5,5" />
                            <path d="M 215 130 Q 140 200 140 240" fill="none" stroke="#f9e2af" strokeWidth="2" markerEnd="url(#arrow-yellowKwargs)" strokeDasharray="5,5" />

                            <rect x="60" y="250" width="160" height="50" rx="10" fill="#f9e2af" opacity="0.1" stroke="#f9e2af" strokeWidth="2" />
                            <text x="100" y="282" className="svg-code c-special" fontSize="24" fontWeight="bold">*args</text>
                        </g>
                    </g>

                    {/* Step 3 */}
                    <g className={`step-layer ${currentStep === 3 ? 'active' : ''}`}>
                        <text x="50" y="60" className="svg-text c-text" fontSize="30" fontWeight="bold">3. What is <tspan className="c-special">*args</tspan> under the hood?</text>
                        <text x="50" y="100" className="svg-text c-text" fontSize="18" opacity="0.8">Behind the scenes, Python takes all those separate positional values and <tspan fill="#f9e2af" fontWeight="bold">packs them into a Tuple.</tspan></text>

                        <g transform="translate(350, 150)">
                            <g className="anim-arg-1">
                                <rect x="-80" y="0" width="60" height="40" rx="8" fill="#fab387" opacity="0.2" stroke="#fab387" />
                                <text x="-65" y="26" className="svg-code c-number" fontSize="20" fontWeight="bold">10</text>
                            </g>
                            <g className="anim-arg-2">
                                <rect x="0" y="0" width="60" height="40" rx="8" fill="#fab387" opacity="0.2" stroke="#fab387" />
                                <text x="15" y="26" className="svg-code c-number" fontSize="20" fontWeight="bold">20</text>
                            </g>
                            <g className="anim-arg-3">
                                <rect x="80" y="0" width="60" height="40" rx="8" fill="#fab387" opacity="0.2" stroke="#fab387" />
                                <text x="95" y="26" className="svg-code c-number" fontSize="20" fontWeight="bold">30</text>
                            </g>

                            <g transform="translate(-100, 150)">
                                <g className="anim-tuple-box">
                                    <rect x="-50" y="-10" width="360" height="80" rx="40" fill="#f9e2af" opacity="0.1" stroke="#f9e2af" strokeWidth="3" strokeDasharray="10,5" />
                                </g>
                                <text x="-20" y="42" className="svg-code c-text" fontSize="30">args = <tspan className="c-special">(</tspan> <tspan className="c-number">10</tspan>, <tspan className="c-number">20</tspan>, <tspan className="c-number">30</tspan> <tspan className="c-special">)</tspan></text>
                            </g>

                            <path d="M -80 60 L -100 130" fill="none" stroke="#6c7086" strokeWidth="2" opacity="0.5" />
                            <path d="M 140 60 L 160 130" fill="none" stroke="#6c7086" strokeWidth="2" opacity="0.5" />
                        </g>

                        <text x="50" y="450" className="svg-text c-text" fontSize="20" fontWeight="500">
                            <tspan fill="#a6adc8">Note: A tuple is just a list that cannot be changed (immutable).</tspan>
                        </text>
                        <text x="50" y="480" className="svg-text c-text" fontSize="20" fontWeight="500">
                            <tspan fill="#a6adc8">The name </tspan><tspan className="c-special">args</tspan><tspan fill="#a6adc8"> is just a convention. You could call it </tspan><tspan className="c-special">*fruits</tspan><tspan fill="#a6adc8">!</tspan>
                        </text>
                    </g>

                    {/* Step 4 */}
                    <g className={`step-layer ${currentStep === 4 ? 'active' : ''}`}>
                        <text x="50" y="60" className="svg-text c-text" fontSize="30" fontWeight="bold">4. Enter <tspan className="c-error">**kwargs</tspan> (Keyword Arguments)</text>
                        <text x="50" y="100" className="svg-text c-text" fontSize="18" opacity="0.8">Sometimes you want to pass named labels with your values. Use two asterisks <tspan className="c-error">**</tspan> for that!</text>

                        <rect x="40" y="150" width="460" height="180" rx="10" fill="#181825" stroke="#313244" strokeWidth="2" />
                        <circle cx="60" cy="170" r="6" fill="#f38ba8" />
                        <circle cx="80" cy="170" r="6" fill="#f9e2af" />
                        <circle cx="100" cy="170" r="6" fill="#a6e3a1" />
                        <text x="60" y="210" className="svg-code" fontSize="16">
                            <tspan className="c-keyword">def</tspan> <tspan className="c-func">build_profile</tspan>(<tspan className="c-error">**kwargs</tspan>):
                        </text>
                        <text x="100" y="245" className="svg-code" fontSize="16">
                            <tspan className="c-comment"># kwargs catches keyword values!</tspan>
                        </text>
                        <text x="100" y="280" className="svg-code" fontSize="16">
                            <tspan className="c-func">print</tspan>(kwargs)
                        </text>

                        <g transform="translate(540, 150)">
                            <text x="-20" y="30" className="svg-code c-text" fontSize="20">build_profile( <tspan className="c-text">name=</tspan><tspan className="c-string">"Alice"</tspan>, <tspan className="c-text">age=</tspan><tspan className="c-number">25</tspan> )</text>

                            <g className="float-anim">
                                <rect x="0" y="80" width="130" height="40" rx="8" fill="#a6e3a1" opacity="0.2" />
                                <text x="10" y="106" className="svg-code" fontSize="18"><tspan className="c-text">name=</tspan><tspan className="c-string">"Alice"</tspan></text>

                                <rect x="150" y="80" width="90" height="40" rx="8" fill="#fab387" opacity="0.2" />
                                <text x="160" y="106" className="svg-code" fontSize="18"><tspan className="c-text">age=</tspan><tspan className="c-number">25</tspan></text>
                            </g>

                            <path d="M 60 130 Q 120 200 120 240" fill="none" stroke="#f38ba8" strokeWidth="2" markerEnd="url(#arrowKwargs)" strokeDasharray="5,5" />
                            <path d="M 190 130 Q 120 200 120 240" fill="none" stroke="#f38ba8" strokeWidth="2" markerEnd="url(#arrowKwargs)" strokeDasharray="5,5" />

                            <rect x="40" y="250" width="160" height="50" rx="10" fill="#f38ba8" opacity="0.1" stroke="#f38ba8" strokeWidth="2" />
                            <text x="70" y="282" className="svg-code c-error" fontSize="24" fontWeight="bold">**kwargs</text>
                        </g>
                    </g>

                    {/* Step 5 */}
                    <g className={`step-layer ${currentStep === 5 ? 'active' : ''}`}>
                        <text x="50" y="60" className="svg-text c-text" fontSize="30" fontWeight="bold">5. What is <tspan className="c-error">**kwargs</tspan> under the hood?</text>
                        <text x="50" y="100" className="svg-text c-text" fontSize="18" opacity="0.8">Python takes all those keyword pairs (name=value) and <tspan fill="#f38ba8" fontWeight="bold">packs them into a Dictionary.</tspan></text>

                        <g transform="translate(400, 150)">
                            <g className="anim-kwarg-1">
                                <rect x="-120" y="0" width="150" height="40" rx="8" fill="#a6e3a1" opacity="0.2" stroke="#a6e3a1" />
                                <text x="-110" y="26" className="svg-code" fontSize="18"><tspan className="c-text">name=</tspan><tspan className="c-string">"Alice"</tspan></text>
                            </g>
                            <g className="anim-kwarg-2">
                                <rect x="50" y="0" width="100" height="40" rx="8" fill="#fab387" opacity="0.2" stroke="#fab387" />
                                <text x="60" y="26" className="svg-code" fontSize="18"><tspan className="c-text">age=</tspan><tspan className="c-number">25</tspan></text>
                            </g>

                            <g transform="translate(-150, 140)">
                                <g className="anim-dict-box">
                                    <rect x="-80" y="-10" width="480" height="80" rx="15" fill="#f38ba8" opacity="0.1" stroke="#f38ba8" strokeWidth="3" strokeDasharray="10,5" />
                                </g>
                                <text x="-50" y="42" className="svg-code c-text" fontSize="24">kwargs = <tspan className="c-error">{"{"}</tspan> <tspan className="c-string">'name'</tspan>: <tspan className="c-string">'Alice'</tspan>, <tspan className="c-string">'age'</tspan>: <tspan className="c-number">25</tspan> <tspan className="c-error">{"}"}</tspan></text>
                            </g>

                            <path d="M -120 60 L -180 120" fill="none" stroke="#6c7086" strokeWidth="2" opacity="0.5" />
                            <path d="M 150 60 L 210 120" fill="none" stroke="#6c7086" strokeWidth="2" opacity="0.5" />
                        </g>

                        <text x="50" y="450" className="svg-text c-text" fontSize="20" fontWeight="500">
                            <tspan fill="#a6adc8">Note: A dictionary uses Key: Value pairs. Here, the argument names become the keys!</tspan>
                        </text>
                        <text x="50" y="480" className="svg-text c-text" fontSize="20" fontWeight="500">
                            <tspan fill="#a6adc8">Again, </tspan><tspan className="c-error">kwargs</tspan><tspan fill="#a6adc8"> is just a convention. You could call it </tspan><tspan className="c-error">**details</tspan><tspan fill="#a6adc8">.</tspan>
                        </text>
                    </g>

                    {/* Step 6 */}
                    <g className={`step-layer ${currentStep === 6 ? 'active' : ''}`}>
                        <text x="50" y="60" className="svg-text c-text" fontSize="30" fontWeight="bold">6. Putting It All Together: The Golden Rule</text>
                        <text x="50" y="100" className="svg-text c-text" fontSize="18" opacity="0.8">If you use them all together, they MUST appear in this exact order:</text>

                        <g transform="translate(50, 180)">
                            <rect x="0" y="0" width="220" height="80" rx="10" fill="#181825" stroke="#89b4fa" strokeWidth="3" />
                            <text x="15" y="30" className="svg-text c-func" fontSize="20" fontWeight="bold">1. Standard Args</text>
                            <text x="15" y="55" className="svg-code c-text" fontSize="16" opacity="0.7">e.g., (a, b)</text>

                            <text x="235" y="45" className="svg-text c-text" fontSize="30">➡️</text>

                            <rect x="290" y="0" width="220" height="80" rx="10" fill="#181825" stroke="#f9e2af" strokeWidth="3" />
                            <text x="350" y="30" className="svg-text c-special" fontSize="20" fontWeight="bold">*args</text>
                            <text x="310" y="55" className="svg-code c-text" fontSize="16" opacity="0.7">(Positional extras)</text>

                            <text x="525" y="45" className="svg-text c-text" fontSize="30">➡️</text>

                            <rect x="580" y="0" width="220" height="80" rx="10" fill="#181825" stroke="#f38ba8" strokeWidth="3" />
                            <text x="630" y="30" className="svg-text c-error" fontSize="20" fontWeight="bold">**kwargs</text>
                            <text x="600" y="55" className="svg-code c-text" fontSize="16" opacity="0.7">(Keyword extras)</text>
                        </g>

                        <rect x="50" y="320" width="850" height="150" rx="10" fill="#181825" stroke="#313244" strokeWidth="2" />
                        <text x="80" y="370" className="svg-code" fontSize="20">
                            <tspan className="c-keyword">def</tspan> <tspan className="c-func">master_function</tspan>(a, b, <tspan className="c-special">*args</tspan>, <tspan className="c-error">**kwargs</tspan>):
                        </text>
                        <text x="120" y="410" className="svg-code c-comment" fontSize="20">
                            # a and b are required
                        </text>
                        <text x="120" y="440" className="svg-code c-comment" fontSize="20">
                            # args catches remaining unnamed values as a Tuple
                        </text>
                        <text x="120" y="470" className="svg-code c-comment" fontSize="20">
                            # kwargs catches remaining named values as a Dict
                        </text>
                    </g>
                </svg>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#111827', padding: '16px', borderRadius: '12px', border: '1px solid #1f2937' }}>
                <button onClick={handlePrev} disabled={currentStep === 1} style={{ padding: '12px 24px', borderRadius: '8px', backgroundColor: currentStep === 1 ? '#374151' : '#1f2937', color: currentStep === 1 ? '#6b7280' : '#d1d5db', fontWeight: '500', transition: 'background-color 0.2s', border: 'none', cursor: currentStep === 1 ? 'not-allowed' : 'pointer' }}>
                    ← Previous
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div key={i} style={{ width: '12px', height: '12px', borderRadius: '9999px', transition: 'background-color 0.2s', backgroundColor: i + 1 === currentStep ? '#a855f7' : '#374151', boxShadow: i + 1 === currentStep ? '0 0 8px rgba(168,85,247,0.8)' : 'none' }}></div>
                    ))}
                </div>
                <button onClick={handleNext} disabled={currentStep === totalSteps} style={{ padding: '12px 24px', borderRadius: '8px', backgroundColor: currentStep === totalSteps ? '#374151' : '#9333ea', color: currentStep === totalSteps ? '#6b7280' : '#ffffff', fontWeight: '500', transition: 'background-color 0.2s', border: 'none', cursor: currentStep === totalSteps ? 'not-allowed' : 'pointer' }}>
                    Next Step →
                </button>
            </div>
        </div>
    );
};

export default KwargsAnimation;