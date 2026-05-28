import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface BenefitData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
}

export const MOCK_BENEFITS: BenefitData[] = [
  {
    id: '01',
    title: 'STUDENT ENGAGEMENT',
    subtitle: 'STEM IMMERSION',
    description: 'Robotics is a fun and engaging way to learn STEM skills, fostering a natural curiosity for science and technology.',
    features: ['Hands-on Learning', 'Interactive Experiments', 'Gamified Education', 'STEM Core Skills'],
    image: '/images/gallery/humanoid_2.jpg'
  },
  {
    id: '02',
    title: 'PROBLEM-SOLVING SKILLS',
    subtitle: 'LOGICAL ANALYSIS',
    description: 'Robotics teaches students how to identify and solve problems through iterative design and testing. It cultivates critical thinking and analytical logic.',
    features: ['Critical Thinking', 'Iterative Testing', 'Analytical Logic', 'Solution Architecting'],
    image: '/images/gallery/humanoid_1.jpg'
  },
  {
    id: '03',
    title: 'COLLABORATION SKILLS',
    subtitle: 'TEAM DYNAMICS',
    description: 'Robotics requires students to work together as a team, developing essential soft skills like project management and effective communication.',
    features: ['Peer-to-Peer Learning', 'Project Management', 'Group Coordination', 'Effective Communication'],
    image: '/images/gallery/robotics_lab.png'
  },
  {
    id: '04',
    title: 'CAREER PREPARATION',
    subtitle: 'FUTURE READINESS',
    description: 'Robotics is a growing field with many job opportunities. This program prepares students for the high-tech workforce through skill certification.',
    features: ['Industry Networking', 'Skill Certification', 'Modern Tech Literacy', 'Career Path Guidance'],
    image: '/images/gallery/humanoid_3.jpg'
  },
  {
    id: '05',
    title: 'INDUSTRIAL INFRASTRUCTURE',
    subtitle: 'PRO-GRADE TOOLS',
    description: 'QROBOTIX has access to a state-of-the-art industrial infrastructure, including machine shops, 3D printers, and laser cutters. This allows students to build and test their robots using the same tools used in industry.',
    features: ['Advanced Machine Shops', 'Industrial 3D Printers', 'Precision Laser Cutters', 'Factory-grade Testing'],
    image: '/images/gallery/cnc_machine.jpg'
  },
  {
    id: '06',
    title: 'DESIGN LAB FACILITIES',
    subtitle: 'CREATIVE ECOSYSTEM',
    description: 'QROBOTIX has a dedicated design lab facility equipped with all necessary software and hardware for students to design and prototype robots independently or collaboratively.',
    features: ['CAD/CAM Software Suites', 'Hardware Integration Labs', 'Collaborative Workspaces', 'Innovation Hub'],
    image: '/images/gallery/naugrah_lab.jpg'
  }
];

export default function InstitutionalInteractiveGallery() {
  const [activeBenefit, setActiveBenefit] = useState(0);

  return (
    <section className="bg-[#050505] text-white py-32 font-sans overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[1px] bg-[#FF4405]" />
            <span className="text-[#FF4405] text-xs tracking-[0.5em] uppercase font-mono">BENEFITS & ADVANTAGES</span>
          </div>
          <h2 className="text-4xl md:text-7xl font-outfit font-medium uppercase tracking-tighter text-white">
            WHY CONNECT WITH <br /><span className="text-[#FF4405]">QROBOTIX</span>
          </h2>
          <p className="mt-8 text-white/40 text-lg font-outfit max-w-2xl">
            In addition to these services, QROBOTIX also offers a variety of benefits to educational institutions, including:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left Side: Dynamic Image */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="relative aspect-square md:aspect-[4/5] overflow-hidden border border-white/10">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeBenefit}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                    src={MOCK_BENEFITS[activeBenefit].image}
                    className="w-full h-full object-contain bg-[#0a0a0a] grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                    alt={MOCK_BENEFITS[activeBenefit].title}
                  />
                </AnimatePresence>
                
                {/* Decorative Brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#FF4405]" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#FF4405]" />
              </div>
            </div>
          </div>

          {/* Right Side: Accordion */}
          <div className="flex flex-col gap-px bg-white/5">
            {MOCK_BENEFITS.map((benefit, index) => (
              <div 
                key={benefit.id}
                className={`bg-[#050505] p-8 cursor-pointer transition-all duration-500 border-b border-white/10 last:border-b-0 ${activeBenefit === index ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}
                onMouseEnter={() => setActiveBenefit(index)}
              >
                <div className="flex justify-between items-start gap-8">
                  <div className="flex flex-col gap-4">
                    {activeBenefit === index && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col gap-4"
                      >
                        <h3 className="text-2xl font-outfit font-medium text-[#FF4405] uppercase tracking-tight">
                          {benefit.title}
                        </h3>
                        <span className="text-[10px] text-white/30 tracking-[0.4em] uppercase font-mono">
                          {benefit.subtitle}
                        </span>
                        <p className="text-white/60 text-sm leading-relaxed max-w-md">
                          {benefit.description}
                        </p>
                        <div className="grid grid-cols-2 gap-y-3 mt-4">
                          {benefit.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="w-3 h-[1px] bg-[#FF4405]" />
                              <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    {activeBenefit !== index && (
                      <h3 className="text-xl font-outfit font-medium text-white uppercase tracking-tight group-hover:text-[#FF4405]">
                        {benefit.title}
                      </h3>
                    )}
                  </div>

                  <div className={`w-10 h-10 flex items-center justify-center font-mono text-xs border ${activeBenefit === index ? 'bg-[#FF4405] border-[#FF4405] text-white' : 'border-white/10 text-white/20'}`}>
                    {benefit.id}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
