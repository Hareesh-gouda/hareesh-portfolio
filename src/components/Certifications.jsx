import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const certs = [
  'Data Science and Machine Learning — YBI',
  'Machine Learning with Python — Great Learning',
  'Cloud Computing, DevOps — Infosys Springboard',
  'Introduction to Cybersecurity — CISCO',
  'CCNA Level-1 — CISCO',
  'Data Science Tools — IBM'
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 flex items-center gap-4">
          <span className="text-neon-purple font-mono text-xl">05.</span> Certifications
          <div className="h-[1px] bg-gray-800 flex-grow ml-4"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((cert, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-card border border-gray-800 rounded-xl p-5 flex items-center justify-start gap-4 hover:border-neon-purple/40 hover:bg-neon-purple/5 transition-all cursor-pointer group"
            >
              <div className="text-neon-purple group-hover:scale-110 transition-transform">
                <FaCertificate size={20} />
              </div>
              <span className="text-gray-300 font-medium">{cert}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
