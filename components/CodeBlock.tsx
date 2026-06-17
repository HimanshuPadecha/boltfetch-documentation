"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Copy, Check, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  language: string;
  code: string;
  className?: string;
}

export function CodeBlock({ language, code, className }: CodeBlockProps) {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className={cn("relative group border border-industrial-border bg-industrial-surface my-6", className)}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-industrial-border bg-industrial-bg">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-volt" />
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            {language || 'text'}
          </span>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-2 py-1 border border-transparent hover:border-industrial-border text-xs font-mono text-zinc-500 hover:text-volt transition-colors focus:outline-none"
          aria-label="Copy code"
        >
          {hasCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-volt" />
              <span className="text-volt">COPIED</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>COPY</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto text-sm font-mono">
        <SyntaxHighlighter
          style={vscDarkPlus as any}
          language={language}
          PreTag="div"
          customStyle={{
            margin: 0,
            padding: "1rem",
            background: "transparent",
            fontSize: "0.875rem",
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
