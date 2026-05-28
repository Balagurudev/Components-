# Stacking Cards Component

A scroll-driven UI where cards stack vertically on the right side of the screen as the user scrolls, while the left description panel remains sticky.

## Prerequisites

```bash
npm install framer-motion lucide-react
npm install -D tailwindcss
```

## Installation

1. Copy the `StackingCards` folder to your project.
2. Import it and pass an array of items.

## Usage

```tsx
import StackingCards from '@/components/ui/StackingCards';
import { Shield, Server } from 'lucide-react';

const myCards = [
  {
    num: "01",
    title: "100% Data Sovereignty",
    desc: "Your data never leaves your servers.",
    color: "#2970FF",
    icon: Shield
  },
  {
    num: "02",
    title: "High Availability",
    desc: "Clustered servers with automated failover.",
    color: "#0040C1",
    icon: Server
  }
];

export default function MyPage() {
  return (
    <div className="bg-[#03010a] min-h-screen p-10">
      <StackingCards 
        title={<>On-Premise<br/>What You<br/>Get</>}
        subtitle="A breakdown of exactly what our architecture provides."
        badgeText="#04"
        items={myCards}
      />
    </div>
  );
}
```
