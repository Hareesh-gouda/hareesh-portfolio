import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-6 w-full max-w-6xl mx-auto">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-neon-cyan font-medium tracking-wide"
        >
          Welcome to my portfolio
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold font-outfit mb-6"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">Hareesh Gouda</span>
        </motion.h1>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-3xl text-gray-400 font-medium mb-6"
        >
          Software Developer | Technical Trainer
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-gray-400 max-w-2xl mb-10 text-lg md:text-xl"
        >
          Computer Science graduate passionate about backend development, APIs, and teaching programming concepts.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link 
            to="projects" 
            smooth={true} 
            duration={500}
            className="px-8 py-3 rounded-full bg-neon-purple text-white font-medium hover:bg-neon-cyan hover:text-dark-bg transition-all cursor-pointer"
          >
            View Projects
          </Link>
          <Link 
            to="contact" 
            smooth={true} 
            duration={500}
            className="px-8 py-3 rounded-full border border-gray-600 hover:border-neon-cyan hover:text-neon-cyan transition-all cursor-pointer font-medium"
          >
            Contact Me
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
