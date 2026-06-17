<div align="center">
  <div style="background: #CCFF00; display: inline-block; padding: 0.5rem;">
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#070A0F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  </div>
  <h1 style="margin-top: 1rem; font-family: monospace; text-transform: uppercase; letter-spacing: 2px;">BoltFetch Documentation</h1>
  <p><strong>The official documentation website for <code>bolt-fetch-ts</code>.</strong></p>
</div>

---

## ⚡ Overview

This repository contains the source code for the official [BoltFetch](https://github.com/HimanshuPadecha/BoltFetch) documentation website. BoltFetch is a type-safe, high-performance, and exception-free HTTP client engineered around the native fetch API. 

The website itself is built to reflect the precision and speed of the library, featuring a custom **High-Voltage Industrial Design System** with stark contrast, glowing neon accents, and interactive developer experiences.

## ✨ Features

- **Industrial Aesthetic**: A studio-grade, technical design system departing from standard generic web designs. Uses a deep space navy (`#070A0F`), volt yellow (`#CCFF00`), and cyan (`#00F0FF`) palette.
- **Interactive UI**: Includes an animated network trace hero section and a tabbed Feature Inspector that instantly visualizes HTTP concepts.
- **Markdown-Driven**: All documentation content is driven by local Markdown files, parsed with `remark` and `rehype` for seamless integration into the Next.js App Router.
- **Dynamic Routing**: Automatic generation of sidebar navigation and page content based on the `/docs/content` directory.
- **Fully Responsive**: Built with Tailwind CSS v4, providing an optimized viewing experience on all devices, complete with a mobile slide-out navigation sidebar.

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Content Parsing**: `react-markdown`, `remark-gfm`, `rehype-slug`
- **Syntax Highlighting**: `react-syntax-highlighter`

## 🚀 Getting Started

To run the documentation site locally:

### Prerequisites
- Node.js >= 18.x
- [Bun](https://bun.sh/) (Recommended package manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/HimanshuPadecha/BoltFetch.git
   cd BoltFetch
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Run the development server**
   ```bash
   bun run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the documentation.

## 📂 Project Structure

```text
├── app/                  # Next.js App Router (Pages, Layouts)
│   ├── docs/             # Documentation dynamic routes
│   └── page.tsx          # Interactive Landing Page
├── components/           # Reusable React components (Sidebar, CodeBlock)
├── docs/content/         # Markdown source files for the documentation
├── lib/                  # Utility functions
├── scripts/              # Build & generation scripts
└── public/               # Static assets
```

## 📝 Contributing Documentation

To add or modify documentation:
1. Navigate to the `docs/content/` directory.
2. Edit or add a `.md` file.
3. The content will automatically be reflected under the `/docs/[slug]` route.

## 📄 License

This project is licensed under the MIT License. See the repository root for more details.
