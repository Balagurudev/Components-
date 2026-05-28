import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import ClipHoverCard from './ClipHoverCard';
import { MOCK_INDUSTRIES } from './data';

const imageMap: Record<string, string> = {
  'industrial': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'healthcare': 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'logistics': 'https://images.unsplash.com/photo-1565439387739-2a5cbceee4b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'home-support': 'https://images.unsplash.com/photo-1546776310-eef45dd6d63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'education': 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'defence': 'https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'hospitality': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
};

const QrobotixDomains = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section 
      id="solutions" 
      ref={sectionRef} 
      className="relative bg-[#050505] text-white py-24 flex flex-col w-full z-10 font-sans"
    >
      <div className="container mx-auto px-6 mb-16 z-30 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="text-4xl md:text-5xl lg:text-7xl font-normal tracking-[0.2em] uppercase flex justify-center gap-4 text-white mb-4">
            <span><span className="opacity-50">Q</span>ROBOTIX</span>
            <span><span className="opacity-50">D</span>OMAINS</span>
          </div>
          <p className="text-xs tracking-widest text-white/40 uppercase">
            ++ Each humanoid platform has a dedicated operational context ++
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-white/10">
          {MOCK_INDUSTRIES.map((industry, index) => {
            // Vary the orientation and slices for a more dynamic look
            const isVertical = index % 2 === 0;
            const slicesCount = index % 3 === 0 ? 5 : 15;

            return (
              <ClipHoverCard
                key={industry.id}
                title={industry.name}
                caption={industry.description}
                detailPath={`/industries/${industry.id}`}
                date={`SEC-0${index + 1}`}
                imageURL={imageMap[industry.id] || ''}
                orientation={isVertical ? 'vertical' : 'horizontal'}
                slicesTotal={slicesCount}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QrobotixDomains;
