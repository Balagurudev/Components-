'use client';
import React from "react";
import { motion } from "framer-motion";
import { StackingCardsProps, StackingCardItem } from "./types";

interface FeatureCardProps extends StackingCardItem {
  i: number;
}

const FeatureCard = ({ i, num, title, desc, color, icon: Icon }: FeatureCardProps) => {
  return (
    <div className="h-[80vh] flex items-start justify-center sticky top-[100px] overflow-hidden">
      <motion.div
        style={{ backgroundColor: color }}
        className={`absolute w-full flex flex-col justify-between shadow-[0_-5px_15px_rgba(0,0,0,0.3)] rounded-[12px] feature-card-offset-${i}`}
      >
        <div className="w-full px-6 md:px-8 lg:px-10 flex justify-between items-center shrink-0 border-b border-white/10" style={{ height: 'var(--card-row-h, 64px)' }}>
          <h3 className="text-[20px] md:text-[24px] lg:text-[24px] font-medium leading-[32px] tracking-[-0.02em] text-white">
            {title}
          </h3>
          <span className="text-[11px] md:text-[12px] text-white/50 tracking-widest uppercase tabular-nums">
            {num}
          </span>
        </div>

        <div className="w-full flex-grow flex flex-row justify-between items-end px-6 md:px-8 lg:px-10 py-6 md:py-8 gap-4">
          <p className="text-[13px] md:text-[14px] font-normal leading-[20px] text-white/70 max-w-[75%] lg:max-w-[65%]">
            {desc}
          </p>

          <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center relative border border-white/40 shrink-0">
            <Icon size={18} strokeWidth={1.5} className="text-white" />
            <div className="absolute bottom-[-5px] left-[-5px] w-3 h-3 md:w-4 md:h-4 bg-[#4ade80] opacity-70 blur-[3px]"></div>
            <div className="absolute top-[-5px] right-[-5px] w-3 h-3 md:w-4 md:h-4 bg-[#60a5fa] opacity-70 blur-[3px]"></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function StackingCards({
  items,
  title,
  subtitle,
  badgeText = "#01"
}: StackingCardsProps) {
  return (
    <>
      <style>{`
        :root {
          --card-row-h: 56px;
        }
        @media (min-width: 768px) {
          :root { --card-row-h: 64px; }
        }
        @media (min-width: 1024px) {
          :root { --card-row-h: 72px; }
        }
        ${items.map((_, i) => `
          .feature-card-offset-${i} {
            top: calc(${i} * 56px);
            height: calc(80vh - (${i} * 56px));
          }
          @media (min-width: 768px) {
            .feature-card-offset-${i} {
              top: calc(${i} * 64px);
              height: calc(80vh - (${i} * 64px));
            }
          }
          @media (min-width: 1024px) {
            .feature-card-offset-${i} {
              top: calc(${i} * 72px);
              height: calc(80vh - (${i} * 72px));
            }
          }
        `).join('')}
      `}</style>
      <div className="relative flex flex-col lg:flex-row w-full items-start">
        {/* Left sticky panel */}
        <div className="w-full lg:w-[45%] h-[80vh] sticky top-[100px] flex flex-col justify-between
                        px-6 md:px-10 lg:px-12 py-6 lg:py-10
                        bg-black text-white z-0 border-r border-white/10 rounded-[12px] lg:rounded-r-none">
          <div className="flex justify-end">
            <span className="text-[11px] md:text-[12px] font-medium tracking-widest uppercase text-white/50">
              {badgeText}
            </span>
          </div>

          <div className="flex-grow flex flex-col justify-start pt-4 lg:pt-6">
            <h2 className="text-[36px] sm:text-[44px] md:text-[52px] lg:text-[56px] xl:text-[64px] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
              {title}
            </h2>
          </div>

          <div>
            <p className="text-[13px] md:text-[14px] font-normal leading-[20px] text-white/60 max-w-[300px]">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right scrolling cards */}
        <div className="w-full lg:w-[55%] flex flex-col z-10 bg-[#03010a]">
          {items.map((item, i) => (
            <FeatureCard
              key={item.num}
              i={i}
              {...item}
            />
          ))}
        </div>
      </div>
    </>
  );
}
