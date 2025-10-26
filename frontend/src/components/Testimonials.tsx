import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';
import { mockData } from '../mockData.ts';

const Testimonials: React.FC = () => {
  const { testimonials } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400">
              Cosmic Testimonials
            </span>
          </h2>
          <p className="text-xl text-gray-400">Voices from across the digital realm</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden"
              whileHover={{ scale: 1.02, borderColor: 'rgba(153, 69, 255, 0.5)' }}
            >
              {/* Background gradient effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at ${index % 2 === 0 ? 'top left' : 'top right'}, 
                    rgba(0, 245, 255, 0.05) 0%, 
                    rgba(153, 69, 255, 0.05) 50%, 
                    transparent 100%)`
                }}
              />

              <div className="relative z-10">
                {/* Quote icon */}
                <motion.div
                  className="mb-4"
                  initial={{ rotate: 0, scale: 1 }}
                  whileHover={{ rotate: 180, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <Quote className="w-8 h-8 text-cyan-400/50" />
                </motion.div>

                {/* Testimonial content */}
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>

                {/* Author info */}
                <div className="flex items-center gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white font-bold text-xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {testimonial.name.charAt(0)}
                  </motion.div>
                  <div>
                    <h4 className="text-white font-semibold group-hover:text-cyan-400 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(153, 69, 255, 0.1) 0%, transparent 70%)'
                }}
                animate={{
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
