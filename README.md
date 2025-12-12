# 🚀 Hono + React SSR Starter (README.md)

A high-performance starter template combining **Hono**, **React (SSR + Hydration)**, **React Router**, and **Tailwind CSS v4** running on **Cloudflare Workers**.

This template provides a production-ready setup that renders the initial HTML on the edge (Server-Side Rendering) and then fully hydrates the application on the client for full interactivity.

## 🌟 Key Features

-   **Hono**: Ultra-fast web framework for the edge.
-   **React 19**: Full support for standard React hooks and ecosystem.
-   **SSR & Hydration**: Server-renders HTML for SEO/Speed, hydrates on client for interactivity.
-   **React Router v7**: Declarative routing shared between server and client.
-   **Tailwind CSS v4**: Next-generation utility-first CSS with Vite integration.
-   **React Compiler**: Automatic optimization via Babel plugin.
-   **Vite**: Blazing fast development server and build tool.

## 📂 Project Structure

```
src/
├── components/     # React components (Title)
├── pages/          # React Route components (Home, About)
├── types/          # Global TypeScript definitions
├── App.tsx         # Main React application & Routing logic
├── client.tsx      # Client-side entry (Browser hydration)
├── layout.tsx      # HTML shell & Root layout (Head, Scripts)
├── server.tsx      # Server-side entry (Hono Worker)
├── style.css       # Tailwind CSS v4 import
└── Title.tsx       # Isomorphic Page Title component
```

## ⚡ Getting Started

### 1. Installation

Use `npm`, `yarn`, or `bun` to install the required dependencies.

```bash
npm install
# or
bun install
```

### 2. Run Development Server

Start the Vite development server with Hot Module Replacement (HMR) for a great developer experience.

```bash
bun run dev
```

Open http://localhost:5173 in your browser.

### 3. Build for Production

This command compiles the client assets and the server-side worker bundle, ready for deployment.

```bash
bun run build
```

### 4. Preview and Deploy

| Command           | Description                                                               |
| ----------------- | ------------------------------------------------------------------------- |
| `bun run preview` | Runs the production build locally to simulate the Cloudflare environment. |
| `bun run deploy`  | Deploys your built worker to Cloudflare Workers.                          |

## 🛠 Configuration Details

### Tailwind CSS v4

This project utilizes the latest Tailwind v4, which is configured via a Vite plugin and a simple CSS import.

See `src/style.css`:

```css
@import "tailwindcss";
```

### Cloudflare Types

To synchronize environment variables and bindings with TypeScript, run the type generation command.

```bash
bun run cf-typegen
```

Then, ensure you pass the generated `CloudflareBindings` when instantiating Hono in `src/server.tsx`:

```typescript
// src/server.tsx
const app = new Hono<{ Bindings: CloudflareBindings }>();
```

## 🔒 Secrets and Type Safety

Since this project runs on Cloudflare Workers, we use the secure `wrangler` CLI to inject API keys and other secrets, keeping them out of your code and GitHub repository. We then use **TypeScript Bindings** to ensure your code is type-safe when accessing these secrets.

### Step 1: Securely Injecting a Secret (e.g., `MY_API_KEY`)

Do not store API keys directly in files. Use the `wrangler secret put` command to securely inject them into your deployed Worker.

1.  **Run the Secret Command:** Use your preferred package manager to execute the `wrangler` CLI.

    ```bash
    # Using npm:
    npm exec wrangler secret put MY_API_KEY

    # Using bun:
    bun x wrangler secret put MY_API_KEY
    ```

2.  **Enter the Value:** The command will prompt you to type or paste the secret value. This value is encrypted and stored by Cloudflare, not in your files.

### Step 2: Generating TypeScript Bindings

Next, we update your project's types so TypeScript knows that `MY_API_KEY` exists in the environment object (`c.env`).

1.  **Configure Output Location (Optional):** Ensure your `package.json` script is configured to put the generated type file in the desired location (`src/types/` is recommended for organization):

    ```json
    // package.json snippet
    "scripts": {
        "cf-typegen": "wrangler types './src/types/cloudflare-bindings.d.ts' --env-interface CloudflareBindings",
        // ...
    }
    ```

2.  **Generate the Types:** Run the script. This command reads all your bindings (Secrets, KV, R2, `vars`) and generates the `CloudflareBindings` interface.

    ```bash
    npm run cf-typegen
    # or
    bun run cf-typegen
    ```

    This creates the file (e.g., `src/types/cloudflare-bindings.d.ts`).

### Step 3: Enabling Type Safety in Hono

You must explicitly tell your Hono application what the structure of its environment object is.

1.  **Import the Interface (if necessary, mainly the import is not necessary):** In your main worker entry file (`src/server.tsx`), import the generated interface:

    ```typescript
    // src/server.tsx

    // Import the generated interface (adjust path if needed)
    import type { CloudflareBindings } from "./types/cloudflare-bindings";

    // ...
    ```

2.  **Apply the Generic Type:** Apply the `CloudflareBindings` interface as a generic type to your `Hono` application instance:

    ```typescript
    // src/server.tsx

    // 💡 This line enables type-safe access to all bindings (c.env)
    const app = new Hono<{ Bindings: CloudflareBindings }>();

    // ...
    ```

### Step 4: Accessing the Secret in Code

Once the bindings are set up, you can access the secret via the Hono Context's environment object (`c.env`).

```typescript
// src/server.tsx (within a route handler)

app.get("/api/secure-data", async (c) => {
    // TypeScript now knows this property exists and is a string!
    const apiKey = c.env.MY_API_KEY;

    // Example Usage:
    const headers = { Authorization: `Bearer ${apiKey}` };
    // ...
    return c.json({ message: "Request processed." });
});
```

---

_Note: For secrets that must be used during both Server-Side Rendering and Client-Side Hydration (like the `api` prop we discussed), you must use the Isomorphic Data Injection pattern to pass the value from the Server Context (`c.env`) into a global window variable for the Client to pick up._
