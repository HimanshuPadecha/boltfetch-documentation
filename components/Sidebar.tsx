'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const SIDEBAR_SECTIONS = [
  {
    title: "Getting Started",
    items: [
      { slug: "introduction", title: "Introduction" },
      { slug: "installation", title: "Installation" },
      { slug: "quick-start", title: "Quick Start" },
    ]
  },
  {
    title: "Core Concepts",
    items: [
      { slug: "core-concepts", title: "Core Concepts" },
      { slug: "error-handling", title: "Error Handling" },
      { slug: "advanced-usage", title: "Advanced Usage" },
      { slug: "architecture", title: "Architecture" }
    ]
  },
  {
    title: "API Reference",
    items: [
      { slug: "api-reference", title: "API Reference" },
      { slug: "configuration", title: "Configuration" },
      { slug: "interceptors", title: "Interceptors" },
      { slug: "typescript", title: "TypeScript" },
    ]
  },
  {
    title: "Guides",
    items: [
      { slug: "migration-guides", title: "Migration Guides" },
      { slug: "faq", title: "FAQ" },
      { slug: "examples", title: "Examples" },
      { slug: "best-practices", title: "Best Practices" },
      { slug: "common-mistakes", title: "Common Mistakes" },
    ]
  }
];

export function Sidebar({ isMobileOpen = false, onClose }: { isMobileOpen?: boolean, onClose?: () => void }) {
  const pathname = usePathname() || "";
  
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <nav className={cn(
        "w-[240px] shrink-0 border-r border-industrial-border bg-industrial-bg flex flex-col p-4 overflow-y-auto z-50 transition-transform duration-300",
        "fixed inset-y-0 left-0 top-14 lg:static lg:translate-x-0 lg:top-0",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
      <motion.div 
        className="space-y-6 pb-20"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.05
            }
          }
        }}
      >
        {SIDEBAR_SECTIONS.map((section) => (
          <motion.section 
            key={section.title}
            variants={{
              hidden: { opacity: 0, x: -10 },
              visible: { opacity: 1, x: 0 }
            }}
          >
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 px-2 flex items-center gap-2">
              <span className="w-1 h-1 bg-zinc-600 inline-block" />
              {section.title}
            </h4>
            <div className="space-y-px relative">
              {section.items.map(({ slug, title }) => {
                const isActive = pathname.includes(slug);
                return (
                  <Link
                    key={slug}
                    href={`/docs/${slug}`}
                    className="block relative group"
                    onClick={onClose}
                  >
                    <div
                      className={cn(
                        "relative z-10 flex items-center gap-3 px-3 py-2 text-sm transition-colors border-l-2",
                        isActive
                          ? "text-volt font-medium border-volt bg-industrial-surface"
                          : "text-zinc-400 hover:text-zinc-200 border-transparent hover:border-industrial-border hover:bg-industrial-surface/50"
                      )}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 bg-volt absolute right-3 top-1/2 -translate-y-1/2" />
                      )}
                      {title}
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.section>
        ))}
      </motion.div>
    </nav>
    </>
  );
}
