# QrobotixGallery

## Component Title & Description
**QrobotixGallery** is a highly dynamic 3D scroll-linked image gallery component. Utilizing GSAP's ScrollTrigger, the gallery elements fly in with random staggers from 3D space, creating an immersive, futuristic unveiling effect as the user scrolls down the page.

## Features
- **GSAP ScrollTrigger Animation:** Pins the section and translates scroll progress into a complex 3D assembly animation.
- **3D Grid Assembly:** Images fly in from beneath the screen with Z-depth and rotation transformations.
- **Hover Micro-Interactions:** Hovering on images reveals a scanning line effect and brightness transitions to emphasize a high-tech feel.
- **Atmospheric Background:** Includes a subtle, CSS-drawn grid background for visual depth.

## Dependencies
- `gsap` (for timelines, 3D transformations, and ScrollTrigger)
- `react` (uses `useLayoutEffect` and `useRef` for DOM manipulation)

## Installation Guide

1. Install the required dependencies:
   ```bash
   npm install gsap
   ```
2. Copy the `QrobotixGallery` folder to your project's `components` or `exportable-components` directory.
3. Make sure to update the `data.ts` file or the `GALLERY_IMAGES` array inside it to point to real image assets available in your `public` directory.

## Usage Example

```tsx
import QrobotixGallery from './exportable-components/QrobotixGallery';

export default function GalleryPage() {
  return (
    <main>
      <div className="h-screen bg-black flex items-center justify-center text-white">
        <h1>Scroll Down</h1>
      </div>
      
      {/* Gallery Section */}
      <QrobotixGallery />
      
      <div className="h-screen bg-black"></div>
    </main>
  );
}
```

## Props API
This component does not accept any props by default. It utilizes the static `data.ts` array to render the image grid. You can modify it to accept an array of image strings as a prop.
