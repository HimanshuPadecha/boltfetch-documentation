'use client'

import { Sidebar } from "@/components/Sidebar";
import Link from "next/link";
import { motion } from "motion/react";
import { Terminal, Zap, Menu, X } from "lucide-react";
import { useState } from "react";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen w-full flex flex-col bg-industrial-bg text-zinc-100 font-sans overflow-hidden selection:bg-volt/30 selection:text-volt">
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="h-14 shrink-0 border-b border-industrial-border flex items-center justify-between px-6 bg-industrial-bg relative z-20"
      >
        <div className="flex items-center gap-3">
          <button 
            className="lg:hidden p-2 -ml-2 text-zinc-400 hover:text-volt transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link href="/" className="flex items-center gap-3">
            <motion.div 
              whileHover={{ rotate: 90 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="w-8 h-8 bg-volt flex items-center justify-center border border-volt/50"
            >
              <Zap className="w-4 h-4 fill-industrial-bg text-industrial-bg" />
            </motion.div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block text-white">BoltFetch</span>
          </Link>
          <span className="px-2 py-0.5 border border-industrial-border text-zinc-400 text-[10px] font-mono tracking-widest uppercase">v1.4.2</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Terminal className="h-4 w-4 text-zinc-500" />
            </div>
            <input type="text" placeholder="Search parameters..." className="bg-industrial-surface border border-industrial-border py-1.5 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-volt text-zinc-300 transition-all focus:w-72 font-mono" />
          </div>
          <div className="flex items-center gap-4 opacity-70 hover:opacity-100 transition-opacity">
            <motion.a 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/HimanshuPadecha/BoltFetch" target="_blank" rel="noopener noreferrer"
              className="text-zinc-400 hover:text-volt"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </motion.a>
          </div>
        </div>
      </motion.header>
      <div className="flex-1 flex overflow-hidden">
        <Sidebar isMobileOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
        <main className="flex-1 flex flex-col p-4 sm:p-8 md:px-12 bg-industrial-bg overflow-y-auto relative scroll-smooth prose prose-invert max-w-none prose-a:no-underline hover:prose-a:text-volt transition-colors">
          <div className="absolute inset-0 bg-blueprint opacity-10 pointer-events-none -z-10" />
          <div className="max-w-6xl mx-auto w-full relative z-10 bg-industrial-bg/80 backdrop-blur-sm p-8">
            {children}
          </div>
        </main>
      </div>
      <footer className="h-10 shrink-0 border-t border-industrial-border bg-industrial-bg flex items-center justify-between px-6 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
        <div className="flex items-center gap-4 w-full justify-between">
          <span>SYSTEM // BOLTFETCH</span>
          <span className="flex items-center gap-2 text-volt">
            <div className="w-2 h-2 bg-volt"></div> STATUS: OPERATIONAL
          </span>
        </div>
      </footer>
    </div>
  );
}
