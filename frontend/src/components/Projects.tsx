import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { mockData } from '../mockData.ts';

const Projects: React.FC = () => {
  const { projects } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" ref={ref} className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-[1600px] mx-auto w-full">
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
            <span className="block">Selected</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-cyan-400">Work</span>
          </h2>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 80 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 1, 
                delay: index * 0.2,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="group cursor-pointer"
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}>
                {/* Image */}
                <motion.div 
                  className={`relative overflow-hidden rounded-3xl aspect-[4/3] ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                  whileHover={{ scale: 0.98 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>

                {/* Content */}
                <div className={`space-y-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}>
                  {/* Project number */}
                  <motion.span 
                    className="text-6xl md:text-7xl font-light text-gray-700"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  >
                    0{project.id}
                  </motion.span>

                  {/* Title */}
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-3 pt-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-4 py-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    className="inline-flex items-center gap-2 text-lg font-medium text-cyan-400 group-hover:gap-4 transition-all duration-300"
                    whileHover={{ x: 4 }}
                  >
                    View Project
                    <ArrowUpRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;