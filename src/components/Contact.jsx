import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 w-full max-w-4xl mx-auto text-center mb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-6 text-gray-200">
          <span className="text-neon-cyan font-mono text-xl mr-2">07.</span>What's Next?
        </h2>
        
        <h3 className="text-4xl md:text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">
          Get In Touch
        </h3>
        
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-12">
          I'm currently looking for new opportunities as a Software Developer. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
        </p>

        <a 
          href="mailto:contact@hareesh.example.com"
          className="inline-block px-10 py-4 rounded-full border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 font-medium text-lg transition-all mb-16 shadow-[0_0_15px_rgba(0,240,255,0.1)] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
        >
          Say Hello
        </a>

        <div className="flex justify-center gap-8">
          <a href="https://github.com/Hareesh-gouda" className="w-12 h-12 rounded-full bg-dark-card border border-gray-800 flex items-center justify-center text-gray-400 hover:text-neon-purple hover:border-neon-purple/50 transition-all hover:-translate-y-1">
            <FaGithub size={22} />
          </a>
          <a href="https://www.linkedin.com/in/hareesh-gouda-154b18266" className="w-12 h-12 rounded-full bg-dark-card border border-gray-800 flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-all hover:-translate-y-1">
            <FaLinkedin size={22} />
          </a>
          <a 
  href="https://mail.google.com/mail/?view=cm&fs=1&to=hareeshkanthe@gmail.com&su=Opportunity%20Discussion&body=Hi%20Hareesh,"
  target="_blank"
  rel="noopener noreferrer"
  className="w-12 h-12 rounded-full bg-dark-card border border-gray-800 flex items-center justify-center text-gray-400 hover:text-neon-purple hover:border-neon-purple/50 transition-all hover:-translate-y-1"
>
            <FaEnvelope size={22} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
