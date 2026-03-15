import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 flex items-center gap-4">
          <span className="text-neon-purple font-mono text-xl">04.</span> Experience
          <div className="h-[1px] bg-gray-800 flex-grow ml-4"></div>
        </h2>

        <div className="relative border-l border-gray-800 ml-4 md:ml-6 pl-8 md:pl-12 py-4 space-y-12">
          {/* Experience 1 */}
          <div className="relative">
            <div className="absolute w-4 h-4 rounded-full bg-neon-purple border-4 border-dark-bg -left-[40.5px] md:-left-[56.5px] top-2 shadow-[0_0_10px_rgba(138,43,226,0.8)]"></div>
            
            <motion.div 
              whileHover={{ x: 5 }}
              className="bg-dark-card border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-neon-purple/30 transition-all"
            >
              <h3 className="text-2xl font-bold text-gray-200">
                Subject Matter Expert <span className="text-neon-purple">@ Ethnotech Academic Solutions</span>
              </h3>
              <p className="text-gray-500 font-mono text-sm mt-2 mb-4">Dec 2024 – Present</p>
              
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Delivered 10+ training programs for IBM and Microsoft-affiliated initiatives in Python, JavaScript, React, and ML.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Engineered REST APIs, responsive UIs, and ML-based classification workflows.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Increased learner performance by 35% through mentoring, debugging support, and assessments.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Designed hands-on coding tasks that strengthened understanding of algorithms and full-stack development.</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Experience 2 */}
          <div className="relative">
            <div className="absolute w-4 h-4 rounded-full bg-neon-cyan border-4 border-dark-bg -left-[40.5px] md:-left-[56.5px] top-2 shadow-[0_0_10px_rgba(0,240,255,0.8)]"></div>
            
            <motion.div 
              whileHover={{ x: 5 }}
              className="bg-dark-card border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-neon-cyan/30 transition-all"
            >
              <h3 className="text-2xl font-bold text-gray-200">
                Data Science Intern <span className="text-neon-cyan">@ ICT Academy & OpenWeaver</span>
              </h3>
              <p className="text-gray-500 font-mono text-sm mt-2 mb-4">Jul 2023 – Sep 2023</p>
              
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Implemented classification models, preprocessing, and exploratory data analysis on real datasets.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Improved dataset quality by 40% using scaling, noise reduction, and feature optimization.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Built 20+ analytical visualizations used for reports and insights.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-cyan mr-3 text-lg">▹</span>
                  <span>Worked with mentors to enhance ML pipeline accuracy and efficiency.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
