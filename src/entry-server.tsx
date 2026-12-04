// Build-time pre-render entry (see scripts/prerender.mjs). Produces the full
// page as static HTML so search engines and link previews see real content.
import { renderToString } from "react-dom/server";
import App from "./App";

export function render(): string {
  return renderToString(<App />);
}
