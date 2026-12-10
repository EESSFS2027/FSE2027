# FSE 2027 website — handoff

Context for a standalone Claude Code session picking up this project. Written 2026-12-09. Everything below reflects the folder as it is now. Nothing in the site has been committed, pushed or published.

## 1. Ground rules from Charlie (always apply)

- **Never commit, push, publish or deploy without Charlie's explicit permission.** That includes `git init`, creating a repository and uploading the site anywhere.
- **Never invent information.** No made-up dates, speakers, schedules, registration details, sponsors or institutional facts. When FSE 2027 information is unknown, say "Details coming soon" or similar.
- **Use the Ponytail skill in full mode** (smallest complete change, reuse what exists, no new dependencies) **and the Unslop skill** for visual and UI/UX quality.
- **Keep work scoped.** When Charlie asks for a narrow change (for example "only the colours"), change only that. Don't redesign, and don't rebuild finished work.
- **Keep historical references.** FSE 2025 and FSE 2026 mentions are history and stay as they are. Only current-event references say 2027.
- **Keep the official branding.** Use the EESS logo (`unnamed.png`) unchanged. Don't recolour or redraw it.
- **Charlie's colour reference images win** over hex values typed in a brief, if the two disagree.
- **Talk plainly to Charlie.** Lead with the result, keep messages short and avoid jargon.

## 2. What the site is

- **Event:** FSE 2027, the Frontiers Symposium in Earth, Environmental and Sustainability Sciences.
- **Host:** the School of Earth, Environmental, and Sustainability Sciences (SEESS), IISER Thiruvananthapuram, Vithura, Kerala 695551, India.
- **Objective:** the official information site for the symposium. It describes the event, collects all practical pages (speakers, program, booklet, registration, sponsors, travel, accommodation, gallery, contact) and points people to them as details are announced.
- **Audience:** researchers, students and faculty in Earth, environmental and sustainability sciences, inside IISER TVM and in the wider scientific community, plus prospective speakers and sponsors.

### Verified facts (the only facts the site may state)

These come from the original site text.

- The symposium is held annually in February at the IISER Thiruvananthapuram campus.
- Its aims are to foster collaboration within the institution and with the broader community, to learn from experts, to present research, to hold discussions with leading figures, and to explore new advances.
- The third edition was FSE 2026, held 13 to 15 February 2026 on the IISER TVM campus.
- An FSE 2025 edition existed (the gallery page refers to it).
- The contact email is `abhishek23@iisertvm.ac.in`.
- **Inferred, needs Charlie's confirmation:** the site calls FSE 2027 the "fourth edition" (annual event, and 2026 was the third).
- **Unknown, shown as "coming soon":** FSE 2027 exact dates, speakers, program, booklet, registration, sponsors, travel details, accommodation and gallery photos.

## 3. Technology and structure

**Stack:** plain static HTML, CSS and vanilla JS. There is no framework, no build step on the host, no package.json and no npm dependencies. The only external resource is Google Fonts. The original site used the Tailwind CDN; that was removed in the redesign. It is **not a git repository**, and the hosting and deployment method is unknown (ask Charlie). Any static host works, because all links are relative.

```
FSE2027/
├── index.html            Homepage
├── speakers.html         Speakers (placeholder)
├── schedule.html         Program schedule (placeholder)
├── booklet.html          FSE booklet (placeholder)
├── registration.html     Registration (not yet open)
├── sponsors.html         Sponsors (placeholder + contact)
├── how-to-reach.html     Venue address + Google Maps link
├── accommodation.html    Accommodation (placeholder)
├── gallery.html          Gallery, FSE 2025 photos (placeholder)
├── contact.html          Address + email
├── assets/
│   ├── site.css          All styles (palette variables at the top)
│   ├── site.js           All behaviour (~100 lines)
│   └── banner.jpg        Optimised campus photo (61 KB), used by the site
├── banner.png            Original campus photo (454 KB, 1000×375). Kept but no longer referenced
├── unnamed.png           Official EESS logo (also the favicon)
└── HANDOFF.md            This file
```

### Every page is built the same way

1. A hidden inline SVG sprite at the top of `<body>` holds four symbols: `#flower` (5-petal motif), `#contours` (topographic lines), `#arrow` and `#chev`. They are used via `<use href="#...">`.
2. Header: skip link, logo and wordmark, desktop links with a "More" dropdown (Accommodation, Contact), a Registration button, and a mobile menu.
3. `<main id="main">` holds the page content.
4. Footer: big "FSE 2027" wordmark, address, email, links to every page, and the EESS logo chip.

**The header, footer and sprite are repeated in all 10 pages.** A change to navigation or the footer must be made in every file, or done through the generator described next.

### Page generator (important)

The pages were produced by a one-off Python script, `build.py`, which holds the shared header and footer, all page content and the contour-line generator. It is in sync with the current pages, but it lives **outside the project**, in a temporary folder that can be wiped:

`C:\Users\narni\AppData\Local\Temp\claude\s\125274114406\scratchpad\build.py`  (run as `python build.py <site folder>`)

Copies of the original pre-redesign HTML pages are in `...\scratchpad\original\` in the same temporary folder. If Charlie wants to keep either, they need to be copied somewhere permanent. Ask before adding anything to the site folder, because the whole folder may get uploaded to the host. If the script is gone, edit the HTML files directly, since they are the source of truth.

## 4. Completed work

1. **Initial redesign (2026-12-07):** all 10 pages rebuilt in a new editorial, retro-modern style on shared `site.css` and `site.js`, with the Tailwind CDN removed.
   - All current year references were updated to 2027, including titles, meta descriptions, nav, footer and body text. History was kept: FSE 2025 in the gallery, FSE 2026 in the timeline.
   - **The Patron, Convener and Organizing Committee cards were removed from the homepage completely.**
   - An **"FSE through the years"** section was added: 2026 is the previous edition and 2027 the current one.
   - The countdown was kept, but it now waits for a real date (see below).
   - New nav (sticky, active page, hover underline, mobile menu), new footer, scroll reveals, parallax, view transitions, `prefers-reduced-motion` support, skip link and focus states.
2. **Unslop refinement pass (2026-12-07):**
   - The hero buttons now stay above the fold on short laptops (the title scales with height, and a `max-height: 820px` rule tightens spacing).
   - The inner-page flower is smaller on phones so it no longer overlaps text.
   - The stamp's ring text is in sentence case and wraps the full circle.
   - The inner-page flower no longer spins.
   - The arrows on page lists slide instead of tilting.
   - Inline spacing hacks were removed.
3. **Palette change (Charlie's request, 2026-12-07/08):** Wheat became Soft Mint and Brick Red became Plum, with Pine Needle and Charcoal kept. Only colours changed. The variables were renamed to match (`--plum*`, `--mint*`), and so was the button class (`.btn-plum`).

## 5. Page layouts

### Homepage (`index.html`), in order

1. **Hero** (pine, full viewport height).
   - Left: an eyebrow with a flower ("Frontiers Symposium, fourth edition"), then a huge "FSE / 2027" title with "27" in the plum tint, then the full symposium name.
   - Below that, a When / Where / Hosted-by strip and two buttons: "About the symposium" (to `#about`) and "FSE through the years" (to `#years`).
   - Right: the campus photo inside an arch, duotone from pine to mint, with a flower badge that spins on scroll and a caption.
   - Background: contour lines that draw in on load and move with parallax.
2. **Word band** (plum): "Earth ✿ Environment ✿ Sustainability" repeated, drifting sideways with scroll.
3. **01 About** (paper): a sticky headline on the left. On the right, the original About text (updated for 2027) and four "pillars" (learn, present, discuss, explore), each with a flower.
4. **02 FSE through the years** (charcoal), `#years`. A timeline of year buttons (ARIA tablist) switches between edition panels.
   - 2026 panel: duotone photo with a big "2026", plus facts (dates, venue, host) and a one-line description.
   - 2027 panel (selected by default): a pine plate with contours, a big flower and "2027", plus facts, a "details coming soon" note and links to Speakers and Program.
   - To add an edition, add one `.tl-node` button and one matching `.edition` panel (a comment in the HTML shows where).
   - The 2026 panel has no archive link, because no archive page exists. Add one if Charlie provides it.
5. **03 Save the date** (mint): "February 2027 at IISER Thiruvananthapuram", with buttons for Registration updates and Contact.
   - A round pine "stamp" (February / 2027) has ring text that rotates on scroll.
   - A hidden countdown sits here. **It switches on when `data-countdown` on `.countdown` gets an ISO date**, for example `data-countdown="2027-02-12T09:00:00+05:30"`. Only do that once Charlie confirms the real date.
6. **04 Plan your visit** (paper): a two-column numbered list linking to the 8 inner pages, each with a status line. On hover the row fills pine.
7. **Footer.**

### Inner pages (all 9 share one layout)

- A pine **page hero**: breadcrumb, big title, intro text, contour lines and a large flower at the bottom right.
- A **body**: a mint "Status" card on the left (e.g. "Announced soon", "Not yet open"). On the right, page-specific content plus a "Related pages" list in the same row style as the homepage list.
- Page-specific content:
  - **Contact:** address and email.
  - **How to reach:** address and a Google Maps search link.
  - **Registration and Sponsors:** an email prompt.
  - **Gallery:** titled for FSE 2025, a historical reference.

### Navigation

- **Desktop links (1160px and wider):** Home, Speakers, Program, Booklet, Sponsors, How to reach, Gallery, and More (Accommodation, Contact), plus a Registration button.
- **Below 1160px:** a "Menu" button opens a full-screen pine overlay listing all 10 pages.
- **Active page:** marked with `aria-current="page"` and a plum underline. The More button is also marked when the current page is inside it.
- **Keyboard:** Escape closes the dropdown and the mobile menu.

## 6. Design system

### Character

Earthy and retro-modern, academic but warm. The "world" is field notebooks, topographic maps and the misty Western Ghats around the campus. It should never look like a generic template.

### Colours (current, set 2026-12-08)

The values live as CSS variables at the top of `assets/site.css`.

| Role | Variable | Hex |
|---|---|---|
| Pine Needle, dominant brand colour, dark sections | `--pine` | `#20483A` |
| Darker / lighter pine | `--pine-900` / `--pine-700` | `#163329` / `#2B5A49` |
| Soft Mint, light accent bands, text on dark | `--mint` | `#BFE3D0` |
| Light mint | `--mint-200` | `#DCF0E5` |
| Page background (very light mint) | `--paper` | `#EEF6F1` |
| Plum, buttons, links, accents on light | `--plum` | `#4A234F` |
| Plum hover | `--plum-700` | `#351838` |
| Plum tint, accents on pine and charcoal | `--plum-300` | `#D9B8DE` |
| Charcoal, body text, the "years" section | `--charcoal` | `#282B2B` |
| Secondary / muted text on light | `--ink-2` / `--ink-3` | `#4A4F4C` / `#63675F` |

- **Contrast rule:** Plum is too dark to show on pine or charcoal (about 1.25:1). On dark sections, accents use `--plum-300`, and primary buttons inside `.dark` sections are mint with plum text (`.dark .btn-plum`).
- **Focus ring:** plum on light sections, mint on `.dark` sections (`--focus`).
- **Previous palette (retired, kept for history):** Brick Red `#A8432F` and Wheat `#E6D3A3`. Charlie's first image showed `#A8432F`, while the brief said `#A8422F`, and the image value was used.

### Typography

Both families load from Google Fonts in each page's `<head>`.

- **Display and UI: Bricolage Grotesque.** It uses a variable width axis; large display text is set at `font-stretch: 75–85%` and weights 700–800. Charlie asked for bold, expressive display type.
- **Body: Newsreader**, 400–600, at 18px with line-height 1.6.
- No italics for emphasis, sentence case everywhere and tabular numbers for figures.

### Signature motifs

- **The 5-petal retro flower:** used as the eyebrow mark, in the pillars, as the hero badge, on the 2027 plate, in the inner-page heroes, on the status cards, between band words and on the active item in the mobile menu.
- **Topographic contour lines:** in the hero, years, footer, inner heroes and the 2027 plate.
- **Arches and round stamps:** for organic shapes.
- **A subtle paper grain:** a fixed SVG noise overlay at 7% opacity on `body::after`.

### Motion

All motion lives in `site.js` and `site.css`, uses one easing curve, and stays off when `prefers-reduced-motion` is set.

- **On load:** the hero title lines slide up in sequence and the hero items fade up in turn. The contour lines draw in once, and the arch photo is revealed with a clip-path.
- **On scroll:** elements marked `[data-reveal]` fade and rise as they enter. Scroll-linked transforms use `data-parallax` (hero contours), `data-spin` (hero flower badge, stamp ring) and `data-drift` (the word band).
- **Interaction:** timeline panels switch with a plate wipe and staggered text. Buttons press with a small scale-down and their arrows slide. The nav underline grows from the left, and list rows fill pine.
- **Page transitions:** native cross-document view transitions (`@view-transition`), which work in Chromium browsers and are ignored elsewhere.
- The `js` class is added by `site.js` itself, so content stays visible if the script fails to load.

### Responsive design

- **Breakpoints:** 1160px (desktop nav vs menu button), 960px (all grids stack to one column, and the arch becomes wider and shorter) and 640px (phone tweaks: two-column hero facts, full-width buttons).
- **Short screens:** `max-height: 820px` tightens the hero.
- **Checked sizes:** 1440×900, 1366×768, 1280×800, 1024×768 and 375×812, with no horizontal overflow at any of them.

## 7. Dependencies and configuration

- **Runtime:** a modern browser. Only Google Fonts is external: `fonts.googleapis.com` and `fonts.gstatic.com`.
- **Nothing to install.** For local preview, any static server works, for example `python -m http.server 8000` in the folder, then open `http://localhost:8000`. Opening the files directly also works, except that view transitions need http.
- **Content switches:** the countdown date (see the homepage section).
- **No environment variables, secrets, CI or config files.**

## 8. GitHub and deployment

There is no git repository, no GitHub remote and no known hosting setup. Ask Charlie before any of it. Nothing may be committed, pushed or published without explicit permission. When a domain is known, `og:image` (currently `assets/banner.jpg`) should become an absolute URL.

## 9. Known issues, gaps and pending work

**Not yet verified in a real browser.** The previous sessions could only preview pages as offline snapshots, and starting a local server was blocked.

- The **Google Fonts have never been seen rendering**. Everything was judged in a fallback font, so check the type sizes and widths with the real Bricolage Grotesque, especially the hero title fitting at 960–1160px and on phones.
- **`site.js` was only tested by pasting it into the page by hand.** Confirm all of the following load and work from the file:
  - the reveals
  - the timeline tabs, including the arrow keys
  - the More dropdown
  - the mobile menu
  - the parallax, spin and drift effects
  - the reduced-motion behaviour

**Content waiting on Charlie or the organisers:**

- FSE 2027 dates (which also turn on the countdown), speakers, program, booklet download, registration, sponsors, travel directions, accommodation and FSE 2025 gallery photos.
- Confirmation of "fourth edition".
- Whether an FSE 2026 archive page exists to link from the timeline.

**Smaller items:**

- The campus photo is low resolution (1000×375) and is upscaled inside the hero arch. A higher-resolution photo would sharpen it.
- `banner.png` is unused. Keep it unless Charlie says otherwise.
- The mobile menu has no focus trap (Escape and the toggle button do work).
- The header, footer and sprite are duplicated across pages, so either keep `build.py` or edit all 10 files.
- The contact email looks personal (`abhishek23@...`). It was preserved from the original site; check with Charlie whether it is still the right address.

## 10. Skills, plugins and MCP servers

| Name | Use here |
|---|---|
| `ponytail:ponytail` (full mode) | Required by Charlie for all implementation work |
| `ponytail:ponytail-review` / `ponytail-audit` / `ponytail-debt` | Review a change, audit the repo, list `shortcut:` notes |
| `unslop:unslop` | Required by Charlie for visual and UI/UX refinement. Use polish mode, because the site is already designed |
| Built-in browser pane (`mcp__Claude_Browser__*`) | Render and inspect pages. In the earlier sessions `file://` pages were offline snapshots without fonts or `site.js`, so prefer a local http server |
| `claude-artifacts` MCP | Can publish pages, but **don't publish this site without Charlie's permission** |
| `graphify` plugin | Was failing to connect; not needed for this small project |

## 11. Exact next step

Serve the folder locally and verify the site in a real browser with real fonts and scripts, then fix only genuine problems:

1. In `C:\Users\narni\OneDrive\Desktop\FSE2027`, run `python -m http.server 8000` and open `http://localhost:8000/index.html`.
2. Check at 1440, 1366×768, 1024, 768 and 375 widths:
   - The Bricolage Grotesque and Newsreader fonts load, and the hero title fits without overflowing.
   - There are no console errors, and `site.js` loads.
   - Reveals fire, and the timeline switches 2026 and 2027 by click and with the arrow keys.
   - The More dropdown and the mobile menu open and close, including with Escape.
   - Parallax, spin and drift run smoothly and stop under reduced motion.
3. Click through all 10 pages and every link.
4. Report the findings to Charlie in plain language. Ask before changing anything beyond genuine fixes, and never commit, push or publish without permission.
