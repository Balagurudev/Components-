# Image Reveal Component

A sleek hover-interaction list. When you hover over a list item, a beautiful glowing beam highlights the row, and a corresponding image elegantly slides into view on the right.

## Prerequisites

```bash
npm install clsx tailwind-merge
npm install -D tailwindcss
```

## Installation

1. Copy the `ImageReveal` folder to your project.
2. Import it and pass it an array of image data.

## Usage

```tsx
import ImageReveal from '@/components/ui/ImageReveal';

const featureList = [
  {
    id: 1,
    alt: 'Community Networking',
    desc: 'Create or join professional communities. Share announcements, job posts, and updates.',
    src: '/path/to/image1.png'
  },
  {
    id: 2,
    alt: 'Student Catalogue',
    desc: 'Great student IDs with digital portfolios integration.',
    src: '/path/to/image2.png'
  }
];

export default function MyFeatures() {
  return (
    <div className="bg-[#03010a] min-h-screen p-10">
      <ImageReveal images={featureList} variant="dark-theme" size="expanded" />
    </div>
  );
}
```
