# CES Platform — Home Page Design Spec

Reference blueprint: <https://www.tasteskill.dev/>
Platform: CES Platform — جمعية هندسة الحاسوب (Computer Engineering Society, Hadhramaut University)

This document records what was taken from the reference, what was replaced with the CES identity, and the exact measurements that the implementation targets. All numbers were measured from the live reference in a desktop browser at 1440px width (computed styles and bounding boxes).

---

## 1. Brand System (CES identity)

Only these colors are allowed in the UI. No color from the reference palette is kept.

| Token | Value | Use |
| --- | --- | --- |
| `--color-brand-navy` | `#1C2A39` | Primary text, dark surfaces, header, footer, dark cards |
| `--color-brand-blue` | `#0E4E84` | Secondary accent, links, hero gradient body, highlights |
| `--color-brand-gold` | `#D4A72C` | Accent used sparingly: hero glow, `$` prompt, chips, closing sunrise |
| `--color-brand-paper` | `#EDF5FB` | Page background, light chips, light command box |
| `--color-brand-mist` | `#EEF5FA` | Tinted cells, tabs track, chips, icon tiles |

Derived tints are allowed only as alpha/light variants of the five tokens above (e.g. `rgba(28,42,57,0.62)` for secondary text, `rgba(255,255,255,0.1)` for glass on navy).

### Typography

| Role | Family | Notes |
| --- | --- | --- |
| UI / body / headings | **Alexandria** (`--font-sans`) | Arabic + Latin, weights 400–700 |
| Code / CLI / mono labels | **IBM Plex Mono** (`--font-geist-mono`) | Weights 400, 500 |

Type scale adapted from the reference (reference value → CES value):

| Element | Reference | CES |
| --- | --- | --- |
| Hero H1 | 84px / 1.02 / 600 | `clamp(36px, 5.2vw, 72px)` / 1.15 / 600 (Arabic needs wider width: max 860px for two lines) |
| Hero paragraph | 19px / 1.55 | same |
| Section H2 | `clamp(30px, 3.8vw, 44px)` / 600 | same |
| Section lead | 17px / 1.55 | same |
| Feature H3 | 32px / 600 | same |
| Feature body | 16.5px / 1.55 | same |
| Card / cell titles | 15.5–22px / 600 | same |
| Small labels / captions | 13.5–15px | same |

### Radii, shadows, surfaces

- Surfaces: `#fff` cards and cells on `--color-brand-paper` page.
- Borders / hairlines: `rgba(28,42,57,0.08)` to `rgba(28,42,57,0.14)`.
- Card shadow: soft navy-tinted (`--shadow-card`, `--shadow-lift`).
- Radii: 28px feature cards and `.tc`, 26px work frame, 24px install card / wall, 22px feature art / screen, 20px boards / prompt / cells, 16px header pill, 14px window, 13px tabs, 11px buttons and command boxes.

---

## 2. Reference Analysis (tasteskill.dev @ 1440px)

### 2.1 Global structure

```
Header (fixed pill, 720×50, top 18)
Hero (gradient, pt 198 / pb 300)
  └ pill → H1 → paragraph → actions (command box + light button)
  └ Work: tabs + preview frame (overlaps hero by -232px)
Sponsors board (wrap 1200, pt 104)
Features (wrap 1080, pt 144; alternating cards)
Example (wrap 880 head/prompt, wrap-wide 1080 demos, pt 144)
Install / Upload (wrap 880, pt 144)
TasteCode dark card (wrap 1080, radius 28)
Questions / FAQ (wrap 880, pt 144; 2-column cells)
Support (wrap 880, pt 144; CTA + link wall)
Closing light scene (sticky stage, ~300vh total)
Footer (100svh, dark; grid 1080 + giant wordmark)
```

### 2.2 Containers

| Container | Reference width | CES class |
| --- | --- | --- |
| Narrow | 880px | `.wrap` |
| Default | 1080px | `.wrap-wide` |
| Board | 1200px | `.wrap-board` |
| Hero copy | full width, centered | `max-w-[1377px]` |
| Footer grid | 1080px | inside `.wrap-wide` |

### 2.3 Header

- Fixed, centered, 720px wide, 50px tall, `top: 18px`, radius 16px.
- Translucent dark glass with 1px inner top highlight and blur.
- Structure: logo + name (start) · 5 links (center) · white CTA button + mobile menu (end).
- Reference hides links behind a mobile button below desktop width.

### 2.4 Hero

- Full-bleed gradient: deep ink → accent → light → page cream, with a radial accent glow near the lower center and a noise grain overlay.
- `padding-top: 198px`, `padding-bottom: 300px` (mobile: 124 / 210).
- Pill: height 34px, font 14px, `margin-bottom: 28px`, glass with inner ring.
- H1: 2 lines, max-width ~640px, top at y=260.
- Paragraph: `margin-top: 24px`, max-width 36rem, 19px.
- Actions: `margin-top: 36px`, gap 10px, height 48px.
  - Dark command/search box: width 386px, height 48px, radius 11px, padding-inline-start 18px / end 6px, inner button.
  - Light button: height 48px, radius 11px, padding-inline 23px, font 16px.
- Work area: width 1080px, `margin-top: -232px`, `padding-top: 22px`.
  - Tabs: height 42px, radius 13px, padding 4px, translucent white bg with inset white ring; each tab height 34px, radius 10px, font 14px, padding-inline 14px; animated white chip (radius 9px) behind the active tab.
  - Frame: width 1080px (bleeds slightly on reference due to transform; CES uses 1080), radius 26px, padding 6px, `background: rgba(255,255,255,0.68)`, blur 16px, soft deep shadow.
  - Stage: radius 20px, height 581px on desktop (ref aspect 1200/694), white, inner 1px ring.
  - Reference has 4 tabs; CES has 4: الاختبارات · الملازم · دليل الطلاب · الرفع. Panels cross-fade with GSAP.

### 2.5 Board («ابدأ من هنا» / Sponsors)

- Section `padding-top: 104px`; container 1200px.
- Label: 15px / 500, centered, secondary color.
- Board: `margin-top: 18px`, radius 20px, background tinted (`rgba(28,42,57,0.05)`), 1px inner ring, white cells separated by 1px hairlines.
- Lead cell (full width, 148px tall): `padding: 30px`, column layout, icon 60px radius 16px, title 22px / 600, body 15.5px / 1.5 max-width 600px, arrow at the opposite corner.
- 5 cells in one row on desktop (each 239px wide, 194px tall): `padding: 22px`, icon tile 40px, title 15.5px / 600, body 14px / 1.45.
- Hanging tab: overlaps the board bottom edge by 31px, height 44px, white, radius bottom 12px, font 14px, centered.
- Inquiry line below: 14px secondary, centered, `margin-top: 14px`.

### 2.6 Features

- Section `padding-top: 144px`; container 1080px.
- Section head centered: H2 + lead.
- Cards: `min-height: 488px`, radius 28px, white, padding 6px, gap 28px.
- Card grid: `1.14fr 1fr`; even cards flipped (`flip`: `1fr 1.14fr` so the art alternates sides).
- Art panel: `padding: 64px 44px`, radius 22px, brand-tinted gradient + faint grid, inner mock UI fragment card.
- Copy panel: `padding: 48px 44px`, vertically centered, H3 + body + text link.
- Hover: card lifts 2px and deepens shadow.

### 2.7 Example

- Section `padding-top: 144px`.
- Head + prompt inside `.wrap` (880px); prompt width max 720px, radius 20px, padding `20px 26px 23px`.
- Fork connector: 46px tall, 1px line + rounded bracket (100px wide, radius 12px top).
- Builds inside `.wrap-wide` (1080px), 2 equal columns, gap 24px (each 528px on ref).
- Caption chip: height 32px, radius 10px, font 14.5px / 600; muted for the "without" side, navy for the "with" side.
- Screen: radius 22px, padding 5px, white, inner 1px ring; elevated when paired with the code side.
- CES: left = mock search results («بحث بالاسم»), right = live Monaco editor («بحث بالكود») with Run button.

### 2.8 Install / Upload

- Section `padding-top: 144px`; `.wrap` 880px; centered head.
- Card: `padding: 24px`, radius 24px, white. `margin-top: 30px`.
- Tabs: fit-content, track background `--color-brand-mist`, height 42px, radius 13px, padding 4px; tabs height 34px, radius 10px, font 14px, padding-inline 14px; active tab white with ring + small shadow.
- Note: `margin-top: 16px`, 14px / 1.55, centered; inline code chips radius 6px, mist bg.
- Command box: full card width, `min-height: 52px`, radius 11px, navy/deep surface, padding-inline 18px / 6px, inner action button 40px.
- Agents row: `margin-top: 16px`, 5 equal cells on reference (CES has 3 upload types), tinted cells radius 20px; each cell column layout, `padding: 20px 8px 18px`, gap 10px, icon tile 32px, label 13.5px / 500.
- Formats line under: 14px / 1.55 centered.

### 2.9 Dark brand card (TasteCode → About)

- `.wrap-wide` 1080px; card radius 28px, `padding: 56px 56px 0`, overflow hidden, deep navy gradient with radial gold glow at bottom and blue hint top.
- Top grid: `minmax(0,1fr) auto`, items end; brand row (icon 36px radius 9px + 15px text); H2 44px / 600; paragraph 17px / 1.55 max 34rem.
- Actions: height 44px, radius 11px, font 15px, padding-inline 18px; light button + glass ghost button.
- Stage: `margin-top: 52px`, `margin-bottom: -18px`, `perspective: 1800px`, origin bottom.
- Window: height 560px, radius 14px 14px 0 0, dark `#0d1722`, `rotateX(24deg)` tilt, grid columns `184px minmax(0,1fr) minmax(0,43%)` (rail · main · diff), clipped by the card.

### 2.10 FAQ

- `.wrap` 880px, `padding-top: 144px`, centered head.
- Cells: 2 columns × 3 rows, tinted board radius 20px, 1px white hairlines.
- Cell padding `26px 28px`; question 17px / 600; answer 15px / 1.55, `margin-top: 8px`.
- Mobile: single column.

### 2.11 Support

- `.wrap` 880px, `padding-top: 144px`.
- Centered head + primary button: height 44px, radius 11px, font 15px, padding-inline 18px, navy bg.
- Wall card: white, radius 24px, padding `26px 28px 28px`; header row with count; chips are pills (radius 999px), height 38px, font 13.5px, mist bg, icon + label.

### 2.12 Closing light scene

- Section ~300vh tall with a `position: sticky; top: 0` stage of 100vh.
- Heading centered vertically (slightly above center via bottom padding 12vh), two stacked lines:
  - lead: `clamp(2.2rem, 6.8vw, 7.5rem)`, navy;
  - key: `clamp(2.8rem, 8.8vw, 9.5rem)`, brand blue.
- Choreography (same as the reference light-flood scene, scrubbed over 3 viewport heights):
  1. **Dawn (p 0 → 0.25):** a gold orb rises from behind the bottom edge and grows from 0.5× to 1×; the first line «جرّب البحث الآن» sits in navy over the paper ground.
  2. **Flood (p 0.25 → 0.5):** the orb swells to 3× and a solid gold ground fades in behind it, filling the viewport.
  3. **Dusk (p 0.5 → 0.75):** a blurred deep-navy curtain sweeps down from the top while a navy ground fades in; the first line lifts and fades out, and the second line «ابحث عن مادتك.» fades in with light ink.
  4. **Night (p 0.75 → 1):** the orb shrinks back and fades out, leaving a deep navy stage with the light second line. Both text lines cross-fade with a soft blur, rise and scale, so the hand-off reads as one continuous motion.
- Default (no JS / reduced motion): static paper stage with both lines visible in readable brand colors.

### 2.13 Footer

- `min-height: 100svh`, navy background, grain overlay, no top margin.
- Grid (`1080px`): `1fr max-content max-content`, column gap `clamp(48px, 7.5vw, 112px)`, row gap 40px.
- CTA column: logo 40px, H2 `clamp(34px, 3.8vw, 56px)` / 600 / 1.08 / tracking -0.03em, paragraph 12px top / 22px bottom, light command box (paper bg, navy text).
- Link columns: title 14px / 600 white, links 15px, gap 10px.
- Notes row (pushed to the bottom with `margin-top: auto`): top hairline, 14px secondary, copyright + location.
- Giant wordmark: `CES`, gradient white → brand-blue tint (`#9dc6e6`, no yellow), clipped to `0.69em` height, centered, spans most of the 1080px column.

---

## 3. What Was Replicated vs Adapted

| Area | Replicated from reference | Replaced with CES identity |
| --- | --- | --- |
| Structure & ordering | All 11 sections in the same order, same containers | — |
| Layout & spacing | Every measured width, padding, radius, height in §2 | — |
| Components | Header pill, tabs+frame, board cells + hang tab, flip cards, prompt/fork/2-col demo, install card + agents, tilted dark window, FAQ cells, pill wall, sticky sunrise scene, footer grid + wordmark | Copy, icons (Tabler), product mock content |
| Colors | tonal hierarchy (dark → accent → light → page; tinted boards; glass) | navy / blue / gold / paper / mist only |
| Hero gradient | ink → accent → peach → cream | navy → blue → light blue → paper + gold glow |
| Accent (orange) | glow, `$` prompt, active chips, sunrise | `--color-brand-gold` |
| Tinted boards (warm beige) | board, FAQ, agents, tabs track | `--color-brand-mist` |
| Typography | scale, weights, line-heights | Alexandria + IBM Plex Mono |
| Motion | entrance choreography, scroll reveals, header hide, tab chip, frame entrance, tilt, sunrise scrub | GSAP + ScrollTrigger only |

---

## 4. Motion Spec (GSAP 3 + ScrollTrigger + Lenis)

Smooth scroll uses **Lenis 1.3** (`lerp: 0.1`, `smoothWheel: true`, `syncTouch: false`, `autoRaf: false`) driven by the GSAP ticker (`lenis.raf(time * 1000)` + `gsap.ticker.lagSmoothing(0)`), with `lenis.on('scroll', ScrollTrigger.update)` and `ScrollTrigger.config({ignoreMobileResize: true})`. Lenis is not created under `prefers-reduced-motion: reduce` (`respectReducedMotion: true` as well), and it stops while the mobile menu is open. One clock for the whole site: `apps/web/app/_components/smooth-scroll.tsx`.

All motion is opt-in via JS, runs after `load` + double `requestAnimationFrame`, and is disabled under `prefers-reduced-motion: reduce`. Content is visible by default; reveals use `fromTo` inside `onEnter`, so nothing stays hidden if motion does not run.

| Interaction | Behavior |
| --- | --- |
| Header | Hides (`yPercent: -140`) when scrolling down past 320px, returns on scroll up; 0.3s power2.out |
| Hero entrance | Frame scales from 0.975 + fades in (1s); H1 words rise from masks (`yPercent: 115`, 0.85s, stagger 0.045); pill, paragraph, actions fade up (`y: 16`, 0.6s, stagger 0.07) |
| Hero pointer life | Fine pointers ≥ 1024px: gold spotlight (620px, screen blend) follows the pointer with `quickTo` (0.9s power3.out); showcase frame tilts ±3.5° / ±4.5° (`rotationX/Y` with 1400px perspective, 0.7s quickTo) and settles on leave |
| Section heads | `.section-head` on enter: H2 is split into word masks (`.word-mask` with padded descender room) and words rise `yPercent 115 → 0` (0.85s power4.out, stagger 0.055); lead paragraph follows (`y: 14`, 0.6s, +0.18s) |
| Section reveals | `[data-enter]` elements: `y: 24, opacity: 0 → 0`, 0.7s power3.out, stagger by `data-enter-i` × 70ms, once at 92% viewport |
| Feature cards | Fragment card drifts `yPercent 8 → -8` against the scroll (scrub across the card); hover adds a soft radial sheen on the art plus the 2px lift |
| Showcase tabs | White chip slides (`x`, `width`, 0.24s power3.out); panel fades/slides in (`y: 14`, 0.45s) and its grid children stagger in (`y: 18`, 0.5s, stagger 0.045) |
| Footer | Giant `CES` wordmark rises `yPercent 26 → 0` inside its clipped frame, scrubbed as the footer enters |
| Closing scene | Scrubbed timeline over 330vh (`scrub: true`, sine easing on every segment so Lenis carries the motion): orb `scale 0.5 → 1 → 3 → 1.15` with rise/settle `yPercent`, gold flood opacity 0→1 (p 0.28–0.55), night opacity 0→1 (p 0.55–0.85), blurred night curtain `yPercent -88 → -30` (p 0.55–0.95), lead out with blur/rise/scale (p 0.56–0.82), key in with blur/y/opacity/color → light ink (p 0.64–0.96) |

---

## 5. Responsive Behavior

- **≥ 1024px:** full desktop layout as measured (5-column board, 5-column agents, 2-column FAQ, 3-column footer, 4-tab showcase).
- **< 1024px:** header links collapse into a white dropdown menu (all 7 links); board cells 2 columns; desktop header nav hidden.
- **< 820px:** feature cards stack (art on top), art padding 28/18, copy padding 26/20/24.
- **< 768px:** board cells single column; agents 3 → 1 column as needed; FAQ single column; demo columns stack; tc card padding 32/20/0 and radius 22px; closing heading scales down via clamp; footer grid stacks.
- **< 700px:** hero paddings 124/210, pill 13px, work overlap reduced to -150px, showcase stage 360px.
- Header stays centered with 16px side gutters on mobile; internal pages get 96px top padding (`.custom-container`) to clear the fixed header.

---

## 6. Implementation Map

| Reference block | CES file |
| --- | --- |
| Design tokens, all page CSS | `apps/web/app/globals.css` |
| Fonts, layout shell | `apps/web/app/layout.tsx` |
| Header | `apps/web/components/header.tsx` |
| Footer | `apps/web/components/footer.tsx` |
| Hero | `apps/web/app/_sections/hero.tsx` |
| Tabs + preview frame + panels | `apps/web/app/_components/sections-showcase.tsx` |
| Board («ابدأ من هنا») | `apps/web/app/_sections/board.tsx` |
| Features | `apps/web/app/_sections/features.tsx` |
| Example | `apps/web/app/_sections/code-example.tsx` + `_components/code-box-and-functionalty.tsx` |
| Install / Upload | `apps/web/app/_sections/upload-cta.tsx` |
| Dark brand card | `apps/web/app/_sections/about.tsx` |
| FAQ | `apps/web/app/_sections/faq.tsx` |
| Support | `apps/web/app/_sections/support.tsx` |
| Closing scene | `apps/web/app/_sections/try-brief.tsx` |
| Motion | `apps/web/app/_components/home-motion.tsx` |
| Page order | `apps/web/app/page.tsx` |

---

## 7. Validation Checklist

**A. Structural similarity**
- [x] Same section order and count as reference (hero, board, features, example, install, tc, FAQ, support, closing scene, footer).
- [x] Container widths: 880 / 1080 / 1200.
- [x] Hero top/bottom padding 198/300, H1 at y=260, work overlap -232.
- [x] Tabs 42px tall inside 26px frame with 6px padding and 581px stage.
- [x] Feature cards 488px tall, alternating, art 64/44 padding, copy 48/44 padding.
- [x] Example: 880 head/prompt, 1080 two-column builds, 528px screens.
- [x] Board lead + 5 cells + hanging tab overlapping by 31px.
- [x] Install card padding 24, full-width command box, agent row.
- [x] Dark card 1080 wide, 56px padding, tilted 560px window.
- [x] FAQ 2-column cells, wall card 26/28/28, closing scene sticky ~300vh, footer 100svh with giant wordmark.

**B. Brand consistency**
- [x] Only navy / blue / gold / paper / mist (+ alpha variants).
- [x] Alexandria for UI, IBM Plex Mono for code.
- [x] CES logo in header, hero pill, dark card, footer.
- [x] Tabler icons throughout.
- [x] No orange, peach, cream, or warm-beige from the reference.

**C. Functional similarity**
- [x] Header hides on scroll down and returns on scroll up.
- [x] Hero entrances with masked words and fades.
- [x] Tab chip animation + panel transition (4 tabs).
- [x] Scroll reveals with `data-enter` stagger.
- [x] Light-flood closing scene: orb grows to fill the screen, then night falls and the second line appears (matches reference progression).
- [x] Skip link, `<main>` landmark, visible focus rings, selection color, Open Graph metadata, reduced motion.
- [x] All links, search form, tabs, and upload CTA functional.
- [x] Reduced-motion respected.

**Known limits**
- Mobile 390px was not verified in a real device browser.
- The reference's ~3.3-screen sunlight scene is implemented as a 3-screen sticky scene with GSAP-scrubbed glow.
- Hero/footer mock content is Arabic CES copy; the Monaco editor is the live component, not a video like the reference.
