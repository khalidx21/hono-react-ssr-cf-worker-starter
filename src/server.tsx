import { Hono } from "hono";
import { layoutRenderer } from "./layout";
import { StaticRouter } from "react-router";
import App from "./App";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.use(layoutRenderer);

app.get("/.well-known/*", (c) => c.body(null, 204));

app.get("*", (c) => {
    return c.render(
        <StaticRouter location={c.req.path}>
            <App />
        </StaticRouter>
    );
});

export default app;
