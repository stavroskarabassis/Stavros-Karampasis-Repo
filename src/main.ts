import "@fontsource-variable/hanken-grotesk/wght.css";
import "./style.css";
import { about, contact, flagship, gallery, identity, keyNumbers, now, selected, why, type Photo, type Project, type Section } from "./content";
import { icons } from "./icons";
import { paginate, type Block } from "./paginate";

declare const __IMAGES__: string[];

const $ = <T extends HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isPlaceholder = (s: string) => s.startsWith("[");

const compactQuery = matchMedia("(max-width: 900px), (max-height: 520px)");
const compact = () => compactQuery.matches;

const projects = [...flagship, ...selected];
const TABS = [
  { id: "work", label: "Work" },
  { id: "now", label: "Now" },
  { id: "about", label: "About" },
  { id: "why-the-academy", label: "Why The Academy" },
  { id: "contact", label: "Contact" },
];
const WORK_VIEWS = [
  { id: "flagship", tab: "Flagship" },
  { id: "selected", tab: "Selected" },
  { id: "gallery", tab: "Gallery" },
];

/* ---------- Address: #tab/sub ---------- */

type Route = { tab: string; sub: string; project?: Project };

function readRoute(): Route {
  const [tab = "", sub = ""] = decodeURIComponent(location.hash.slice(1)).split("/");
  if (tab === "work") {
    const project = projects.find((p) => p.id === sub);
    return { tab, sub: project ? workView : WORK_VIEWS.find((v) => v.id === sub)?.id ?? "flagship", project };
  }
  const sections = tab === "about" ? about : tab === "why-the-academy" ? why : null;
  if (sections) return { tab, sub: sections.find((s) => s.id === sub)?.id ?? sections[0]!.id };
  return { tab: TABS.some((t) => t.id === tab) ? tab : "work", sub: "flagship" };
}

let workView = "flagship";
let route = readRoute();
let page = 0;
let photo = 0;
let pages: { media?: boolean; html: string }[] = [];
let returnTo: string | null = null;
let lastInput: "pointer" | "keyboard" = "pointer";

type LightboxState = { source: string; index: number };
type HistoryState = { inside?: boolean; lightbox?: LightboxState } | null;
const historyState = () => history.state as HistoryState;

function go(hash: string, replace = false) {
  if (hash === location.hash && !historyState()?.lightbox) return;
  if (replace) history.replaceState(history.state, "", hash);
  else history.pushState({ inside: true }, "", hash);
  update();
}

/** Closing does what the browser's Back does, unless the visitor landed here from a direct link. */
function closeProject() {
  if (historyState()?.inside) history.back();
  else { history.replaceState(null, "", "#work"); update(); }
}

/* ---------- Pieces ---------- */

const fileFor = (image: string) => __IMAGES__.find((f) => f.replace(/\.[^.]+$/, "") === image);

function media(p: Photo, mode: "cover" | "full" = "cover") {
  const file = fileFor(p.image);
  if (!file) return `<span class="empty"><span>${esc(p.placeholder || "[Add photo]")}</span></span>`;
  const src = `./images/${encodeURIComponent(file)}`;
  const alt = esc(isPlaceholder(p.caption) || !p.caption ? p.title && !isPlaceholder(p.title) ? p.title : p.placeholder.replace(/[[\]]/g, "") : p.caption);
  if (/\.(mp4|webm)$/i.test(file))
    return mode === "full"
      ? `<video src="${src}" controls muted loop playsinline aria-label="${alt}"></video>`
      : `<video src="${src}#t=0.1" muted playsinline preload="metadata" aria-label="${alt}"></video>`;
  return `<img src="${src}" alt="${alt}" decoding="async" />`;
}

const linkOrPlaceholder = (url: string, label: string, cls = "") =>
  isPlaceholder(url)
    ? `<span class="todo ${cls}">${esc(url)}</span>`
    : `<a class="link ${cls}" href="${esc(url)}"${url.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"'}>${esc(label)}</a>`;

const numbers = (p: Project) =>
  p.numbers.length ? `<ul class="numbers">${p.numbers.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : "";

const subtabs = (items: { id: string; tab: string }[], tab: string, active: string, label: string) =>
  `<div class="subtabs" role="tablist" aria-label="${label}"${compact() ? "" : ' aria-orientation="vertical"'}>${items
    .map((s) => `<a role="tab" id="sub-${s.id}" href="#${tab}/${s.id}" aria-controls="subview" aria-selected="${s.id === active}" tabindex="${s.id === active ? 0 : -1}">${esc(s.tab)}</a>`)
    .join("")}</div>`;

const pager = `<div class="pager" hidden>
  <button type="button" data-page="-1" aria-label="Previous page">${icons.left}</button>
  <span class="count" aria-live="polite"></span>
  <button type="button" data-page="1" aria-label="Next page">${icons.right}</button>
</div>`;

/* ---------- Fixed parts: identity and tabs ---------- */

function frame() {
  const socials = contact.map((c) => {
    const icon = icons[c.kind as keyof typeof icons];
    return isPlaceholder(c.url)
      ? `<span class="icon todo-icon" role="img" aria-label="${c.label}: ${esc(c.url)}" title="${c.label}: ${esc(c.url)}">${icon}</span>`
      : `<a class="icon" href="${esc(c.url)}" aria-label="${c.label}" title="${c.label}"${c.kind === "email" ? "" : ' target="_blank" rel="noopener"'}>${icon}</a>`;
  }).join("");
  const [first, ...rest] = identity.name.split(" ");
  $("#app")!.innerHTML = `
    <header>
      <div class="portrait">${media(identity.portrait)}</div>
      <h1>${esc(first!)}<br />${esc(rest.join(" "))}</h1>
      <p class="headline">${esc(identity.headline)}</p>
      <div class="socials">${socials}<button type="button" class="icon" id="theme"></button></div>
    </header>
    <nav aria-label="Sections"><div class="tabs" role="tablist" aria-label="Sections">${TABS.map((t) =>
      `<a role="tab" id="tab-${t.id}" href="#${t.id}" aria-controls="content">${t.label}</a>`).join("")}</div></nav>
    <main id="content" role="tabpanel"><div id="view"></div><div id="panel"></div></main>`;
  paintTheme();
}

function paintTheme() {
  const light = document.documentElement.dataset.theme === "light";
  const b = $("#theme")!;
  b.innerHTML = light ? icons.moon : icons.sun;
  b.title = light ? "Switch to dark mode" : "Switch to light mode";
  b.setAttribute("aria-label", b.title);
  $('meta[name="theme-color"]')!.setAttribute("content", light ? "#eceeed" : "#17191b");
}

/* ---------- Views ---------- */

const tile = (p: Project) => `<a class="tile" href="#work/${p.id}" data-key="${p.id}">
  <span class="shot">${media(p.photos[0]!)}</span>
  <span class="about">
    <h3>${esc(p.name)}</h3>
    ${p.oneLiner ? `<p>${esc(p.oneLiner)}</p>` : ""}
    ${numbers(p)}
    <span class="status">${esc(p.status)}</span>
  </span></a>`;

function workHtml() {
  const stats = `<div class="stats">${keyNumbers.map((k) =>
    `<a href="#work/${k.project}" data-key="stat-${k.project}"><b>${k.value === "🥉" ? '<span role="img" aria-label="Bronze">🥉</span>' : esc(k.value)}</b><span>${esc(k.text)}</span></a>`).join("")}</div>`;
  const tiles = `<div class="tiles">${flagship.map(tile).join("")}</div>`;
  const thumbs = `<div class="grid">${gallery.map((g, i) =>
    `<button type="button" class="thumb" data-lightbox="gallery" data-index="${i}" data-key="gallery-${i}" aria-label="Open photo ${i + 1} of ${gallery.length}: ${esc(g.title ?? "")}">${media(g)}</button>`).join("")}</div>`;
  if (compact()) {
    const body = route.sub === "selected" ? `<div class="tiles">${selected.map(tile).join("")}</div>` : route.sub === "gallery" ? thumbs : tiles;
    return `<div class="work">${stats}${subtabs(WORK_VIEWS, "work", route.sub, "Work")}<div id="subview" role="tabpanel" aria-labelledby="sub-${route.sub}">${body}</div></div>`;
  }
  const rows = selected.map((p) => `<a class="row" href="#work/${p.id}" data-key="${p.id}">
    <span class="mini">${media(p.photos[0]!)}</span><span class="name">${esc(p.name)}</span><span class="status">${esc(p.status)}</span></a>`).join("");
  return `<div class="work">${tiles}<div class="below">${stats}<div><h2 class="label">Selected</h2>${rows}</div><div class="gallery"><h2 class="label">Gallery</h2>${thumbs}</div></div></div>`;
}

const field = (label: string, value: string) =>
  `<div><dt>${label}</dt><dd>${isPlaceholder(value) ? `<span class="todo">${esc(value)}</span>` : esc(value)}</dd></div>`;

const nowHtml = () => `<div class="now">${now.map((n) => {
  const p = projects.find((x) => x.id === n.project)!;
  return `<a class="tile" href="#work/${p.id}" data-key="now-${p.id}">
    <span class="shot">${media(p.photos[0]!)}</span>
    <span class="about"><h3>${esc(n.name)}</h3><p>${esc(n.text)}</p><dl>${field("Next", n.next)}${field("Updated", n.updated)}</dl><span class="status">${esc(n.status)}</span></span></a>`;
}).join("")}</div>`;

const contactHtml = () => `<ul class="contact">${contact.map((c) =>
  `<li><span class="k">${c.label}</span><span class="v">${linkOrPlaceholder(c.url, c.text)}${c.note ? ` <span class="note">${esc(c.note)}</span>` : ""}</span></li>`).join("")}</ul>`;

const strip = (s: Section) => s.photos?.length
  ? `<div class="strip n${s.photos.length}">${s.photos.map((p, i) => `<figure><button type="button" class="thumb" data-lightbox="${s.id}" data-index="${i}" data-key="${s.id}-${i}" aria-label="Open photo: ${esc(p.placeholder)}">${media(p)}</button>${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`
  : "";

function readingHtml(sections: Section[], label: string) {
  const s = sections.find((x) => x.id === route.sub)!;
  return `<div class="reading${s.photos ? " with-photos" : ""}">
    ${subtabs(sections, route.tab, s.id, label)}
    <article id="subview" role="tabpanel" aria-labelledby="sub-${s.id}"><h2>${esc(s.title)}</h2><div class="flow"></div>${pager}</article>
    ${compact() ? "" : strip(s)}</div>`;
}

function projectHtml(p: Project) {
  return `<section class="project" role="dialog" aria-modal="${compact()}" aria-labelledby="project-name" tabindex="-1">
    <div class="bar"><span class="status">${esc(p.status)}</span><button type="button" class="close" data-close>${compact() ? `${icons.left}<span>Back</span>` : `<span>Close</span>${icons.close}`}</button></div>
    <div class="carousel" role="group" aria-label="Photos"></div>
    <h2 id="project-name">${esc(p.name)}</h2>
    <div class="flow"></div>
    ${numbers(p)}
    <div class="foot"><div class="links">${p.links.map((l) => linkOrPlaceholder(l.url, l.label)).join("")}</div>${pager}</div>
  </section>`;
}

function paintCarousel() {
  const p = route.project;
  const box = $(".carousel");
  if (!p || !box) return;
  const n = p.photos.length;
  const item = p.photos[photo]!;
  const focused = (document.activeElement as HTMLElement | null)?.dataset.photo;
  box.innerHTML = `<button type="button" class="thumb" data-lightbox="${p.id}" data-index="${photo}" data-key="photo" aria-label="Enlarge photo ${photo + 1} of ${n}">${media(item)}</button>
    <div class="caption"><span aria-live="polite">${esc(item.caption)}</span>${n > 1 ? `<span class="dots">
      <button type="button" data-photo="prev" aria-label="Previous photo">${icons.left}</button>
      ${p.photos.map((_, i) => `<button type="button" class="dot" data-photo="${i}" aria-label="Photo ${i + 1} of ${n}"${i === photo ? ' aria-current="true"' : ""}></button>`).join("")}
      <button type="button" data-photo="next" aria-label="Next photo">${icons.right}</button></span>` : ""}</div>`;
  if (focused) $(`[data-photo="${focused}"]`, box)?.focus();
}

/* ---------- Text split into pages, so nothing ever scrolls ---------- */

const blockHtml = (b: Block) =>
  b.kind === "role" ? `<p class="role"><strong>My role:</strong> ${esc(b.text)}</p>`
  : b.kind === "quote" ? `<blockquote><p>${esc(b.text)}</p></blockquote>`
  : `<p>${esc(b.text)}</p>`;

function layoutPages() {
  const root = route.project ? $(".project") : $(".reading");
  const flow = root && $(".flow", root);
  if (!root || !flow) { pages = []; return; }
  root.classList.remove("media-page");
  const split = (blocks: Block[]) => paginate(flow, blocks, blockHtml).map((bs) => ({ html: bs.map(blockHtml).join("") }));

  // The pager takes room, so measure with it visible first and drop it when one page is enough.
  $(".pager", root)!.hidden = false;
  if (route.project) {
    const p = route.project;
    const role: Block[] = p.role ? [{ kind: "role", text: p.role }] : [];
    const text: Block[] = p.text.map((t) => ({ kind: "text", text: t }));
    if (compact()) {
      const stat = keyNumbers.find((k) => k.project === p.id);
      const intro = (role.length ? role : text).map(blockHtml).join("") + (stat ? `<p class="stat-line"><b>${esc(stat.value)}</b> ${esc(stat.text)}</p>` : "");
      root.classList.add("text-page");
      pages = [{ media: true, html: intro }, ...(role.length ? split(text) : [])];
    } else pages = split([...role, ...text]);
  } else {
    const s = [...about, ...why].find((x) => x.id === route.sub)!;
    pages = split([
      ...s.text.map((t): Block => ({ kind: "text", text: t })),
      ...(s.quote ?? []).map((t, i): Block => ({ kind: "quote", text: t, newPage: i === 0 })),
    ]);
    if (compact() && s.photos) pages.push({ media: true, html: strip(s) });
  }
  page = Math.min(page, pages.length - 1);
  paintPage();
}

function paintPage() {
  const root = route.project ? $(".project") : $(".reading");
  if (!root || !pages.length) return;
  const current = pages[page]!;
  root.classList.toggle("media-page", !!current.media);
  root.classList.toggle("text-page", !current.media);
  $(".flow", root)!.innerHTML = current.html;
  const bar = $(".pager", root)!;
  bar.hidden = pages.length < 2;
  $(".count", bar)!.textContent = `${page + 1} / ${pages.length}`;
  for (const b of $$<HTMLButtonElement>("[data-page]", bar))
    b.setAttribute("aria-disabled", String(!pages[page + Number(b.dataset.page)]));
}

function turnPage(step: number) {
  if (!pages[page + step]) return;
  page += step;
  paintPage();
  animate($(".flow", route.project ? $(".project")! : $(".reading")!), step);
}

function turnPhoto(to: string | number) {
  const n = route.project?.photos.length ?? 0;
  if (n < 2) return;
  photo = to === "prev" ? (photo + n - 1) % n : to === "next" ? (photo + 1) % n : Number(to);
  paintCarousel();
}

/* ---------- Lightbox ---------- */

const lightboxItems = (source: string): Photo[] =>
  source === "gallery" ? gallery : projects.find((p) => p.id === source)?.photos ?? about.find((s) => s.id === source)?.photos ?? [];

function openLightbox(source: string, index: number) {
  history.pushState({ inside: true, lightbox: { source, index } }, "", location.hash || "#work");
  paintLightbox();
}

function paintLightbox() {
  const box = $("#lightbox")!;
  const state = historyState()?.lightbox;
  const items = state ? lightboxItems(state.source) : [];
  const item = state && items[state.index];
  const wasOpen = box.childElementCount > 0;
  $("#app")!.inert = !!item;
  if (!item || !state) {
    box.innerHTML = "";
    if (wasOpen && lightboxReturn) $(`[data-key="${lightboxReturn}"]`)?.focus();
    lightboxReturn = null;
    return;
  }
  const many = items.length > 1;
  const focused = (document.activeElement as HTMLElement | null)?.dataset.move;
  box.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Photo ${state.index + 1} of ${items.length}" tabindex="-1">
    <div class="bar"><span class="status">${state.index + 1} / ${items.length}</span><button type="button" class="close" data-close-lightbox><span>Close</span>${icons.close}</button></div>
    <div class="stage">${media(item, "full")}</div>
    <div class="legend"><div aria-live="polite">${item.title ? `<h2>${esc(item.title)}</h2>` : ""}<p>${esc(item.caption)}</p></div>
    ${many ? `<div class="pager"><button type="button" data-move="-1" aria-label="Previous photo">${icons.left}</button><button type="button" data-move="1" aria-label="Next photo">${icons.right}</button></div>` : ""}</div></div>`;
  (focused ? $(`[data-move="${focused}"]`, box) : $("[role=dialog]", box))?.focus();
}
let lightboxReturn: string | null = null;

function moveLightbox(step: number) {
  const s = historyState()?.lightbox;
  if (!s) return;
  const n = lightboxItems(s.source).length;
  history.replaceState({ inside: true, lightbox: { ...s, index: (s.index + step + n) % n } }, "");
  paintLightbox();
}

/* ---------- Drawing ---------- */

function animate(el: HTMLElement | null, dir = 0) {
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate(
    [{ opacity: 0, transform: dir ? `translateX(${dir * 6}px)` : "translateY(6px)" }, { opacity: 1, transform: "none" }],
    { duration: 160, easing: "ease-out" },
  );
}

function draw() {
  for (const t of $$<HTMLAnchorElement>(".tabs [role=tab]")) {
    const on = t.id === `tab-${route.tab}`;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
  }
  $("#content")!.setAttribute("aria-labelledby", `tab-${route.tab}`);
  document.body.dataset.tab = route.tab;

  const view = $("#view")!;
  view.innerHTML = route.tab === "now" ? nowHtml()
    : route.tab === "about" ? readingHtml(about, "About")
    : route.tab === "why-the-academy" ? readingHtml(why, "Why The Academy")
    : route.tab === "contact" ? contactHtml()
    : workHtml();

  const open = !!route.project;
  $("#panel")!.innerHTML = open ? projectHtml(route.project!) : "";
  document.body.classList.toggle("project-open", open);
  view.inert = open;
  $("header")!.inert = $("nav")!.inert = open && compact();
  paintCarousel();
  layoutPages();

  const place = route.project?.name ?? (route.tab === "work" ? "" : [...about, ...why].find((s) => s.id === route.sub)?.tab ?? TABS.find((t) => t.id === route.tab)!.label);
  document.title = place ? `${place} · ${identity.name}` : identity.name;
}

/** Reacts to the address: decides what changed, redraws it, and puts keyboard focus where it belongs. */
function update() {
  const before = route;
  route = readRoute();
  if (route.tab === "work" && !route.project) workView = route.sub;
  const changed = before.tab !== route.tab || before.sub !== route.sub || before.project !== route.project;
  if (changed) {
    const active = document.activeElement as HTMLElement | null;
    const inSubtabs = !!active?.closest(".subtabs");
    if (route.project && !before.project) returnTo = active?.dataset.key ?? null;
    page = 0;
    photo = 0;
    draw();
    if (route.project) {
      animate($(".project"));
      $(".project")!.focus();
    } else if (before.project) {
      $(`#view [data-key="${returnTo ?? before.project.id}"]`)?.focus();
    } else {
      animate($(before.tab === route.tab ? "#subview" : "#view"));
      if (inSubtabs) $(".subtabs [aria-selected=true]")?.focus();
    }
  }
  paintLightbox();
}

/* ---------- Input ---------- */

document.addEventListener("click", (e) => {
  const el = e.target as HTMLElement;
  const link = el.closest<HTMLAnchorElement>('a[href^="#"]');
  if (link) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    link.focus();
    return go(link.getAttribute("href")!);
  }
  const b = el.closest<HTMLButtonElement>("button");
  if (!b) return;
  if (b.id === "theme") {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* private mode */ }
    paintTheme();
  } else if (b.dataset.page) turnPage(Number(b.dataset.page));
  else if (b.dataset.photo) turnPhoto(b.dataset.photo);
  else if (b.dataset.lightbox) { lightboxReturn = b.dataset.key ?? null; openLightbox(b.dataset.lightbox, Number(b.dataset.index)); }
  else if (b.dataset.move) moveLightbox(Number(b.dataset.move));
  else if ("closeLightbox" in b.dataset) history.back();
  else if ("close" in b.dataset) closeProject();
});

document.addEventListener("pointerdown", () => { lastInput = "pointer"; });

document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") lastInput = "keyboard";
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const lightbox = !!historyState()?.lightbox;
  if (e.key === "Escape") {
    if (lightbox) history.back();
    else if (route.project) closeProject();
    return;
  }
  const target = e.target as HTMLElement;
  if (target.tagName === "VIDEO") return;
  const step = ({ ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 } as Record<string, number>)[e.key];
  const sideways = e.key === "ArrowLeft" || e.key === "ArrowRight";

  // On a tab reached by keyboard, arrows move between tabs. After a mouse click they turn pages.
  if (!lightbox && lastInput === "keyboard" && target.getAttribute("role") === "tab") {
    const tabs = $$<HTMLAnchorElement>("[role=tab]", target.parentElement!);
    const i = tabs.indexOf(target as HTMLAnchorElement);
    const to = e.key === "Home" ? tabs[0] : e.key === "End" ? tabs.at(-1) : step ? tabs[(i + step + tabs.length) % tabs.length] : null;
    if (to) { e.preventDefault(); to.focus(); go(to.getAttribute("href")!, true); }
    return;
  }
  if (!step || !sideways) return;
  if (lightbox) moveLightbox(step);
  else if (target.closest(".carousel")) turnPhoto(step < 0 ? "prev" : "next");
  else turnPage(step);
});

let touch: { x: number; y: number; el: HTMLElement } | null = null;
document.addEventListener("touchstart", (e) => {
  const t = e.touches[0]!;
  touch = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, el: e.target as HTMLElement } : null;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (!touch) return;
  const t = e.changedTouches[0]!;
  const dx = t.clientX - touch.x;
  if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(t.clientY - touch.y)) return;
  const step = dx < 0 ? 1 : -1;
  if (historyState()?.lightbox) moveLightbox(step);
  else if (touch.el.closest(".carousel")) turnPhoto(step < 0 ? "prev" : "next");
  else turnPage(step);
}, { passive: true });

window.addEventListener("popstate", update);

let wasCompact = compact();
let timer = 0;
window.addEventListener("resize", () => {
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    if (wasCompact !== compact()) { wasCompact = compact(); page = 0; draw(); } else layoutPages();
  }, 80);
});

frame();
draw();
paintLightbox();
void document.fonts.load('16px "Hanken Grotesk Variable"').then(layoutPages);
