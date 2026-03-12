"use client";

/**
 * NestedIfElseAnimation — React component converted from standalone HTML.
 * 24-second animated cycle showing 3 scenarios through a code editor,
 * terminal output, and an animated flowchart with execution token.
 */
export default function NestedIfElseAnimation() {
    return (
        <div className="w-full">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 800 1180"
                style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                }}
            >
                <defs>
                    {/* Arrowheads */}
                    <marker id="nif-arrow-gray" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L0,6 L9,3 z" fill="#475569" />
                    </marker>
                    <marker id="nif-arrow-green" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L0,6 L9,3 z" fill="#4ade80" />
                    </marker>
                    <marker id="nif-arrow-red" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L0,6 L9,3 z" fill="#f87171" />
                    </marker>

                    {/* Glow Filter */}
                    <filter id="nif-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>

                    <style>{`
/* Code Highlights Animations (24s cycle for 3 scenarios) */
@keyframes nifHlVars {
  0%,1%{opacity:0} 2%,4%{opacity:0.3} 5%,33%{opacity:0}
  34%,35%{opacity:0} 36%,38%{opacity:0.3} 39%,66%{opacity:0}
  67%,68%{opacity:0} 69%,71%{opacity:0.3} 72%,100%{opacity:0}
}
@keyframes nifHlDec1 {
  0%,3%{opacity:0} 4%,7%{opacity:0.3} 8%,36%{opacity:0}
  37%,40%{opacity:0.3} 41%,69%{opacity:0}
  70%,73%{opacity:0.3} 74%,100%{opacity:0}
}
@keyframes nifHlDec2 {
  0%,8%{opacity:0} 9%,12%{opacity:0.3} 13%,41%{opacity:0}
  42%,45%{opacity:0.3} 46%,100%{opacity:0}
}
@keyframes nifHlAct1 {
  0%,15%{opacity:0} 16%,23%{opacity:0.3} 24%,100%{opacity:0}
}
@keyframes nifHlAct2 {
  0%,48%{opacity:0} 49%,56%{opacity:0.3} 57%,100%{opacity:0}
}
@keyframes nifHlAct3 {
  0%,76%{opacity:0} 77%,89%{opacity:0.3} 90%,100%{opacity:0}
}
.nif-hl-vars{animation:nifHlVars 24s infinite}
.nif-hl-dec1{animation:nifHlDec1 24s infinite}
.nif-hl-dec2{animation:nifHlDec2 24s infinite}
.nif-hl-act1{animation:nifHlAct1 24s infinite}
.nif-hl-act2{animation:nifHlAct2 24s infinite}
.nif-hl-act3{animation:nifHlAct3 24s infinite}

/* Variable Value Swapping */
@keyframes nifV1 {
  0%,32%{opacity:1;transform:translateY(0)}
  33%,100%{opacity:0;transform:translateY(-5px)}
}
@keyframes nifV2 {
  0%,32%{opacity:0;transform:translateY(5px)}
  33%,65%{opacity:1;transform:translateY(0)}
  66%,100%{opacity:0;transform:translateY(-5px)}
}
@keyframes nifV3 {
  0%,65%{opacity:0;transform:translateY(5px)}
  66%,99%{opacity:1;transform:translateY(0)}
  100%{opacity:0;transform:translateY(-5px)}
}
.nif-var-1{animation:nifV1 24s infinite}
.nif-var-2{animation:nifV2 24s infinite}
.nif-var-3{animation:nifV3 24s infinite}

/* Terminal Output */
@keyframes nifTermO1 {
  0%,15%{opacity:0;clip-path:inset(0 100% 0 0)}
  16%,17%{opacity:1;clip-path:inset(0 100% 0 0)}
  19%,32%{opacity:1;clip-path:inset(0 0 0 0)}
  33%,100%{opacity:0;clip-path:inset(0 100% 0 0)}
}
@keyframes nifTermO2 {
  0%,48%{opacity:0;clip-path:inset(0 100% 0 0)}
  49%,50%{opacity:1;clip-path:inset(0 100% 0 0)}
  52%,65%{opacity:1;clip-path:inset(0 0 0 0)}
  66%,100%{opacity:0;clip-path:inset(0 100% 0 0)}
}
@keyframes nifTermO3 {
  0%,76%{opacity:0;clip-path:inset(0 100% 0 0)}
  77%,78%{opacity:1;clip-path:inset(0 100% 0 0)}
  80%,99%{opacity:1;clip-path:inset(0 0 0 0)}
  100%{opacity:0;clip-path:inset(0 100% 0 0)}
}
.nif-out-1{animation:nifTermO1 24s infinite ease-out}
.nif-out-2{animation:nifTermO2 24s infinite ease-out}
.nif-out-3{animation:nifTermO3 24s infinite ease-out}

/* Flowchart Node Pulsing — updated coords: D1 center 400,140  D2 center 250,240  A1 center 130,380  A2 center 370,380  A3 center 640,380 */
@keyframes nifNodeD1 {
  0%,5%{transform:scale(1);stroke:#334155;fill:#1e293b}
  6%,8%{transform:scale(1.05);stroke:#4ade80;fill:#14532d;stroke-width:3px}
  9%,38%{transform:scale(1);stroke:#334155;fill:#1e293b}
  39%,41%{transform:scale(1.05);stroke:#4ade80;fill:#14532d;stroke-width:3px}
  42%,71%{transform:scale(1);stroke:#334155;fill:#1e293b}
  72%,74%{transform:scale(1.05);stroke:#f87171;fill:#7f1d1d;stroke-width:3px}
  75%,100%{transform:scale(1);stroke:#334155;fill:#1e293b}
}
@keyframes nifNodeD2 {
  0%,10%{transform:scale(1);stroke:#334155;fill:#1e293b}
  11%,13%{transform:scale(1.05);stroke:#4ade80;fill:#14532d;stroke-width:3px}
  14%,43%{transform:scale(1);stroke:#334155;fill:#1e293b}
  44%,46%{transform:scale(1.05);stroke:#f87171;fill:#7f1d1d;stroke-width:3px}
  47%,100%{transform:scale(1);stroke:#334155;fill:#1e293b}
}
@keyframes nifNodeA1 {
  0%,15%{transform:scale(1);stroke:#334155;fill:#1e293b}
  16%,23%{transform:scale(1.05);stroke:#4ade80;fill:#14532d;stroke-width:3px}
  24%,100%{transform:scale(1);stroke:#334155;fill:#1e293b}
}
@keyframes nifNodeA2 {
  0%,48%{transform:scale(1);stroke:#334155;fill:#1e293b}
  49%,56%{transform:scale(1.05);stroke:#f87171;fill:#7f1d1d;stroke-width:3px}
  57%,100%{transform:scale(1);stroke:#334155;fill:#1e293b}
}
@keyframes nifNodeA3 {
  0%,76%{transform:scale(1);stroke:#334155;fill:#1e293b}
  77%,89%{transform:scale(1.05);stroke:#f87171;fill:#7f1d1d;stroke-width:3px}
  90%,100%{transform:scale(1);stroke:#334155;fill:#1e293b}
}
.nif-node-d1{animation:nifNodeD1 24s infinite ease-in-out;transform-origin:400px 140px}
.nif-node-d2{animation:nifNodeD2 24s infinite ease-in-out;transform-origin:250px 240px}
.nif-node-a1{animation:nifNodeA1 24s infinite ease-in-out;transform-origin:130px 380px}
.nif-node-a2{animation:nifNodeA2 24s infinite ease-in-out;transform-origin:370px 380px}
.nif-node-a3{animation:nifNodeA3 24s infinite ease-in-out;transform-origin:640px 380px}

/* Flow Path Animations */
@keyframes nifPt1 {
  0%,7%{opacity:0;stroke-width:2px}
  8%,30%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #4ade80)}
  31%,40%{opacity:0;stroke-width:2px}
  41%,63%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #4ade80)}
  64%,100%{opacity:0;stroke-width:2px}
}
@keyframes nifPt2 {
  0%,12%{opacity:0;stroke-width:2px}
  13%,30%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #4ade80)}
  31%,100%{opacity:0;stroke-width:2px}
}
@keyframes nifPf2 {
  0%,45%{opacity:0;stroke-width:2px}
  46%,63%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #f87171)}
  64%,100%{opacity:0;stroke-width:2px}
}
@keyframes nifPf1 {
  0%,73%{opacity:0;stroke-width:2px}
  74%,96%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #f87171)}
  97%,100%{opacity:0;stroke-width:2px}
}
.nif-path-t1{animation:nifPt1 24s infinite;stroke:#4ade80}
.nif-path-t2{animation:nifPt2 24s infinite;stroke:#4ade80}
.nif-path-f2{animation:nifPf2 24s infinite;stroke:#f87171}
.nif-path-f1{animation:nifPf1 24s infinite;stroke:#f87171}

@keyframes nifPe1{0%,23%{opacity:0}24%,30%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #4ade80)}31%,100%{opacity:0}}
@keyframes nifPe2{0%,56%{opacity:0}57%,63%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #f87171)}64%,100%{opacity:0}}
@keyframes nifPe3{0%,89%{opacity:0}90%,96%{opacity:1;stroke-width:4px;filter:drop-shadow(0 0 4px #f87171)}97%,100%{opacity:0}}
.nif-path-e1{animation:nifPe1 24s infinite;stroke:#4ade80}
.nif-path-e2{animation:nifPe2 24s infinite;stroke:#f87171}
.nif-path-e3{animation:nifPe3 24s infinite;stroke:#f87171}

/* Execution Token — updated coordinates to match new layout */
@keyframes nifTokenMove {
  /* S1: age=20, has_ticket=True → Enter Movie */
  0%,1%{transform:translate(400px,50px);fill:#eab308;opacity:0}
  2%,3%{transform:translate(400px,50px);fill:#eab308;opacity:1}
  4%,5%{transform:translate(400px,140px);fill:#eab308}
  6%,7%{transform:translate(400px,140px);fill:#4ade80}
  8%{transform:translate(250px,140px);fill:#4ade80}
  9%,10%{transform:translate(250px,240px);fill:#eab308}
  11%,12%{transform:translate(250px,240px);fill:#4ade80}
  13%{transform:translate(130px,240px);fill:#4ade80}
  14%,15%{transform:translate(130px,380px);fill:#4ade80}
  16%,23%{transform:translate(130px,380px);fill:#4ade80}
  24%{transform:translate(130px,490px);fill:#4ade80}
  26%{transform:translate(400px,490px);fill:#4ade80}
  27%,29%{transform:translate(400px,530px);fill:#4ade80;opacity:1}
  30%,33%{transform:translate(400px,530px);opacity:0}
  /* S2: age=20, has_ticket=False → Buy Ticket */
  33.3%,34%{transform:translate(400px,50px);fill:#eab308;opacity:0}
  35%,36%{transform:translate(400px,50px);fill:#eab308;opacity:1}
  37%,38%{transform:translate(400px,140px);fill:#eab308}
  39%,40%{transform:translate(400px,140px);fill:#4ade80}
  41%{transform:translate(250px,140px);fill:#4ade80}
  42%,43%{transform:translate(250px,240px);fill:#eab308}
  44%,45%{transform:translate(250px,240px);fill:#f87171}
  46%{transform:translate(370px,240px);fill:#f87171}
  47%,48%{transform:translate(370px,380px);fill:#f87171}
  49%,56%{transform:translate(370px,380px);fill:#f87171}
  57%{transform:translate(370px,490px);fill:#f87171}
  59%{transform:translate(400px,490px);fill:#f87171}
  60%,62%{transform:translate(400px,530px);fill:#f87171;opacity:1}
  63%,66%{transform:translate(400px,530px);opacity:0}
  /* S3: age=15, has_ticket=False → Too Young */
  66.6%,67%{transform:translate(400px,50px);fill:#eab308;opacity:0}
  68%,69%{transform:translate(400px,50px);fill:#eab308;opacity:1}
  70%,71%{transform:translate(400px,140px);fill:#eab308}
  72%,73%{transform:translate(400px,140px);fill:#f87171}
  74%{transform:translate(640px,140px);fill:#f87171}
  75%,76%{transform:translate(640px,380px);fill:#f87171}
  77%,89%{transform:translate(640px,380px);fill:#f87171}
  90%{transform:translate(640px,490px);fill:#f87171}
  92%{transform:translate(400px,490px);fill:#f87171}
  93%,95%{transform:translate(400px,530px);fill:#f87171;opacity:1}
  96%,100%{transform:translate(400px,530px);opacity:0}
}
.nif-exec-token{animation:nifTokenMove 24s infinite ease-in-out}

@keyframes nifBlink{0%,49%{fill:#f8fafc}50%,100%{fill:transparent}}
.nif-cursor-blink{animation:nifBlink 1s infinite}
                    `}</style>
                </defs>

                {/* Background */}
                <rect width="800" height="1180" fill="#ffffff" />

                {/* Grid */}
                <g stroke="#f1f5f9" strokeWidth="1.5">
                    {Array.from({ length: 17 }, (_, i) => (i + 1) * 70).map(y => (
                        <line key={`h${y}`} x1="0" y1={y} x2="800" y2={y} />
                    ))}
                    {Array.from({ length: 11 }, (_, i) => (i + 1) * 70).map(x => (
                        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="1180" />
                    ))}
                </g>

                {/* ==================== TOP PANEL: CODE & TERMINAL ==================== */}
                <g>
                    {/* Code Editor Window — full width */}
                    <rect x="20" y="20" width="760" height="330" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <path d="M 20 55 L 780 55" stroke="#334155" strokeWidth="2" />
                    <circle cx="40" cy="38" r="6" fill="#ef4444" />
                    <circle cx="60" cy="38" r="6" fill="#eab308" />
                    <circle cx="80" cy="38" r="6" fill="#22c55e" />
                    <text x="100" y="43" fill="#94a3b8" fontSize="14" fontFamily="monospace">main.py</text>

                    {/* Background Highlights */}
                    <rect className="nif-hl-vars" x="25" y="65" width="750" height="50" fill="#2563eb" rx="4" opacity="0" />
                    <rect className="nif-hl-dec1" x="25" y="122" width="750" height="24" fill="#2563eb" rx="4" opacity="0" />
                    <rect className="nif-hl-dec2" x="25" y="147" width="750" height="24" fill="#2563eb" rx="4" opacity="0" />
                    <rect className="nif-hl-act1" x="25" y="172" width="750" height="24" fill="#2563eb" rx="4" opacity="0" />
                    <rect className="nif-hl-act2" x="25" y="232" width="750" height="24" fill="#2563eb" rx="4" opacity="0" />
                    <rect className="nif-hl-act3" x="25" y="292" width="750" height="24" fill="#2563eb" rx="4" opacity="0" />

                    {/* Variables (Scenario 1) */}
                    <text className="nif-var-1" x="35" y="85" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#e06c75">age</tspan> <tspan fill="#abb2bf">=</tspan> <tspan fill="#d19a66">20</tspan>
                        <tspan fill="#64748b" fontWeight="normal" fontSize="14" dx="85"># Scenario 1</tspan>
                    </text>
                    <text className="nif-var-1" x="35" y="110" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#e06c75">has_ticket</tspan> <tspan fill="#abb2bf">=</tspan> <tspan fill="#d19a66">True</tspan>
                    </text>

                    {/* Variables (Scenario 2) */}
                    <text className="nif-var-2" x="35" y="85" fontFamily="monospace" fontSize="16" fontWeight="bold" opacity="0">
                        <tspan fill="#e06c75">age</tspan> <tspan fill="#abb2bf">=</tspan> <tspan fill="#d19a66">20</tspan>
                        <tspan fill="#64748b" fontWeight="normal" fontSize="14" dx="85"># Scenario 2</tspan>
                    </text>
                    <text className="nif-var-2" x="35" y="110" fontFamily="monospace" fontSize="16" fontWeight="bold" opacity="0">
                        <tspan fill="#e06c75">has_ticket</tspan> <tspan fill="#abb2bf">=</tspan> <tspan fill="#d19a66">False</tspan>
                    </text>

                    {/* Variables (Scenario 3) */}
                    <text className="nif-var-3" x="35" y="85" fontFamily="monospace" fontSize="16" fontWeight="bold" opacity="0">
                        <tspan fill="#e06c75">age</tspan> <tspan fill="#abb2bf">=</tspan> <tspan fill="#d19a66">15</tspan>
                        <tspan fill="#64748b" fontWeight="normal" fontSize="14" dx="85"># Scenario 3</tspan>
                    </text>
                    <text className="nif-var-3" x="35" y="110" fontFamily="monospace" fontSize="16" fontWeight="bold" opacity="0">
                        <tspan fill="#e06c75">has_ticket</tspan> <tspan fill="#abb2bf">=</tspan> <tspan fill="#d19a66">False</tspan>
                    </text>

                    {/* Outer If */}
                    <text x="35" y="140" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#c678dd">if</tspan> <tspan fill="#e06c75">age</tspan> <tspan fill="#56b6c2">{">="}</tspan> <tspan fill="#d19a66">18</tspan><tspan fill="#abb2bf">:</tspan>
                    </text>
                    {/* Inner If */}
                    <text x="65" y="165" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#c678dd">if</tspan> <tspan fill="#e06c75">has_ticket</tspan><tspan fill="#abb2bf">:</tspan>
                    </text>
                    {/* Inner True */}
                    <text x="95" y="190" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#61afef">print</tspan><tspan fill="#abb2bf">(</tspan><tspan fill="#98c379">"Enter Movie"</tspan><tspan fill="#abb2bf">)</tspan>
                    </text>
                    {/* Inner Else */}
                    <text x="65" y="225" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#c678dd">else</tspan><tspan fill="#abb2bf">:</tspan>
                    </text>
                    {/* Inner False */}
                    <text x="95" y="250" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#61afef">print</tspan><tspan fill="#abb2bf">(</tspan><tspan fill="#98c379">"Buy Ticket"</tspan><tspan fill="#abb2bf">)</tspan>
                    </text>
                    {/* Outer Else */}
                    <text x="35" y="285" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#c678dd">else</tspan><tspan fill="#abb2bf">:</tspan>
                    </text>
                    {/* Outer False */}
                    <text x="65" y="310" fontFamily="monospace" fontSize="16" fontWeight="bold">
                        <tspan fill="#61afef">print</tspan><tspan fill="#abb2bf">(</tspan><tspan fill="#98c379">"Too Young"</tspan><tspan fill="#abb2bf">)</tspan>
                    </text>

                    {/* Terminal Window — full width */}
                    <rect x="20" y="370" width="760" height="180" rx="8" fill="#020617" stroke="#334155" strokeWidth="2" />
                    <path d="M 20 405 L 780 405" stroke="#1e293b" strokeWidth="2" />
                    <text x="35" y="393" fill="#64748b" fontSize="14" fontFamily="monospace" fontWeight="bold">Terminal</text>

                    <text x="35" y="435" fontFamily="monospace" fontSize="16" fill="#334155">{">"} python main.py</text>

                    {/* Terminal Outputs */}
                    <text className="nif-out-1" x="35" y="465" fontFamily="monospace" fontSize="16" fill="#f8fafc" opacity="0">Enter Movie</text>
                    <rect className="nif-out-1 nif-cursor-blink" x="135" y="451" width="10" height="16" fill="#f8fafc" opacity="0" />

                    <text className="nif-out-2" x="35" y="465" fontFamily="monospace" fontSize="16" fill="#f8fafc" opacity="0">Buy Ticket</text>
                    <rect className="nif-out-2 nif-cursor-blink" x="125" y="451" width="10" height="16" fill="#f8fafc" opacity="0" />

                    <text className="nif-out-3" x="35" y="465" fontFamily="monospace" fontSize="16" fill="#f8fafc" opacity="0">Too Young</text>
                    <rect className="nif-out-3 nif-cursor-blink" x="115" y="451" width="10" height="16" fill="#f8fafc" opacity="0" />
                </g>

                {/* ==================== BOTTOM PANEL: FLOWCHART ==================== */}
                {/* All nodes repositioned to fit in 0-800px, no translate needed */}
                {/* Centers: Start=400, D1=400, D2=250, A1=130, A2=370, A3=640, End=400 */}
                <g transform="translate(0, 570)">

                    {/* STATIC GRAY PATHS */}
                    <path d="M 400 70 L 400 100" stroke="#475569" strokeWidth="2" markerEnd="url(#nif-arrow-gray)" />
                    {/* D1 True → D2 */}
                    <path d="M 300 140 L 250 140 L 250 195" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#nif-arrow-gray)" />
                    {/* D1 False → A3 */}
                    <path d="M 500 140 L 640 140 L 640 350" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#nif-arrow-gray)" />
                    {/* D2 True → A1 */}
                    <path d="M 150 240 L 130 240 L 130 350" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#nif-arrow-gray)" />
                    {/* D2 False → A2 */}
                    <path d="M 350 240 L 370 240 L 370 350" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#nif-arrow-gray)" />
                    {/* Merge to End */}
                    <path d="M 130 405 L 130 490 L 400 490 L 400 520" fill="none" stroke="#475569" strokeWidth="2" markerEnd="url(#nif-arrow-gray)" />
                    <path d="M 370 405 L 370 490 L 400 490" fill="none" stroke="#475569" strokeWidth="2" />
                    <path d="M 640 405 L 640 490 L 400 490" fill="none" stroke="#475569" strokeWidth="2" />

                    {/* ANIMATED COLORED PATHS */}
                    <path className="nif-path-t1" d="M 300 140 L 250 140 L 250 195" fill="none" markerEnd="url(#nif-arrow-green)" />
                    <path className="nif-path-f1" d="M 500 140 L 640 140 L 640 350" fill="none" markerEnd="url(#nif-arrow-red)" />
                    <path className="nif-path-t2" d="M 150 240 L 130 240 L 130 350" fill="none" markerEnd="url(#nif-arrow-green)" />
                    <path className="nif-path-f2" d="M 350 240 L 370 240 L 370 350" fill="none" markerEnd="url(#nif-arrow-red)" />

                    <path className="nif-path-e1" d="M 130 405 L 130 490 L 400 490 L 400 520" fill="none" markerEnd="url(#nif-arrow-green)" />
                    <path className="nif-path-e2" d="M 370 405 L 370 490 L 400 490 L 400 520" fill="none" markerEnd="url(#nif-arrow-red)" />
                    <path className="nif-path-e3" d="M 640 405 L 640 490 L 400 490 L 400 520" fill="none" markerEnd="url(#nif-arrow-red)" />

                    {/* NODES */}
                    {/* Start Node */}
                    <rect x="320" y="30" width="160" height="40" rx="20" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="400" y="55" fontFamily="sans-serif" fontSize="16" fill="#f8fafc" fontWeight="bold" textAnchor="middle">Start Variables</text>

                    {/* Dec 1 (Outer If) — center 400 */}
                    <polygon className="nif-node-d1" points="400,100 500,140 400,180 300,140" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="400" y="145" fontFamily="monospace" fontSize="16" fill="#f8fafc" fontWeight="bold" textAnchor="middle">age {">="} 18</text>

                    <text x="305" y="130" fontFamily="sans-serif" fontSize="14" fill="#4ade80" fontWeight="bold" textAnchor="end">True</text>
                    <text x="495" y="130" fontFamily="sans-serif" fontSize="14" fill="#f87171" fontWeight="bold" textAnchor="start">False</text>

                    {/* Dec 2 (Inner If) — center 250 */}
                    <polygon className="nif-node-d2" points="250,200 350,240 250,280 150,240" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="250" y="245" fontFamily="monospace" fontSize="16" fill="#f8fafc" fontWeight="bold" textAnchor="middle">has_ticket</text>

                    <text x="155" y="230" fontFamily="sans-serif" fontSize="14" fill="#4ade80" fontWeight="bold" textAnchor="end">True</text>
                    <text x="345" y="230" fontFamily="sans-serif" fontSize="14" fill="#f87171" fontWeight="bold" textAnchor="start">False</text>

                    {/* Act 1: True / True — center 130 */}
                    <rect className="nif-node-a1" x="50" y="355" width="160" height="50" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="130" y="385" fontFamily="monospace" fontSize="14" fill="#f8fafc" textAnchor="middle">print("Enter Movie")</text>

                    {/* Act 2: True / False — center 370 */}
                    <rect className="nif-node-a2" x="290" y="355" width="160" height="50" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="370" y="385" fontFamily="monospace" fontSize="14" fill="#f8fafc" textAnchor="middle">print("Buy Ticket")</text>

                    {/* Act 3: False Outer — center 640 */}
                    <rect className="nif-node-a3" x="560" y="355" width="160" height="50" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="640" y="385" fontFamily="monospace" fontSize="14" fill="#f8fafc" textAnchor="middle">print("Too Young")</text>

                    {/* End Node */}
                    <rect x="330" y="525" width="140" height="40" rx="20" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="400" y="550" fontFamily="sans-serif" fontSize="16" fill="#94a3b8" fontWeight="bold" textAnchor="middle">Continue...</text>

                    {/* THE EXECUTION TOKEN */}
                    <circle className="nif-exec-token" cx="0" cy="0" r="10" filter="url(#nif-glow)" />
                </g>
            </svg>
        </div>
    );
}