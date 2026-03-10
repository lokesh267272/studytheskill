import React from 'react';

export const StackSVGVisualization: React.FC = () => {
    return (
        <div className="w-full overflow-x-auto -mx-2 md:mx-0 touch-pan-x overscroll-x-contain">
            <div className="min-w-[800px] sm:min-w-[900px] md:min-w-0 px-2 md:px-0">
                <svg 
                    viewBox="0 0 1000 800" 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="w-full h-auto max-w-full"
                    preserveAspectRatio="xMidYMid meet"
                    style={{ minHeight: '400px' }}
                >
                    <defs>
                        {/* Drop Shadow for elements */}
                        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.2"/>
                        </filter>
                        
                        <filter id="glowPush" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="6" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>

                        {/* Arrow Markers */}
                        <marker id="arrowPush" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 9 5 L 0 9 z" fill="#10b981" />
                        </marker>
                        <marker id="arrowPop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 9 5 L 0 9 z" fill="#ef4444" />
                        </marker>
                        <marker id="arrowTop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 9 5 L 0 9 z" fill="#3b82f6" />
                        </marker>

                        {/* Block Gradients - Adapted to lighter theme */}
                        <linearGradient id="grad0" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#7c3aed" />
                            <stop offset="100%" stopColor="#a78bfa" />
                        </linearGradient>
                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#4f46e5" />
                            <stop offset="100%" stopColor="#818cf8" />
                        </linearGradient>
                        <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#2563eb" />
                            <stop offset="100%" stopColor="#60a5fa" />
                        </linearGradient>
                        <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#0891b2" />
                            <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                        <linearGradient id="gradPush" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#34d399" />
                        </linearGradient>
                        <linearGradient id="gradPop" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ef4444" />
                            <stop offset="100%" stopColor="#f87171" />
                        </linearGradient>
                        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f8fafc" />
                            <stop offset="100%" stopColor="#f1f5f9" />
                        </linearGradient>
                    </defs>

                    {/* Background */}
                    <rect width="100%" height="100%" fill="url(#bgGrad)" rx="8" />

                    {/* Grid Pattern (Subtle) */}
                    <g stroke="#cbd5e1" strokeOpacity="0.3" strokeWidth="1">
                        <line x1="0" y1="200" x2="1000" y2="200" />
                        <line x1="0" y1="400" x2="1000" y2="400" />
                        <line x1="0" y1="600" x2="1000" y2="600" />
                        <line x1="250" y1="0" x2="250" y2="800" />
                        <line x1="500" y1="0" x2="500" y2="800" />
                        <line x1="750" y1="0" x2="750" y2="800" />
                    </g>

                    {/* Header / Titles */}
                    <text 
                        x="500" 
                        y="80" 
                        textAnchor="middle" 
                        fontSize="46" 
                        fontWeight="800" 
                        fill="#1e293b" 
                        letterSpacing="1"
                        className="text-[28px] sm:text-[36px] md:text-[46px]"
                        style={{ fontSize: 'clamp(28px, 4.6vw, 46px)' }}
                    >
                        Stack Data Structure
                    </text>
                    <rect x="360" y="105" width="280" height="36" rx="18" fill="#e2e8f0" fillOpacity="0.8" />
                    <text 
                        x="500" 
                        y="129" 
                        textAnchor="middle" 
                        fontSize="18" 
                        fontWeight="600" 
                        fill="#475569" 
                        letterSpacing="2"
                        style={{ fontSize: 'clamp(14px, 1.8vw, 18px)' }}
                    >
                        LIFO: Last-In, First-Out
                    </text>

                    {/* ========================================== */}
                    {/* MAIN CONTAINER (The Stack)                 */}
                    {/* ========================================== */}
                    {/* Back inside of container */}
                    <path d="M 350 260 L 350 720 Q 350 740 370 740 L 630 740 Q 650 740 650 720 L 650 260" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                    
                    {/* Front container borders (Left, Bottom, Right) */}
                    <path d="M 350 260 L 350 720 Q 350 740 370 740 L 630 740 Q 650 740 650 720 L 650 260" fill="none" stroke="#475569" strokeWidth="8" strokeLinecap="round" filter="url(#shadow)" />
                    
                    {/* Container Depth Indicators (Visual detailing) */}
                    <line x1="362" y1="260" x2="362" y2="720" stroke="#e2e8f0" strokeWidth="3" />
                    <line x1="638" y1="260" x2="638" y2="720" stroke="#e2e8f0" strokeWidth="3" />


                    {/* ========================================== */}
                    {/* STACK ELEMENTS                             */}
                    {/* ========================================== */}
                    <g filter="url(#shadow)">
                        {/* Element 0 (Bottom) */}
                        <rect x="370" y="650" width="260" height="70" rx="12" fill="url(#grad0)" stroke="#6d28d9" strokeWidth="2" />
                        <text 
                            x="500" 
                            y="692" 
                            textAnchor="middle" 
                            fontSize="24" 
                            fontWeight="700" 
                            fill="#ffffff"
                            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)' }}
                        >
                            Element 10
                        </text>
                        
                        {/* Element 1 */}
                        <rect x="370" y="565" width="260" height="70" rx="12" fill="url(#grad1)" stroke="#4f46e5" strokeWidth="2" />
                        <text 
                            x="500" 
                            y="607" 
                            textAnchor="middle" 
                            fontSize="24" 
                            fontWeight="700" 
                            fill="#ffffff"
                            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)' }}
                        >
                            Element 20
                        </text>
                        
                        {/* Element 2 */}
                        <rect x="370" y="480" width="260" height="70" rx="12" fill="url(#grad2)" stroke="#2563eb" strokeWidth="2" />
                        <text 
                            x="500" 
                            y="522" 
                            textAnchor="middle" 
                            fontSize="24" 
                            fontWeight="700" 
                            fill="#ffffff"
                            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)' }}
                        >
                            Element 30
                        </text>
                        
                        {/* Element 3 (Current Top) */}
                        <rect x="370" y="395" width="260" height="70" rx="12" fill="url(#grad3)" stroke="#0891b2" strokeWidth="2" />
                        <text 
                            x="500" 
                            y="437" 
                            textAnchor="middle" 
                            fontSize="24" 
                            fontWeight="700" 
                            fill="#ffffff"
                            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)' }}
                        >
                            Element 40
                        </text>
                    </g>

                    {/* Index Labels */}
                    <g fontSize="16" fontWeight="600" fill="#64748b">
                        <text 
                            x="680" 
                            y="692"
                            style={{ fontSize: 'clamp(12px, 1.6vw, 16px)' }}
                        >
                            Index 0 (Base)
                        </text>
                        <text 
                            x="680" 
                            y="607"
                            style={{ fontSize: 'clamp(12px, 1.6vw, 16px)' }}
                        >
                            Index 1
                        </text>
                        <text 
                            x="680" 
                            y="522"
                            style={{ fontSize: 'clamp(12px, 1.6vw, 16px)' }}
                        >
                            Index 2
                        </text>
                        <text 
                            x="680" 
                            y="437"
                            style={{ fontSize: 'clamp(12px, 1.6vw, 16px)' }}
                        >
                            Index 3
                        </text>
                    </g>

                    {/* Index lines connecting labels to blocks */}
                    <g stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4">
                        <line x1="640" y1="685" x2="670" y2="685" />
                        <line x1="640" y1="600" x2="670" y2="600" />
                        <line x1="640" y1="515" x2="670" y2="515" />
                        <line x1="640" y1="430" x2="670" y2="430" />
                    </g>

                    {/* ========================================== */}
                    {/* TOP POINTER                                */}
                    {/* ========================================== */}
                    <g filter="url(#shadow)">
                        <path d="M 200 430 L 340 430" fill="none" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" markerEnd="url(#arrowTop)" />
                        <rect x="90" y="405" width="100" height="50" rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
                        <text 
                            x="140" 
                            y="437" 
                            textAnchor="middle" 
                            fontSize="20" 
                            fontWeight="800" 
                            fill="#1e40af"
                            style={{ fontSize: 'clamp(16px, 2vw, 20px)' }}
                        >
                            TOP
                        </text>
                        <text 
                            x="140" 
                            y="480" 
                            textAnchor="middle" 
                            fontSize="14" 
                            fontWeight="500" 
                            fill="#64748b"
                            style={{ fontSize: 'clamp(11px, 1.4vw, 14px)' }}
                        >
                            Stack Pointer
                        </text>
                    </g>


                    {/* ========================================== */}
                    {/* PUSH OPERATION (Adding Element)            */}
                    {/* ========================================== */}
                    {/* Push Element */}
                    <g filter="url(#glowPush)">
                        <rect x="120" y="200" width="200" height="70" rx="12" fill="url(#gradPush)" stroke="#10b981" strokeWidth="2"/>
                        <text 
                            x="220" 
                            y="242" 
                            textAnchor="middle" 
                            fontSize="24" 
                            fontWeight="700" 
                            fill="#ffffff"
                            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)' }}
                        >
                            Element 50
                        </text>
                    </g>
                    
                    {/* Push Text */}
                    <text 
                        x="220" 
                        y="180" 
                        textAnchor="middle" 
                        fontSize="22" 
                        fontWeight="800" 
                        fill="#10b981"
                        style={{ fontSize: 'clamp(16px, 2.2vw, 22px)' }}
                    >
                        PUSH(50)
                    </text>

                    {/* Push Arrow Path */}
                    <path d="M 220 280 C 220 360, 450 250, 485 365" fill="none" stroke="#10b981" strokeWidth="6" strokeDasharray="8 6" markerEnd="url(#arrowPush)" />


                    {/* ========================================== */}
                    {/* POP OPERATION (Removing Element)           */}
                    {/* ========================================== */}
                    {/* Pop Element (Ghost/Removing state) */}
                    <g filter="url(#shadow)" opacity="0.8">
                        <rect x="680" y="200" width="200" height="70" rx="12" fill="url(#gradPop)" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 4" />
                        <text 
                            x="780" 
                            y="242" 
                            textAnchor="middle" 
                            fontSize="24" 
                            fontWeight="700" 
                            fill="#ffffff"
                            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)' }}
                        >
                            Element 40
                        </text>
                    </g>
                    
                    {/* Pop Text */}
                    <text 
                        x="780" 
                        y="180" 
                        textAnchor="middle" 
                        fontSize="22" 
                        fontWeight="800" 
                        fill="#ef4444"
                        style={{ fontSize: 'clamp(16px, 2.2vw, 22px)' }}
                    >
                        POP() → 40
                    </text>

                    {/* Pop Arrow Path */}
                    {/* Starting from the current top element, curving out to the popped destination */}
                    <path d="M 520 385 C 520 280, 780 340, 780 285" fill="none" stroke="#ef4444" strokeWidth="6" strokeDasharray="8 6" markerEnd="url(#arrowPop)" />


                    {/* ========================================== */}
                    {/* INFO PANELS                                */}
                    {/* ========================================== */}
                    
                    {/* Time Complexity Panel */}
                    <rect x="50" y="600" width="220" height="150" rx="12" fill="#ffffff" stroke="#475569" strokeWidth="2" filter="url(#shadow)" />
                    <rect x="50" y="600" width="220" height="40" rx="12" fill="#475569" />
                    {/* Hide bottom rounded corners of the header */}
                    <rect x="50" y="620" width="220" height="20" fill="#475569" />
                    <text 
                        x="160" 
                        y="626" 
                        textAnchor="middle" 
                        fontSize="16" 
                        fontWeight="700" 
                        fill="#f8fafc"
                        style={{ fontSize: 'clamp(13px, 1.6vw, 16px)' }}
                    >
                        Time Complexity
                    </text>
                    
                    <g fontSize="15" fontWeight="500" fill="#334155">
                        <text 
                            x="70" 
                            y="670"
                            style={{ fontSize: 'clamp(12px, 1.5vw, 15px)' }}
                        >
                            Push
                        </text>
                        <text 
                            x="240" 
                            y="670" 
                            textAnchor="end" 
                            fontWeight="700" 
                            fill="#10b981"
                            style={{ fontSize: 'clamp(12px, 1.5vw, 15px)' }}
                        >
                            O(1)
                        </text>
                        
                        <text 
                            x="70" 
                            y="700"
                            style={{ fontSize: 'clamp(12px, 1.5vw, 15px)' }}
                        >
                            Pop
                        </text>
                        <text 
                            x="240" 
                            y="700" 
                            textAnchor="end" 
                            fontWeight="700" 
                            fill="#ef4444"
                            style={{ fontSize: 'clamp(12px, 1.5vw, 15px)' }}
                        >
                            O(1)
                        </text>
                        
                        <text 
                            x="70" 
                            y="730"
                            style={{ fontSize: 'clamp(12px, 1.5vw, 15px)' }}
                        >
                            Peek / Top
                        </text>
                        <text 
                            x="240" 
                            y="730" 
                            textAnchor="end" 
                            fontWeight="700" 
                            fill="#3b82f6"
                            style={{ fontSize: 'clamp(12px, 1.5vw, 15px)' }}
                        >
                            O(1)
                        </text>
                    </g>

                    {/* Code Snippet Panel */}
                    <rect x="730" y="600" width="220" height="150" rx="12" fill="#ffffff" stroke="#475569" strokeWidth="2" filter="url(#shadow)" />
                    {/* Fake Mac Window Dots */}
                    <circle cx="750" cy="620" r="6" fill="#ef4444" />
                    <circle cx="770" cy="620" r="6" fill="#f59e0b" />
                    <circle cx="790" cy="620" r="6" fill="#10b981" />
                    <line x1="730" y1="640" x2="950" y2="640" stroke="#cbd5e1" strokeWidth="1" />
                    
                    <g fontFamily="monospace" fontSize="14" fill="#6366f1">
                        <text 
                            x="745" 
                            y="665"
                            style={{ fontSize: 'clamp(11px, 1.4vw, 14px)' }}
                        >
                            <tspan fill="#a855f7">class</tspan> <tspan fill="#1e293b">Stack</tspan> {'{'}</text>
                        <text 
                            x="760" 
                            y="688"
                            style={{ fontSize: 'clamp(11px, 1.4vw, 14px)' }}
                        >
                            <tspan fill="#3b82f6">push</tspan>(item);
                        </text>
                        <text 
                            x="760" 
                            y="711"
                            style={{ fontSize: 'clamp(11px, 1.4vw, 14px)' }}
                        >
                            <tspan fill="#3b82f6">pop</tspan>();
                        </text>
                        <text 
                            x="760" 
                            y="734"
                            style={{ fontSize: 'clamp(11px, 1.4vw, 14px)' }}
                        >
                            <tspan fill="#3b82f6">peek</tspan>();
                        </text>
                        <text 
                            x="745" 
                            y="757"
                            style={{ fontSize: 'clamp(11px, 1.4vw, 14px)' }}
                        >
                            {'}'}
                        </text>
                    </g>

                </svg>
            </div>
        </div>
    );
};
