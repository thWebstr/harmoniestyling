# Website Redesign Guide (`design.md`)

A practical blueprint distilled from the **Harmoniestyling** redesign for building calm, nature-inspired, editorial websites for interior stylists, home organizers, and boutique lifestyle brands.

---

## 1. Discovery & Content Extraction First
- **Source of Truth**: Always inspect the client's *live website CSS*, brand boards, and subpages—not just a single logo file—before locking in colors or imagery. A moody/dark logo graphic may not represent the client's true day-to-day palette.
- **Authentic Assets**: Extract all copy, service tiers, pricing, and photography directly from the original site into `images/`. Never leave stock/placeholder photos in production.
- **Convert Image-Based Info to Text**: Pricing tables, schedules, and service lists stored as screenshots or PNGs must be converted into structured, responsive HTML text so they stay sharp, accessible, and easy to maintain.
- **Multi-Page Completeness**: Map every core page of the original site (`index.html`, `over-mijzelf.html`, `interieuradvies.html`, `opruimcoaching.html`, `projecten.html`, `contact.html`) with shared navigation and footer patterns.

---

## 2. Folder Structure
Keep concerns cleanly separated in dedicated folders:
```text
project-root/
├── index.html
├── over-mijzelf.html
├── interieuradvies.html
├── opruimcoaching.html
├── projecten.html
├── contact.html
├── design.md
├── images/          # Downloaded & curated authentic photography
├── styles/
│   └── style.css    # Custom keyframes, responsive rules, component borders
└── scripts/
    └── script.js    # Scroll header, observers, modals, canvas particles
```

---

## 3. Color & Typography System
### Nature-Inspired Palette (No Artificial/Neon Tones)
Derive tokens directly from natural materials (linen, sand, oak, olive, moss, and warm timber):
- **Primary Dark (Timber Charcoal)**: `#2D2621` / `#3E3232` / `#5A4949`
- **Botanical Greens (Moss & Olive)**: `#3F4B34` / `#4F5D41` / `#6E7855` / `#98A47B`
- **Warm Accents (Oak & Wheat)**: `#9A744F` / `#B8936D` / `#D6BEA0` / `#EAE1D5`
- **Surfaces (Dune & Linen)**: `#FCFBF8` / `#F7F3ED` / `#EFE8DF`

### Typography Pairing
- **Display / Headings**: `Playfair Display` (400, 500, italic accents) for editorial warmth.
- **Body / UI**: `Outfit` (300, 400, 500) for clean, airy legibility.
- **No Eyebrow Clutter**: Avoid repetitive small uppercase eyebrow labels above every heading; let whitespace and typographic scale create hierarchy.

---

## 4. Layout & Component Patterns
### Scroll-Responsive Header
- **Logo Lockup**: Stacked vertical lockup (icon mark on top, brand title and tagline centered underneath with generous vertical spacing).
- **Wide Navigation Box**: Spacious horizontal nav pill on desktop (`lg+`) with subtle translucent timber backdrop and crisp contrast.
- **Scroll Behavior**: Compacts on scroll (`.is-scrolled`), slides smoothly out of view when scrolling down, and slides back in when scrolling up.
- **Full-Screen Mobile Menu**: Slide-down/up full-screen overlay (`100vw × 100vh`) with staggered serif links, body-scroll lock, and `Escape`/link-click close.

### Full-Bleed Ken Burns Hero
- **Motion Picture Background**: Crossfade (`2.2s`) between 3 bright, natural-light interior/nature photos with slow `kenBurnsZoomPan` (`26s`).
- **Bottom-Left Placement**: Position minimal headline, 1-line subtitle, and primary CTAs at the bottom-left with a left accent border (`.hero-border-line`).
- **On-Load Entrance**: Header slides down from above; hero text and CTAs slide out smoothly from behind the left border (`.hero-mask` + `.hero-slide-out`).

### Architectural Cards & Buttons
- **Asymmetric Radius & One-Side Border**: Use opposite-corner radii (`border-radius: 2.25rem 0.35rem 2.25rem 0.35rem` on cards, `1.15rem 0.25rem` on buttons) paired with a left accent border (`3px solid`).
- **Floaty Hover Micro-Interactions**: Slow, unhurried transitions (`0.7s–1.25s cubic-bezier(0.22, 1, 0.36, 1)`) with subtle upward float (`floatHover`), soft warm shadow halos, gentle icon tilt, and light-sweep shimmer (`::after`) on buttons.

---

## 5. Botanical Motion & Interactivity
- **Continuous Ambient Dance**: Side-of-screen wreaths, corner stalks, and card/button sprigs should sway and breathe continuously (`@keyframes stalkDanceA/B/C`, `wreathBreath`, `wreathRotateSlow`) even without pointer contact.
- **Varied Shapes**: Give adjacent cards distinct botanical SVG shapes (spiral tendrils, half-wreaths, cascading sprigs, berry stems) rather than repeating one icon.
- **Click-Anywhere Leaves**: Attach a global click listener to `#leaf-canvas` that spawns a gentle burst of olive/oak leaves and a sunlit ripple (`.sun-ripple`) wherever the user clicks.
- **Overflow Safety**: Always apply `overflow-x: hidden; overflow-x: clip; max-width: 100%;` on `html`, `body`, `main`, `section`, and `footer` so overhanging wreaths and hover scales never cause horizontal scrollbars.

---

## 6. Responsive Breakpoints (All Device Widths)
Use `rem`-based spacing/typography so mobile scaling stays proportional:
- **Mobile (`<= 639px`, e.g., 360px phones like Tecno Pop 7 Pro)**: Set `html { font-size: 13.6px; }` (`-15%` proportional scale) and lighten heading weights (`400`) so layouts never feel cramped or overly bold.
- **Extra-Small (`< 480px`)**: Compact header height (`4.75rem`), tighter card radii, scaled corner foliage.
- **Small Phones (`480px–767px`)**, **Tablets (`768px–1023px`)**, **Laptops (`1024px–1279px`)**, **Desktops (`1280px–1535px`)**, and **2XL (`>= 1536px`)**: Tune nav gaps, container padding, and decorative wreath sizes per tier.
