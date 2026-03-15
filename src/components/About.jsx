import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 flexItems-center gap-4">
          <span className="text-neon-cyan font-mono text-xl">01.</span> About Me
          <div className="h-[1px] bg-gray-800 flex-grow ml-4"></div>
        </h2>

        <div className="bg-dark-card border border-gray-800 rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-neon-cyan/10 transition-colors duration-700"></div>
          
          <div className="relative z-10 space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a detail-oriented Software Developer with a strong foundation in Computer Science Engineering. 
              My expertise lies in building robust backend systems, developing efficient APIs, and applying Machine Learning techniques.
            </p>
            <p>
              I actively work with <span className="text-neon-cyan">Python, Web Technologies, APIs, and Machine Learning</span> to build solutions that are not just functional but scalable and maintainable. I am skilled in delivering responsive applications and improving data workflows.
            </p>
            <p>
              Beyond development, I have a deep passion for education. As a Subject Matter Expert and Technical Trainer, I specialize in simplifying complex programming concepts, guiding students through hands-on coding sessions, and bridging the gap between theoretical knowledge and practical application.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
