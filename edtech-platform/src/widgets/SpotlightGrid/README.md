# Spotlight Grid Component

A bento-grid style component where a spotlight beam follows the user's cursor when they hover over the grid.

## Prerequisites

```bash
npm install -D tailwindcss
```

## Installation

1. Copy the `SpotlightGrid` folder to your project.
2. Import it and pass an array of items.

## Usage

```tsx
import SpotlightGrid from '@/components/ui/SpotlightGrid';

const gridItems = [
  { stat: "01", label: "Performance", desc: "Unmatched speed and reliability." },
  { stat: "02", label: "Security", desc: "Bank-grade encryption." },
  { stat: "03", label: "Scale", desc: "Grow without limits." }
];

export default function MyPage() {
  return (
    <div className="bg-[#03010a] min-h-screen p-20">
      <SpotlightGrid 
        items={gridItems} 
        columns={3} 
        beamColor="rgba(0, 64, 193, 0.15)"
      />
    </div>
  );
}
```
