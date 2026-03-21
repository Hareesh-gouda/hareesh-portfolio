import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGithub, FaJs, FaServer, FaDatabase, FaCode, FaLaptopCode, FaNetworkWired, FaBrain, FaChartBar, FaEye } from 'react-icons/fa';
import { SiC } from 'react-icons/si';
import { SiFlask } from 'react-icons/si';
import { SiDjango } from 'react-icons/si';
import { SiPlotly } from 'react-icons/si';
import { SiPython } from 'react-icons/si';
import { SiJupyter } from 'react-icons/si';
import { SiCisco } from 'react-icons/si';
import { SiWireshark } from 'react-icons/si';
import { SiMysql } from 'react-icons/si';
import { SiMongodb } from 'react-icons/si';




const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', icon: <FaJava className="text-4xl text-[#f89820]" /> },
      { name: 'Python', icon: <FaPython className="text-4xl text-[#3776ab]" /> },
      { name: 'JavaScript', icon: <FaJs className="text-4xl text-[#f7df1e]" /> },
      { name: 'C', icon: <SiC className="text-4xl text-[#A8B9CC]" /> },
    ]
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', icon: <FaHtml5 className="text-4xl text-[#e34f26]" /> },
      { name: 'CSS', icon: <FaCss3Alt className="text-4xl text-[#1572b6]" /> },
      { name: 'Flask', icon: <SiFlask className="text-4xl text-[#ffffff]" /> },
      { name: 'Django', icon: <SiDjango className="text-4xl text-[#092e20]" /> },
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: <FaDatabase className="text-4xl text-[#47a248]" /> },
      { name: 'MySQL', icon: <FaDatabase className="text-4xl text-[#4479a1]" /> },
    ]
  },
  {
    title: 'Machine Learning',
    skills: [
      { name: 'NumPy/Pandas', icon: <FaChartBar className="text-4xl text-[#150458]" /> },
      { name: 'Scikit-Learn', icon: <FaCode className="text-4xl text-[#f7931e]" /> },
      { name: 'Matplotlib', icon: <SiPlotly className="text-4xl text-[#11557c]" /> },
      { name: 'Seaborn', icon: <SiPython className="text-4xl text-[#4c72b0]" /> },
      
    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: <FaGithub className="text-4xl text-white" /> },
      { name: 'VS Code', icon: <FaCode className="text-4xl text-[#007acc]" /> },
      { name: 'Eclipse', icon: <FaLaptopCode className="text-4xl text-[#2c2255]" /> },
      { name: 'Postman', icon: <FaNetworkWired className="text-4xl text-[#ff6c37]" /> },
      
      { name: 'Jupyter Notebook', icon: <SiJupyter className="text-4xl text-[#f37626]" /> },
      { name: 'Cisco Packet Tracer', icon: <SiCisco className="text-4xl text-[#1ba0d7]" /> },
      { name: 'Nmap', icon: <FaNetworkWired className="text-4xl text-[#00ff00]" /> },
      { name: 'Wireshark', icon: <SiWireshark className="text-4xl text-[#1679a7]" /> },

      { name: 'MySQL', icon: <SiMysql className="text-4xl text-[#4479a1]" /> },
      { name: 'MongoDB Compass', icon: <SiMongodb className="text-4xl text-[#47a248]" /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 w-full max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-16 flex items-center gap-4">
          <span className="text-neon-purple font-mono text-xl">02.</span> My Skills
          <div className="h-[1px] bg-gray-800 flex-grow ml-4"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-dark-card border border-gray-800 rounded-2xl p-8 hover:border-gray-600 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-gray-200">{category.title}</h3>
              <div className="flex flex-wrap gap-6">
                {category.skills.map((skill, index) => (
                  <div key={index} className="flex flex-col items-center gap-2 group">
                    <div className="p-4 bg-[#0a0a0a] rounded-xl border border-gray-800 group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
                      {skill.icon}
                    </div>
                    <span className="text-sm text-gray-400 font-medium group-hover:text-neon-cyan transition-colors">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
