import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  const forgeY = useTransform(scrollYProgress, [0, 0.4], [0, -50]);
  const cardY = useTransform(scrollYProgress, [0.2, 0.6], [100, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const formY = useTransform(scrollYProgress, [0.3, 0.7], [150, 0]);
  const formOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const particlesY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/yourFormID', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div ref={containerRef} className="relative bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />
      
      {/* Particle Field */}
      <motion.div style={{ y: particlesY }} className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,146,60,0.1),transparent_50%)]" />
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-orange-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </motion.div>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="min-h-screen flex items-center justify-center relative px-6"
      >
        <div className="text-center max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
            className="w-24 h-24 mx-auto mb-8 relative"
          >
            <div className="absolute inset-0 bg-orange-500 rounded-2xl rotate-45 shadow-2xl shadow-orange-500/50" />
            <div className="absolute inset-2 bg-gray-900 rounded-xl rotate-45 flex items-center justify-center">
              <span className="text-3xl font-black text-orange-500 -rotate-45">TF</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-6"
          >
            FORGE
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
              CONTACT
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light"
          >
            Direct line to the command center. No chaos. Pure clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-16"
          >
            <div className="w-6 h-10 border-2 border-orange-500/30 rounded-full mx-auto flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-orange-500 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Content Section */}
      <section className="relative min-h-screen py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            
            {/* Info Card */}
            <motion.div
              style={{ y: cardY, opacity: cardOpacity }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-amber-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-gray-900/50 backdrop-blur-2xl rounded-3xl p-10 border border-white/5">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="mb-12"
                >
                  <h2 className="text-3xl font-bold mb-2">Command Center</h2>
                  <p className="text-gray-400">Always online. Always responsive.</p>
                </motion.div>

                {[
                  { icon: '⚡', label: 'Response Time', value: 'Under 4 hours' },
                  { icon: '🌍', label: 'Location', value: 'Worldwide · Remote' },
                  { icon: '🔒', label: 'Security', value: 'Enterprise-grade' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-6 py-6 border-b border-white/5 group cursor-default"
                  >
                    <span className="text-3xl group-hover:scale-125 transition-transform">
                      {item.icon}
                    </span>
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-wider">{item.label}</div>
                      <div className="text-lg font-semibold">{item.value}</div>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="mt-10 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-orange-500/10"
                >
                  <div className="text-5xl font-black text-orange-500 mb-2">87%</div>
                  <p className="text-gray-400 text-sm">of teams eliminate chaos within the first week</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              style={{ y: formY, opacity: formOpacity }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-2xl" />
              <div className="relative bg-gray-900/50 backdrop-blur-2xl rounded-3xl p-10 border border-white/5">
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-2xl font-bold mb-8"
                >
                  Send Transmission
                </motion.h3>

                <form onSubmit={handleSubmit} action="https://formspree.io/f/yourFormID" method="POST" className="space-y-6">
                  <input type="text" name="_gotcha" className="hidden" />
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="Commander name"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="commander@taskforce.io"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                      placeholder="Your mission details..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-black font-bold py-5 rounded-xl text-lg hover:shadow-2xl hover:shadow-orange-500/25 transition-shadow"
                  >
                    TRANSMIT
                  </motion.button>

                  {status === 'success' && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-green-400 text-sm text-center"
                    >
                      ✓ Transmission received. Stand by.
                    </motion.p>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-gray-500">
            <span className="text-orange-500 font-black">TF</span>
            <span>© 2026 TaskForge</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-orange-500 transition">Privacy</a>
            <a href="#" className="hover:text-orange-500 transition">Terms</a>
            <a href="#" className="hover:text-orange-500 transition">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;