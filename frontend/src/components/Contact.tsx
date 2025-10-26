import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { mockData } from '../mockData.ts';

const Contact: React.FC = () => {
  const { contact } = mockData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isFocused, setIsFocused] = useState<string | null>(null);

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
    <section id="contact" ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              Initiate Contact
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-4">{contact.description}</p>
          <motion.a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-purple-400 transition-colors duration-300 text-lg"
            whileHover={{ scale: 1.05 }}
          >
            <Mail className="w-5 h-5" />
            {contact.email}
          </motion.a>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative p-8 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-sm"
        >
          {/* Animated background */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-50"
            animate={{
              background: [
                'radial-gradient(circle at 0% 0%, rgba(0, 245, 255, 0.1) 0%, transparent 50%)',
                'radial-gradient(circle at 100% 100%, rgba(153, 69, 255, 0.1) 0%, transparent 50%)',
                'radial-gradient(circle at 0% 100%, rgba(255, 0, 255, 0.1) 0%, transparent 50%)',
                'radial-gradient(circle at 0% 0%, rgba(0, 245, 255, 0.1) 0%, transparent 50%)'
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />

          <div className="relative z-10 space-y-6">
            {/* Name field */}
            <div className="relative">
              <motion.label
                htmlFor="name"
                className="block text-sm font-medium mb-2 text-gray-400"
                animate={{
                  color: isFocused === 'name' ? '#22d3ee' : '#9ca3af',
                  y: isFocused === 'name' ? -2 : 0
                }}
              >
                Your Name
              </motion.label>
              <motion.input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setIsFocused('name')}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                placeholder="Enter your cosmic designation"
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Email field */}
            <div className="relative">
              <motion.label
                htmlFor="email"
                className="block text-sm font-medium mb-2 text-gray-400"
                animate={{
                  color: isFocused === 'email' ? '#22d3ee' : '#9ca3af',
                  y: isFocused === 'email' ? -2 : 0
                }}
              >
                Your Email
              </motion.label>
              <motion.input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setIsFocused('email')}
                onBlur={() => setIsFocused(null)}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                placeholder="your@email.cosmic"
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Message field */}
            <div className="relative">
              <motion.label
                htmlFor="message"
                className="block text-sm font-medium mb-2 text-gray-400"
                animate={{
                  color: isFocused === 'message' ? '#22d3ee' : '#9ca3af',
                  y: isFocused === 'message' ? -2 : 0
                }}
              >
                Your Message
              </motion.label>
              <motion.textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setIsFocused('message')}
                onBlur={() => setIsFocused(null)}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all duration-300 resize-none"
                placeholder="Transmit your cosmic inquiry..."
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              className="group relative w-full py-4 px-6 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-lg overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Send Transmission
                <Send className="w-5 h-5" />
              </span>
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                animate={{
                  background: [
                    'radial-gradient(circle at 0% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                    'radial-gradient(circle at 100% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                    'radial-gradient(circle at 0% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
