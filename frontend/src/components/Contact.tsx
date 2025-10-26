import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { mockData } from '../mockData.ts';

const Contact: React.FC = () => {
  const { contact } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Transmission received! The cosmic network is processing your message.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" ref={ref} className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-32">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <h2 
              className="text-[3.5rem] md:text-[5rem] lg:text-[7rem] font-bold leading-[0.9]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif' }}
            >
              <span className="block">Let's</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Talk</span>
            </h2>

            <p className="text-2xl md:text-3xl text-gray-400 font-light leading-relaxed">
              {contact.description}
            </p>

            <motion.a
              href={`mailto:${contact.email}`}
              className="inline-block text-2xl md:text-3xl font-light text-cyan-400 hover:text-purple-400 transition-colors duration-300"
              whileHover={{ x: 4 }}
            >
              {contact.email}
            </motion.a>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Name field */}
            <div className="space-y-3">
              <label htmlFor="name" className="block text-sm font-medium text-gray-500 uppercase tracking-wider">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-0 py-4 bg-transparent border-b-2 border-white/10 text-white text-xl focus:outline-none focus:border-cyan-400 transition-colors duration-300 placeholder-gray-600"
                placeholder="Your name"
              />
            </div>

            {/* Email field */}
            <div className="space-y-3">
              <label htmlFor="email" className="block text-sm font-medium text-gray-500 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-0 py-4 bg-transparent border-b-2 border-white/10 text-white text-xl focus:outline-none focus:border-cyan-400 transition-colors duration-300 placeholder-gray-600"
                placeholder="your@email.com"
              />
            </div>

            {/* Message field */}
            <div className="space-y-3">
              <label htmlFor="message" className="block text-sm font-medium text-gray-500 uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-0 py-4 bg-transparent border-b-2 border-white/10 text-white text-xl focus:outline-none focus:border-cyan-400 transition-colors duration-300 resize-none placeholder-gray-600"
                placeholder="Your message"
              />
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              className="group inline-flex items-center gap-3 text-lg font-medium text-white hover:text-cyan-400 transition-colors duration-300 pt-4"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;