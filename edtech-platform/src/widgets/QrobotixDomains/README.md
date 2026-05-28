# QrobotixDomains

## Component Title & Description
**QrobotixDomains** is a high-fidelity, grid-based showcase section displaying operational contexts (industries) for humanoid platforms. It features dynamic hover animations with slicing effects and character shuffling to convey a highly technical and futuristic aesthetic.

## Features
- **Responsive Grid:** Seamless grid layout using Tailwind CSS.
- **Cinematic Clip Hover Cards (`ClipHoverCard`):** A custom GSAP-driven card component that reveals images through animated "slices" upon hovering.
- **Split Text Shuffle Animation:** Uses `split-type` to apply glitch-like character shuffling effects on text elements when hovering.
- **Scroll Animations:** Integrated `framer-motion` for initial section reveal and smooth transitions.
- **Self-Contained Data:** The industry data model is bundled within the component module.

## Dependencies
- `framer-motion` (for scroll reveal animations)
- `gsap` (for advanced timeline and slice hover animations)
- `split-type` (for text splitting and character shuffling)
- `lucide-react` (for icons)
- `react-router-dom` (for internal routing, replace with `next/link` if using Next.js)

## Installation Guide

1. Install the required dependencies:
   ```bash
   npm install framer-motion gsap split-type lucide-react react-router-dom
   ```
2. Copy the `QrobotixDomains` folder to your project's `components` or `exportable-components` directory.
3. Add the required images to your `public/images/sectors/` directory (e.g. `industrial_robot_1777352758856.png`, etc.). Update the paths in `index.tsx` `imageMap` if necessary.

## Usage Example

```tsx
import QrobotixDomains from './exportable-components/QrobotixDomains';

export default function LandingPage() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <QrobotixDomains />
    </main>
  );
}
```

## Props API

### QrobotixDomains
*This root component does not take any props, it directly uses `MOCK_INDUSTRIES` from `data.ts`.*

### ClipHoverCard (Internal)
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | **Required** | The main industry title. |
| `caption` | `string` | **Required** | A short description. |
| `imageURL` | `string` | **Required** | Path to the background image. |
| `detailPath` | `string` | **Required** | Route URL for the "Read the article" link. |
| `date` | `string` | **Required** | Label prefix (e.g., "SEC-01"). |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Orientation of the slices. |
| `slicesTotal` | `number` | `5` | The number of slices to split the image into for the hover effect. |
