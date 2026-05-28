# Interactive Timeline Component

This is a scroll-driven timeline component extracted from the Quikynet Onboarding steps. It draws a glowing line down the screen as the user scrolls.

## Prerequisites

```bash
npm install framer-motion
npm install -D tailwindcss
```

## Installation

1. Copy the `InteractiveTimeline` folder into your new project.
2. Import and use it directly.

## Usage

```tsx
import InteractiveTimeline from '@/components/ui/InteractiveTimeline';

const timelineSteps = [
  {
    title: "Step 1",
    content: (
      <div>
        <h4 className="text-white text-xl">Create Account</h4>
        <p className="text-gray-400">Sign up in seconds to access your dashboard.</p>
        <img src="/path/to/image.png" className="mt-4 rounded-xl" />
      </div>
    )
  },
  {
    title: "Step 2",
    content: (
      <div>
        <h4 className="text-white text-xl">Upload Data</h4>
        <p className="text-gray-400">Securely upload your resources.</p>
      </div>
    )
  }
];

export default function MyPage() {
  return (
    <div className="bg-[#03010a] min-h-screen">
      <InteractiveTimeline 
        data={timelineSteps} 
        primaryColor="#5586ff" 
        dotBgColor="#03010a" 
      />
    </div>
  );
}
```
