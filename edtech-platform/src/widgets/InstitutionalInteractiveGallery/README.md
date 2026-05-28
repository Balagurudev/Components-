# InstitutionalInteractiveGallery

## Component Title & Description
**InstitutionalInteractiveGallery** is an interactive, two-column layout component used originally for the Institutional Membership page. It features an accordion-style list of benefits on the right and a sticky, dynamically updating image container on the left that cross-fades based on the currently hovered accordion item.

## Features
- **Hover-Driven State:** The active benefit expands to reveal more details (description, features) when hovered, automatically collapsing the previously active item.
- **Synchronized Visuals:** The left-hand image updates automatically using `framer-motion`'s `AnimatePresence` for smooth cross-fade scaling transitions.
- **Sticky Layout:** The image on the left remains pinned (sticky) while the right-side accordion scrolls.
- **Self-Contained Data:** The `MOCK_BENEFITS` array is included directly within the module.

## Dependencies
- `framer-motion` (for `AnimatePresence` and `motion` components)
- `react` (uses `useState`)

## Installation Guide

1. Install the required dependencies:
   ```bash
   npm install framer-motion
   ```
2. Copy the `InstitutionalInteractiveGallery` folder to your project's `components` or `exportable-components` directory.
3. Ensure the placeholder images referenced in `MOCK_BENEFITS` are available in your `public` directory (e.g., `/images/gallery/humanoid_2.jpg`).

## Usage Example

```tsx
import InstitutionalInteractiveGallery from './exportable-components/InstitutionalInteractiveGallery';

export default function MembershipPage() {
  return (
    <main>
      {/* Interactive Gallery Section */}
      <InstitutionalInteractiveGallery />
    </main>
  );
}
```

## Props API
This component does not accept props by default as it uses internal data (`MOCK_BENEFITS`). You can easily modify it to accept `benefits` as a prop array of type `BenefitData[]`.
