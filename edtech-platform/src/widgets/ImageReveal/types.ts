export interface ImageData {
  id: number;
  src?: string;
  images?: string[];
  alt: string;
  desc?: string;
}

export interface ImageRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  images: ImageData[];
  variant?: 'default' | 'blue-theme' | 'green-theme' | 'dark-theme';
  size?: 'default' | 'compact' | 'expanded';
  asChild?: boolean;
}
