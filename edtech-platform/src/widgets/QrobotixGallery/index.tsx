import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GALLERY_IMAGES } from './data';

gsap.registerPlugin(ScrollTrigger);

const items = Array.from({ length: 20 }).map((_, i) => GALLERY_IMAGES[i % GALLERY_IMAGES.length]);

export default function QrobotixGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const gridItems = gridRef.current?.querySelectorAll('.grid__img');
      if (!gridItems) return;

      const tl = gsap.timeline({
        defaults: {
          ease: 'sine'
        },
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'center center',
          end: '+=250%',
          pin: contentWrapRef.current,
          scrub: 0.3,
        }
      });

      tl.set(gridRef.current, { perspective: 1000 })
        .from(gridItems, {
          stagger: {
            amount: 0.4,
            from: 'random',
            grid: [4, 5] // 4 rows, 5 columns
          },
          y: window.innerHeight,
          rotationX: -70,
          transformOrigin: '50% 0%',
          z: -900,
          autoAlpha: 0
        })
        .from(containerRef.current?.querySelector('.content__title'), {
          duration: 1.2,
          ease: 'power4',
          yPercent: 50,
          autoAlpha: 0
        }, 0.2);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-[#050505]">
      {/* Wrapper that gets pinned */}
      <div 
        ref={contentWrapRef} 
        className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]"
      >
        {/* Background Grid Lines (Atmospheric) */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        {/* The Grid */}
        <div 
          ref={gridRef}
          className="relative z-10 grid grid-cols-5 grid-rows-4 gap-2 md:gap-3 w-[95vw] h-[85vh] max-w-[1600px]"
        >
          {items.map((src, i) => (
            <div 
              key={i} 
              className="grid__img relative w-full h-full overflow-hidden bg-[#0a0a0a] border border-white/10 will-change-transform group"
            >
              <img 
                src={src} 
                alt="" 
                className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:opacity-100 group-hover:brightness-125 group-hover:contrast-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
              
              {/* Subtle Scanning Line Effect on Hover */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-[#FF4405]/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>

        {/* The Title Overlay */}
        <div className="content__title absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="text-center px-6">
            <h2 className="text-5xl md:text-[5vw] font-display font-medium uppercase tracking-widest text-white leading-none drop-shadow-[0_0_80px_rgba(0,0,0,0.8)]">
              Gallery
            </h2>
            <p className="mt-6 font-sans text-[10px] tracking-[0.8em] uppercase text-[#FF4405] opacity-80 font-medium">
              // Neural Vision Protocol //
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
