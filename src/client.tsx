import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";

const root = document.getElementById("root");

if (root) {
    hydrateRoot(
        root,
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
} else {
    console.error("Failed to find the root element");
}
