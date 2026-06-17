'use client'
import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { Zap, Shield, ZapOff, ArrowRight, Code2, Layers, Cpu, CheckSquare, Terminal } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

const FEATURES = [
  {
    id: 'type-safety',
    icon: Shield,
    title: "End-to-End Type Safety",
    desc: "No more generic any returns. Pass your interfaces and get autocomplete for the entire response payload natively.",
    code: `// Define your interface\ninterface User {\n  id: number;\n  name: string;\n}\n\n// Fetch with full type inference\nconst res = await boltfetch.get<User>("/api/users/1");\n\n// res.data is narrowed to User`
  },
  {
    id: 'no-exceptions',
    icon: ZapOff,
    title: "No Exceptions",
    desc: "Stop nesting try/catch blocks. Returns predictable { success: true/false, data } for elegant error discrimination.",
    code: `const res = await boltfetch.get<User>("/api/users/1");\n\nif (!res.success) {\n  // Contextual error metadata\n  console.error(res.status, res.message);\n  return;\n}\n\nconsole.log(res.data);`
  },
  {
    id: 'interceptors',
    icon: Cpu,
    title: "Interceptors Built-in",
    desc: "Easily modify requests before they leave, or transform responses globally. Great for auth and logging.",
    code: `const api = configureBoltFetchClient({\n  baseUrl: "https://api.example.com",\n  requestInterceptor: (config) => {\n    config.headers.Authorization = 'Bearer token';\n    return config;\n  }\n});`
  }
];

export default function LandingPage() {
  const [activeFeatureId, setActiveFeatureId] = useState(FEATURES[0].id);
  const activeFeature = FEATURES.find(f => f.id === activeFeatureId)!;

  return (
    <div className="flex flex-col min-h-screen bg-industrial-bg text-zinc-100 font-sans selection:bg-volt/30 selection:text-volt">
      {/* HEADER */}
      <header className="w-full h-14 border-b border-industrial-border flex items-center justify-between px-6 bg-industrial-bg sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-volt flex items-center justify-center border border-volt/50">
            <Zap className="w-4 h-4 fill-industrial-bg text-industrial-bg" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block text-white">BoltFetch</span>
          <span className="px-2 py-0.5 border border-industrial-border text-zinc-400 text-[10px] font-mono tracking-widest uppercase">v1.4.2</span>
        </div>
        <nav className="flex items-center gap-6 text-sm font-mono tracking-widest uppercase text-xs">
          <Link href="/docs/quick-start" className="text-zinc-400 hover:text-volt transition-colors">Docs</Link>
          <a href="https://github.com/HimanshuPadecha/BoltFetch" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-volt transition-colors">GitHub</a>
        </nav>
      </header>

      <main className="flex-1 relative">
        {/* BLUEPRINT GRID BACKGROUND */}
        <div className="absolute inset-0 bg-blueprint opacity-20 -z-20 pointer-events-none" />

        {/* HERO SECTION */}
        <section className="relative isolate px-6 pt-24 lg:px-8 pb-20 sm:pb-32 flex flex-col justify-center items-center border-b border-industrial-border overflow-hidden">
          {/* Animated Network Trace */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-10 pointer-events-none">
            <motion.div 
              animate={{ 
                x: [-1000, 1000],
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="h-[2px] w-[200px] bg-gradient-to-r from-transparent via-volt to-transparent absolute top-1/4"
            />
            <motion.div 
              animate={{ 
                y: [-1000, 1000],
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "linear",
                delay: 1
              }}
              className="w-[2px] h-[300px] bg-gradient-to-b from-transparent via-cyan to-transparent absolute left-1/3"
            />
             <motion.div 
              animate={{ 
                x: [1000, -1000],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                ease: "linear",
                delay: 2
              }}
              className="h-[2px] w-[150px] bg-gradient-to-r from-transparent via-volt to-transparent absolute bottom-1/4"
            />
          </div>

          <div className="mx-auto max-w-5xl pt-10 pb-16 relative z-10">
            <div className="text-center">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-8 flex justify-center"
              >
                <div className="inline-flex items-center border border-industrial-border bg-industrial-surface px-3 py-1 font-mono text-xs text-zinc-400 tracking-widest uppercase">
                  <span className="w-2 h-2 bg-volt mr-2"></span>
                  System Ready
                </div>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-5xl font-display font-bold tracking-tight text-white sm:text-7xl uppercase leading-[0.9]"
              >
                Type-safe HTTP,<br />
                <span className="text-volt">
                  Engineered.
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mt-8 mb-12 text-lg text-zinc-400 max-w-2xl mx-auto font-mono"
              >
                A high-performance, strictly-typed client wrapper around the native fetch API. Built for precision. Zero exceptions.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
              >
                <Link href="/docs/quick-start" className="w-full sm:w-auto">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-volt text-industrial-bg px-8 py-4 font-display font-bold tracking-widest uppercase text-sm hover:bg-[#d4ff00] transition-colors flex items-center justify-center gap-2 w-full"
                  >
                    Initialize
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </Link>
                <div className="w-full sm:w-auto">
                  <div className="border border-industrial-border bg-industrial-surface px-6 py-4 font-mono text-zinc-300 text-sm flex items-center w-full justify-center">
                    <span className="text-zinc-600 select-none mr-3">$</span> bun install bolt-fetch-ts
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURE INSPECTOR SECTION */}
        <section className="border-b border-industrial-border bg-industrial-bg relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
            {/* Left Pane - Feature List */}
            <div className="lg:col-span-5 border-r border-industrial-border bg-industrial-bg flex flex-col">
              <div className="p-6 border-b border-industrial-border bg-industrial-surface/50">
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">System Architecture</h2>
                <p className="text-zinc-500 font-mono text-xs mt-2 uppercase tracking-widest">Select module to inspect</p>
              </div>
              <div className="flex-1 flex flex-col">
                {FEATURES.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeatureId(feature.id)}
                    className={`text-left p-6 border-b border-industrial-border transition-all duration-200 relative group ${
                      activeFeatureId === feature.id ? 'bg-industrial-surface' : 'hover:bg-industrial-surface/50'
                    }`}
                  >
                    {activeFeatureId === feature.id && (
                      <motion.div layoutId="active-indicator" className="absolute left-0 top-0 bottom-0 w-1 bg-volt" />
                    )}
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`w-8 h-8 flex items-center justify-center border ${
                        activeFeatureId === feature.id ? 'border-volt text-volt' : 'border-industrial-border text-zinc-500'
                      }`}>
                        <feature.icon className="w-4 h-4" />
                      </div>
                      <h3 className={`font-mono text-sm tracking-widest uppercase ${
                        activeFeatureId === feature.id ? 'text-white' : 'text-zinc-400'
                      }`}>{feature.title}</h3>
                    </div>
                    <p className="text-zinc-500 text-sm">{feature.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Pane - Visualization / Code */}
            <div className="lg:col-span-7 bg-[#05070a] p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-blueprint opacity-10 pointer-events-none" />
               <div className="relative z-10 w-full max-w-2xl mx-auto">
                 <div className="mb-4 flex items-center gap-2">
                   <Terminal className="w-4 h-4 text-cyan" />
                   <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">Inspector / {activeFeature.id}</span>
                 </div>
                 <motion.div
                   key={activeFeature.id}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.3 }}
                 >
                   <CodeBlock
                     language="typescript"
                     className="!my-0 shadow-2xl"
                     code={activeFeature.code}
                   />
                 </motion.div>
               </div>
            </div>
          </div>
        </section>

        {/* METRICS / SPECS SECTION */}
        <section className="py-24 px-6 border-b border-industrial-border relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-industrial-border border border-industrial-border">
              {[
                { label: "Dependencies", value: "0" },
                { label: "Type Safety", value: "100%" },
                { label: "Environment", value: "Isomorphic" }
              ].map((stat, i) => (
                <div key={i} className="bg-industrial-bg p-8 text-center flex flex-col items-center justify-center">
                  <span className="font-display text-5xl font-bold text-white mb-2">{stat.value}</span>
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-32 px-6 bg-industrial-bg text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-blueprint opacity-20 pointer-events-none" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8 relative z-10"
          >
            <h2 className="text-4xl font-display font-bold text-white tracking-tight uppercase">Ready to upgrade your fetch?</h2>
            <p className="text-xl text-zinc-400 font-mono">Deploy reliable applications with predictable control flow.</p>
            <div className="pt-8">
              <Link href="/docs/quick-start" className="inline-block">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-black px-10 py-5 font-display font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-3 border border-white"
                >
                  <Terminal className="w-5 h-5" />
                  Read the Documentation
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-industrial-border bg-industrial-bg py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-zinc-100 font-display font-bold uppercase tracking-widest text-sm">
            <Zap className="w-4 h-4 text-volt fill-volt" />
            BoltFetch
          </div>
          <div className="text-zinc-600 font-mono text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} BoltFetch contributors. MIT Licensed.
          </div>
          <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-zinc-500">
            <Link href="/docs/quick-start" className="hover:text-volt transition-colors">Docs</Link>
            <a href="https://github.com/HimanshuPadecha/BoltFetch" className="hover:text-volt transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
