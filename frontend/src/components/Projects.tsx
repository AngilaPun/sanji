import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { mockData } from '../mockData.ts';

const Projects: React.FC = () => {
  const { projects } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section id="projects" ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400">
              Cosmic Creations
            </span>
          </h2>
          <p className="text-xl text-gray-400">Ventures into the digital multiverse</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ y: -8 }}
            >
              {/* Project image */}
              <div className="relative h-80 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredId === project.id ? 1.1 : 1
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
                
                {/* Gradient overlay */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%)'
                  }}
                  animate={{
                    opacity: hoveredId === project.id ? 1 : 0.8
                  }}
                />

                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{
                    boxShadow: '0 0 30px rgba(0, 245, 255, 0.5), inset 0 0 30px rgba(153, 69, 255, 0.3)'
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Content */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-6"
                initial={{ y: 20 }}
                animate={{
                  y: hoveredId === project.id ? 0 : 20
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{
                      opacity: hoveredId === project.id ? 1 : 0,
                      x: hoveredId === project.id ? 0 : -10
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ExternalLink className="w-6 h-6 text-cyan-400" />
                  </motion.div>
                </div>

                <motion.p
                  className="text-gray-300 mb-4 text-base"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: hoveredId === project.id ? 1 : 0
                  }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {project.description}
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredId === project.id ? 1 : 0.7,
                    y: hoveredId === project.id ? 0 : 10
                  }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
