# QrobotixTeam

## Component Title & Description
**QrobotixTeam** is a cinematic, highly interactive team member explorer originally used on the "About Us" / "Teams" page. It features a grid of team members that, when clicked, triggers a full-screen, motion-rich profile preview with custom GSAP timelines, overlay tints, and high-tech UI design.

## Features
- **Cinematic Expansion Transition:** Clicking a team member triggers a custom GSAP timeline that draws full-screen overlay rows to smoothly transition into a focused view.
- **Image Scanning & Tinting:** Hover states on the team grid include a CRT-like scanning line effect and atmospheric gradient overlays.
- **Staggered Content Reveal:** The full-screen profile reveals content using high-contrast staggered animation for an ultra-premium feel.
- **Self-Contained Architecture:** All team data (`TEAM_MEMBERS`) is bundled inside the component module, making it fully portable.

## Dependencies
- `gsap` (for the complex full-screen timeline and stagger animations)
- `clsx` & `tailwind-merge` (for conditional utility class management)
- `react` (uses `useLayoutEffect`, `useRef`, and `useState`)

## Installation Guide

1. Install the required dependencies:
   ```bash
   npm install gsap clsx tailwind-merge
   ```
2. Copy the `QrobotixTeam` folder to your project's `components` or `exportable-components` directory.
3. Ensure the placeholder images referenced in `data.ts` (e.g. `/images/Team/Sudhakaran.webp`) are available in your `public` directory.

## Usage Example

```tsx
import QrobotixTeam from './exportable-components/QrobotixTeam';

export default function TeamsPage() {
  return (
    <main>
      {/* Team Explorer Section */}
      <QrobotixTeam />
    </main>
  );
}
```

## Props API
This component does not accept props by default. It utilizes the static `TEAM_MEMBERS` array. You can adjust the exported module to accept a `teamData` prop array if needed.
