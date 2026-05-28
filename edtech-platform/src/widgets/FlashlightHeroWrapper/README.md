# Flashlight Hero Wrapper

This is a reusable container component that tracks the mouse and illuminates a dot-grid background behind your content.

## Prerequisites

```bash
npm install -D tailwindcss
```

## Installation

1. Copy the `FlashlightHeroWrapper` folder into your project.
2. Import and wrap it around any hero content.

## Usage

```tsx
import FlashlightHeroWrapper from '@/components/ui/FlashlightHeroWrapper';

export default function MyPage() {
  return (
    <div className="bg-[#03010a] min-h-screen">
      <FlashlightHeroWrapper 
        className="min-h-[80vh] flex items-center justify-center pt-[100px]"
        glowColor="rgba(0, 64, 193, 0.25)"
      >
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold text-white mb-6">Welcome to the Future</h1>
          <p className="text-gray-400 text-xl">Hover your mouse around to see the spotlight effect.</p>
        </div>
      </FlashlightHeroWrapper>
    </div>
  );
}
```
