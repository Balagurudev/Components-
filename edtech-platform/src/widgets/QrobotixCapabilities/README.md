# QrobotixCapabilities

## Component Title & Description
**QrobotixCapabilities** is an advanced interactive capabilities list component. It uses GSAP's `ScrambleTextPlugin` to create a matrix/hacker-style text scrambling effect when hovering over individual capability items, paired with a full-width background image transition.

## Features
- **GSAP ScrambleText Animation:** Creates a highly technical character scrambling effect for text on hover (Requires GSAP Club membership or trial).
- **Responsive Data Grid:** CSS-Grid based table-like layout that collapses gracefully on smaller screens.
- **Dynamic Backgrounds:** Hovering over a list item seamlessly transitions a large background image to match the highlighted capability.
- **Idle State Animations:** If the user is idle for a set time (e.g. 3 seconds), an automated pulsing animation runs across the items.
- **Live Local Time:** Includes a small component (`TimeDisplay`) showing the current time in IST with a blinking colon effect.

## Dependencies
- `gsap` (for text scrambling and idle state timelines)
- `gsap/ScrambleTextPlugin` (Note: This is a premium GSAP plugin, ensure you have the appropriate license/trial if using in production)
- `react` (uses `forwardRef`, `useCallback`, `useState`, `useEffect`, `useRef`)

## Installation Guide

1. Install the required dependencies:
   ```bash
   npm install gsap
   ```
2. Copy the `QrobotixCapabilities` folder to your project's `components` or `exportable-components` directory.
3. Make sure to update the `capabilityImages` mapping inside `index.tsx` to point to real image assets in your `public` directory.
4. Note: If you do not have a GSAP Club membership, you can use `gsap-trial` during development, or write a custom scramble animation hook.

## Usage Example

```tsx
import QrobotixCapabilities from './exportable-components/QrobotixCapabilities';

export default function LandingPage() {
  return (
    <main>
      <QrobotixCapabilities />
    </main>
  );
}
```

## Props API
This component does not accept any props by default. It leverages the internal `data.ts` mock data (`MOCK_CAPABILITIES`) to render the list.
