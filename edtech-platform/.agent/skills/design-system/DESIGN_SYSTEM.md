# Technologics Isometric & Cinematic Design System

Welcome to the definitive source of truth for the Technologics brand design system. This documentation bridges the gap between our high-fidelity, industrial cinematic aesthetic (derived from Nuvance and Doss-style references) and active Tailwind CSS v4.0 / React Motion code.

---

## 📐 Design System Architecture

Our design system is built to support a heavily structured, engineering-first aesthetic. It relies on extreme contrast, isometric 3D geometry, and precise architectural grid lines.

---

## 🎨 Color System (The Cinematic Palette)

The Technologics color palette is split into two distinct cinematic extremes: Deep Space Dark Mode and Warm Architectural Light Mode.

### 1. Primary Accents (Electric Cobalt)
The core brand relies on a highly saturated, emissive blue that contrasts sharply against dark backgrounds.
*   **`Brand/400` (Hover Accent)**: `#528BFF`
*   **`Brand/500` (Primary Accent)**: `#155EEF`
*   **`Brand/600` (Core Block)**: `#0040C1`
*   **`Brand/800` (Deep Shadow)**: `#002266`

### 2. Dark Mode Surfaces (Deep Space & Nuvance)
Used for Hero sections and highly technical engineering diagrams.
*   **`Dark/Base`**: `#111111` (Standard dark canvas)
*   **`Dark/Deep`**: `#0A0A0A` (Deep background elements)
*   **`Dark/Nuvance Blue`**: `#001D79` (Gradient origin for Hero/Tech backgrounds)
*   **`Dark/Border`**: `rgba(255, 255, 255, 0.1)` (Structural wireframe lines)

### 3. Light Mode Surfaces (Warm Architectural)
Used for Case Studies, reading-heavy sections, and clean geometric lists.
*   **`Light/Canvas`**: `#F8F9FA` (Ultra-clean white/grey)
*   **`Light/Beige`**: `#EBE9E2` (Warm architectural background for sliders/quotes)
*   **`Light/Card`**: `#E1DED7` (Inner element backgrounds)
*   **`Light/Border`**: `rgba(0, 0, 0, 0.05)` (Soft structural lines)

---

## 📝 Typography Hierarchy (Grotesque & Tight)

Technologics uses a premium grotesque sans-serif font family. The hierarchy is defined by heavily weighted headlines with tight negative tracking, contrasted against highly legible, loose-tracking structural captions.

### 1. Headlines (Tight Tracking)
*   **Display 2xl**: `text-[72px] leading-[90px] tracking-[-0.02em] font-bold` (Massive Hero Text)
*   **Display lg**: `text-[48px] leading-[60px] tracking-[-0.02em] font-bold` (Major Section Headers)
*   **Display md**: `text-[36px] leading-[44px] tracking-[-0.02em] font-bold` (Secondary Section Headers / Quotes)
*   **Display xs**: `text-[24px] leading-[32px] font-bold` (Standard Card Titles)

### 2. Structural & Body Copy (Loose/Normal Tracking)
*   **Text lg**: `text-[18px] leading-[28px] font-medium` (Sub-headlines, leading paragraphs)
*   **Text md**: `text-[16px] leading-[24px] font-medium` (Standard body copy)
*   **Text sm**: `text-[14px] leading-[20px] font-medium` (Sub-text)
*   **Tech Labels**: `text-[10px] tracking-widest font-mono uppercase` (Used on 3D isometric planes and architectural labels)

---

## 🧊 Visual Language & Illustrations

The platform relies heavily on CSS-rendered 3D illustrations rather than standard photography.

### 1. Isometric Platform Stacks
*   **Transforms**: Achieved via `transformStyle: 'preserve-3d'` combined with `rotateX(60deg) rotateZ(-45deg)`.
*   **Layers**: Build layered architectural platforms using semi-transparent dark backgrounds (`bg-black/40`) with frosted glass effects (`backdrop-blur-sm`).
*   **Wireframes**: All platforms must feature a `1px` structural border to look like an engineering schematic.

### 2. Solid Geometry (The Core)
*   The primary brand element is a solid Cobalt Blue cube (`#0040C1`) resting on or within the wireframe stacks.
*   It should feature glowing inner shadows and emit `blur-[40px]` background glows to appear active/powered.

### 3. Background Textures
*   **Dot Matrix**: Used in Nuvance-style blue backgrounds. `radial-gradient(circle, white 1.5px, transparent 1.5px)` with `24px 24px` size.
*   **Schematic Grid**: Used in dark mode engineering sections. `linear-gradient(30deg, #444 1px, transparent 1px)` to simulate an isometric drafting board.

---

## 📏 Layout & Spacing

*   **Macro Spacing**: Massive vertical padding between sections to allow content to breathe (`py-32` or `py-24`).
*   **Grid Systems**: Adhere strictly to 2-column or 3-column splits (`grid-cols-[300px_1fr]` for sidebar layouts).
*   **Borders as Structure**: Instead of drop-shadows on light elements, use 1px hard borders (`border-white/10` or `border-black/5`) to delineate layout zones (e.g., separating sidebar navigation from the main content viewport).

---

## ⚙️ Tailwind CSS v4.0 Integration

To utilize this in Tailwind v4.0, standard utility classes mapping to exact pixels are preferred for maximum precision, but theme variables can be established as follows:

```css
@theme inline {
  --color-brand-core: #155EEF;
  --color-brand-deep: #0040C1;
  
  --color-dark-canvas: #111111;
  --color-dark-nuvance: #001D79;
  
  --color-light-beige: #EBE9E2;
  --color-light-canvas: #F8F9FA;
  
  --tracking-tight-head: -0.02em;
  --tracking-loose-tech: 0.1em;
}
```

***

**Design System Version**: 4.0 (Cinematic / Isometric Edition)  
**Framework Target**: Tailwind CSS v4.0 + Motion React  
**Author**: Antigravity Collaboration Platform
