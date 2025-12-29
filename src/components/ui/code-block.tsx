"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../../lib/utils";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-javascript";

interface CodeBlockProps {
    language: string;
    filename: string;
    code: string;
    highlightLines?: number[];
}

export function CodeBlock({
    language,
    filename,
    code,
    highlightLines = [],
}: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        Prism.highlightAll();
    }, [code]);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Split lines properly handling both \r\n and \n
    const lines = code.split(/\r?\n/);

    return (
        <div className="relative w-full rounded-lg border border-gray-700 bg-gray-900 overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700 bg-gray-800">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-sm text-gray-300 ml-2">{filename}</span>
                    <span className="text-xs text-gray-500 ml-2">{language}</span>
                </div>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors"
                >
                    {copied ? (
                        <>
                            <Check className="w-4 h-4" />
                            <span>Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="w-4 h-4" />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>

            {/* Code Content */}
            <div className="overflow-x-auto">
                <div className="p-4 text-sm bg-gray-900">
                    {lines.map((line, index) => {
                        const lineNumber = index + 1;
                        const isHighlighted = highlightLines.includes(lineNumber);

                        // Get the highlighted HTML for this specific line
                        const lineCode = Prism.highlight(
                            line || " ",
                            Prism.languages[language] || Prism.languages.javascript,
                            language
                        );

                        return (
                            <div
                                key={index}
                                className={cn(
                                    "flex items-start leading-6 font-mono text-sm",
                                    isHighlighted && "bg-blue-500/20 border-l-2 border-blue-500 -ml-4 pl-4"
                                )}
                            >
                                <span className="inline-block w-10 text-gray-500 select-none text-right mr-4 flex-shrink-0">
                                    {lineNumber}
                                </span>
                                <pre
                                    className="flex-1 !bg-transparent !m-0 !p-0 whitespace-pre-wrap break-all"
                                    dangerouslySetInnerHTML={{ __html: lineCode || "&nbsp;" }}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
