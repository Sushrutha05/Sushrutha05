import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

/**
 * Editorial code excerpt block with line numbers and copy-to-clipboard support.
 */
export const ProjectCodeSnippet = ({ code }) => {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    if (!code) return null;

    const lines = code.trimEnd().split('\n');

    const handleCopy = async () => {
        if (!navigator.clipboard?.writeText) return;
        try {
            await navigator.clipboard.writeText(code.trimEnd());
            setCopied(true);
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            timeoutRef.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard access can be denied in insecure or restricted contexts
        }
    };

    return (
        <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#181815] overflow-hidden mt-6">
            <div className="px-4 py-2.5 bg-[#ECEBE5]/80 dark:bg-[#1C1C19] border-b border-[#D0CFC8] dark:border-[#2D2D29] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94]">
                    <Terminal size={13} className="text-[#6B705C] dark:text-[#8F967D] shrink-0" aria-hidden="true" />
                    <span>Implementation Excerpt</span>
                </div>
                <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={copied ? 'Code copied to clipboard' : 'Copy code snippet'}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#FAFAF8] dark:bg-[#131311] font-mono text-[11px] uppercase tracking-wider text-[#111111] dark:text-[#E8E6DF] hover:border-[#111111] dark:hover:border-[#8F967D] transition-colors cursor-pointer"
                >
                    {copied ? (
                        <>
                            <Check size={12} className="text-[#6B705C] dark:text-[#8F967D]" aria-hidden="true" />
                            <span>Copied</span>
                        </>
                    ) : (
                        <>
                            <Copy size={12} aria-hidden="true" />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>

            <div className="overflow-x-auto">
                <pre className="py-4 px-4 sm:px-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#111111] dark:text-[#E8E6DF] m-0">
                    <code className="block min-w-max">
                        {lines.map((line, index) => (
                            <div key={index} className="flex gap-5">
                                <span
                                    aria-hidden="true"
                                    className="w-6 shrink-0 text-right select-none text-[#8A877F] dark:text-[#626059]"
                                >
                                    {index + 1}
                                </span>
                                <span className="whitespace-pre">{line || ' '}</span>
                            </div>
                        ))}
                    </code>
                </pre>
            </div>
        </div>
    );
};

export default ProjectCodeSnippet;
