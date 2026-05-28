# Data Growth Orbit Component

This is a standalone, scroll-driven orbital path component extracted for reuse.

## Prerequisites

Ensure you have the following installed in your new project:
```bash
npm install framer-motion lucide-react
npm install -D tailwindcss
```

## Installation

1. Copy the entire `DataGrowthOrbit` folder into your new project (e.g., `components/ui/DataGrowthOrbit`).
2. Import and use it directly.

## Usage

```tsx
import DataGrowthOrbit from '@/components/ui/DataGrowthOrbit';
import { CreditCard, Users, Network, BarChart3 } from 'lucide-react';

const myNodes = [
  { text: "More transactions", icon: CreditCard },
  { text: "More customers", icon: Users },
  { text: "More employees, partners, suppliers", icon: Network },
  { text: "More documents, analytics", icon: BarChart3 }
];

export default function MyPage() {
  return (
    <DataGrowthOrbit 
      badgeText="[ Data Growth ]"
      heading="As your business grows, your data grows exponentially, not linearly:"
      nodes={myNodes}
    />
  );
}
```

## Customization
- You can change the nodes array to pass any text and any `lucide-react` (or custom SVG) icon.
- Background colors, glow intensities, and layout sizes are self-contained in `index.tsx` and `BorderGlow.tsx`. Adjust the Tailwind classes in `index.tsx` if you need to alter the `#03010a` background color to match your new project's theme.
