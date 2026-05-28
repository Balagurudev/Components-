import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TEAM_MEMBERS } from './data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function QrobotixTeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeItem, setActiveItem] = useState<number | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initialize states
      gsap.set('.overlay__row', { scaleY: 0 });
      gsap.set('.preview', { opacity: 0, pointerEvents: 'none', display: 'none' });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const openItem = (id: number) => {
    const item = TEAM_MEMBERS.find(m => m.id === id);
    if (!item) return;

    const tl = gsap.timeline({
      defaults: { duration: 1, ease: 'power3.inOut' },
      onStart: () => setActiveItem(id)
    });

    tl.addLabel('start', 0)
      .to('.overlay__row', { 
        scaleY: 1,
        backgroundColor: '#0a0a0a',
        borderColor: 'rgba(255, 68, 5, 0.3)'
      }, 'start')
      .to('.content-grid', { opacity: 0, pointerEvents: 'none', y: -20 }, 'start')
      
      .addLabel('content', 'start+=0.6')
      .set(`.preview-${id}`, { opacity: 1, pointerEvents: 'auto', display: 'flex' }, 'content')
      
      // Image reveal animation
      .fromTo([`.preview-${id} .preview__img`, `.preview-${id} .preview__img-inner`], 
        { y: (i) => i ? '101%' : '-101%' },
        { y: '0%', duration: 1.2, ease: 'power4.inOut' }, 
        'content'
      )
      
      // Text reveals with high contrast
      .fromTo([`.preview-${id} .preview__title-inner`, `.preview-${id} .preview__col-content`],
        { yPercent: 101, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.1, ease: 'expo.out', duration: 1.5 },
        'content+=0.4'
      )
      .fromTo(`.preview-${id} .preview__back`,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 1 },
        'content+=0.8'
      );
  };

  const closeItem = (id: number) => {
    const tl = gsap.timeline({
      defaults: { duration: 1, ease: 'power3.inOut' },
      onComplete: () => setActiveItem(null)
    });

    tl.addLabel('start', 0)
      .to([`.preview-${id} .preview__title-inner`, `.preview-${id} .preview__col-content`], {
        yPercent: -101,
        opacity: 0,
        stagger: 0.05
      }, 'start')
      .to(`.preview-${id} .preview__back`, { opacity: 0, x: 20 }, 'start')
      .to(`.preview-${id} .preview__img`, { y: '101%', duration: 1 }, 'start')
      .to(`.preview-${id} .preview__img-inner`, { y: '-101%', duration: 1 }, 'start')
      
      .addLabel('grid', 'start+=0.6')
      .to('.overlay__row', { scaleY: 0 }, 'grid')
      .to('.content-grid', { opacity: 1, pointerEvents: 'auto', y: 0 }, 'grid')
      .set(`.preview-${id}`, { display: 'none' });
  };

  return (
    <section ref={containerRef} className="relative min-h-[80vh] bg-[#050505] pt-12 pb-24 px-6 md:px-12 overflow-hidden selection:bg-[#FF4405] selection:text-white font-sans">
      {/* Overlay Rows with Tint */}
      <div className="fixed inset-0 z-[100] flex flex-col pointer-events-none">
        <div className="overlay__row flex-1 bg-[#080808] origin-top border-b border-[#FF4405]/20 transition-colors duration-500" />
        <div className="overlay__row flex-1 bg-[#080808] origin-bottom border-t border-[#FF4405]/20 transition-colors duration-500" />
      </div>

      {/* Main Grid */}
      <div className="content-grid w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 transition-all duration-700">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.id} className="item group relative flex flex-col bg-white/[0.02] border border-white/5 p-8 rounded-none hover:border-[#FF4405]/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,68,5,0.1)]">
            {/* Design System Brackets */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#FF4405]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#FF4405]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#FF4405]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#FF4405]/40 opacity-0 group-hover:opacity-100 transition-opacity" />

            <h2 className="text-xl md:text-2xl font-display font-medium mb-1 tracking-tight text-white leading-tight">
              {member.title}
            </h2>
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-8 font-medium">
              {member.role}
            </p>

            <div 
              onClick={() => openItem(member.id)}
              className="relative aspect-[1/1] overflow-hidden rounded-none bg-black mb-8 cursor-pointer border border-white/5 group-hover:border-[#FF4405]/30 transition-colors"
            >
              <img 
                src={member.image} 
                alt={member.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
              
              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
            </div>

            <p className="text-xs text-white/50 leading-relaxed mb-8 line-clamp-3 italic">
              {member.description}
            </p>

            <button 
              onClick={() => openItem(member.id)}
              className="mt-auto w-full py-4 bg-[#FF4405] text-white rounded-none text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#cc3800] transition-all duration-300 shadow-[0_1px_2px_rgba(16,24,40,0.05)] hover:shadow-[0_8px_16px_rgba(255,68,5,0.3)] active:scale-[0.98]"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* Previews */}
      <div className="previews fixed inset-0 z-[110] pointer-events-none">
        {TEAM_MEMBERS.map((member) => (
          <div 
            key={member.id} 
            className={cn(
              "preview fixed inset-0 hidden flex-col items-center justify-center p-6 md:p-24",
              `preview-${member.id}`
            )}
          >
            <div className="preview__img absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center">
              <div 
                className="preview__img-inner w-full h-[70vh] bg-contain bg-no-repeat bg-center opacity-90 transition-opacity duration-700"
                style={{ backgroundImage: `url(${member.image})` }}
              />
              {/* Cinematic Tints */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-60" />
            </div>

            <div className="relative z-10 w-full max-w-[1400px] h-full flex flex-col justify-center">
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FF4405]/20" />
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#FF4405]/20" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#FF4405]/20" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#FF4405]/20" />

              <h2 className="preview__title overflow-hidden text-center mb-12">
                <span className="preview__title-inner block text-6xl md:text-[10vw] font-display font-medium uppercase tracking-tighter text-white leading-none">
                  {member.shortName}
                </span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mt-auto pb-12">
                <div className="preview__col">
                  <span className="preview__col-content block text-[10px] tracking-[0.2em] uppercase text-[#FF4405] mb-2 font-semibold">
                    // Identity //
                  </span>
                  <span className="preview__col-content block text-2xl font-display font-medium text-white">
                    {member.title}
                  </span>
                </div>
                <div className="preview__col md:col-span-2">
                  <span className="preview__col-content block text-[10px] tracking-[0.2em] uppercase text-white/30 mb-2 font-semibold">
                    // Mission Brief //
                  </span>
                  <p className="preview__col-content text-lg text-white/70 leading-relaxed">
                    {member.description}
                  </p>
                </div>
                <div className="preview__col">
                  <span className="preview__col-content block text-[10px] tracking-[0.2em] uppercase text-white/30 mb-2 font-semibold">
                    // Context //
                  </span>
                  <span className="preview__col-content block text-2xl font-display font-medium text-white">
                    {member.specialty}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => closeItem(member.id)}
                className="preview__back mt-20 group flex items-center gap-6 text-white/40 hover:text-white transition-colors cursor-pointer"
              >
                <div className="w-24 h-[1px] bg-white/20 group-hover:bg-[#FF4405] transition-all duration-500" />
                <span className="text-[10px] tracking-[0.6em] uppercase font-semibold">Terminate Session</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
