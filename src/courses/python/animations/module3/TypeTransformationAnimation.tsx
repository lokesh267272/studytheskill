import { useEffect, useState } from "react";

/**
 * TypeTransformationAnimation 
 * – Desktop (≥ 600 px) : viewBox="0 0 960 720"
 * – Mobile  (<  600 px) : viewBox="0 0 420 1030"
 *
 * Drop this component anywhere in your React tree; it is fully self-contained.
 */
export default function TypeTransformationAnimation() {
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth < 600 : false
    );

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 599px)");
        const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener("change", handler);
        setIsMobile(mq.matches);
        return () => mq.removeEventListener("change", handler);
    }, []);

    const vb = isMobile ? "0 0 420 1350" : "0 0 960 900";

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={vb}
            style={{ width: "100%", height: "auto", display: "block" }}
            fontFamily="system-ui, sans-serif"
        >
            <defs>
                {/* ── Gradients ── */}
                <linearGradient id="boxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="numLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                    <stop offset="30%" stopColor="#cbd5e1" stopOpacity="1" />
                    <stop offset="70%" stopColor="#cbd5e1" stopOpacity="1" />
                    <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
                </linearGradient>

                {/* Arrow Gradient */}
                <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="1" />
                </linearGradient>

                {/* ── Filters ── */}
                <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glowSm">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>

                {/* ── Keyframe animations ── */}
                <style>{`
          .pulse  { animation: pulse  2s ease-in-out infinite; }
          .pulse2 { animation: pulse  2s ease-in-out infinite 0.3s; }
          .pulse3 { animation: pulse  2s ease-in-out infinite 0.6s; }
          @keyframes pulse  { 0%,100%{opacity:.6} 50%{opacity:1} }
          .floaty { animation: floaty 3s ease-in-out infinite; }
          @keyframes floaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
          .blink  { animation: blink  1.2s step-end infinite; }
          @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
          
          .flowLine {
             stroke-dasharray: 8;
             animation: flowDash 15s linear infinite;
          }
          @keyframes flowDash {
             to { stroke-dashoffset: -100; }
          }
          
          .cast-anim-1 { animation: castSeq1 4s infinite; }
          .cast-anim-2 { animation: castSeq2 4s infinite; }
          .cast-bg-1 { animation: bgSeq1 4s infinite; }
          
          @keyframes bgSeq1 {
             0%, 30% { fill: #1e293b; }
             40%, 90% { fill: #064e3b; }
             100% { fill: #1e293b; }
          }
          @keyframes castSeq1 {
             0%, 30% { opacity: 1; transform: scale(1); }
             35%, 100% { opacity: 0; transform: scale(0.8); }
          }
          @keyframes castSeq2 {
             0%, 35% { opacity: 0; transform: scale(0.8) translateY(10px); }
             40%, 90% { opacity: 1; transform: scale(1) translateY(0); }
             100% { opacity: 0; transform: scale(0.8) translateY(-10px); }
          }
        `}</style>
            </defs>

            {isMobile ? <MobileLayout /> : <DesktopLayout />}
        </svg>
    );
}

/* ================================================================
   DESKTOP  960 × 720 
   ================================================================ */
function DesktopLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="960" height="900" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[68, 136, 204, 272, 340, 408, 476, 544, 612, 680, 748, 816, 884].map(y => (
                    <line key={y} x1="0" y1={y} x2="960" y2={y} />
                ))}
                {[96, 192, 288, 384, 480, 576, 672, 768, 864].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="900" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="20" y="18" width="148" height="26" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="94" y="35" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="bold">MODULE 3 · DATA TYPES</text>
            <text x="480" y="53" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0f172a" letterSpacing="4">TYPE CONVERSION</text>
            <text x="480" y="71" textAnchor="middle" fontSize="13" fill="#64748b" letterSpacing="8" fontWeight="bold">PYTHON · casting</text>
            <line x1="200" y1="80" x2="760" y2="80" stroke="url(#numLineGrad)" strokeWidth="1" />
            <text x="880" y="108" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">int("5")</text>
            <text x="880" y="120" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">float(3)</text>
            <text x="880" y="132" fontSize="10" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">str(9.1)</text>

            {/* ── 01 DEFINITION ── */}
            <text x="30" y="114" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="30" y1="117" x2="930" y2="117" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="124" width="900" height="56" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="30" y="124" width="6" height="56" rx="3" fill="#0ea5e9" />
            <text x="52" y="146" fontSize="13" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="90" y="146" fontSize="14" fill="#e2e8f0">Type conversion (type casting) is the process of </text>
            <text x="430" y="146" fontSize="14" fill="#fbbf24" fontWeight="bold">changing</text>
            <text x="500" y="146" fontSize="14" fill="#e2e8f0"> a variable from one data type to another.</text>
            <text x="52" y="166" fontSize="13" fill="#94a3b8">This is often required when mixing different types or performing operations that require a specific type.</text>

            {/* ── 02 THE PROCESS (Visual casting mechanism) ── */}
            <text x="30" y="208" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · THE PROCESS</text>
            <line x1="30" y1="211" x2="930" y2="211" stroke="#e2e8f0" strokeWidth="1" />

            <g transform="translate(130, 230)">
                {/* Input Object */}
                <rect x="0" y="0" width="160" height="80" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="80" y="25" textAnchor="middle" fontSize="12" fill="#94a3b8">str</text>
                <text x="80" y="55" textAnchor="middle" fontSize="24" fill="#a3e635" fontWeight="bold" fontFamily="'Courier New', monospace">"42"</text>

                {/* Arrow and Function Box */}
                <line x1="160" y1="40" x2="250" y2="40" stroke="url(#arrowGrad)" strokeWidth="4" className="flowLine" />
                <polygon points="245,35 255,40 245,45" fill="#0ea5e9" />

                <rect x="250" y="10" width="200" height="60" rx="30" fill="#020617" stroke="#0ea5e9" strokeWidth="2" filter="url(#glowSm)" />
                <text x="350" y="46" textAnchor="middle" fontSize="22" fill="#38bdf8" fontFamily="'Courier New', monospace" fontWeight="bold">int()</text>
                <text x="350" y="86" textAnchor="middle" fontSize="11" fill="#64748b">Casting Function</text>

                <line x1="450" y1="40" x2="540" y2="40" stroke="url(#arrowGrad)" strokeWidth="4" className="flowLine" />
                <polygon points="535,35 545,40 535,45" fill="#0ea5e9" />

                {/* Output Object (Animated state) */}
                <rect x="540" y="0" width="160" height="80" rx="8" className="cast-bg-1" stroke="#475569" strokeWidth="2" />

                {/* State 1: "?" */}
                <g className="cast-anim-1">
                    <text x="620" y="25" textAnchor="middle" fontSize="12" fill="#94a3b8">Processing...</text>
                    <text x="620" y="55" textAnchor="middle" fontSize="24" fill="#64748b" fontWeight="bold">?</text>
                </g>

                {/* State 2: Transformed */}
                <g className="cast-anim-2">
                    <text x="620" y="25" textAnchor="middle" fontSize="12" fill="#34d399">int</text>
                    <text x="620" y="55" textAnchor="middle" fontSize="28" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">42</text>
                </g>
            </g>

            {/* ── 02B WHAT HAPPENS IN MEMORY ── */}
            <text x="30" y="342" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">02B · HOW MEMORY HANDLES THIS</text>
            <line x1="30" y1="345" x2="930" y2="345" stroke="#e2e8f0" strokeWidth="1" />

            <g transform="translate(130, 360)">
                <text x="0" y="20" fontSize="13" fill="#64748b">When you cast in Python, the original value is not changed.</text>
                <text x="0" y="40" fontSize="13" fill="#64748b">Instead, <tspan fill="#34d399" fontWeight="bold">an entirely new object</tspan> is created in memory.</text>

                {/* Variable names */}
                <rect x="30" y="60" width="80" height="30" rx="4" fill="#0f172a" />
                <text x="70" y="80" textAnchor="middle" fontSize="14" fill="#38bdf8" fontFamily="'Courier New', monospace" fontWeight="bold">num_str</text>

                <rect x="30" y="110" width="80" height="30" rx="4" fill="#0f172a" />
                <text x="70" y="130" textAnchor="middle" fontSize="14" fill="#38bdf8" fontFamily="'Courier New', monospace" fontWeight="bold">num_int</text>

                {/* Paths mapping variables to objects */}
                <path d="M 110 75 L 270 75" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" fill="none" />
                <path d="M 110 125 L 420 125" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" fill="none" />

                {/* Memory container */}
                <rect x="250" y="0" width="400" height="190" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="10 6" />
                <text x="450" y="25" textAnchor="middle" fontSize="12" fill="#94a3b8" fontWeight="bold" letterSpacing="2">COMPUTER MEMORY (HEAP)</text>

                {/* Initial Object */}
                <rect x="270" y="50" width="120" height="70" rx="8" fill="#1e293b" />
                <text x="330" y="70" textAnchor="middle" fontSize="10" fill="#94a3b8">ID: 0x1A4F</text>
                <line x1="270" y1="80" x2="390" y2="80" stroke="#334155" strokeWidth="1" />
                <text x="330" y="105" textAnchor="middle" fontSize="18" fill="#a3e635" fontWeight="bold" fontFamily="'Courier New', monospace">"42"</text>

                {/* Second (New) Object */}
                <rect x="420" y="80" width="120" height="70" rx="8" fill="#064e3b" className="cast-bg-1" />
                <text x="480" y="100" textAnchor="middle" fontSize="10" fill="#94a3b8">ID: 0x9B2C</text>
                <line x1="420" y1="110" x2="540" y2="110" stroke="#334155" strokeWidth="1" />
                <text x="480" y="135" textAnchor="middle" fontSize="18" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">42</text>

                <text x="330" y="140" textAnchor="middle" fontSize="12" fill="#94a3b8">Still Exists!</text>
                <text x="480" y="170" textAnchor="middle" fontSize="12" fill="#34d399">New Object!</text>
            </g>

            {/* ── 03 CODE ── */}
            <text x="30" y="562" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="30" y1="565" x2="930" y2="565" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="30" y="573" width="400" height="175" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="30" y="573" width="400" height="32" rx="8" fill="#1e293b" />
            <rect x="30" y="593" width="400" height="12" fill="#1e293b" />
            <circle cx="52" cy="589" r="6" fill="#ef4444" />
            <circle cx="72" cy="589" r="6" fill="#f59e0b" />
            <circle cx="92" cy="589" r="6" fill="#10b981" />
            <text x="230" y="593" textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_casting.py</text>
            <text x="50" y="625" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace"># Explicit type conversion</text>
            <text x="50" y="646" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">"10"</tspan><tspan fill="#64748b">          # str</tspan></text>
            <text x="50" y="666" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">y</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#c084fc">int</tspan><tspan fill="#e2e8f0">(x)       </tspan><tspan fill="#64748b"># Cast to int: 10</tspan></text>
            <text x="50" y="686" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">z</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#c084fc">float</tspan><tspan fill="#e2e8f0">(y)     </tspan><tspan fill="#64748b"># Cast to float: 10.0</tspan></text>
            <text x="50" y="720" fontSize="14" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(y))   </tspan><tspan fill="#64748b"># &lt;class 'int'&gt;</tspan></text>

            {/* Terminal */}
            <rect x="30" y="755" width="400" height="40" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="48" y="780" fontSize="13" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="65" y="780" fontSize="13" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'int'&gt;</text>
            <rect x="175" y="768" width="8" height="15" fill="#34d399" className="blink" />

            {/* ── 03b PROPERTIES ── */}
            <rect x="448" y="573" width="482" height="222" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="470" y="597" fontSize="11" fill="#38bdf8" fontWeight="bold" letterSpacing="1">CASTING FUNCTIONS</text>
            <rect x="462" y="604" width="454" height="34" rx="4" fill="#1e293b" />
            <text x="485" y="626" fontSize="14" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">int()</text>
            <text x="545" y="625" fontSize="13" fill="#94a3b8">Converts to integer (drops decimals)</text>

            <rect x="462" y="642" width="454" height="34" rx="4" fill="#0f172a" />
            <text x="485" y="664" fontSize="14" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">float()</text>
            <text x="560" y="663" fontSize="13" fill="#94a3b8">Converts to floating-point number</text>

            <rect x="462" y="680" width="454" height="34" rx="4" fill="#1e293b" />
            <text x="485" y="702" fontSize="14" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">str()</text>
            <text x="545" y="701" fontSize="13" fill="#94a3b8">Converts value to a string format</text>

            <rect x="462" y="718" width="454" height="34" rx="4" fill="#0f172a" />
            <text x="485" y="740" fontSize="14" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">bool()</text>
            <text x="555" y="739" fontSize="13" fill="#94a3b8">Evaluates truthiness (0, "", [], None are False)</text>

            <rect x="462" y="756" width="454" height="30" rx="4" fill="#ca8a04" opacity="0.1" />
            <text x="478" y="775" fontSize="12" fill="#fbbf24">Note: Implicit casting happens automatically (e.g. 1 + 2.0 = 3.0)</text>

            {/* ── 04 EXAMPLES ── */}
            <text x="30" y="822" fontSize="11" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · TRANSFORMATION EXAMPLES</text>
            <line x1="30" y1="826" x2="930" y2="826" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { x: 30, from: "str", val1: '"3"', func: "int()", to: "int", val2: "3", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 24 },
                { x: 180, from: "float", val1: "3.9", func: "int()", to: "int", val2: "3", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 24 },
                { x: 330, from: "int", val1: "5", func: "float()", to: "float", val2: "5.0", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 24 },
                { x: 480, from: "str", val1: '"2.5"', func: "float()", to: "float", val2: "2.5", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 20 },
                { x: 630, from: "int", val1: "42", func: "str()", to: "str", val2: '"42"', fill: "url(#boxGrad)", sc: "#a3e635", lc: "#bef264", fs: 20 },
                { x: 780, from: "str", val1: '""', func: "bool()", to: "bool", val2: "False", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 20 },
            ].map(({ x, from, val1, func, to, val2, fill, sc, lc, fs }, i) => (
                <g key={i}>
                    <rect x={x} y="838" width={i === 5 ? 150 : 136} height="72" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                    <text x={x + (i === 5 ? 75 : 68)} y="860" textAnchor="middle" fontSize={13} fill="#e2e8f0" fontFamily="'Courier New', monospace">{func}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="882" textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{val1} <tspan fill="#64748b">→</tspan> {val2}</text>
                    <text x={x + (i === 5 ? 75 : 68)} y="900" textAnchor="middle" fontSize="11" fill={lc}>{from} to {to}</text>
                </g>
            ))}
        </g>
    );
}

/* ================================================================
   MOBILE  420 × 1030  — stacked single-column
   ================================================================ */
function MobileLayout() {
    return (
        <g>
            {/* Background */}
            <rect width="420" height="1350" fill="#ffffff" />

            {/* Grid */}
            <g stroke="#f1f5f9" strokeWidth="1.5">
                {[80, 160, 240, 320, 400, 480, 560, 640, 720, 800, 880, 960, 1040, 1120, 1200, 1280].map(y => (
                    <line key={y} x1="0" y1={y} x2="420" y2={y} />
                ))}
                {[105, 210, 315].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="1350" />
                ))}
            </g>

            {/* ── HEADER ── */}
            <rect x="12" y="14" width="148" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="86" y="29" textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">MODULE 3 · DATA TYPES</text>
            <text x="210" y="60" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a" letterSpacing="2">TYPE CONVERSION</text>
            <text x="210" y="76" textAnchor="middle" fontSize="11" fill="#64748b" letterSpacing="6" fontWeight="bold">PYTHON · casting</text>
            <line x1="40" y1="84" x2="380" y2="84" stroke="url(#numLineGrad)" strokeWidth="1" />
            <text x="360" y="100" fontSize="8" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.6" className="pulse">int("5")</text>
            <text x="360" y="110" fontSize="8" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.5" className="pulse2">float(3)</text>
            <text x="360" y="120" fontSize="8" fill="#cbd5e1" fontFamily="'Courier New', monospace" opacity="0.4" className="pulse3">str(9.1)</text>

            {/* ── 01 DEFINITION ── */}
            <text x="14" y="138" fontSize="10" fill="#64748b" fontWeight="bold" letterSpacing="2">01 · DEFINITION</text>
            <line x1="14" y1="141" x2="406" y2="141" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="147" width="392" height="82" rx="6" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
            <rect x="14" y="147" width="5" height="82" rx="2" fill="#0ea5e9" />
            <text x="26" y="167" fontSize="11" fill="#38bdf8" fontFamily="'Courier New', monospace">def:</text>
            <text x="52" y="167" fontSize="12" fill="#e2e8f0">Type conversion (type casting) is changing </text>
            <text x="52" y="184" fontSize="12" fill="#e2e8f0">a variable from one data type to another.</text>
            <text x="26" y="206" fontSize="11" fill="#94a3b8">Often required when mixing types or doing </text>
            <text x="26" y="222" fontSize="11" fill="#94a3b8">operations requiring a specific</text>
            <text x="175" y="222" fontSize="11" fill="#fbbf24" fontWeight="bold">target type</text>

            {/* ── 02 THE PROCESS (Visual casting mechanism) ── */}
            <text x="14" y="252" fontSize="10" fill="#64748b" fontWeight="bold" letterSpacing="2">02 · THE PROCESS</text>
            <line x1="14" y1="255" x2="406" y2="255" stroke="#e2e8f0" strokeWidth="1" />

            <g transform="translate(18, 275)">
                {/* Input Object */}
                <rect x="0" y="14" width="90" height="50" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="45" y="32" textAnchor="middle" fontSize="10" fill="#94a3b8">str</text>
                <text x="45" y="52" textAnchor="middle" fontSize="18" fill="#a3e635" fontWeight="bold" fontFamily="'Courier New', monospace">"42"</text>

                {/* Arrow and Function Box */}
                <line x1="90" y1="39" x2="135" y2="39" stroke="url(#arrowGrad)" strokeWidth="4" className="flowLine" />
                <polygon points="130,34 140,39 130,44" fill="#0ea5e9" />

                <rect x="135" y="0" width="112" height="78" rx="39" fill="#020617" stroke="#0ea5e9" strokeWidth="2" filter="url(#glowSm)" />
                <text x="191" y="44" textAnchor="middle" fontSize="18" fill="#38bdf8" fontFamily="'Courier New', monospace" fontWeight="bold">int()</text>
                <text x="191" y="60" textAnchor="middle" fontSize="9" fill="#64748b">Casting Func</text>

                <line x1="247" y1="39" x2="292" y2="39" stroke="url(#arrowGrad)" strokeWidth="4" className="flowLine" />
                <polygon points="287,34 297,39 287,44" fill="#0ea5e9" />

                {/* Output Object (Animated state) */}
                <rect x="292" y="14" width="90" height="50" rx="8" className="cast-bg-1" stroke="#475569" strokeWidth="2" />

                {/* State 1: "?" */}
                <g className="cast-anim-1">
                    <text x="337" y="32" textAnchor="middle" fontSize="9" fill="#94a3b8">Processing...</text>
                    <text x="337" y="52" textAnchor="middle" fontSize="18" fill="#64748b" fontWeight="bold">?</text>
                </g>

                {/* State 2: Transformed */}
                <g className="cast-anim-2">
                    <text x="337" y="32" textAnchor="middle" fontSize="10" fill="#34d399">int</text>
                    <text x="337" y="52" textAnchor="middle" fontSize="20" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">42</text>
                </g>
            </g>

            {/* ── 02B HOW MEMORY HANDLES THIS ── */}
            <text x="14" y="392" fontSize="10" fill="#64748b" fontWeight="bold" letterSpacing="2">02B · HOW MEMORY HANDLES THIS</text>
            <line x1="14" y1="395" x2="406" y2="395" stroke="#e2e8f0" strokeWidth="1" />

            <g transform="translate(18, 415)">
                <text x="0" y="0" fontSize="11" fill="#64748b">Casting does not change the original value.</text>
                <text x="0" y="16" fontSize="11" fill="#64748b">Instead, <tspan fill="#34d399" fontWeight="bold">an entirely new object</tspan> is created in memory.</text>

                {/* Memory Box */}
                <rect x="0" y="30" width="384" height="160" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="8 4" />
                <text x="192" y="50" textAnchor="middle" fontSize="10" fill="#94a3b8" fontWeight="bold" letterSpacing="1">COMPUTER MEMORY (HEAP)</text>

                {/* Initial Object */}
                <rect x="25" y="70" width="120" height="60" rx="8" fill="#1e293b" />
                <text x="85" y="88" textAnchor="middle" fontSize="9" fill="#94a3b8">ID: 0x1A4F</text>
                <line x1="25" y1="96" x2="145" y2="96" stroke="#334155" strokeWidth="1" />
                <text x="85" y="118" textAnchor="middle" fontSize="16" fill="#a3e635" fontWeight="bold" fontFamily="'Courier New', monospace">"42"</text>

                {/* Arrow */}
                <path d="M 155 100 L 235 100" stroke="url(#arrowGrad)" strokeWidth="3" markerEnd="url(#arrowhead)" />
                <text x="195" y="90" textAnchor="middle" fontSize="10" fill="#64748b">int()</text>

                {/* Second (New) Object */}
                <rect x="245" y="70" width="120" height="60" rx="8" fill="#064e3b" className="cast-bg-1" />
                <text x="305" y="88" textAnchor="middle" fontSize="9" fill="#94a3b8">ID: 0x9B2C</text>
                <line x1="245" y1="96" x2="365" y2="96" stroke="#334155" strokeWidth="1" />
                <text x="305" y="118" textAnchor="middle" fontSize="16" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">42</text>

                <text x="85" y="145" textAnchor="middle" fontSize="10" fill="#94a3b8">Still Exists!</text>
                <text x="305" y="145" textAnchor="middle" fontSize="10" fill="#34d399">New Object!</text>
            </g>

            {/* ── 03 CODE ── */}
            <text x="14" y="622" fontSize="10" fill="#64748b" fontWeight="bold" letterSpacing="2">03 · PYTHON CODE</text>
            <line x1="14" y1="625" x2="406" y2="625" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="631" width="392" height="175" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="14" y="631" width="392" height="28" rx="8" fill="#1e293b" />
            <rect x="14" y="647" width="392" height="12" fill="#1e293b" />
            <circle cx="32" cy="645" r="5" fill="#ef4444" />
            <circle cx="48" cy="645" r="5" fill="#f59e0b" />
            <circle cx="64" cy="645" r="5" fill="#10b981" />
            <text x="210" y="648" textAnchor="middle" fontSize="10" fill="#94a3b8" fontFamily="system-ui" fontWeight="500">python_casting.py</text>
            <text x="30" y="676" fontSize="12" fill="#64748b" fontFamily="'Courier New', monospace"># Explicit type conversion</text>
            <text x="30" y="693" fontSize="12" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">x</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#a3e635">"10"</tspan><tspan fill="#64748b">       # str</tspan></text>
            <text x="30" y="710" fontSize="12" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">y</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#c084fc">int</tspan><tspan fill="#e2e8f0">(x)    </tspan><tspan fill="#64748b"># Cast var x to int</tspan></text>
            <text x="30" y="727" fontSize="12" fontFamily="'Courier New', monospace"><tspan fill="#38bdf8">z</tspan><tspan fill="#e2e8f0"> = </tspan><tspan fill="#c084fc">float</tspan><tspan fill="#e2e8f0">("3") </tspan><tspan fill="#64748b"># Cast string to float</tspan></text>
            <text x="30" y="746" fontSize="12" fontFamily="'Courier New', monospace"><tspan fill="#c084fc">print</tspan><tspan fill="#e2e8f0">(</tspan><tspan fill="#c084fc">type</tspan><tspan fill="#e2e8f0">(y))</tspan><tspan fill="#64748b"> # &lt;class 'int'&gt;</tspan></text>

            <rect x="14" y="775" width="392" height="30" rx="4" fill="#020617" stroke="#334155" strokeWidth="1" />
            <text x="28" y="795" fontSize="11" fill="#64748b" fontFamily="'Courier New', monospace">$</text>
            <text x="40" y="795" fontSize="11" fill="#34d399" fontFamily="'Courier New', monospace">&lt;class 'int'&gt;</text>
            <rect x="135" y="785" width="7" height="12" fill="#34d399" className="blink" />

            {/* ── PROPERTIES ── */}
            <text x="14" y="825" fontSize="10" fill="#38bdf8" fontWeight="bold" letterSpacing="1">CASTING FUNCTIONS</text>
            <line x1="14" y1="828" x2="406" y2="828" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="834" width="392" height="150" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            {[
                { y: 841, bg: "#1e293b", func: "int()", desc: "Converts to integer (drops decimals)" },
                { y: 870, bg: "#0f172a", func: "float()", desc: "Converts to floating-point number" },
                { y: 899, bg: "#1e293b", func: "str()", desc: "Converts value to a string format" },
                { y: 928, bg: "#0f172a", func: "bool()", desc: "Evaluates truthiness (0, \"\", [] are False)" },
            ].map(({ y, bg, func, desc }, i) => (
                <g key={i}>
                    <rect x="20" y={y} width="380" height="28" rx="4" fill={bg} />
                    <text x="32" y={y + 18} fontSize="14" fill="#34d399" fontWeight="bold" fontFamily="'Courier New', monospace">{func}</text>
                    <text x="95" y={y + 17} fontSize="11" fill="#94a3b8">{desc}</text>
                </g>
            ))}
            <rect x="20" y="957" width="380" height="20" rx="4" fill="#ca8a04" opacity="0.1" />
            <text x="28" y="970" fontSize="9" fill="#fbbf24">Note: Implicit casting happens automatically (e.g. 1 + 2.0 = 3.0)</text>

            {/* ── 04 OPERATIONS 2×3 grid ── */}
            <text x="14" y="1005" fontSize="10" fill="#64748b" fontWeight="bold" letterSpacing="2">04 · TRANSFORMATION EXAMPLES</text>
            <line x1="14" y1="1008" x2="406" y2="1008" stroke="#e2e8f0" strokeWidth="1" />
            {[
                { col: 0, row: 0, from: "str", val1: '"3"', func: "int()", to: "int", val2: "3", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 24 },
                { col: 1, row: 0, from: "float", val1: "3.9", func: "int()", to: "int", val2: "3", fill: "url(#boxGrad)", sc: "#10b981", lc: "#6ee7b7", fs: 24 },
                { col: 2, row: 0, from: "int", val1: "5", func: "float()", to: "float", val2: "5.0", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 24 },
                { col: 0, row: 1, from: "str", val1: '"2.5"', func: "float()", to: "float", val2: "2.5", fill: "url(#boxGrad)", sc: "#60a5fa", lc: "#93c5fd", fs: 20 },
                { col: 1, row: 1, from: "int", val1: "42", func: "str()", to: "str", val2: '"42"', fill: "url(#boxGrad)", sc: "#a3e635", lc: "#bef264", fs: 18 },
                { col: 2, row: 1, from: "str", val1: '""', func: "bool()", to: "bool", val2: "False", fill: "url(#boxGrad)", sc: "#f97316", lc: "#fdba74", fs: 20 },
            ].map(({ col, row, val1, func, to, val2, fill, sc, lc, fs }, i) => {
                const bw = 122, gap = 14, bx = 14 + col * (bw + gap), by = 1018 + row * 105;
                const cx = bx + bw / 2;
                return (
                    <g key={i}>
                        <rect x={bx} y={by} width={bw} height="95" rx="8" fill={fill} stroke={sc} strokeWidth="2" filter="url(#glowSm)" />
                        <text x={cx} y={by + 28} textAnchor="middle" fontSize={14} fill="#e2e8f0" fontFamily="'Courier New', monospace">{func}</text>
                        <text x={cx} y={by + 58} textAnchor="middle" fontSize={fs} fill={sc} fontWeight="bold" fontFamily="'Courier New', monospace">{val1} <tspan fill="#64748b">→</tspan> {val2}</text>
                        <text x={cx} y={by + 82} textAnchor="middle" fontSize={11} fill={lc}>To {to}</text>
                    </g>
                );
            })}

            {/* ── FOOTER ── */}
            <line x1="14" y1="1258" x2="406" y2="1258" stroke="#e2e8f0" strokeWidth="1" />
            <text x="210" y="1270" textAnchor="middle" fontSize="9" fill="#94a3b8">Python Visual Animation Series · Module 3</text>
            <text x="210" y="1284" textAnchor="middle" fontSize="9" fill="#94a3b8">int · float · str · bool · list · tuple · dict · set</text>
        </g>
    );
}
