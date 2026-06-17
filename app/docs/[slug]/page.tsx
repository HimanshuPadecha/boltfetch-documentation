import { notFound } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import fs from "fs";
import path from "path";
import { CodeBlock } from "@/components/CodeBlock";
import * as motion from "motion/react-client";

const SIDEBAR_ORDER = [
  "introduction",
  "installation",
  "quick-start",
  "core-concepts",
  "api-reference",
  "configuration",
  "interceptors",
  "error-handling",
  "typescript",
  "advanced-usage",
  "migration-guides",
  "faq",
  "examples",
  "best-practices",
  "common-mistakes",
  "architecture"
];

export async function generateStaticParams() {
  return SIDEBAR_ORDER.map((slug) => ({ slug }));
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const contentPath = path.join(process.cwd(), "docs/content", `${slug}.md`);
  
  let content = "";
  try {
    content = fs.readFileSync(contentPath, "utf8")
      .replace(/\r\n/g, '\n')
      .replace(/\\`/g, '`');
  } catch (e) {
    notFound();
  }

  const toc = Array.from(content.matchAll(/^(#{2,3})\s+(.*)$/gm)).map(match => {
    let text = match[2].trim().replace(/[*_`]/g, '');
    const id = text.toLowerCase().replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
    return {
      level: match[1].length,
      text,
      id
    };
  });

  return (
    <div className="flex xl:gap-20 justify-between items-stretch pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="prose prose-invert prose-zinc max-w-3xl min-w-0 flex-1 prose-pre:bg-transparent prose-pre:p-0 prose-pre:m-0 prose-pre:border-none prose-headings:tracking-tight prose-headings:font-bold prose-headings:text-[#fafafa] prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-p:text-zinc-400 prose-li:text-zinc-400 prose-strong:text-zinc-200 marker:text-zinc-600"
      >
        <Markdown 
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug]}
          components={{
            code({node, inline, className, children, ...props}: any) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline && match ? (
                <CodeBlock
                  language={match[1]}
                  code={String(children).replace(/\n$/, '')}
                  className="my-4"
                />
              ) : (
                <code {...props} className={className ? className + " bg-zinc-800/80 px-1.5 py-0.5 rounded-md text-zinc-200 font-normal before:content-none after:content-none" : "bg-zinc-800/80 px-1.5 py-0.5 rounded-md text-zinc-200 font-normal before:content-none after:content-none"}>
                  {children}
                </code>
              )
            }
          }}
        >
          {content}
        </Markdown>
      </motion.div>

      {toc.length > 0 && (
        <aside className="hidden xl:block w-64 shrink-0 -mt-1">
          <div className="sticky top-6">
            <h4 className="text-xs font-bold tracking-wider text-zinc-300 uppercase mb-4">On this page</h4>
            <motion.ul 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 }
                }
              }}
              className="space-y-3 text-sm text-zinc-500"
            >
              {toc.map((item, i) => (
                <motion.li 
                  key={i} 
                  variants={{
                    hidden: { opacity: 0, x: 10 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className={item.level === 3 ? "pl-4" : ""}
                >
                  <a 
                    href={`#${item.id}`} 
                    className="hover:text-zinc-200 transition-colors block leading-tight border-l-2 border-transparent hover:border-zinc-500 pl-2 -ml-2"
                  >
                    {item.text}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </aside>
      )}
    </div>
  );
}
