import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { mockData } from '../mockData.ts';

const Skills: React.FC = () => {
  const { skills } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24"
        >
          <h2 
            className="text-[3.5rem] md:text-[5rem] lg:text-[7rem] font-bold leading-[0.9]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif' }}
          >
            <span className="block">Tech</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Arsenal</span>
          </h2>
        </motion.div>

        {/* Skills Grid - Apple style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group"
            >
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold group-hover:text-cyan-400 transition-colors duration-300">
                  {skill.name}
                </h3>
                <span className="text-2xl md:text-3xl font-light text-gray-500">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress bar - minimal design */}
              <div className="relative h-[2px] bg-white/10 overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 to-purple-500"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ 
                    duration: 1.5, 
                    delay: index * 0.1 + 0.3,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;