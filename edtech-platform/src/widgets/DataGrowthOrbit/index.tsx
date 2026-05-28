'use client';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useRef, useState, ElementType } from "react";
import BorderGlow from "./BorderGlow";
import { DataGrowthOrbitProps, OrbitNode } from "./types";

interface IconItemProps {
  icon: ElementType;
  isCurrent: boolean;
  angle: number;
}

function IconItem({ icon: Icon, isCurrent, angle }: IconItemProps) {
  return (
    <div 
      style={{ transform: `rotate(${-angle}deg)` }}
      className={`relative flex items-center justify-center transition-all duration-500 ease-out pointer-events-auto cursor-pointer ${
        isCurrent ? "w-[90px] h-[90px]" : "w-[60px] h-[60px]"
      }`}
    >
      <div 
        className={`absolute inset-0 rounded-full bg-[#0040C1] transition-opacity duration-500 ${
          isCurrent ? "opacity-30 blur-[25px]" : "opacity-0"
        }`} 
      />

      <BorderGlow
        animated={isCurrent}
        loop={true}
        glowColor="220 100 60"
        colors={['#5586ff', '#0040C1', '#002060']}
        backgroundColor="rgba(3, 1, 10, 0.8)"
        borderRadius={100}
        glowRadius={isCurrent ? 20 : 10}
        glowIntensity={isCurrent ? 1.5 : 0.5}
        edgeSensitivity={50}
        className="w-full h-full rounded-full flex items-center justify-center transition-all duration-500"
      >
        <div className="w-full h-full flex items-center justify-center relative z-10 rounded-full overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none mix-blend-overlay" />
           <Icon className={`relative z-10 transition-all duration-500 ${isCurrent ? "text-white w-8 h-8 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" : "text-[#5586ff] w-5 h-5 drop-shadow-[0_0_8px_rgba(85,134,255,0.6)]"}`} />
        </div>
      </BorderGlow>
    </div>
  );
}

export default function DataGrowthOrbit({
  nodes,
  badgeText = "[ Data Growth ]",
  heading = "As your business grows, your data grows exponentially, not linearly:"
}: DataGrowthOrbitProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: carouselRef,
    offset: ["start start", "end end"]
  });

  const [activeIdx, setActiveIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Dynamically calculate the thresholds based on the number of nodes
    const step = 1 / nodes.length;
    let newIdx = Math.floor(latest / step);
    if (newIdx >= nodes.length) newIdx = nodes.length - 1;
    setActiveIdx(newIdx);
  });

  return (
    <div ref={carouselRef} className="relative w-full h-[300vh] bg-[#03010a]">
      <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-start pt-[120px] overflow-hidden">
        
        {/* Header Content */}
        <div className="text-center max-w-[800px] px-6 z-20 flex flex-col items-center gap-6">
          <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#0040C1] bg-[#0040C1]/10 px-3 py-1.5 rounded-md border border-[#0040C1]/20 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#0040C1] rounded-full animate-pulse" />
            {badgeText}
          </span>
          <h2 className="text-[36px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.02em] text-white">
            {heading}
          </h2>
        </div>

        {/* Curved Carousel */}
        <div className="relative w-[1400px] h-[1400px] shrink-0 mt-[100px] pointer-events-none">
          {/* Subtle Ambient Glow inside Arch */}
          <div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#0040C1]/20 blur-[120px] rounded-full pointer-events-none" />

          {/* The Arch Line (Background) */}
          <div className="absolute inset-0 rounded-full border border-white/5 border-t-white/20" />

          {/* Static Wrapper for Icons */}
          <div className="absolute inset-0 w-full h-full">
            {nodes.map((item, i) => {
              // Calculate angle spacing so they are centered around top
              // E.g. for 4 nodes: -45, -15, 15, 45 (spread 30)
              // We can make this dynamic based on node count
              const spread = 90 / (nodes.length > 1 ? nodes.length - 1 : 1); 
              const startAngle = -(90 / 2);
              const angle = startAngle + i * spread;
              
              const isCurrent = activeIdx === i;
              
              return (
                <div 
                  key={i}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transformOrigin: "50% 700px",
                    transform: `rotate(${angle}deg)`
                  }}
                >
                  <IconItem 
                    icon={item.icon} 
                    isCurrent={isCurrent} 
                    angle={angle} 
                  />
                </div>
              );
            })}
          </div>

          {/* Active Text Display */}
          <div className="absolute top-[180px] left-1/2 -translate-x-1/2 w-full max-w-[600px] text-center z-30 flex flex-col items-center">
            <AnimatePresence mode="wait">
              {nodes[activeIdx] && (
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-6"
                >
                  <div className="flex flex-col gap-4">
                    <h4 className="text-[28px] md:text-[36px] text-white font-semibold leading-tight px-4">
                      {nodes[activeIdx].text}
                    </h4>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
