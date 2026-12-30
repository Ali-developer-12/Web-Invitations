# Design System Specification (`design.md`)

> Generated directly from measured visual/DOM evidence (`antislop-pixel`). Unmeasured values are omitted rather than guessed.

## 1. Source & Canvas
- **Mode:** Link capture
- **Source:** `https://webgencyinvitations.com/`
- **Viewport:** 1520x848 CSS px @ dsf 1.0 (full 1520x7516 CSS px)

## 2. CSS Tokens (`:root`)
Ready-to-use custom properties derived strictly from the measured evidence below (unmeasured categories are omitted):

```css
:root {
  --color-bg: #ffffff;
  --color-surface-1: #fbfbfb;
  --color-surface-2: #eeeeee;
  --color-surface-3: #e8f5f9;
  --color-surface-4: #c2763a;
  --color-surface-5: #d4636a;
  --color-text: #000000;
  --color-text-2: #ffffff;
  --color-text-3: #1a1a1a;
  --color-text-4: #aaaaaa;
  --color-border: #ebebeb;
  --color-border-2: #f2f2f2;
  --color-border-3: #eeeeee;
  --color-accent: #ff8562;
  --font-body: "Source Sans 3", "Source Sans Pro", sans-serif;
  --text-body: 14px;
  --radius-sm: 9px;
  --radius-md: 13px;
  --radius-lg: 16px;
  --radius-xl: 30px;
  --radius-pill: 50%;
  --space-gap-1: 6px;
  --space-gap-2: 7px;
  --space-gap-3: 8px;
  --space-gap-4: 10.998px;
  --space-gap-5: 12px;
  --shadow-1: rgba(0, 0, 0, 0) 0px 1px 3px 0px;
  --shadow-2: rgb(255, 251, 219) 0px 0px 6px 0px;
  --shadow-3: rgba(240, 231, 189, 0.59) 0px 0px 10px 0px;
}
```

## 3. Color Palette (Measured)
| Token / Hex | Role / Occurrence | Value |
|---|---|---|
| Surface / Fill | observed (68) | `#ffffff` |
| Surface / Fill | observed (29) | `#fbfbfb` |
| Surface / Fill | observed (15) | `#eeeeee` |
| Surface / Fill | observed (8) | `#e8f5f9` |
| Surface / Fill | observed (8) | `#c2763a` |
| Surface / Fill | observed (6) | `#d4636a` |
| Surface / Fill | observed (6) | `#4a9e7f` |
| Surface / Fill | observed (6) | `#7b68c8` |
| Surface / Fill | observed (4) | `#c27a6b` |
| Surface / Fill | observed (4) | `#b07cc6` |
| Surface / Fill | observed (4) | `#4a8fa8` |
| Surface / Fill | observed (4) | `#5a9e8f` |
| Ink / Text | observed (60) | `#ffffff` |
| Ink / Text | observed (54) | `#1a1a1a` |
| Ink / Text | observed (52) | `#aaaaaa` |
| Ink / Text | observed (52) | `#444444` |
| Ink / Text | observed (52) | `#bbbbbb` |
| Ink / Text | observed (43) | `#4a4a4a` |
| Ink / Text | observed (25) | `#fbbc04` |
| Ink / Text | observed (22) | `#0a4560` |
| Border | observed (52) | `#ebebeb` |
| Border | observed (52) | `#f2f2f2` |
| Border | observed (10) | `#eeeeee` |
| Border | observed (8) | `#efefef` |
| Border | observed (4) | `#b8dde8` |
| Border | observed (3) | `#0a4560` |

## 4. Typography
**Loaded / Detected Fonts:** `Webgency (400 normal)`, `Webgency (600 normal)`, `Webgency (700 normal)`, `Rufina (700 normal)`, `Source Sans 3 (400 normal)`, `Source Sans 3 (600 normal)`, `Source Sans 3 (700 normal)`

| Element | Font Size | Weight | Line Height | Letter Spacing | Count |
|---|---|---|---|---|---|
| `<span>` | `11px` | `400` | `normal` | `normal` | 76 |
| `<p>` | `14px` | `700` | `normal` | `normal` | 52 |
| `<p>` | `13.5px` | `400` | `22.275px` | `normal` | 52 |
| `<div>` | `15px` | `700` | `normal` | `normal` | 40 |
| `<p>` | `11px` | `400` | `normal` | `normal` | 28 |
| `<span>` | `12px` | `400` | `normal` | `0.5px` | 24 |
| `<div>` | `18px` | `400` | `29px` | `normal` | 16 |
| `<span>` | `20px` | `700` | `27px` | `normal` | 10 |
| `<span>` | `15px` | `600` | `19.5px` | `normal` | 8 |
| `<div>` | `15px` | `400` | `23px` | `1.5px` | 7 |
| `<span>` | `18px` | `600` | `25.2px` | `normal` | 7 |
| `<a>` | `16px` | `700` | `normal` | `normal` | 5 |
| `<div>` | `18px` | `400` | `23px` | `normal` | 5 |
| `<a>` | `14px` | `700` | `normal` | `normal` | 5 |

## 5. Layout, Radii, Elevation & Rhythm
- **Border Radii:** `16px` (52x), `50%` (52x), `100px` (20x), `30px` (15x), `13px` (8x), `9px` (8x), `64px` (7x), `30px 30px 0px 0px` (3x)
- **Flex/Grid Gaps:** `12px` (105x), `8px` (28x), `7px` (28x), `6px` (25x), `13px` (8x), `10.998px` (7x), `normal 10px` (6x), `16px` (2x)
- **Box Shadows:**
  - (1x) `rgba(0, 0, 0, 0) 0px 1px 3px 0px`
  - (1x) `rgb(255, 251, 219) 0px 0px 6px 0px`
  - (1x) `rgba(240, 231, 189, 0.59) 0px 0px 10px 0px`
