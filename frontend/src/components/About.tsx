import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { mockData } from '../mockData.ts';

const About: React.FC = () => {
  const { about } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          {/* Left: Large Typography */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-bold leading-[0.9] mb-12"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif' }}
            >
              <span className="block text-gray-400">About</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">the</span>
              <span className="block">Sorcerer</span>
            </motion.h2>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Avatar */}
            <motion.div 
              className="relative w-full aspect-square max-w-md overflow-hidden rounded-3xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={about.avatar}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </motion.div>

            {/* Description */}
            <p className="text-xl md:text-2xl leading-relaxed font-light" style={{ color: 'var(--text-secondary)' }}>
              {about.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;