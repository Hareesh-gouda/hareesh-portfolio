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
              I am a passionate and detail-oriented Software Developer with a strong foundation in Computer Science Engineering. I specialize in building scalable backend systems, designing efficient APIs, and applying Machine Learning techniques to solve real-world problems.
            </p>
            <p>
              With hands-on experience in <span className="text-neon-cyan">Python, Web Technologies, APIs, and Machine Learning</span> I focus on creating solutions that are not only functional but also optimized for performance, scalability, and maintainability. I enjoy transforming complex ideas into clean, efficient, and user-friendly applications.
            </p>
            <p>
              Beyond development, I am deeply passionate about teaching and mentoring. As a Technical Trainer and Subject Matter Expert, I excel at breaking down complex programming concepts into simple, understandable ideas. I take pride in guiding students through practical, hands-on learning experiences and helping them bridge the gap between theory and real-world application.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
