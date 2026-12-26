import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import * as c from "./src/content.ts";

const dir = resolve(import.meta.dirname, "public/images");

// Tells the page which photos exist, so missing ones show a placeholder instead of a broken image.
const images = (): Plugin => ({
  name: "images",
  config: () => ({
    define: {
      __IMAGES__: JSON.stringify(
        existsSync(dir) ? readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|avif|gif|svg|mp4|webm)$/i.test(f)) : [],
      ),
    },
  }),
  configureServer(server) {
    server.watcher.add(dir);
    const restart = (f: string) => { if (f.startsWith(dir)) void server.restart(); };
    server.watcher.on("add", restart).on("unlink", restart);
  },
});

// Plain-text version of everything, for visitors and crawlers without JavaScript.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const p = (t: string[]) => t.map((x) => `<p>${esc(x)}</p>`).join("");
const plain = (): Plugin => ({
  name: "plain-text",
  transformIndexHtml(html) {
    const projects = [...c.flagship, ...c.selected].map((x) =>
      `<h3>${esc(x.name)}</h3>${p([x.oneLiner ?? "", x.status, x.role ? `My role: ${x.role}` : "", ...x.text, x.numbers.join(" · ")].filter(Boolean))}`).join("");
    const sections = [...c.about, ...c.why].map((s) => `<h2>${esc(s.title)}</h2>${p([...s.text, ...(s.quote ?? [])])}`).join("");
    const links = c.contact.map((l) => l.url.startsWith("[") ? "" : `<p><a href="${esc(l.url)}">${esc(l.label)}</a></p>`).join("");
    return html
      .replaceAll("%NAME%", esc(c.identity.name))
      .replaceAll("%HEADLINE%", esc(c.identity.headline))
      .replace("%PLAIN%", `<h1>${esc(c.identity.name)}</h1>${p([c.identity.headline])}<h2>Work</h2>${projects}${sections}<h2>Contact</h2>${links}`);
  },
});

export default defineConfig({ base: "./", plugins: [images(), plain()] });
