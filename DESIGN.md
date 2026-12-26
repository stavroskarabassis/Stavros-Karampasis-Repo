# DESIGN.md: Workshop

One screen, image-led. The work is the biggest thing on the page; one accent marks where you are and what was measured. No gradients, shadows, rounded cards or decorative icons.

Studied: diwen.dev (one screen, thumbnail rows, number beside the name), aaronprager.dev (dark, flagship first), krishivthakuria.com, elle-liemandt-portfolio.replit.app, theacademysf.com. Nothing is copied from them.

## Color
Dark is the default. The toggle is remembered; first visit is always dark.

Palette: `#203c3c`, `#416c69`, `#829a91`, `#d2d5c9`, `#f2f0e7`. Every other value is a mix of these (light `--surface` is the cream mixed with white).

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg` | `#203c3c` | `#f2f0e7` | Page |
| `--surface` | `#284847` | `#faf9f5` | Project tiles, panel |
| `--well` | `#305452` | `#d2d5c9` | Behind photos, placeholders |
| `--hover` | `#305452` | `#e7e7dc` | Tile under the pointer |
| `--line` | `#416c69` | `#b2bdb3` | Dividers (decorative) |
| `--ink` | `#f2f0e7` | `#203c3c` | Titles, body |
| `--muted` | `#c2c9be` | `#345957` | Secondary text, status, captions |
| `--signal` | `#d2d5c9` | `#416c69` | Fill of the active tab and selected page dot |
| `--on-signal` | `#203c3c` | `#f2f0e7` | Text on `--signal` |
| `--figure` | `#d2d5c9` | `#416c69` | Measured numbers, links, focus ring |

Rules: `#829a91` is too close to both backgrounds for text, so it only appears in mixes. Measured numbers are also heavier (620), because their color is calm. Text contrast is at least 4.5:1. Status is always written as a word, never color alone.

## Typography
Hanken Grotesk (variable, self-hosted). One family; hierarchy comes from size and weight.

| Token | Size / line | Weight | Use |
|---|---|---|---|
| `--t-stat` | 32 / 32 | 600 | The three key numbers |
| `--t-name` | 28 / 30 | 640 | Name |
| `--t-title` | 24 / 28 | 620 | Panel and section titles |
| `--t-tile` | 19 / 23 | 620 | Project name |
| `--t-body` | 16 / 25 | 400 | Reading text |
| `--t-ui` | 15 / 21 | 400, active 640 | Tabs, one-liners |
| `--t-small` | 13 / 18 | 400 | Captions, status. Smallest size allowed |

Tabular figures for numbers. Reading columns 45 to 70 characters. Sentence case; no all-caps labels.

## Spacing
4 px base: 4, 8, 12, 16, 24, 32, 40. Page edge: 40 desktop, 24 at height 760 or less, 16 mobile. Gap between tiles: 12.

## Shape and depth
Radius 0 everywhere. No shadows. Depth is `--bg`, `--surface`, `--well`. The panel sits over the content area; the lightbox uses a 97% `--bg` backdrop.

## Layout
- Height is `100dvh`; the page never scrolls. Rows: identity, tabs, content (takes the rest).
- Photos absorb the height difference (`min-height: 0`, `object-fit: cover`). Text never shrinks below the scale.
- Work: tiles in 1.5 / 1 / 1, prosthetic eye first and widest. Photo bottoms align across tiles.
- Long text is measured and split into pages at paragraph or sentence ends. Nothing is cut.
- Below 760 px wide: tabs move to a bottom bar and the panel fills the screen. Designed for 390 x 664, the space Safari really leaves on a 390 x 844 phone.

## Components
Every control: at least 40 px high (44 on mobile), 2 px `--figure` focus ring with 2 px offset.

- **Tab:** `--muted`; hover `--ink`; active `--signal` fill with `--on-signal`.
- **Sub-tab:** `--muted`; active `--ink`, 640, with a 3 px `--signal` bar.
- **Project tile:** the whole tile is one button. Hover: `--well` background, photo scales to 1.02. Pressed: photo back to 1.
- **Status:** plain word in `--muted`, `--t-small`.
- **Panel:** photos left, text right. Order: My role, text, numbers, photos, links. Closes with the button, Esc and browser Back; focus returns to the tile.
- **Pager:** previous, "1 / 3", next. Arrow keys work.
- **Carousel:** arrows, dots, caption under the photo. Click opens the lightbox.
- **Link:** `--figure`, underlined on hover. An unfilled [placeholder] is dashed-underlined text, not a link.

## Imagery and icons
Photos as shot, no filters or tints. 4:3 or wider for project covers. Missing photo: `--well` with its [placeholder] text. Icons: one outline set, 20 px, 1.5 px stroke; only contact, arrows, close and theme.

## Motion
Content change: 160 ms fade with 6 px slide. Panel: 180 ms. Hover: 120 ms. All `ease-out`. None with `prefers-reduced-motion`.
