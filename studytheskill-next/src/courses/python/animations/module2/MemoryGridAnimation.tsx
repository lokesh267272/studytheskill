"use client";

import { useState, useEffect } from 'react';

/* ─────────────────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────────────────── */

interface CellData {
    address: string;
    varName?: string;
    value?: string;
    color?: string;
    delay: number;
}

const CELLS: CellData[] = [
    { address: '0x00', delay: 0 },
    { address: '0x01', delay: 0 },
    { address: '0x02', varName: 'name', value: '"Ria"', color: '#8b5cf6', delay: 2 },
    { address: '0x03', delay: 0 },
    { address: '0x04', delay: 0 },
    { address: '0x05', varName: 'age', value: '21', color: '#0ea5e9', delay: 4 },
    { address: '0x06', delay: 0 },
    { address: '0x07', delay: 0 },
    { address: '0x08', delay: 0 },
    { address: '0x09', varName: 'score', value: '95.5', color: '#10b981', delay: 6 },
    { address: '0x0A', delay: 0 },
    { address: '0x0B', delay: 0 },
    { address: '0x0C', delay: 0 },
    { address: '0x0D', delay: 0 },
    { address: '0x0E', delay: 0 },
    { address: '0x0F', delay: 0 }
];

/* ─────────────────────────────────────────────────────────
   Desktop SVG  (900 × 700)
   ───────────────────────────────────────────────────────── */

const DesktopSVG = () => {
    const COLS = 4;
    const cellW = 160;
    const cellH = 110;
    const gap = 16;
    const gridX = 110;
    const gridY = 130;

    return (
        <svg viewBox="0 0 900 700" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="mg-grid-d" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
                </pattern>
                <filter id="mg-shadow-d" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx={0} dy={4} stdDeviation={6} floodColor="#0f172a" floodOpacity={0.10} />
                </filter>
                <filter id="mg-glow-purple">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#8b5cf6" floodOpacity={0.55} />
                </filter>
                <filter id="mg-glow-sky">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#0ea5e9" floodOpacity={0.55} />
                </filter>
                <filter id="mg-glow-emerald">
                    <feDropShadow dx={0} dy={0} stdDeviation={6} floodColor="#10b981" floodOpacity={0.55} />
                </filter>
            </defs>

            <style>{`
                @keyframes mg-fadein { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
                @keyframes mg-pulse  { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
                @keyframes mg-float  { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
                @keyframes mg-write  { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: translateY(0); } }
                @keyframes mg-scanline { 0% { transform: translateY(0); } 100% { transform: translateY(20px); } }
                .mg-cell-empty    { animation: mg-pulse 3s ease-in-out infinite; }
                .mg-cell-filled   { animation: mg-fadein 0.6s ease-out both; }
                .mg-float-1       { animation: mg-float 5s ease-in-out infinite; }
                .mg-float-2       { animation: mg-float 5s ease-in-out 1.5s infinite; }
                .mg-float-3       { animation: mg-float 5s ease-in-out 3s infinite; }
                .mg-value-write   { animation: mg-write 0.5s ease-out both; }
                .mg-title-d       { font-size: 34px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
                .mg-sub-d         { font-size: 17px; fill: #64748b; font-family: system-ui, sans-serif; }
                .mg-addr-d        { font-size: 11px; font-weight: 700; fill: #94a3b8; font-family: 'Courier New', monospace; letter-spacing: 0.5px; }
                .mg-var-d         { font-size: 15px; font-weight: 700; font-family: 'Courier New', monospace; }
                .mg-val-d         { font-size: 14px; font-weight: 600; font-family: 'Courier New', monospace; }
                .mg-label-d       { font-size: 13px; font-weight: 700; fill: #475569; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1.5px; }
                .mg-binary-d      { font-size: 12px; fill: #cbd5e1; font-family: 'Courier New', monospace; opacity: 0.4; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#mg-grid-d)" />

            {/* Title */}
            <text x={450} y={55} textAnchor="middle" className="mg-title-d">{"What is Memory?"}</text>
            <text x={450} y={82} textAnchor="middle" className="mg-sub-d">{"Variables store values inside numbered memory cells"}</text>

            {/* RAM Label */}
            <text x={450} y={115} textAnchor="middle" className="mg-label-d">{"RAM — Random Access Memory"}</text>

            {/* Memory Grid */}
            {CELLS.map((cell, i) => {
                const col = i % COLS;
                const row = Math.floor(i / COLS);
                const x = gridX + col * (cellW + gap);
                const y = gridY + row * (cellH + gap);
                const isFilled = cell.varName !== undefined;
                const glowId = cell.color === '#8b5cf6' ? 'mg-glow-purple'
                    : cell.color === '#0ea5e9' ? 'mg-glow-sky'
                        : cell.color === '#10b981' ? 'mg-glow-emerald'
                            : undefined;

                return (
                    <g key={cell.address} transform={`translate(${x}, ${y})`}>
                        {/* Cell box */}
                        <rect
                            width={cellW}
                            height={cellH}
                            rx={10}
                            fill={isFilled ? '#0f172a' : '#f8fafc'}
                            stroke={isFilled ? cell.color : '#e2e8f0'}
                            strokeWidth={isFilled ? 2.5 : 1.5}
                            filter={isFilled ? `url(#${glowId})` : 'url(#mg-shadow-d)'}
                            className={isFilled ? 'mg-cell-filled' : 'mg-cell-empty'}
                            style={isFilled ? { animationDelay: `${cell.delay}s` } : undefined}
                        />
                        {/* Address label */}
                        <text x={cellW / 2} y={18} textAnchor="middle" className="mg-addr-d">
                            {cell.address}
                        </text>

                        {isFilled ? (
                            <g className="mg-value-write" style={{ animationDelay: `${cell.delay + 0.3}s` }}>
                                {/* Variable name */}
                                <text x={cellW / 2} y={52} textAnchor="middle" className="mg-var-d" fill={cell.color}>
                                    {cell.varName}
                                </text>
                                {/* Equals */}
                                <text x={cellW / 2} y={72} textAnchor="middle" className="mg-val-d" fill="#94a3b8">
                                    {"= "}
                                    <tspan fill="#e2e8f0">{cell.value}</tspan>
                                </text>
                                {/* Tiny glow dot */}
                                <circle cx={cellW - 12} cy={12} r={4} fill={cell.color} opacity={0.7}>
                                    <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                                </circle>
                            </g>
                        ) : (
                            <text x={cellW / 2} y={65} textAnchor="middle" fontSize={28} fill="#e2e8f0" opacity={0.3}>
                                {"—"}
                            </text>
                        )}
                    </g>
                );
            })}

            {/* Floating binary ambiance */}
            <text x={60} y={200} className="mg-binary-d mg-float-1">{"01101001"}</text>
            <text x={820} y={350} className="mg-binary-d mg-float-2">{"10010110"}</text>
            <text x={50} y={550} className="mg-binary-d mg-float-3">{"11010011"}</text>
            <text x={830} y={600} className="mg-binary-d mg-float-1">{"00110101"}</text>

            {/* Variable assignment labels */}
            <g transform="translate(110, 630)">
                <rect width={680} height={50} rx={12} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={20} y={32} fontFamily="'Courier New', monospace" fontSize={15} fontWeight={700} fill="#475569">
                    {"name"}
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#8b5cf6">{'"Ria"'}</tspan>
                    <tspan fill="#cbd5e1">{"   |   "}</tspan>
                    {"age"}
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#0ea5e9">{"21"}</tspan>
                    <tspan fill="#cbd5e1">{"   |   "}</tspan>
                    {"score"}
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#10b981">{"95.5"}</tspan>
                </text>
            </g>
        </svg>
    );
};

/* ─────────────────────────────────────────────────────────
   Mobile SVG  (400 × 1100)
   ───────────────────────────────────────────────────────── */

const MobileSVG = () => {
    const COLS = 2;
    const cellW = 160;
    const cellH = 100;
    const gap = 14;
    const gridX = 30;
    const gridY = 120;

    return (
        <svg viewBox="0 0 400 1100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="mg-grid-m" width={40} height={40} patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth={1.5} />
                </pattern>
                <filter id="mg-shadow-m" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx={0} dy={4} stdDeviation={6} floodColor="#0f172a" floodOpacity={0.10} />
                </filter>
                <filter id="mg-glow-purple-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#8b5cf6" floodOpacity={0.55} />
                </filter>
                <filter id="mg-glow-sky-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#0ea5e9" floodOpacity={0.55} />
                </filter>
                <filter id="mg-glow-emerald-m">
                    <feDropShadow dx={0} dy={0} stdDeviation={5} floodColor="#10b981" floodOpacity={0.55} />
                </filter>
            </defs>

            <style>{`
                @keyframes mg-fadein-m { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
                @keyframes mg-pulse-m  { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
                @keyframes mg-float-m  { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
                @keyframes mg-write-m  { 0% { opacity: 0; transform: translateY(6px); } 100% { opacity: 1; transform: translateY(0); } }
                .mg-cell-empty-m    { animation: mg-pulse-m 3s ease-in-out infinite; }
                .mg-cell-filled-m   { animation: mg-fadein-m 0.6s ease-out both; }
                .mg-float-m1        { animation: mg-float-m 5s ease-in-out infinite; }
                .mg-float-m2        { animation: mg-float-m 5s ease-in-out 2s infinite; }
                .mg-value-write-m   { animation: mg-write-m 0.5s ease-out both; }
                .mg-title-m         { font-size: 26px; font-weight: 800; fill: #0f172a; font-family: system-ui, sans-serif; }
                .mg-sub-m           { font-size: 13px; fill: #64748b; font-family: system-ui, sans-serif; }
                .mg-addr-m          { font-size: 10px; font-weight: 700; fill: #94a3b8; font-family: 'Courier New', monospace; }
                .mg-var-m           { font-size: 14px; font-weight: 700; font-family: 'Courier New', monospace; }
                .mg-val-m           { font-size: 13px; font-weight: 600; font-family: 'Courier New', monospace; }
                .mg-label-m         { font-size: 11px; font-weight: 700; fill: #475569; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1.2px; }
                .mg-binary-m        { font-size: 11px; fill: #cbd5e1; font-family: 'Courier New', monospace; opacity: 0.35; }
            `}</style>

            {/* Background */}
            <rect width="100%" height="100%" fill="url(#mg-grid-m)" />

            {/* Title */}
            <text x={200} y={40} textAnchor="middle" className="mg-title-m">{"What is Memory?"}</text>
            <text x={200} y={62} textAnchor="middle" className="mg-sub-m">{"Variables store values inside"}</text>
            <text x={200} y={80} textAnchor="middle" className="mg-sub-m">{"numbered memory cells"}</text>

            {/* RAM Label */}
            <text x={200} y={105} textAnchor="middle" className="mg-label-m">{"RAM — Random Access Memory"}</text>

            {/* Memory Grid (2 columns, 8 rows) */}
            {CELLS.map((cell, i) => {
                const col = i % COLS;
                const row = Math.floor(i / COLS);
                const x = gridX + col * (cellW + gap);
                const y = gridY + row * (cellH + gap);
                const isFilled = cell.varName !== undefined;
                const glowId = cell.color === '#8b5cf6' ? 'mg-glow-purple-m'
                    : cell.color === '#0ea5e9' ? 'mg-glow-sky-m'
                        : cell.color === '#10b981' ? 'mg-glow-emerald-m'
                            : undefined;

                return (
                    <g key={cell.address} transform={`translate(${x}, ${y})`}>
                        <rect
                            width={cellW}
                            height={cellH}
                            rx={10}
                            fill={isFilled ? '#0f172a' : '#f8fafc'}
                            stroke={isFilled ? cell.color : '#e2e8f0'}
                            strokeWidth={isFilled ? 2.5 : 1.5}
                            filter={isFilled ? `url(#${glowId})` : 'url(#mg-shadow-m)'}
                            className={isFilled ? 'mg-cell-filled-m' : 'mg-cell-empty-m'}
                            style={isFilled ? { animationDelay: `${cell.delay}s` } : undefined}
                        />
                        <text x={cellW / 2} y={17} textAnchor="middle" className="mg-addr-m">
                            {cell.address}
                        </text>

                        {isFilled ? (
                            <g className="mg-value-write-m" style={{ animationDelay: `${cell.delay + 0.3}s` }}>
                                <text x={cellW / 2} y={48} textAnchor="middle" className="mg-var-m" fill={cell.color}>
                                    {cell.varName}
                                </text>
                                <text x={cellW / 2} y={68} textAnchor="middle" className="mg-val-m" fill="#94a3b8">
                                    {"= "}
                                    <tspan fill="#e2e8f0">{cell.value}</tspan>
                                </text>
                                <circle cx={cellW - 10} cy={10} r={3.5} fill={cell.color} opacity={0.7}>
                                    <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
                                </circle>
                            </g>
                        ) : (
                            <text x={cellW / 2} y={60} textAnchor="middle" fontSize={24} fill="#e2e8f0" opacity={0.3}>
                                {"—"}
                            </text>
                        )}
                    </g>
                );
            })}

            {/* Floating binary */}
            <text x={20} y={180} className="mg-binary-m mg-float-m1">{"01101001"}</text>
            <text x={330} y={500} className="mg-binary-m mg-float-m2">{"10010110"}</text>

            {/* Variable assignment summary cards */}
            <g transform="translate(30, 1010)">
                <rect width={340} height={36} rx={10} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1.5} />
                <text x={170} y={24} textAnchor="middle" fontFamily="'Courier New', monospace" fontSize={12} fontWeight={700} fill="#475569">
                    <tspan fill="#8b5cf6">{"name"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#8b5cf6">{'"Ria"'}</tspan>
                    <tspan fill="#cbd5e1">{"  |  "}</tspan>
                    <tspan fill="#0ea5e9">{"age"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#0ea5e9">{"21"}</tspan>
                    <tspan fill="#cbd5e1">{"  |  "}</tspan>
                    <tspan fill="#10b981">{"score"}</tspan>
                    <tspan fill="#94a3b8">{" = "}</tspan>
                    <tspan fill="#10b981">{"95.5"}</tspan>
                </text>
            </g>

            {/* Bottom info box */}
            <g transform="translate(30, 1055)">
                <rect width={340} height={36} rx={10} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.5} />
                <text x={170} y={23} textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize={12} fontWeight={600} fill="#3b82f6">
                    {"Variable = a friendly name for memory"}
                </text>
            </g>
        </svg>
    );
};

/* ─────────────────────────────────────────────────────────
   Responsive Wrapper
   ───────────────────────────────────────────────────────── */

const MemoryGridAnimation = () => {
    const [isMobile, setIsMobile] = useState(
        typeof window !== 'undefined' ? window.innerWidth < 768 : false
    );

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (isMobile) {
        return (
            <div className="w-full rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '400/1100' }}>
                <MobileSVG />
            </div>
        );
    }

    return (
        <div className="w-full min-h-[320px] rounded-xl overflow-hidden bg-white" style={{ aspectRatio: '900/700' }}>
            <DesktopSVG />
        </div>
    );
};

export default MemoryGridAnimation;
