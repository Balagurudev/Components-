import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface RobotScrollProps {
  frameCount?: number;
  framePrefix?: string;
  frameSuffix?: string;
  extension?: string;
  className?: string;
  zeroPad?: number;
  useUnderscore?: boolean;
}

export default function QrobotixHero({
  frameCount = 210,
  framePrefix = 'ezgif-frame-',
  frameSuffix = '',
  extension = 'jpg',
  className,
  zeroPad = 3,
  useUnderscore = false,
}: RobotScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const frameNum = zeroPad > 0 ? String(i).padStart(zeroPad, '0') : String(i);
        const separator = useUnderscore ? '_' : '';
        // Ensure to have your images in public folder
        img.src = `/images/robot30/${framePrefix}${separator}${frameNum}${frameSuffix}.${extension}`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === frameCount) setIsLoading(false);
        };
        img.onerror = () => {
          console.error(`Failed to load image: ${img.src}`);
          loadedCount++;
          if (loadedCount === frameCount) setIsLoading(false);
        };
        loadedImages[i - 1] = img;
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, [frameCount, framePrefix, frameSuffix, extension, zeroPad, useUnderscore]);

  useEffect(() => {
    const render = () => {
      if (!canvasRef.current || images.length === 0) return;
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      const frameIndex = Math.floor(smoothProgress.get() * (frameCount - 1));
      const currentImage = images[frameIndex];

      if (currentImage && currentImage.complete) {
        const canvas = canvasRef.current;
        const hRatio = canvas.width / currentImage.width;
        const vRatio = canvas.height / currentImage.height;
        const ratio = Math.min(hRatio, vRatio);
        const centerShift_x = (canvas.width - currentImage.width * ratio) / 2;
        const centerShift_y = (canvas.height - currentImage.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
          currentImage,
          0, 0,
          currentImage.width, currentImage.height,
          centerShift_x, centerShift_y,
          currentImage.width * ratio, currentImage.height * ratio,
        );
      }
    };

    const unsubscribe = smoothProgress.on('change', () => {
      requestAnimationFrame(render);
    });

    requestAnimationFrame(render);

    const handleResize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
        render();
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [images, frameCount, smoothProgress]);

  const heroOpacity    = useTransform(scrollYProgress, [0, 0.1, 0.2],           [1, 1, 0]);
  const feature1Opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5],  [0, 1, 1, 0]);
  const feature2Opacity = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8],  [0, 1, 1, 0]);
  const finalOpacity   = useTransform(scrollYProgress, [0.8, 0.9, 1],           [0, 1, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.15],               [0.5, 0]);

  const heroDisplay    = useTransform(scrollYProgress, (v) => (v < 0.2 ? 'flex' : 'none'));
  const feature1Display = useTransform(scrollYProgress, (v) => (v >= 0.2 && v < 0.5 ? 'flex' : 'none'));
  const feature2Display = useTransform(scrollYProgress, (v) => (v >= 0.5 && v < 0.8 ? 'flex' : 'none'));
  const finalDisplay   = useTransform(scrollYProgress, (v) => (v >= 0.8 ? 'flex' : 'none'));

  return (
    <div ref={containerRef} className={cn('relative h-[400vh]', className)}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        <canvas ref={canvasRef} className="h-full w-full object-contain" />

        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black/60 pointer-events-none z-0"
        />

        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#050505] z-50">
            <div className="flex flex-col items-center gap-6">
              <div className="h-16 w-16 animate-spin rounded-full border-2 border-orange-500/20 border-t-orange-500" />
              <p className="font-mono tracking-[0.3em] uppercase text-sm text-white/40">
                Initializing QRobot — {frameCount} frames @ 30fps
              </p>
            </div>
          </div>
        )}

        {!isLoading && (
          <div className="absolute inset-0 pointer-events-none z-10">

            <motion.div
              style={{ opacity: heroOpacity, display: heroDisplay }}
              className="absolute inset-0 flex items-center justify-center p-8"
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="w-12 h-[1px] bg-orange-500" />
                  <span className="text-orange-500 font-mono tracking-[0.3em] uppercase text-xs">
                    QROBOTIX Series I
                  </span>
                  <div className="w-12 h-[1px] bg-orange-500" />
                </div>
                <h1 className="text-6xl md:text-8xl font-display font-medium text-white tracking-tighter uppercase leading-[0.9] drop-shadow-[0_0_60px_rgba(0,0,0,0.9)]">
                  ENGINEERED<br />
                  <span className="text-white/50">FOR LIFE.</span>
                </h1>
                <p className="mt-8 font-mono text-sm tracking-widest uppercase text-white/40">
                  ↓ Scroll to explore
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: feature1Opacity, display: feature1Display }}
              className="absolute inset-0 flex items-center justify-start p-12 md:p-24"
            >
              <div className="max-w-sm">
                <span className="block font-mono text-xs tracking-[0.3em] uppercase text-orange-500 mb-4">
                  01 / Architecture
                </span>
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white uppercase tracking-tighter mb-6 drop-shadow-[0_0_30px_rgba(0,0,0,0.9)]">
                  Modular<br />by Design
                </h2>
                <p className="text-white/60 font-sans leading-relaxed text-base">
                  Every joint and panel engineered for rapid field disassembly.
                  Precision-crafted for unmatched durability and fluid motion.
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: feature2Opacity, display: feature2Display }}
              className="absolute inset-0 flex items-center justify-end p-12 md:p-24"
            >
              <div className="max-w-sm text-right">
                <span className="block font-mono text-xs tracking-[0.3em] uppercase text-orange-500 mb-4">
                  02 / Intelligence
                </span>
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white uppercase tracking-tighter mb-6 drop-shadow-[0_0_30px_rgba(0,0,0,0.9)]">
                  Core<br />Intelligence
                </h2>
                <p className="text-white/60 font-sans leading-relaxed text-base">
                  Neural networks embedded directly into hardware, enabling
                  real-time environmental adaptation and autonomous learning.
                </p>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: finalOpacity, display: finalDisplay }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-orange-500" />
                <span className="text-orange-500 font-mono tracking-[0.3em] uppercase text-xs">
                  Ready to deploy
                </span>
                <div className="w-12 h-[1px] bg-orange-500" />
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tighter uppercase text-center mb-10 drop-shadow-[0_0_60px_rgba(0,0,0,0.9)]">
                Reassembled.<br />
                <span className="text-white/50">Redefined.</span>
              </h2>
              <Link
                href="/contact"
                className="pointer-events-auto inline-flex items-center gap-4 bg-orange-500 text-white px-8 py-5 font-mono uppercase tracking-widest text-sm hover:bg-orange-600 transition-all shadow-[0_0_30px_rgba(255,68,5,0.4)] hover:shadow-[0_0_50px_rgba(255,68,5,0.6)]"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

          </div>
        )}
      </div>
    </div>
  );
}
