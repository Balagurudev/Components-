'use client';
import React, { useState } from "react";

export interface FlashlightHeroWrapperProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  coreLightColor?: string;
}

export default function FlashlightHeroWrapper({
  children,
  className = "",
  glowColor = "rgba(0, 64, 193, 0.25)",
  coreLightColor = "rgba(255, 255, 255, 0.15)"
}: FlashlightHeroWrapperProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <section
      className={`relative overflow-hidden group ${className}`}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
    >
      {/* Faint ambient dot grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1px, transparent 0)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* Intense Interactive Glow & Illuminated Dots */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor} 0%, transparent 60%)`
        }}
      />
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          maskImage: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 80%)`
        }}
      />

      {/* Intense core light */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-screen"
        style={{
          background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, ${coreLightColor} 0%, transparent 60%)`
        }}
      />

      {/* Ambient static fallback glow (hides when hovering) */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[80%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-700/40 via-blue-700/5 to-transparent blur-[100px] pointer-events-none group-hover:opacity-0 transition-opacity duration-700" />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}
