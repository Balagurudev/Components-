'use client';
import React, { useState } from "react";
import { SpotlightGridProps } from "./types";

export default function SpotlightGrid({ 
  items, 
  columns = 3,
  beamColor = "rgba(0, 64, 193, 0.15)"
}: SpotlightGridProps) {
  const [gridMousePos, setGridMousePos] = useState({ x: 0, y: 0 });

  const getGridCols = () => {
    switch(columns) {
      case 1: return "grid-cols-1";
      case 2: return "grid-cols-1 md:grid-cols-2";
      case 4: return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
      case 3:
      default: return "grid-cols-1 md:grid-cols-3";
    }
  };

  return (
    <div
      className="w-full relative group/grid border-l border-t border-white/10 overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setGridMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
    >
      {/* The Grid */}
      <div className={`w-full grid ${getGridCols()}`}>
        {items.map((item, idx) => (
          <div key={item.id || idx} className="bg-black/40 border-r border-b border-white/10 p-8 md:p-10 flex flex-col min-h-[320px] transition-colors relative z-10">
            {/* Top Icon / Stat */}
            {item.stat && (
              <div className="w-10 h-10 flex items-center justify-center rounded-[8px] bg-white/5 text-white mb-auto border border-white/5">
                <span className="font-semibold text-[14px]">{item.stat}</span>
              </div>
            )}

            {/* Bottom Content */}
            <div className={`mt-auto ${item.stat ? 'pt-16' : 'pt-4'}`}>
              <h4 className="text-[20px] font-semibold tracking-tight text-white mb-3">
                {item.label}
              </h4>
              <p className="text-[14px] leading-[1.6] text-gray-400">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Spotlight Beam Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/grid:opacity-100 transition-opacity duration-700 z-20 mix-blend-screen"
        style={{
          background: `radial-gradient(600px circle at ${gridMousePos.x}px ${gridMousePos.y}px, ${beamColor} 0%, rgba(255, 255, 255, 0.05) 20%, transparent 50%)`
        }}
      />
    </div>
  );
}
