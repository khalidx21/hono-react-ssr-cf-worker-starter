# 🛠 Project Build Journey: Hono + React SSR Starter

_This log documents the transition from the base `hono-cloudflare-workers+vite` template to the final React SSR + Tailwind V4 structure._

## 1. Core Framework Switch (Hono JSX -> React)

The primary goal was to enable client-side interactivity (hydration) by switching from Hono's lightweight JSX to the full React ecosystem.

| Change             | Files Affected                             | Details                                                                                         |
| :----------------- | :----------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **Dependencies**   | `package.json`                             | Installed `react`, `react-dom`, `@types/react`, `@types/react-dom`, and `@hono/react-renderer`. |
| **JSX Source**     | `tsconfig.json`                            | Changed `"jsxImportSource"` from `"hono/jsx"` to `"react"`.                                     |
| **TypeScript Lib** | `tsconfig.json`                            | Added `"DOM"` to the `lib` array to support client-side APIs (e.g., `document`).                |
| **Renderer**       | `src/layout.tsx` (formerly `renderer.tsx`) | Switched to using `reactRenderer` from `@hono/react-renderer`.                                  |

## 2. Server-Side Rendering (SSR) & Client Hydration

Implemented the Universal/Isomorphic architecture required for SSR.

| Change            | Files Affected         | Details                                                                                                                          |
| :---------------- | :--------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| **Server Entry**  | `src/server.tsx` (new) | Created this file, which uses `StaticRouter` from `react-router` to handle routing during server-side rendering.                 |
| **Client Entry**  | `src/client.tsx` (new) | Uses `hydrateRoot` from `react-dom/client` and `BrowserRouter` to "wake up" the React app in the browser.                        |
| **Entry Point**   | `wrangler.jsonc`       | Updated `main` from `./src/index.tsx` to `./src/server.tsx`.                                                                     |
| **Layout Script** | `src/layout.tsx`       | Added `<Script src="/src/client.tsx" />` to load the client bundle for hydration. Also added `<ReactRefresh />` for HMR support. |

## 3. Routing and App Structure

Moved routing logic into the React component tree and established a page structure.

| Change         | Files Affected                                    | Details                                                                                              |
| :------------- | :------------------------------------------------ | :--------------------------------------------------------------------------------------------------- |
| **App Shell**  | `src/App.tsx` (new)                               | Created the main component to define headers, footers, and use `<Routes>` for conditional rendering. |
| **Page Files** | `src/pages/Home.tsx`, `src/pages/About.tsx` (new) | Created basic route components.                                                                      |
| **Router Lib** | `package.json`                                    | Installed `react-router`.                                                                            |

## 4. Styling and Performance Enhancements

Integrated Tailwind CSS and added the React Compiler plugin.

| Change               | Files Affected                                 | Details                                                                                                                               |
| :------------------- | :--------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| **Tailwind**         | `package.json`                                 | Installed `tailwindcss` and `@tailwindcss/vite`.                                                                                      |
| **Vite Config**      | `vite.config.ts`                               | Imported and added `tailwindcss()` to the plugins array.                                                                              |
| **CSS Import**       | `src/style.css`                                | Replaced initial CSS with the Tailwind v4 directive: `@import "tailwindcss";`.                                                        |
| **React Compiler**   | `vite.config.ts`                               | Added the `babel-plugin-react-compiler` configuration inside the `@vitejs/plugin-react` options.                                      |
| **Title Management** | `src/Title.tsx`, `src/types/global.d.ts` (new) | Created a custom component to sync the page title between the server (`globalThis.__PAGE_TITLE__`) and the client (`document.title`). |
