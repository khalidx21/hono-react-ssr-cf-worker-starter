import { reactRenderer } from "@hono/react-renderer";
import {
    Link,
    Script,
    ViteClient,
    ReactRefresh,
} from "vite-ssr-components/react";

export const layoutRenderer = reactRenderer(({ children }) => {
    return (
        <html>
            <head>
                <ViteClient />
                <ReactRefresh />
                <title>{globalThis.__PAGE_TITLE__ ?? "Home"}</title>
                <Link href="/src/style.css" rel="stylesheet" />
                <Script src="/src/client.tsx" />
            </head>
            <body id="root">{children}</body>
        </html>
    );
});
