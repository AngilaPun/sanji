import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { mockData } from '../mockData.ts';

const Testimonials: React.FC = () => {
  const { testimonials } = mockData;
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
            <span className="block">Kind</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">Words</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="space-y-6"
            >
              {/* Quote */}
              <p className="text-2xl md:text-3xl font-light text-gray-300 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-lg font-semibold text-white mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-base text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;