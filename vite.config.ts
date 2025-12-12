import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import ssrPlugin from "vite-ssr-components/plugin";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        tailwindcss(),
        cloudflare(),
        ssrPlugin(),
        react({
            babel: {
                plugins: ["babel-plugin-react-compiler"],
            },
        }),
    ],
});
