import React from 'react';
import { Terminal } from 'lucide-react';

interface CodeSnippetProps {
    code: string;
    language?: string;
    title?: string;
    className?: string;
}

export const CodeSnippet: React.FC<CodeSnippetProps> = ({ code, language = 'cpp', title, className = '' }) => {
    const lines = code.trim().split('\n');

    return (
        <div className={`border-2 border-black rounded-lg overflow-hidden shadow-sketch my-3 md:my-4 ${className}`}>
            <div className="flex items-center gap-1.5 md:gap-2 bg-[#1e1e2e] px-3 md:px-4 py-2 md:py-2.5 border-b border-[#313244]">
                <div className="flex gap-1.5 md:gap-2 items-center">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#f38ba8]" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#f9e2af]" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#a6e3a1]" />
                </div>
                <div className="flex items-center gap-1 md:gap-1.5 ml-2 md:ml-3">
                    <Terminal size={12} className="md:w-3.5 md:h-3.5 text-[#89b4fa]" />
                    <span className="text-[10px] md:text-xs font-code tracking-wide text-[#cdd6f4]">{title || language}</span>
                </div>
            </div>
            <div className="bg-[#1e1e2e] overflow-x-auto">
                <pre className="py-3 md:py-4 px-0 m-0">
                    {lines.map((line, i) => (
                        <div key={i} className="flex hover:bg-[#313244]/40 transition-colors">
                            <span className="select-none w-8 md:w-12 shrink-0 text-right pr-2 md:pr-4 text-[#585b70] font-code text-[11px] md:text-[13px] leading-[1.8]">
                                {i + 1}
                            </span>
                            <code className="font-code text-[11px] md:text-[13px] leading-[1.8] text-[#cdd6f4] pr-2 md:pr-4">
                                {highlightLine(line)}
                            </code>
                        </div>
                    ))}
                </pre>
            </div>
        </div>
    );
};

function highlightLine(line: string): React.ReactNode {
    if (line.trim().startsWith('//')) {
        return <span className="text-[#6c7086] italic">{line}</span>;
    }

    const parts: React.ReactNode[] = [];
    let remaining = line;
    let key = 0;

    const rules: [RegExp, string][] = [
        [/\/\/.*$/, 'text-[#6c7086] italic'],
        [/\b(function|const|let|var|return|if|else|for|while|new|class|import|export|from|typeof|instanceof|true|false|null|undefined)\b/, 'text-[#cba6f7] font-medium'],
        [/"[^"]*"|'[^']*'|`[^`]*`/, 'text-[#a6e3a1]'],
        [/\b(\d+)\b/, 'text-[#fab387]'],
        [/\b(console)\b/, 'text-[#89b4fa]'],
        [/(\.)(log|push|has|add|includes|indexOf|length|floor|trim|split)\b/, 'text-[#89b4fa]'],
        [/(\{|\}|\(|\)|\[|\])/, 'text-[#f9e2af]'],
        [/(=>|===|!==|<=|>=|&&|\|\||\.\.\.|\+\+|--)/, 'text-[#89dceb]'],
    ];

    while (remaining.length > 0) {
        let earliest: { index: number; length: number; className: string } | null = null;

        for (const [regex, cls] of rules) {
            const match = remaining.match(regex);
            if (match && match.index !== undefined) {
                if (!earliest || match.index < earliest.index) {
                    earliest = { index: match.index, length: match[0].length, className: cls };
                }
            }
        }

        if (!earliest || earliest.index === remaining.length) {
            parts.push(<span key={key++}>{remaining}</span>);
            break;
        }

        if (earliest.index > 0) {
            parts.push(<span key={key++}>{remaining.slice(0, earliest.index)}</span>);
        }

        parts.push(
            <span key={key++} className={earliest.className}>
                {remaining.slice(earliest.index, earliest.index + earliest.length)}
            </span>
        );

        remaining = remaining.slice(earliest.index + earliest.length);
    }

    return <>{parts}</>;
}
