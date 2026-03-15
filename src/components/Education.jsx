import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
  {
    degree: 'B.E. in Computer Science Engineering',
    institution: 'SDM College of Engineering and Technology, Dharwad',
   
  },
  {
    degree: 'Diploma in Computer Science Engineering',
    institution: 'KLS Shri Vasantrao Potdar Polytechnic, Belagavi',
    
  },
  {
    degree: 'SSLC (State Board)',
    institution: 'MSN High School, Sirsi',
   
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 flex items-center gap-4">
          <span className="text-neon-cyan font-mono text-xl">06.</span> Education
          <div className="h-[1px] bg-gray-800 flex-grow ml-4"></div>
        </h2>

        <div className="space-y-6">
          {educationData.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ x: 5 }}
              className="bg-dark-card border border-gray-800 rounded-2xl p-6 hover:border-neon-cyan/30 transition-all flex flex-col md:flex-row gap-6 md:items-center justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 rounded-full blur-3xl group-hover:bg-neon-cyan/10 transition-all"></div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 bg-[#0a0a0a] rounded-xl border border-gray-800 text-neon-cyan group-hover:border-neon-cyan/50 transition-colors">
                  <FaGraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-200 group-hover:text-neon-cyan transition-colors">{item.degree}</h3>
                  <p className="text-gray-400 mt-1">{item.institution}</p>
                </div>
              </div>
              
              <div className="flex flex-col md:items-end md:text-right relative z-10 pl-16 md:pl-0">
                <p className="text-gray-500 font-mono text-sm">{item.duration}</p>
                <p className="text-neon-purple font-medium mt-1 bg-neon-purple/10 px-3 py-1 rounded-full border border-neon-purple/20 inline-block self-start md:self-end">
                  {item.score}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
