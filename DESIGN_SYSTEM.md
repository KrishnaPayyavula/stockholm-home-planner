# Design System & UI Specification

A reusable design language for building data-rich, Scandinavian-minimal single-page React applications.

---

## Frontend Stack

| Layer | Technology |
|---|---|
| Framework | React 18+ |
| Build Tool | Vite 6+ |
| Icons | Lucide React |
| Styling | CSS-in-JS (inline `style={}` props on every element) |
| UI Library | None — all components are hand-built primitives |
| CSS Framework | None — no Tailwind, no styled-components, no CSS modules |
| Routing | None — single-page tabbed interface, content swaps inline |

---

## Typography

### Font Families

| Role | Font | Type | Weights |
|---|---|---|---|
| **Body / UI** | `DM Sans` | Sans-serif (Google Fonts) | 300, 400, 500, 600, 700 (optical size 9–40) |
| **Headings** (h1, h2, h3) | `Instrument Serif` | Serif (Google Fonts) | Regular, Italic |

**Google Fonts import:**
```
https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=Instrument+Serif:ital@0;1&display=swap
```

**Rendering:** `-webkit-font-smoothing: antialiased` on the root container.

### Type Scale

| Role | Size | Weight | Font | Letter Spacing | Notes |
|---|---|---|---|---|---|
| App title | 22px | 400 | Instrument Serif | -0.3px | |
| Section heading | 24px | 400 | Instrument Serif | -0.3px | |
| Card heading | 18–19px | 400 | Instrument Serif | — | |
| Hero / featured number | 40px | 700 | DM Sans | -1px | Large stat callout |
| Large metric value | 26px | 700 | DM Sans | -0.5px | |
| Medium metric value | 22–24px | 700 | DM Sans | -0.5px | |
| Body text | 13–14px | 400–500 | DM Sans | — | |
| Uppercase label | 10–12px | 500–600 | DM Sans | 0.3–1.0px | Always `text-transform: uppercase` |
| Badge / pill text | 11px | 600 | DM Sans | 0.2px | |
| Subtitle / hint | 11px | 400 | DM Sans | 0.5px | |
| Tiny caption | 10px | 600 | DM Sans | 0.5–0.8px | Axis labels, footnotes |

---

## Color Palette

All colors are defined as a flat token object (`P`) at the top of the component file for easy reference throughout.

### Backgrounds & Surfaces

| Token | Hex | Usage |
|---|---|---|
| `bg` | `#FAFAF7` | Page background — warm off-white |
| `surface` | `#FFFFFF` | Card / panel background |
| `surfaceAlt` | `#F5F4F0` | Muted surface — grouped info, disabled states, secondary panels |
| `surfaceWarm` | `#FAF8F5` | Warm-tinted surface — callout boxes, advisory content |

### Text (Ink)

| Token | Hex | Usage |
|---|---|---|
| `ink` | `#1A1A1A` | Primary text — headings, key values |
| `inkSoft` | `#3D3D3D` | Secondary body text — descriptions, paragraphs |
| `inkMuted` | `#7A7A72` | Tertiary — labels, hints, subtitles |
| `inkFaint` | `#B5B5AD` | Disabled text, axis labels, faintest UI elements |

### Borders

| Token | Hex | Usage |
|---|---|---|
| `border` | `#E8E7E3` | Default border on cards, dividers, inputs |
| `borderLight` | `#F0EFEB` | Lighter separator — internal grid lines, subtle dividers |

### Accent Colors

Each accent has a **main** and **light** variant. The light variant is used for backgrounds (icon containers, badges, highlighted panels). Combine `color + "12"` (hex alpha) for auto-generated translucent badge backgrounds.

| Name | Main | Light | Semantic Role |
|---|---|---|---|
| **Pine** | `#2D5A3D` | `#E8F0EA` | Primary accent — positive states, active toggles, success, primary CTA |
| Pine Mid | `#3A7A50` | — | Hover / emphasis variant of pine |
| **Clay** | `#C4713B` | `#FDF3EC` | Warm secondary — costs, percentages, interest, caution |
| **Sea** | `#2E5C7B` | `#EBF2F7` | Cool tertiary — informational, transport, comparisons, sorting |
| **Berry** | `#8B3A5C` | `#F6EDF1` | Health, care, insurance, personal items |
| **Gold** | `#A68B3C` | `#FBF7EC` | Insights, notes, advisory callouts, star ratings |
| **Stone** | `#6B6B63` | — | Neutral — utilities, miscellaneous, secondary icons |
| **Crimson** | `#B33A3A` | `#FDECEC` | Danger / negative — overspend, warnings, target lines |

### Shadows

| Token | Value | Usage |
|---|---|---|
| `sh2` | `0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)` | Default resting card shadow |
| `sh3` | `0 8px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)` | Hover / elevated state shadow |

---

## Component Library

All components are defined as small functional React components. Every style is applied via inline `style={}` props.

### Card

The primary container for all content sections.

- `background`: surface (`#FFFFFF`)
- `border-radius`: 12px
- `padding`: 22px 24px
- `border`: 1px solid border token
- `box-shadow`: sh2 (resting), transitions to sh3 on hover
- `transition`: box-shadow 0.2s ease

### Section Header

Introduces each content section within a card.

- **Icon container**: 36×36px, `border-radius: 10px`, light accent background, centered 18px Lucide icon
- **Title**: Instrument Serif, 24px, weight 400
- **Subtitle** (optional): DM Sans, 13px, `inkMuted`, `line-height: 1.5`, left-aligned under the title with 46px left margin

### Toggle Switch

Binary on/off control.

- **Track**: 44×26px, `border-radius: 13px`, 2px padding
- **Knob**: 22×22px circle, white, `box-shadow: 0 1px 4px rgba(0,0,0,0.18)`
- **On state**: Track fills with accent color, knob slides right 18px
- **Transition**: `transform 0.2s cubic-bezier(0.4,0,0.2,1)`, background 0.25s ease

### Range Slider

Labeled slider input with live value display.

- **Label row**: Uppercase 12px label (left) + large 18px bold value with 12px unit suffix (right)
- **Track**: 4px height, `border` color, `border-radius: 2px`
- **Thumb**: 18px circle, accent color, 3px white border, `box-shadow: 0 1px 4px rgba(0,0,0,0.2)`
- **Thumb hover**: `transform: scale(1.15)`, transition 0.15s
- **Min/Max labels**: 10px, `inkFaint`, below the track

### Progress Bar

Horizontal fill bar for ratios and percentages.

- **Track**: `borderLight` background, rounded
- **Fill**: Accent color, animated width with `transition: width 0.6s cubic-bezier(0.4,0,0.2,1)`
- **Default height**: 6px (configurable: 4px–6px)

### Pill / Badge

Compact inline label with icon.

- `border-radius`: 6px
- `padding`: 4px 10px
- `font-size`: 11px, weight 600
- `color`: Accent color
- `background`: Accent color at 12% opacity (append `"12"` hex alpha) or explicit light variant
- Optional 12px Lucide icon prefix

### Metric

Centered stat display.

- **Label**: 10px, `inkFaint`, uppercase, letter-spacing 1px, weight 600
- **Value**: 26px, weight 700, DM Sans, `letter-spacing: -0.5px`, `line-height: 1`
- **Sub-text** (optional): 11px, `inkMuted`
- `text-align: center`, `flex: 1`, `min-width: 110px`

### Star Rating

Visual 1–5 rating display.

- 13px Lucide `Star` icons in a flex row with 2px gap
- Filled stars: `fill` + `color` set to gold
- Empty stars: `fill: none`, `color`: border token
- `strokeWidth: 1.5`

### Filter Buttons

Horizontal button row for filtering content.

- `border-radius`: 8px
- `padding`: 7px 14px
- `font-size`: 12px, weight 600
- **Default**: `border` color border, `surface` bg, `inkMuted` text
- **Active**: Accent border, accent light bg, accent text color
- 13px Lucide icon prefix
- `transition: all 0.15s`

### Sort Buttons

Smaller variant for sort controls.

- `border-radius`: 6px
- `padding`: 5px 10px
- `font-size`: 11px, weight 600
- Same active/default pattern as filter buttons but uses `sea` accent

### Advisory Callout

Highlighted note block within expanded content.

- `background`: `surfaceWarm` or `goldLight`
- `border-radius`: 8px
- `padding`: 10px 14px (or 12px 16px)
- `border-left`: 3px solid accent (gold, pine, or section accent)
- `font-size`: 12–13px, `line-height: 1.6–1.65`
- Inline Lucide icon prefix (14px, `vertical-align: middle`)

---

## Layout System

### Page Structure

```
┌──────────────────────────────────────────┐
│  Header (surface bg, border-bottom)      │
│  ┌──────────────────────────────────┐    │
│  │ Logo icon (40px, accent bg)      │    │
│  │ Title (Instrument Serif) + sub   │    │
│  │                    Status badge ─┤    │
│  └──────────────────────────────────┘    │
├──────────────────────────────────────────┤
│  Nav (sticky top:0, z-index:20)          │
│  [ Tab ] [ Tab ] [ Tab ] [ Tab ] [ Tab ] │
│  ─────── active underline ───────        │
├──────────────────────────────────────────┤
│                                          │
│  Main Content (max-width: 940px)         │
│  ┌────────────────────────────────┐      │
│  │ Card                           │      │
│  │  Section Header                │      │
│  │  Content grid                  │      │
│  └────────────────────────────────┘      │
│  ┌────────────────────────────────┐      │
│  │ Card                           │      │
│  └────────────────────────────────┘      │
│  ...                                     │
│                                          │
├──────────────────────────────────────────┤
│  Footer (11px, inkFaint, centered)       │
└──────────────────────────────────────────┘
```

### Spacing & Sizing

| Property | Value |
|---|---|
| Max content width | **940px**, centered via `margin: 0 auto` |
| Header padding | 20px 24px |
| Main padding | 22px 20px 60px (top, sides, bottom) |
| Card-to-card gap | 16–20px (via flex column gap) |
| Internal card grid gap | 10–16px |
| Metric grid gap | 10–12px |

### Grid System

All grids use **CSS Grid** with `repeat(auto-fit, minmax(Xpx, 1fr))` — fully responsive without any media queries or breakpoint logic.

| Content Type | Min Column Width |
|---|---|
| Form inputs / config panels | 280px |
| Metric displays | 140–160px |
| Comparison panels | 180–260px |
| Detail items | 90–110px |

### Responsive Strategy

- **No media queries** — responsiveness is handled entirely by CSS Grid `auto-fit` + `minmax()`
- Horizontal scrolling on tab nav via `overflow-x: auto` + `min-width: max-content`
- Flex `wrap` on filter/sort button rows

---

## Tab Navigation

- Horizontal tab bar, sticky at top
- Each tab: Lucide icon (15px) + label text (13px)
- **Active state**: `pine` color, font-weight 600, strokeWidth 2 on icon
- **Inactive state**: `inkMuted` color, font-weight 400, strokeWidth 1.5
- **Underline indicator**: CSS `::after` pseudo-element, 2px height, `pine` color, animates width 0→100% over 0.25s ease, centered via `translateX(-50%)`
- No background/border on buttons, just color transition

---

## Animations & Transitions

| Effect | CSS | Duration / Easing |
|---|---|---|
| Content fade-in | `opacity: 0→1` + `translateY(6px→0)` | 0.35s ease |
| Card hover lift | `box-shadow: sh2 → sh3` | 0.2s ease |
| Toggle slide | `transform: translateX(0→18px)` | 0.2s `cubic-bezier(0.4,0,0.2,1)` |
| Toggle background | `background` color change | 0.25s ease |
| Tab underline | `width: 0→100%` | 0.25s ease |
| Progress bar fill | `width` change | 0.6s `cubic-bezier(0.4,0,0.2,1)` |
| Slider thumb hover | `transform: scale(1.15)` | 0.15s |
| General state changes | `transition: all` | 0.15–0.2s |

---

## Global Styles Injection

Global styles (fonts, pseudo-elements, keyframes, input resets) are injected once into `<head>` via a `useEffect` hook in a `GlobalStyles` component. A unique ID on the `<style>` tag prevents duplicate injection.

This covers:
- Google Fonts `@import`
- `box-sizing: border-box` on all children
- Font family assignment
- Range input appearance reset + custom thumb styling
- Card hover shadow class
- Tab underline `::after` pseudo-element
- Fade-in keyframe animation
- Progress bar fill transition class

---

## Design Principles

1. **Scandinavian Minimalism** — Warm off-whites, earthy natural tones (pine green, clay orange, sea blue), generous whitespace, serif headings for editorial elegance
2. **Data-Dense but Breathable** — Show lots of information but prevent overwhelm through clear hierarchy, muted supporting colors, and consistent spacing
3. **Toggle-Driven Configuration** — Each parameter has an independent on/off toggle paired with a range slider, letting users model different scenarios
4. **Icon-Led Hierarchy** — Every section, category, and data point is paired with a Lucide icon for instant visual scanning
5. **Color-Coded Domains** — Consistent semantic color mapping: green=positive/primary, orange=costs, blue=info, pink=health, gold=insight, red=negative
6. **Zero Dependencies UI** — No UI framework; every component is a small, self-contained function with inline styles
7. **Responsive Without Breakpoints** — CSS Grid `auto-fit` + `minmax()` handles all screen adaptation
8. **Single-File Architecture** — One monolithic `.jsx` file contains all components, data, and state — simple to read, share, and extend
9. **Inline Styles Only** — All styling via React `style={}` props for maximum colocation and zero class name management (except a few global pseudo-element styles)
10. **Smooth Micro-Interactions** — Subtle transitions on every interactive element (hover, toggle, slide, fade) using cubic-bezier easing for a polished feel

---

## File Structure

```
index.html              ← Minimal HTML shell with <div id="root">
main.jsx                ← React entry point (ReactDOM.createRoot)
[app-name].jsx          ← Single component file (all UI, data, logic, state)
package.json            ← Minimal: react, react-dom, lucide-react
vite.config.js          ← Vite + @vitejs/plugin-react, no extra config
```

---

## State Management

- All app state lives in a single `useState` hook at the root `App` component
- State is a flat object (no nested structures)
- A helper `set` function merges partial updates: `set = u => _set(p => ({...p,...u}))`
- State is passed down as `state` prop; the `set` function is passed for mutation
- No Context API, no Redux, no external state management
