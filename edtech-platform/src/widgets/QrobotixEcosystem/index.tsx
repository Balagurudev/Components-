import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MOCK_PILLARS } from './data';

export default function QrobotixEcosystem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="w-full bg-[#050505] border-t border-white/10 font-sans">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-28">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* LEFT: Heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-8 h-[1px] bg-[#FF4405]" />
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF4405]">
                About QRobotix
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-display font-medium uppercase tracking-tighter text-white leading-[0.95] mb-10">
              Empowering the World with Custom<br />
              <span className="text-white/40">Robotics.</span>
            </h2>

            <p className="text-white/50 leading-relaxed max-w-md mb-6 font-sans">
              QRobotix is at the forefront of autonomous innovation. We don't just build robots — we engineer tailored solutions that seamlessly integrate into your unique operational workflows.
            </p>
            <p className="text-white/50 leading-relaxed max-w-md mb-12 font-sans">
              Whether you need automated logistics, advanced healthcare assistance, or defence-grade patrol units, our AI-driven platforms ensure maximum efficiency, safety, and reliability.
            </p>

          </motion.div>

          {/* RIGHT: Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col justify-center gap-0 border border-white/10"
          >
            {MOCK_PILLARS.map((pillar, i) => (
              <div
                key={pillar.id}
                className="group relative p-8 border-b border-white/10 last:border-b-0 hover:bg-white/[0.02] transition-all duration-300"
              >
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#FF4405] uppercase mb-3 block">
                  ■ {pillar.id}
                </span>
                <h3 className="text-lg font-display font-medium uppercase tracking-tighter text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed font-sans">
                  {pillar.desc}
                </p>
                <div className="absolute left-0 top-0 w-[2px] h-0 bg-[#FF4405] group-hover:h-full transition-all duration-500" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
