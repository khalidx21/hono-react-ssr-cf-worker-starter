import { useEffect } from "react";

export const Title = ({ children }: { children: string }) => {
    useEffect(() => {
        document.title = children;
    }, [children]);

    // For SSR, expose it on globalThis
    if (typeof globalThis !== "undefined") {
        globalThis.__PAGE_TITLE__ = children;
    }

    return null;
};
