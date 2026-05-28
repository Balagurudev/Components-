import React, { useState, useEffect, useRef, useCallback, forwardRef } from 'react';
import { gsap } from 'gsap';
import { MOCK_CAPABILITIES } from './data';

const capabilityImages: Record<string, string> = {
  'ai-intel': 'https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'computer-vision': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'nav-systems': 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'voice-interaction': 'https://images.unsplash.com/photo-1589254065878-42c9da997008?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'object-handling': 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'safety-sensors': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'fleet-management': 'https://images.unsplash.com/photo-1580982327559-c1202864ee05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'remote-monitoring': 'https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'modular-hardware': 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'custom-software': 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
};

const CONFIG = {
  timeZone: 'Asia/Kolkata',
  timeUpdateInterval: 1000,
  idleDelay: 3000,
};

const TimeDisplay = () => {
  const [time, setTime] = useState({ hours: '', minutes: '', dayPeriod: '' });

  useEffect(() => {
    const update = () => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timeZone,
        hour12: true,
        hour: 'numeric',
        minute: 'numeric',
      });
      const parts = formatter.formatToParts(new Date());
      setTime({
        hours: parts.find(p => p.type === 'hour')?.value || '',
        minutes: parts.find(p => p.type === 'minute')?.value || '',
        dayPeriod: parts.find(p => p.type === 'dayPeriod')?.value || '',
      });
    };
    update();
    const id = setInterval(update, CONFIG.timeUpdateInterval);
    return () => clearInterval(id);
  }, []);

  return (
    <time className="cap-corner bottom-right">
      {time.hours}
      <span className="cap-blink">:</span>
      {time.minutes} {time.dayPeriod} IST
    </time>
  );
};

const CapabilityItem = forwardRef<HTMLLIElement, {
  item: typeof MOCK_CAPABILITIES[0];
  index: number;
  onMouseEnter: (i: number, img: string) => void;
  onMouseLeave: () => void;
  isActive: boolean;
  isIdle: boolean;
}>(({ item, index, onMouseEnter, onMouseLeave, isActive, isIdle }, ref) => {
  const nameRef = useRef<HTMLSpanElement>(null);
  const descriptorRef = useRef<HTMLSpanElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  const tagId = `CAP-${String(index + 1).padStart(2, '0')}`;
  const imgUrl = capabilityImages[item.id] || capabilityImages['ai-intel'];

  const fields = [
    { ref: nameRef, text: item.name },
    { ref: descriptorRef, text: item.overview },
    { ref: valueRef, text: item.businessValue },
    { ref: tagRef, text: tagId },
  ];

  useEffect(() => {
    if (isActive) {
      fields.forEach(({ ref, text }) => {
        if (!ref.current) return;
        gsap.killTweensOf(ref.current);
        const el = ref.current as any;
        if (el._scrambleInterval) clearInterval(el._scrambleInterval);
        const chars = 'QROBOTIX1337@#$%';
        let iterations = 0;
        el._scrambleInterval = setInterval(() => {
          if (!ref.current) return;
          ref.current.textContent = text.split('').map((char, i) => {
            if (char === ' ') return ' ';
            if (i < Math.floor(iterations)) return text[i];
            return chars[Math.floor(Math.random() * chars.length)];
          }).join('');
          if (iterations >= text.length) clearInterval(el._scrambleInterval);
          iterations += Math.max(1, text.length / 15);
        }, 30);
      });
    } else {
      fields.forEach(({ ref, text }) => {
        if (!ref.current) return;
        gsap.killTweensOf(ref.current);
        const el = ref.current as any;
        if (el._scrambleInterval) clearInterval(el._scrambleInterval);
        ref.current.textContent = text;
      });
    }
  }, [isActive]);

  return (
    <li
      ref={ref}
      className={`cap-item${isActive ? ' active' : ''}${isIdle ? ' idle' : ''}`}
      onMouseEnter={() => onMouseEnter(index, imgUrl)}
      onMouseLeave={onMouseLeave}
    >
      <span ref={tagRef} className="cap-field tag">{tagId}</span>
      <span ref={nameRef} className="cap-field name">{item.name}</span>
      <span ref={descriptorRef} className="cap-field descriptor">{item.overview}</span>
      <span ref={valueRef} className="cap-field value">{item.businessValue}</span>
    </li>
  );
});
CapabilityItem.displayName = 'CapabilityItem';

export default function QrobotixCapabilities() {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isIdle, setIsIdle] = useState(true);

  const bgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleAnimRef = useRef<gsap.core.Timeline | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const startIdleAnim = useCallback(() => {
    if (idleAnimRef.current) return;
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const hide = i * 0.05;
      const show = MOCK_CAPABILITIES.length * 0.05 * 0.5 + i * 0.05;
      tl.to(el, { opacity: 0.1, duration: 0.1, ease: 'power2.inOut' }, hide);
      tl.to(el, { opacity: 1, duration: 0.1, ease: 'power2.inOut' }, show);
    });
    idleAnimRef.current = tl;
  }, []);

  const stopIdleAnim = useCallback(() => {
    if (!idleAnimRef.current) return;
    idleAnimRef.current.kill();
    idleAnimRef.current = null;
    itemRefs.current.forEach(el => el && gsap.set(el, { opacity: 1 }));
  }, []);

  const startIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setIsIdle(true);
      startIdleAnim();
    }, CONFIG.idleDelay);
  }, [startIdleAnim]);

  const stopIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = null;
  }, []);

  useEffect(() => {
    startIdleTimer();
    return () => { stopIdleTimer(); stopIdleAnim(); };
  }, [startIdleTimer, stopIdleTimer, stopIdleAnim]);

  const handleEnter = useCallback((index: number, image: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    stopIdleAnim();
    stopIdleTimer();
    setIsIdle(false);
    if (activeIndex === index) return;
    setActiveIndex(index);
    if (image && bgRef.current) {
      const bg = bgRef.current;
      bg.style.transition = 'none';
      bg.style.transform = 'translateX(-50%) scale(1.05)';
      bg.style.backgroundImage = `url(${image})`;
      bg.style.opacity = '0.65';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        bg.style.transition = 'opacity 0.6s ease, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)';
        bg.style.transform = 'translateX(-50%) scale(1.0)';
      }));
    }
  }, [activeIndex, stopIdleAnim, stopIdleTimer]);

  const handleLeave = useCallback(() => {
    debounceRef.current = setTimeout(() => { }, 50);
  }, []);

  const handleContainerLeave = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setActiveIndex(-1);
    if (bgRef.current) bgRef.current.style.opacity = '0';
    startIdleTimer();
  }, [startIdleTimer]);

  return (
    <section className="relative w-full bg-[#050505] overflow-hidden py-28 border-t border-white/10 font-mono">
      <style>{`
        .cap-header {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 48px 60px;
        }
        .cap-header-eyebrow {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }
        .cap-header-line {
          width: 32px;
          height: 1px;
          background: #FF4405;
        }
        .cap-header-label {
          font-size: 12px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #FF4405;
        }
        .cap-header-title {
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-family: 'Outfit', 'Roobert', sans-serif;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: -0.03em;
          line-height: 0.95;
          color: #fff;
        }
        .cap-header-title span { color: rgba(255,255,255,0.35); }

        .cap-col-headers {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 48px;
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 2fr) minmax(0, 3fr) minmax(0, 2.5fr);
          gap: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 16px;
        }
        .cap-col-header {
          padding: 16px 0;
          font-size: 10px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
        }

        .cap-list {
          list-style: none;
          margin: 0 auto;
          padding: 0 48px;
          max-width: 1280px;
          position: relative;
          z-index: 10;
        }

        .cap-item {
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 2fr) minmax(0, 3fr) minmax(0, 2.5fr);
          gap: 16px;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 24px 0;
          cursor: pointer;
          position: relative;
        }
        .cap-item::before {
          content: '';
          position: absolute;
          left: -48px;
          right: -48px;
          top: 0; bottom: 0;
          background: transparent;
          transition: background 0.3s ease;
          pointer-events: none;
        }
        .cap-item.active::before {
          background: rgba(255,255,255,0.03);
        }

        .cap-field {
          font-size: 13px;
          color: rgba(255,255,255,0.6);
          transition: color 0.3s ease;
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .cap-item.active .cap-field { color: #fff; }
        .cap-field.name {
          font-size: 16px;
          font-family: 'Outfit', 'Roobert', sans-serif;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #fff;
        }
        .cap-field.tag { color: #FF4405; font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; }
        .cap-item.active .cap-field.tag { color: #FF4405; }

        .cap-bg-image {
          position: absolute;
          inset: 0;
          width: 100vw;
          height: 100%;
          left: 50%;
          transform: translateX(-50%);
          background-size: cover;
          background-position: center;
          opacity: 0;
          pointer-events: none;
          z-index: 0;
        }
        .cap-bg-image::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, #050505 0%, rgba(5,5,5,0.3) 15%, rgba(5,5,5,0.3) 85%, #050505 100%),
                      linear-gradient(to bottom, #050505 0%, rgba(5,5,5,0.2) 20%, rgba(5,5,5,0.6) 100%);
          z-index: 1;
        }

        .cap-corner {
          position: absolute;
          font-size: 10px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          pointer-events: none;
          z-index: 20;
        }
        .cap-corner.top-left { top: 32px; left: 48px; display: flex; align-items: center; gap: 8px; }
        .cap-corner-sq { width: 12px; height: 12px; border: 1px solid #FF4405; background: rgba(255,68,5,0.15); }
        .cap-corner.top-right { top: 32px; right: 48px; }
        .cap-corner.bottom-left { bottom: 32px; left: 48px; }
        .cap-corner.bottom-right { bottom: 32px; right: 48px; }
        .cap-blink { animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }

        @media (max-width: 1024px) {
          .cap-col-headers, .cap-item {
            grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 2fr);
          }
          .cap-field.value, .cap-col-header:last-child { display: none; }
        }
        
        @media (max-width: 768px) {
          .cap-header { padding: 0 24px 40px; }
          .cap-col-headers { display: none; }
          .cap-list { padding: 0 24px; }
          .cap-item { grid-template-columns: minmax(0, 1fr); gap: 8px; padding: 20px 0; }
          .cap-field.descriptor, .cap-field.value { display: none; }
          .cap-corner { display: none; }
        }
      `}</style>

      {/* Header */}
      <div className="cap-header relative z-10">
        <div className="cap-header-eyebrow">
          <div className="cap-header-line" />
          <span className="cap-header-label">Core Capabilities</span>
        </div>
        <h2 className="cap-header-title">
          What Our<br />
          <span>Robots Can Do.</span>
        </h2>
      </div>

      {/* Column headers */}
      <div className="cap-col-headers relative z-10">
        <span className="cap-col-header">ID</span>
        <span className="cap-col-header">Capability</span>
        <span className="cap-col-header">Descriptor</span>
        <span className="cap-col-header">Business Value</span>
      </div>

      {/* Capability list */}
      <main
        ref={containerRef}
        onMouseLeave={handleContainerLeave}
        aria-label="QRobotix Capabilities"
      >
        <ul className="cap-list" role="list">
          {MOCK_CAPABILITIES.map((item, i) => (
            <CapabilityItem
              key={item.id}
              item={item}
              index={i}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              isActive={activeIndex === i}
              isIdle={isIdle}
              ref={el => { itemRefs.current[i] = el; }}
            />
          ))}
        </ul>
      </main>

      {/* Floating background image */}
      <div
        ref={bgRef}
        className="cap-bg-image"
        role="img"
        aria-hidden="true"
      />

      {/* Corner decoration relative to the section */}
      <div className="cap-corner top-left">
        <div className="cap-corner-sq" />
        <span>QRobotix Systems</span>
      </div>
      <div className="cap-corner top-right">
        Bengaluru, India
      </div>
      <div className="cap-corner bottom-left">
        {MOCK_CAPABILITIES.length} Modules Active
      </div>
      <TimeDisplay />
    </section>
  );
}
