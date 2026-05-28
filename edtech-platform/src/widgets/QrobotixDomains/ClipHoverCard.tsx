import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import Link from 'next/link';

const lettersAndSymbols = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '!', '@', '#', '$', '%', '^', '&', '*', '-', '_', '+', '=', ';', ':', '<', '>', ','];

interface ClipHoverCardProps {
  title: string;
  caption: string;
  imageURL: string;
  detailPath: string;
  date: string;
  orientation?: 'vertical' | 'horizontal';
  slicesTotal?: number;
}

const ClipHoverCard: React.FC<ClipHoverCardProps> = ({ 
  title, 
  caption, 
  imageURL, 
  detailPath, 
  date,
  orientation = 'vertical', 
  slicesTotal = 5 
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const linkRef = useRef<HTMLSpanElement>(null);
  const sliceRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Split-type instances
  const [dateChars, setDateChars] = useState<HTMLElement[]>([]);
  const [titleChars, setTitleChars] = useState<HTMLElement[]>([]);
  const [linkChars, setLinkChars] = useState<HTMLElement[]>([]);

  const isVertical = orientation === 'vertical';

  useEffect(() => {
    if (!titleRef.current || !linkRef.current || !dateRef.current || !cardRef.current) return;

    // Split text into characters
    const splitDate = new SplitType(dateRef.current, { types: 'chars' });
    const splitTitle = new SplitType(titleRef.current, { types: 'chars' });
    const splitLink = new SplitType(linkRef.current, { types: 'chars' });
    
    const saveAndSetChars = (splitInstance: SplitType, setter: React.Dispatch<React.SetStateAction<HTMLElement[]>>) => {
      if (splitInstance.chars) {
        splitInstance.chars.forEach(char => {
          char.dataset.initial = char.innerHTML;
        });
        setter(splitInstance.chars);
      }
    };

    saveAndSetChars(splitDate, setDateChars);
    saveAndSetChars(splitTitle, setTitleChars);
    saveAndSetChars(splitLink, setLinkChars);

    return () => {
      splitDate.revert();
      splitTitle.revert();
      splitLink.revert();
    };
  }, [title, date]);

  useEffect(() => {
    // Set initial clip paths and positions for slices
    sliceRefs.current.forEach((slice, position) => {
      if (!slice) return;
      const a1 = position * 100 / slicesTotal;
      const b1 = (position + 1) * 100 / slicesTotal;

      gsap.set(slice, {
        clipPath: isVertical ? 
          `polygon(${a1}% 0%, ${b1}% 0%, ${b1}% 100%, ${a1}% 100%)` :
          `polygon(0% ${a1}%, 100% ${a1}%, 100% ${b1}%, 0% ${b1}%)`
      });
      
      gsap.set(slice, { [isVertical ? 'left' : 'top']: position * -1 });
    });
  }, [slicesTotal, isVertical]);

  const shuffleChars = (arr: HTMLElement[]) => {
    arr.forEach(char => {
      gsap.killTweensOf(char);
      gsap.fromTo(char, {
        opacity: 0
      }, {
        duration: 0.03,
        innerHTML: () => lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)],
        repeat: 3,
        repeatRefresh: true,
        opacity: 1,
        repeatDelay: 0.05,
        onComplete: () => {
          gsap.set(char, { innerHTML: char.dataset.initial, delay: 0.03 });
        },
      });
    });
  };

  const handleMouseEnter = () => {
    if (!imgRef.current || !imgWrapRef.current) return;

    shuffleChars(dateChars);
    shuffleChars(titleChars);
    shuffleChars(linkChars);
    
    gsap.timeline({
      defaults: {
        duration: 0.5,
        ease: 'power3.inOut'
      }
    })
    .addLabel('start', 0)
    .fromTo(imgRef.current, {
      [isVertical ? 'yPercent' : 'xPercent']: 100,
      opacity: 0
    }, {
      [isVertical ? 'yPercent' : 'xPercent']: 0,
      opacity: 1
    }, 'start')
    .fromTo(imgWrapRef.current, {
      [isVertical ? 'yPercent' : 'xPercent']: -100
    }, {
      [isVertical ? 'yPercent' : 'xPercent']: 0
    }, 'start')
    .fromTo(sliceRefs.current, {
      [isVertical ? 'yPercent' : 'xPercent']: pos => pos % 2 ? gsap.utils.random(-75, -25) : gsap.utils.random(25, 75)
    }, {
      [isVertical ? 'yPercent' : 'xPercent']: 0
    }, 'start');
  };

  const handleMouseLeave = () => {
    if (!imgRef.current || !imgWrapRef.current) return;

    gsap.timeline({
      defaults: {
        duration: 0.5,
        ease: 'power3.inOut'
      }
    })
    .addLabel('start', 0)
    .to(imgRef.current, {
      [isVertical ? 'yPercent' : 'xPercent']: 100,
      opacity: 0
    }, 'start')
    .to(imgWrapRef.current, {
      [isVertical ? 'yPercent' : 'xPercent']: -100
    }, 'start')
    .to(sliceRefs.current, {
      [isVertical ? 'yPercent' : 'xPercent']: pos => pos % 2 ? gsap.utils.random(-75, 25) : gsap.utils.random(25, 75)
    }, 'start');
  };

  // Generate slices array
  const slices = Array.from({ length: slicesTotal });

  return (
    <article 
      ref={cardRef}
      className="card relative grid grid-rows-[auto_1fr_auto] min-h-[500px] lg:min-h-[600px] p-6 md:p-8 overflow-hidden cursor-pointer bg-[#050505] border-b border-r border-white/10 group hover:bg-white/[0.02] transition-colors duration-500 font-mono"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={imgRef}
        className="card__img z-0 absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url(${imageURL})`,
          // @ts-ignore - CSS variables
          '--columns': isVertical ? slicesTotal : 0,
          '--rows': !isVertical ? slicesTotal : 0,
          opacity: 0 // initially hidden
        }}
      >
        <div ref={imgWrapRef} className="card__img-wrap absolute inset-0 w-full h-full">
          {slices.map((_, i) => (
            <div 
              key={i}
              ref={el => { sliceRefs.current[i] = el; }}
              className="card__img-inner absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: `url(${imageURL})` }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 absolute inset-0 pointer-events-none" />

      <div className="relative z-20 flex items-center gap-3 text-[#FF4405] text-sm tracking-widest uppercase">
        <div className="w-[15px] h-[15px] border border-[#FF4405] bg-[#FF4405]/20" />
        <span ref={dateRef}>{date}</span>
      </div>

      <div className="relative z-20 mt-8 flex flex-col gap-4 pointer-events-none">
        <h2 ref={titleRef} className="text-xl md:text-2xl font-normal text-white tracking-widest uppercase leading-snug">
          {title}
        </h2>
      </div>

      <div className="relative z-20 mt-auto flex items-end">
        <Link 
          href={detailPath}
          className="inline-flex items-center text-[#FF4405] uppercase tracking-widest text-xs hover:text-[#cc3800] transition-colors w-fit"
        >
          <span className="text-[#FF4405] mr-2">+</span>
          <span ref={linkRef}>Read the article</span>
        </Link>
      </div>
    </article>
  );
};

export default ClipHoverCard;
