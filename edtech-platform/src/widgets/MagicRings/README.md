# Magic Rings Component

A WebGL-powered animated concentric rings background effect. Uses `three.js` to render highly performant shader animations.

## Prerequisites

```bash
npm install three
```

## Installation

1. Copy the `MagicRings` folder into your project.
2. Import it and place it as an absolutely positioned background layer.

## Usage

```tsx
import MagicRings from '@/components/ui/MagicRings';

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      
      {/* Background layer */}
      <div className="absolute inset-0 z-0">
        <MagicRings 
          color="#0040C1" 
          colorTwo="#155EEF" 
          ringCount={6} 
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 text-white text-center">
        <h1 className="text-6xl font-bold">Quikynet</h1>
      </div>
      
    </section>
  );
}
```
