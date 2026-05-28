# QrobotixEcosystem

## Component Title & Description
**QrobotixEcosystem** is a clean, two-column layout component used to display high-level company pillars or ecosystem features. It presents introductory text on the left and a stacked list of key pillars on the right, utilizing scroll-triggered animations to smoothly fade in the content.

## Features
- **Scroll Reveal Animations:** Uses `framer-motion`'s `useInView` to trigger entrance animations only when the user scrolls down to the component.
- **Hover Micro-Interactions:** Hovering over a pillar on the right side triggers a smooth vertical line highlight and a subtle background change.
- **Responsive Layout:** Automatically stacks the two columns into one on smaller screens for optimal reading.
- **Self-Contained Data:** The `MOCK_PILLARS` data array is included directly in the module.

## Dependencies
- `framer-motion` (for scroll reveal animations and `useInView`)

## Installation Guide

1. Install the required dependencies:
   ```bash
   npm install framer-motion
   ```
2. Copy the `QrobotixEcosystem` folder to your project's `components` or `exportable-components` directory.

## Usage Example

```tsx
import QrobotixEcosystem from './exportable-components/QrobotixEcosystem';

export default function AboutPage() {
  return (
    <main>
      {/* Ecosystem / Overview Section */}
      <QrobotixEcosystem />
    </main>
  );
}
```

## Props API
This component does not accept props by default as it uses internal data (`MOCK_PILLARS`). You can easily modify it to accept an array of pillars as a prop if dynamic data is required.
