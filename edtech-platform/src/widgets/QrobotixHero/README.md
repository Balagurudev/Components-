# QrobotixHero

## Component Title & Description
**QrobotixHero** is a highly interactive, scroll-driven cinematic hero section that leverages an image sequence to create a 3D robot scrolling animation. As the user scrolls, it transitions through different text overlays and features to provide a highly engaging product showcase.

## Features
- **Canvas-based Image Sequence Animation:** Seamlessly plays an image sequence on scroll to emulate a 3D animation effect.
- **Scroll-Linked Motion:** Uses `framer-motion`'s `useScroll` and `useTransform` to tie element opacity and visibility to the scroll position.
- **Cinematic Text Overlays:** Dynamic text transitions fading in and out synchronized with the animation frames.
- **Responsive Canvas Rendering:** Automatically handles canvas resizing to ensure the sequence remains visually aligned on all viewports.
- **Preloading System:** A built-in image preloader with an animated loading state.

## Dependencies
- `framer-motion` (for scroll animations)
- `lucide-react` (for icons)
- `clsx` (for class names utilities)
- `tailwind-merge` (for resolving Tailwind class conflicts)
- `react-router-dom` (for link routing, replace with next/link if using Next.js)

## Installation Guide

1. Ensure the required dependencies are installed in your project:
   ```bash
   npm install framer-motion lucide-react clsx tailwind-merge react-router-dom
   ```
2. Copy the `QrobotixHero` folder into your project's `components` or `exportable-components` directory.
3. Place your image sequence in your `public` directory. The default path expects images at `/images/robot30/ezgif-frame-001.jpg` to `ezgif-frame-210.jpg`.

## Usage Example

```tsx
import QrobotixHero from './exportable-components/QrobotixHero';

export default function LandingPage() {
  return (
    <main>
      <QrobotixHero 
        frameCount={210} 
        framePrefix="ezgif-frame-" 
        zeroPad={3} 
        extension="jpg" 
      />
      {/* Other sections below... */}
      <div className="h-screen bg-black"></div>
    </main>
  );
}
```

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `frameCount` | `number` | `210` | Total number of frames in the sequence. |
| `framePrefix` | `string` | `'ezgif-frame-'` | The prefix of the image files. |
| `frameSuffix` | `string` | `''` | Any optional suffix in the image file names. |
| `extension` | `string` | `'jpg'` | File extension of the image frames. |
| `className` | `string` | `undefined` | Optional Tailwind classes for the main container. |
| `zeroPad` | `number` | `3` | Zero-padding length for image sequences (e.g., 3 -> `001`, `002`). |
| `useUnderscore` | `boolean` | `false` | If true, adds an underscore between the prefix and number. |
