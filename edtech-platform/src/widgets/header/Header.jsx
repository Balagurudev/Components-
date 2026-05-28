import React from 'react';

export default function Header() {
  return (
    <nav className="absolute w-full top-0 z-50 border-b border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
           <div className="relative w-6 h-6 flex items-center justify-center transform -rotate-12">
             <div className="absolute inset-0 bg-transparent border-2 border-white rounded-sm"></div>
             <div className="absolute inset-0 bg-white rounded-sm transform translate-y-1 translate-x-1 -z-10"></div>
          </div>
          <span className="text-[14px] font-semibold tracking-wide text-white">Technologics Global</span>
        </a>
        
        <div className="hidden md:flex flex-col gap-1 py-2">
          <div className="flex flex-wrap items-center gap-4 text-white/70 font-medium text-[12px]">
            <span className="text-white/40 font-bold">Tech:</span>
            <a href="/data-growth-orbit" className="text-[#84ADFF] hover:text-white transition-colors">Orbit</a>
            <a href="/flashlight-hero" className="text-[#84ADFF] hover:text-white transition-colors">Flashlight</a>
            <a href="/interactive-timeline" className="text-[#84ADFF] hover:text-white transition-colors">Timeline</a>
            <a href="/spotlight-grid" className="text-[#84ADFF] hover:text-white transition-colors">Spotlight</a>
            <a href="/stacking-cards" className="text-[#84ADFF] hover:text-white transition-colors">Stacking</a>
            <a href="/image-reveal" className="text-[#84ADFF] hover:text-white transition-colors">ImageReveal</a>
            <a href="/magic-rings" className="text-[#84ADFF] hover:text-white transition-colors">Rings</a>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-white/70 font-medium text-[12px]">
            <span className="text-white/40 font-bold">QR/Inst:</span>
            <a href="/qrobotix-capabilities" className="text-[#32d966] hover:text-white transition-colors">Capabilities</a>
            <a href="/qrobotix-domains" className="text-[#32d966] hover:text-white transition-colors">Domains</a>
            <a href="/qrobotix-ecosystem" className="text-[#32d966] hover:text-white transition-colors">Ecosystem</a>
            <a href="/qrobotix-gallery" className="text-[#32d966] hover:text-white transition-colors">Gallery</a>
            <a href="/qrobotix-team" className="text-[#32d966] hover:text-white transition-colors">Team</a>
            <a href="/institutional-gallery" className="text-[#32d966] hover:text-white transition-colors">Inst Gallery</a>
          </div>
        </div>
        
        <button className="text-[13px] font-medium text-black bg-white hover:bg-gray-200 px-5 py-2 rounded transition-colors">
          Enquire Now
        </button>
      </div>
    </nav>
  );
}
