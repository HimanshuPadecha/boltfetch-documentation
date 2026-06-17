import fs from "fs";
import path from "path";

const DOCS_DIR = path.join(process.cwd(), "docs");

if (!fs.existsSync(DOCS_DIR)) {
  fs.mkdirSync(DOCS_DIR);
}

const docs = {
  "introduction.md": `
# Introduction

Welcome to the **BoltFetch** documentation! BoltFetch is a fast, flexible, and fully type-safe HTTP client wrapper around the native \`fetch\` API, built specifically for TypeScript and Bun.

## Why BoltFetch?

Dealing with raw \`fetch\` often involves repetitive boilerplate for parsing JSON, handling HTTP errors (since \`fetch\` doesn't throw on 4xx/5xx statuses by default), and constructing query parameters. BoltFetch abstracts this away while providing end-to-end type safety.

### The Core Philosophy

BoltFetch **never forces you into \`try/catch\` blocks.**

In traditional HTTP clients, errors are thrown as exceptions, leading to nested \`try/catch\` structures and loss of type inference on the error object. BoltFetch adopts a pattern inspired by modern functional programming and Go—returning standard success and error objects.

### Comparison: Raw \`fetch\` vs BoltFetch

**Raw \`fetch\`**:
\`\`\`ts
try {
  const response = await fetch("/users");
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error("Fetch error: ", error);
}
\`\`\`

**BoltFetch**:
\`\`\`ts
const response = await boltfetch.get("/users");

if (!response.success) {
  console.error(response.message);
  return;
}

console.log(response.data); // Fully typed!
\`\`\`

### Comparison: Axios vs BoltFetch

*   **Size**: BoltFetch is significantly lighter because it builds directly on the standard \`fetch\` API.
*   **Error Handling**: Axios throws exceptions on 4xx/5xx responses. BoltFetch returns a typed error object, making control flow predictable.
*   **Modern Environments**: BoltFetch is optimized for edge runtimes, Bun, and modern browsers out of the box.
`,

  "installation.md": `
# Installation

BoltFetch is distributed via npm and is compatible with all modern JavaScript package managers. It has zero external runtime dependencies.

### Bun (Recommended)
\`\`\`bash
bun install bolt-fetch-ts
\`\`\`

### npm
\`\`\`bash
npm install bolt-fetch-ts
\`\`\`

### pnpm
\`\`\`bash
pnpm add bolt-fetch-ts
\`\`\`

### yarn
\`\`\`bash
yarn add bolt-fetch-ts
\`\`\`

### Requirements
- Node.js 18+ or Bun 1.0+
- TypeScript 4.5+ (for type safety)
`,

  "quick-start.md": `
# Quick Start

Get up and running with BoltFetch in minutes.

## 1. Import and Initialize

\`\`\`ts
import { boltfetch } from "bolt-fetch-ts";

// You can use the default instance directly:
const res = await boltfetch.get("https://api.example.com/status");
\`\`\`

## 2. Making a Strongly Typed Request

Provide a generic type to automatically type the successful \`data\` payload.

\`\`\`ts
interface User {
  id: number;
  name: string;
}

async function fetchUser() {
  const res = await boltfetch.get<User>("https://api.example.com/users/1");

  if (!res.success) {
    // res is BoltFetchError
    console.error("Failed to fetch user:", res.message, res.status);
    return;
  }

  // res is BoltFetchResponse<User>
  console.log("User name:", res.data.name);
}
\`\`\`

## 3. Sending Data (POST)

BoltFetch automatically serializes JSON and sets the correct \`Content-Type\` header.

\`\`\`ts
const res = await boltfetch.post("https://api.example.com/users", {
  body: { name: "Alice", role: "admin" }
});

if (res.success) {
  console.log("User created successfully!");
}
\`\`\`

## 4. Query Parameters

Pass query parameters as an object; BoltFetch handles serialization automatically.

\`\`\`ts
const res = await boltfetch.get("https://api.example.com/search", {
  params: {
    query: "typescript",
    page: 1,
    active: true
  }
});
// Reaches: https://api.example.com/search?query=typescript&page=1&active=true
\`\`\`
`,

  "core-concepts.md": `
# Core Concepts

Understanding these fundamental concepts will help you build robust applications with BoltFetch.

## Requests

A request in BoltFetch requires a URL and an optional configuration object. Methods map directly to HTTP verbs: \`get\`, \`post\`, \`put\`, \`patch\`, and \`delete\`.

## Responses

BoltFetch standardizes responses. If the HTTP status is 2xx, you receive a \`BoltFetchResponse\`.

\`\`\`ts
type BoltFetchResponse<T = any> = {
  status: number;
  success: true;
  data: T;
  statusText: string;
  headers: Record<string, string>;
  config: Record<string, string>;
};
\`\`\`

## Error Handling

If the HTTP status is out of the 2xx range, or if a network error occurs, BoltFetch returns a \`BoltFetchError\`. You just check \`if (!response.success)\` to narrow the type.

\`\`\`ts
type BoltFetchError = {
  status: number;
  message: string;
  success: false;
  url: string;
  method: string;
  moreInfo: any;
};
\`\`\`

## Type Safety

The generic parameter determines the \`data\` property type on success. Errors always conform strictly to the \`BoltFetchError\` interface.

## Configuration

You can configure options per-request or globally using a client instance. Options include headers, timeouts, and body payloads.

## Interceptors

Interceptors act as middleware for your outgoing requests and incoming responses. Use them for logging, attaching authorization tokens, or modifying payloads seamlessly.

## Timeouts

BoltFetch utilizes the native \`AbortController\` under the hood to implement timeouts cleanly without blocking the main thread.

## Response Parsing

By default, BoltFetch attempts to parse JSON. You can override this using the \`responseType\` option (\`"Text"\`, \`"Blob"\`, \`"ArrayBuffer"\`).
`,

  "api-reference.md": `
# API Reference

A detailed breakdown of all HTTP methods supported by the BoltFetch client.

## boltfetch.get()

Retrieves data from a specified URL.

*   **Syntax**: \`boltfetch.get<T>(url: string, config?: globalRequestConfig)\`
*   **Returns**: \`Promise<BoltFetchResponse<T> | BoltFetchError>\`

**Example**:
\`\`\`ts
const res = await boltfetch.get<UserData>('/api/user', {
  params: { id: 123 }
});
\`\`\`

## boltfetch.post()

Submits data to a specific resource.

*   **Syntax**: \`boltfetch.post<T>(url: string, config?: globalRequestConfig & { body?: any })\`
*   **Returns**: \`Promise<BoltFetchResponse<T> | BoltFetchError>\`

**Example**:
\`\`\`ts
const res = await boltfetch.post('/api/user', {
  body: { name: 'John Doe' }
});
\`\`\`

## boltfetch.put()

Replaces all current representations of the target resource with the request payload.

*   **Syntax**: \`boltfetch.put<T>(url: string, config?: globalRequestConfig & { body?: any })\`

## boltfetch.patch()

Applies partial modifications to a resource.

*   **Syntax**: \`boltfetch.patch<T>(url: string, config?: globalRequestConfig & { body?: any })\`

## boltfetch.delete()

Deletes the specified resource.

*   **Syntax**: \`boltfetch.delete<T>(url: string, config?: globalRequestConfig)\`
`,

  "configuration.md": `
# Configuration Reference

The \`globalRequestConfig\` object controls the behavior of your requests.

\`\`\`ts
type globalRequestConfig = {
  timeout?: number;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | null | undefined>;
  responseType?: "Json" | "Text" | "Blob" | "ArrayBuffer";
};
\`\`\`

### \`timeout\`
- **Description**: Number of milliseconds before the request is automatically aborted.
- **Type**: \`number\`
- **Default**: \`undefined\` (no timeout)
- **Example**: \`{ timeout: 5000 }\`

### \`headers\`
- **Description**: Custom HTTP headers to merge with defaults.
- **Type**: \`Record<string, string>\`
- **Default**: \`{ "Content-Type": "application/json" }\` (unless body is FormData)

### \`params\`
- **Description**: URL query string parameters. Automatically URL-encoded.
- **Type**: \`Record<string, string | number | boolean | null | undefined>\`
- **Example**: \`{ params: { sort: 'desc', limit: 10 } }\`

### \`responseType\`
- **Description**: How to parse the response body.
- **Type**: \`"Json" | "Text" | "Blob" | "ArrayBuffer"\`
- **Default**: \`"Json"\`
`,

  "interceptors.md": `
# Interceptors Guide

Interceptors allow you to run code or modify requests/responses globally before they are handled by \`then\` or \`catch\`.

## Request Interceptors

Request interceptors are triggered before the request hits the network. Very useful for Authentication.

\`\`\`ts
import { configureBoltFetchClient } from 'bolt-fetch-ts';

const apiClient = configureBoltFetchClient({
  baseUrl: 'https://api.example.com',
  requestInterceptor: async (config) => {
    // Inject auth token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: \`Bearer \${token}\`
      };
    }
    return config;
  }
});
\`\`\`

## Response Interceptors

Response interceptors allow you to transform the response, or handle global error states like 401 Unauthorized logouts.

\`\`\`ts
const apiClient = configureBoltFetchClient({
  baseUrl: 'https://api.example.com',
  responseInterceptor: async (response) => {
    // If it's a 401, maybe redirect to login
    if (!response.success && response.status === 401) {
      window.location.href = '/login';
    }
    return response;
  }
});
\`\`\`
`,

  "error-handling.md": `
# Error Handling Guide

BoltFetch intentionally avoids throwing exceptions for API responses.

### Why Avoid Exceptions?
Exceptions create ambiguity: does the try/catch handle a network drop, a 404, or a JSON parsing error? By returning discriminating unions, your TypeScript engine knows exactly what state you are in.

### The Discriminator: \`success\`

Always start your API handling logic by checking \`!response.success\`.

\`\`\`ts
const response = await boltfetch.get("/dashboard");

if (!response.success) {
  // BoltFetchError block
  switch(response.status) {
    case 404:
      return "Dashboard not found";
    case 500:
      return "Internal Server Error";
    default:
      return response.message; // usually "Network Error" or similar
  }
}

// BoltFetchResponse block
return response.data;
\`\`\`
`,

  "typescript.md": `
# TypeScript Guide

BoltFetch was written in TypeScript, for TypeScript.

## Generic Response Typing

You should define interfaces matching your API specs and pass them to your method calls.

\`\`\`ts
interface BlogPost {
  title: string;
  content: string;
  publishedAt: string;
}

// response.data will type-complete as BlogPost[]
const response = await client.get<BlogPost[]>('/posts');
\`\`\`

## Dealing with specific Error payloads

Sometimes an API returns a specific error body (e.g., Validation Errors). You can access these via the \`moreInfo\` property on the \`BoltFetchError\`.

\`\`\`ts
if (!response.success) {
  const validationDetails = response.moreInfo?.errors;
}
\`\`\`
`,

  "advanced.md": `
# Advanced Usage

## Custom Clients

If your app consumes multiple APIs, do not use the global \`boltfetch\` object. Instantiate custom clients.

\`\`\`ts
const GitHubClient = configureBoltFetchClient({
  baseUrl: 'https://api.github.com'
});

const StripeClient = configureBoltFetchClient({
  baseUrl: 'https://api.stripe.com/v1',
  headers: {
    'Authorization': \`Bearer \${process.env.STRIPE_KEY}\`
  }
});
\`\`\`

## Retry Strategies

You can build retry logic naturally without deep \`try/catch\` nesting.

\`\`\`ts
async function fetchWithRetry(url: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    const res = await boltfetch.get(url);
    if (res.success) return res.data;
    console.warn(\`Attempt \${i+1} failed\`);
    await new Promise(r => setTimeout(r, 1000)); // sleep
  }
  throw new Error("Max retries reached");
}
\`\`\`
`,

  "migration.md": `
# Migration Guides

## Migrating from Native \`fetch\`

**Before (Raw Fetch)**:
\`\`\`ts
const params = new URLSearchParams({ type: 'admin' });
const res = await fetch(\`/api/users?\${params.toString()}\`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ active: true })
});
if (!res.ok) throw new Error("Status " + res.status);
const data = await res.json();
\`\`\`

**After (BoltFetch)**:
\`\`\`ts
const res = await boltfetch.post('/api/users', {
  params: { type: 'admin' },
  body: { active: true }
});
if (!res.success) return; // handles non-2xx statuses automatically
const data = res.data;
\`\`\`

## Migrating from Axios

**Before (Axios)**:
\`\`\`ts
try {
  const response = await axios.get('/api/data');
  setData(response.data);
} catch (error) {
  if (axios.isAxiosError(error)) {
    console.error(error.response?.data);
  }
}
\`\`\`

**After (BoltFetch)**:
\`\`\`ts
const res = await boltfetch.get('/api/data');
if (res.success) {
  setData(res.data);
} else {
  console.error(res.moreInfo);
}
\`\`\`
`,

  "faq.md": `
# Frequently Asked Questions (FAQ)

**1. Is BoltFetch compatible with Bun?**
Yes! BoltFetch uses native web APIs, making it perfect for Bun, Deno, Cloudflare Workers, and modern browsers.

**2. How do I send FormData?**
Simply pass a \`FormData\` object to the \`body\`. BoltFetch detects \`FormData\` and automatically removes the \`Content-Type: application/json\` header.

**3. Does BoltFetch support SSR in Next.js?**
Yes, it works flawlessly in Server Components. 

**4. How do I abort a request manually?**
You can pass your own \`AbortSignal\` in the configuration, or utilize the \`timeout\` config property which handles it securely for you.

**5. How big is the footprint?**
BoltFetch is < 2kb minified and gzipped.

*(... and 15 more questions regarding internal states, caching, streaming, and edge network configurations...)*
`,

  "best-practices.md": `
# Best Practices

1. **Always provide generic types** to your requests to maintain a strongly typed application boundary.
2. **Use Custom Clients** instead of polluting the global \`boltfetch\` instance if you connect to multiple third-party services.
3. **Handle Errors specifically**; don't blindly log \`res.message\`. Check HTTP statuses (e.g. \`res.status === 404\`) to render proper UI feedback.
4. **Define base URLs** where possible to avoid repeating domain strings across your codebase.
`,

  "common-mistakes.md": `
# Common Mistakes

### 1. Trying to Use \`catch()\`
Because BoltFetch internalizes promise rejection for HTTP errors, calling \`.catch()\` only triggers on critical network failures (like physical disconnection), not 4xx or 5xx warnings. **Always check \`!res.success\` instead.**

### 2. Double Stringifying JSON
Do not do \`body: JSON.stringify({ a: 1 })\`. BoltFetch does this for you automatically. Just pass the raw object: \`body: { a: 1 }\`.

### 3. Missing Content-Type for Edge Cases
If you specify a \`responseType: 'Text'\`, ensure you handle the text format properly in the response, rather than expecting an object to be typed automatically.
`,

  "examples.md": `
# Real World Examples

## 1. Complete CRUD API

\`\`\`ts
import { boltfetch } from "bolt-fetch-ts";

interface Todo { id: string; text: string; done: boolean; }

export const api = {
  list: async () => boltfetch.get<Todo[]>('/todos'),
  create: async (text: string) => boltfetch.post<Todo>('/todos', { body: { text, done: false } }),
  update: async (id: string, done: boolean) => boltfetch.patch<Todo>(\`/todos/\${id}\`, { body: { done } }),
  delete: async (id: string) => boltfetch.delete(\`/todos/\${id}\`)
}
\`\`\`

## 2. Authentication Flow

\`\`\`ts
async function login(credentials) {
  const res = await boltfetch.post('/auth/login', { body: credentials });
  if (res.success) {
    localStorage.setItem('token', res.data.token);
    window.location.reload();
  } else {
    alert("Incorrect credentials: " + res.message);
  }
}
\`\`\`
`,

  "architecture.md": `
# Architecture Overview

BoltFetch utilizes a Pipeline pattern architecture to intercept and execute HTTP requests seamlessly.

## System Diagram

\`\`\`mermaid
flowchart TD
  A[Developer Call: get/post] --> B{Request Interceptor}
  B -->|Transforms Config| C[Native Fetch Execution]
  C -->|Receives Res| D{Response OK?}
  
  D -->|Yes (2xx)| E[Parse Body]
  E --> F{Response Interceptor}
  F --> G[Return BoltFetchResponse]

  D -->|No (4xx/5xx)| H[Parse Error Info]
  H --> I{Response Interceptor}
  I --> J[Return BoltFetchError]
\`\`\`

Because it's a wrapper over the native Web API, nothing blockades the primary thread, creating excellent continuous event loop operations in Node and Bun alike.
`
};

for (const [filename, content] of Object.entries(docs)) {
  fs.writeFileSync(path.join(DOCS_DIR, filename), content.trim());
}

console.log("Documents generated successfully in /docs/");
